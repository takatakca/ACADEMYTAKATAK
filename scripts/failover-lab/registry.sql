-- Lab-only independent publication sink. A row lock orders all handovers
-- against publications, including packets that arrive after a partition heals.
BEGIN;
SET LOCAL academy.lab_run = :'run';
DO $$
BEGIN
 IF current_database()<>'registry' OR current_user<>'labadmin' OR
 current_setting('listen_addresses')<>'127.0.0.1' OR inet_server_addr() IS DISTINCT FROM '127.0.0.1'::inet OR
 current_setting('academy.lab_run') !~ '^[a-f0-9]{32}$' OR
 (SELECT shobj_description(oid,'pg_database') FROM pg_database WHERE datname=current_database())
 IS DISTINCT FROM 'synthetic-registry-'||current_setting('academy.lab_run')
 THEN RAISE EXCEPTION 'synthetic registry required'; END IF;
END $$;
CREATE SCHEMA custody;
CREATE TABLE custody.active(
 id boolean PRIMARY KEY DEFAULT true CHECK(id),run text NOT NULL,generation int NOT NULL,
 leader name NOT NULL,cluster text NOT NULL,epoch int NOT NULL,through int NOT NULL,digest text NOT NULL,
 available boolean NOT NULL DEFAULT true
);
-- Binding the sink to the original database also rejects direct writes to
-- a logical restore before any client-side signature check.
CREATE TABLE custody.binding AS SELECT system_identifier AS systemid,oid AS dbid
 FROM pg_catalog.pg_control_system(),pg_catalog.pg_database WHERE datname=current_database();
CREATE TABLE custody.receipts(run text,through int,digest text NOT NULL,leader name NOT NULL,
 generation int NOT NULL,PRIMARY KEY(run,through));
CREATE TABLE custody.effects(run text,through int,digest text NOT NULL);
CREATE FUNCTION custody.accept(batch text,gen int,member text,ticket int,pos int,hash text)
 RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog AS $$
DECLARE a custody.active%ROWTYPE; previous custody.receipts%ROWTYPE;
BEGIN
 IF NOT EXISTS(SELECT 1 FROM custody.binding b, pg_control_system() c, pg_database d
  WHERE d.datname=current_database() AND d.oid=b.dbid AND b.systemid=c.system_identifier)
 THEN RETURN 'UNBOUND_RESTORE'; END IF;
 SELECT * INTO a FROM custody.active FOR UPDATE;
 IF NOT FOUND OR NOT a.available THEN RETURN 'NO_CUSTODY'; END IF;
 IF a.run IS DISTINCT FROM batch OR a.generation IS DISTINCT FROM gen THEN RETURN 'STALE_GENERATION'; END IF;
 IF a.leader IS DISTINCT FROM session_user OR a.cluster IS DISTINCT FROM member OR a.epoch IS DISTINCT FROM ticket
 THEN RETURN 'WRONG_OWNER'; END IF;
 IF a.through IS DISTINCT FROM pos OR a.digest IS DISTINCT FROM hash THEN RETURN 'CONFLICTING_HISTORY'; END IF;
 SELECT * INTO previous FROM custody.receipts WHERE run=batch AND through=pos;
 IF FOUND THEN
  IF previous.digest IS DISTINCT FROM hash THEN RETURN 'RECEIPT_CONFLICT'; END IF;
  RETURN 'DUPLICATE';
 END IF;
 INSERT INTO custody.receipts VALUES(batch,pos,hash,session_user,gen);
 INSERT INTO custody.effects VALUES(batch,pos,hash);
 RETURN 'RECORDED';
END $$;
REVOKE ALL ON FUNCTION custody.accept(text,int,text,int,int,text) FROM PUBLIC;
GRANT USAGE ON SCHEMA custody TO node_a,node_b;
GRANT EXECUTE ON FUNCTION custody.accept(text,int,text,int,int,text) TO node_a,node_b;
COMMIT;
