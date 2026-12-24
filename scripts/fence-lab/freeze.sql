-- Lab only. Cross the barrier in a READ COMMITTED transaction and then
-- read the outbox in a NEW statement. A snapshot taken before waiting is stale.
BEGIN;
SET LOCAL academy.lab_run = :'run';
DO $guard$
BEGIN
 IF current_database()<>'assess' OR current_user<>'labadmin'
 OR current_setting('listen_addresses')<>'127.0.0.1'
 OR inet_server_addr() IS DISTINCT FROM '127.0.0.1'::inet
 OR current_setting('academy.lab_run') !~ '^[0-9a-f]{32}$'
 OR (SELECT shobj_description(oid,'pg_database') FROM pg_database WHERE datname=current_database())
 IS DISTINCT FROM 'synthetic-source-'||current_setting('academy.lab_run')
 THEN RAISE EXCEPTION 'disposable source only'; END IF;
END $guard$;
CREATE TABLE synthetic.gate(singleton boolean PRIMARY KEY CHECK(singleton),frozen boolean NOT NULL);
INSERT INTO synthetic.gate VALUES(true,false);
CREATE FUNCTION synthetic.admit() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog AS $$
DECLARE held boolean;
BEGIN
 SELECT frozen INTO STRICT held FROM synthetic.gate FOR SHARE;
 IF held THEN RAISE EXCEPTION 'recovery freeze'; END IF;
 RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION synthetic.admit() FROM PUBLIC;
-- synthetic.capture updates the same transactional head for every monitored decision.
CREATE TRIGGER gate_writes BEFORE UPDATE ON synthetic.head
 FOR EACH ROW EXECUTE FUNCTION synthetic.admit();
COMMIT;
