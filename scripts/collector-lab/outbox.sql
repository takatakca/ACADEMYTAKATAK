-- Disposable lab only. Refuse an unlabeled, remote or unrelated database.
BEGIN;
SET LOCAL academy.lab_run = :'run';
DO $guard$
DECLARE batch text := current_setting('academy.lab_run');
BEGIN
 IF current_database() <> 'assess' OR current_setting('listen_addresses') <> '127.0.0.1'
 OR inet_server_addr() IS DISTINCT FROM '127.0.0.1'::inet OR current_user <> 'labadmin'
 OR batch !~ '^[a-f0-9]{32}$' OR
 (SELECT shobj_description(oid,'pg_database') FROM pg_database WHERE datname=current_database())
 IS DISTINCT FROM 'synthetic-source-' || batch THEN
  RAISE EXCEPTION 'synthetic lab context required';
 END IF;
END $guard$;
-- Injected only by the disposable lab fixture on a fresh synthetic cluster.
-- A transactional counter is rolled back with the mutation, unlike a sequence.
CREATE SCHEMA synthetic;
CREATE TABLE synthetic.head(run text PRIMARY KEY, n int NOT NULL);
INSERT INTO synthetic.head VALUES (:'run',0);
CREATE TABLE synthetic.outbox(run text NOT NULL,seq int PRIMARY KEY,kind text NOT NULL,key text NOT NULL,scope text);
GRANT USAGE ON SCHEMA synthetic TO delivery_source, independent_read;
GRANT SELECT ON synthetic.outbox TO delivery_source, independent_read;

CREATE FUNCTION synthetic.capture() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog AS $$
DECLARE k text; subject jsonb; group_key jsonb; pos int; batch text;
BEGIN
 CASE TG_TABLE_NAME
 WHEN 'academy_exam_version' THEN
  IF NEW.status <> 'published' OR OLD.status='published' THEN RETURN NULL; END IF;
  k:='publish';subject:=jsonb_build_array(NEW.course_slug,NEW.version);group_key:=jsonb_build_array(NEW.course_slug);
 WHEN 'academy_exam_attempt' THEN
  k:='consume';subject:=jsonb_build_array(NEW.ticket_nonce,NULL);
 WHEN 'academy_program_award' THEN
  IF TG_OP='INSERT' THEN k:='issue';
  ELSIF NEW.status='revoked' AND OLD.status='active' THEN k:='revoke';
  ELSE RETURN NULL; END IF;
  subject:=jsonb_build_array(NEW.award_id);
 WHEN 'academy_lab_share' THEN
  IF TG_OP='DELETE' THEN k:='withdraw';subject:=jsonb_build_array(OLD.revision_id);
  ELSE k:='share';subject:=jsonb_build_array(NEW.revision_id);END IF;
 WHEN 'academy_activity_submission' THEN
  IF TG_OP='DELETE' THEN k:='erase';subject:=jsonb_build_array(OLD.master_identity_id,OLD.course_slug,OLD.lesson_slug);
  ELSE k:='save';subject:=jsonb_build_array(NEW.master_identity_id,NEW.course_slug,NEW.lesson_slug);END IF;
 ELSE RAISE EXCEPTION 'unexpected lab table';
 END CASE;
 UPDATE synthetic.head SET n=n+1 RETURNING n,run INTO STRICT pos,batch;
 INSERT INTO synthetic.outbox VALUES(batch,pos,k,encode(sha256(convert_to(subject::text,'UTF8')),'hex'),
   encode(sha256(convert_to(group_key::text,'UTF8')),'hex'));
 RETURN NULL;
END $$;
REVOKE ALL ON FUNCTION synthetic.capture() FROM PUBLIC;
CREATE TRIGGER synthetic_capture AFTER UPDATE ON public.academy_exam_version FOR EACH ROW EXECUTE FUNCTION synthetic.capture();
CREATE TRIGGER synthetic_capture AFTER INSERT ON public.academy_exam_attempt FOR EACH ROW EXECUTE FUNCTION synthetic.capture();
CREATE TRIGGER synthetic_capture AFTER INSERT OR UPDATE ON public.academy_program_award FOR EACH ROW EXECUTE FUNCTION synthetic.capture();
CREATE TRIGGER synthetic_capture AFTER INSERT OR UPDATE OR DELETE ON public.academy_lab_share FOR EACH ROW EXECUTE FUNCTION synthetic.capture();
CREATE TRIGGER synthetic_capture AFTER INSERT OR UPDATE OR DELETE ON public.academy_activity_submission FOR EACH ROW EXECUTE FUNCTION synthetic.capture();
COMMIT;
