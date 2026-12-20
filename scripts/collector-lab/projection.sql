-- Disposable lab only. Refuse an unlabeled, remote or unrelated database.
BEGIN;
SET LOCAL academy.lab_run = :'run';
DO $guard$
DECLARE batch text := current_setting('academy.lab_run');
BEGIN
 IF current_database() <> 'inbox' OR current_setting('listen_addresses') <> '127.0.0.1'
 OR inet_server_addr() IS DISTINCT FROM '127.0.0.1'::inet OR current_user <> 'labadmin'
 OR batch !~ '^[a-f0-9]{32}$' OR
 (SELECT shobj_description(oid,'pg_database') FROM pg_database WHERE datname=current_database())
 IS DISTINCT FROM 'synthetic-sink-' || batch THEN
  RAISE EXCEPTION 'synthetic lab context required';
 END IF;
END $guard$;
-- Independent lab sink only. Effects has no unique constraint. Its insert
-- drives an observable projection in the same transaction as the receipt.
CREATE TABLE public.decisions(family text,key text,scope text,state text NOT NULL,applications int NOT NULL,PRIMARY KEY(family,key));
GRANT SELECT ON public.decisions TO independent_read;
CREATE FUNCTION public.project_event() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog AS $$
DECLARE family_name text; outcome text;
BEGIN
 CASE NEW.kind
 WHEN 'publish' THEN
  family_name:='exam';outcome:='published';
  UPDATE public.decisions SET state='retired' WHERE family='exam' AND scope=NEW.scope AND state='published';
 WHEN 'consume' THEN family_name:='attempt';outcome:='spent';
 WHEN 'share' THEN family_name:='share';outcome:='active';
 WHEN 'withdraw' THEN family_name:='share';outcome:='withdrawn';
 WHEN 'issue' THEN family_name:='award';outcome:='active';
 WHEN 'revoke' THEN family_name:='award';outcome:='revoked';
 WHEN 'save' THEN family_name:='workbook';outcome:='saved';
 WHEN 'erase' THEN family_name:='workbook';outcome:='erased';
 ELSE RAISE EXCEPTION 'unknown synthetic decision';
 END CASE;
 INSERT INTO public.decisions AS d VALUES(family_name,NEW.key,NEW.scope,outcome,1)
 ON CONFLICT(family,key) DO UPDATE SET state=EXCLUDED.state,applications=d.applications+1;
 RETURN NULL;
END $$;
REVOKE ALL ON FUNCTION public.project_event() FROM PUBLIC;
CREATE TRIGGER apply_decision AFTER INSERT ON public.effects FOR EACH ROW EXECUTE FUNCTION public.project_event();
COMMIT;
