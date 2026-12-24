-- Synthetic PostgreSQL fixture only. Run once on a newly created lab authority.
BEGIN;
SET LOCAL academy.lab_run = :'run';
DO $guard$
BEGIN
 IF current_database()<>'authority' OR current_user<>'labadmin'
 OR current_setting('listen_addresses')<>'127.0.0.1'
 OR inet_server_addr() IS DISTINCT FROM '127.0.0.1'::inet
 OR current_setting('academy.lab_run') !~ '^[0-9a-f]{32}$'
 OR (SELECT shobj_description(oid,'pg_database') FROM pg_database WHERE datname=current_database())
 IS DISTINCT FROM 'synthetic-authority-'||current_setting('academy.lab_run')
 THEN RAISE EXCEPTION 'disposable authority only'; END IF;
END $guard$;

CREATE SCHEMA fence;
CREATE TABLE fence.lease(
 singleton boolean PRIMARY KEY CHECK(singleton),
 owner_name name, epoch bigint NOT NULL CHECK(epoch>=0), deadline timestamptz NOT NULL
);
INSERT INTO fence.lease VALUES(true,NULL,0,'-infinity');
-- Only the independent observer may supply a validated frozen reference.
CREATE TABLE fence.requirement(
 singleton boolean PRIMARY KEY CHECK(singleton),
 run text NOT NULL, through int NOT NULL CHECK(through>0),
 digest text NOT NULL CHECK(digest ~ '^[0-9a-f]{64}$'), available boolean NOT NULL
);
CREATE TABLE fence.published(through int PRIMARY KEY,epoch bigint NOT NULL,owner_name name NOT NULL);
CREATE FUNCTION fence.acquire(ms integer) RETURNS bigint
LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog AS $$
DECLARE current_lease fence.lease%ROWTYPE; next_epoch bigint;
BEGIN
 IF ms IS NULL OR ms NOT BETWEEN 100 AND 60000 THEN RAISE EXCEPTION 'lease duration'; END IF;
 SELECT * INTO STRICT current_lease FROM fence.lease FOR UPDATE;
 IF current_lease.deadline>clock_timestamp() THEN RETURN NULL; END IF;
 UPDATE fence.lease SET owner_name=session_user, epoch=epoch+1,
 deadline=clock_timestamp()+ms*interval '1 millisecond' RETURNING epoch INTO next_epoch;
 RETURN next_epoch;
END $$;

CREATE FUNCTION fence.publish(ticket bigint, batch text, pos int, fingerprint text)
RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog AS $$
DECLARE l fence.lease%ROWTYPE; r fence.requirement%ROWTYPE; last_cut public.cutoffs%ROWTYPE;
BEGIN
 -- Every publisher and successor serializes on the same lease row. Recheck
 -- wall time after locks, even if this transaction began under a valid lease.
 SELECT * INTO STRICT l FROM fence.lease FOR UPDATE;
 IF l.owner_name IS DISTINCT FROM session_user OR l.epoch IS DISTINCT FROM ticket
 THEN RETURN 'STALE_EPOCH'; END IF;
 IF l.deadline<=clock_timestamp() THEN RETURN 'EXPIRED'; END IF;
 SELECT * INTO r FROM fence.requirement FOR SHARE;
 IF NOT FOUND OR NOT r.available THEN RETURN 'NO_EVIDENCE'; END IF;
 IF (r.run,r.through,r.digest) IS DISTINCT FROM (batch,pos,fingerprint)
 THEN RETURN 'WRONG_HISTORY'; END IF;
 SELECT * INTO last_cut FROM public.cutoffs ORDER BY through DESC LIMIT 1;
 IF NOT FOUND OR last_cut.run IS DISTINCT FROM batch OR last_cut.through>pos
 THEN RETURN 'LOCAL_DIVERGENCE'; END IF;
 IF l.deadline<=clock_timestamp() THEN RETURN 'EXPIRED'; END IF;
 IF last_cut.through=pos THEN
  IF last_cut.digest=fingerprint AND EXISTS(SELECT 1 FROM fence.published WHERE through=pos)
  THEN RETURN 'DUPLICATE'; END IF;
  RETURN 'LOCAL_DIVERGENCE';
 END IF;
 INSERT INTO public.cutoffs VALUES(batch,pos,fingerprint);
 INSERT INTO fence.published VALUES(pos,l.epoch,session_user);
 RETURN 'PUBLISHED';
END $$;
-- Reject even if an INSERT waited after the initial validation. The
-- sanctioned lab publishers use the default deferred check at commit.
CREATE FUNCTION fence.commit_guard() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog AS $$
BEGIN
 IF NOT EXISTS(SELECT 1 FROM fence.lease
  WHERE owner_name=NEW.owner_name AND epoch=NEW.epoch AND deadline>clock_timestamp())
 THEN RAISE EXCEPTION 'expired at publication' USING ERRCODE='P1001'; END IF;
 RETURN NULL;
END $$;
CREATE CONSTRAINT TRIGGER lease_at_commit AFTER INSERT ON fence.published
 DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION fence.commit_guard();
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA fence FROM PUBLIC;
GRANT USAGE ON SCHEMA fence TO supervisor_a,supervisor_b,lab_observer;
GRANT EXECUTE ON FUNCTION fence.acquire(integer),fence.publish(bigint,text,integer,text) TO supervisor_a,supervisor_b;
GRANT INSERT,SELECT,UPDATE(available) ON fence.requirement TO lab_observer;
COMMIT;
