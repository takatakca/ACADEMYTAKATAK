-- Post-restore invariants in restored synthetic database only. Roll back all test writes.
BEGIN;
DO $$
DECLARE new_id bigint;
        rejected_constraint text;
BEGIN
  IF (SELECT count(*) FROM academy_lesson_progress) <> 2
     OR (SELECT count(*) FROM academy_activity_submission) <> 2
     OR (SELECT count(*) FROM academy_exam_attempt) <> 2
     OR (SELECT count(*) FROM academy_exam_version) <> 1
     OR (SELECT count(*) FROM academy_program_award WHERE status='revoked' AND revoked_at IS NOT NULL) <> 1
     OR (SELECT count(*) FROM academy_lesson_revision WHERE status='published') <> 1
  THEN RAISE EXCEPTION 'Restored core fixture missing'; END IF;
  IF (SELECT response_text FROM academy_activity_submission WHERE master_identity_id='synthetic-learner-a') IS DISTINCT FROM 'Exercice fictif — café'
  THEN RAISE EXCEPTION 'UTF-8 workbook mismatch'; END IF;
  INSERT INTO academy_exam_attempt(master_identity_id,course_slug,correct_answers,question_count,points,passed)
  VALUES('synthetic-learner-a','seo-aeo',5,5,100,true) RETURNING id INTO new_id;
  IF new_id <> 3 THEN RAISE EXCEPTION 'Identity sequence did not survive restore'; END IF;
  BEGIN
    INSERT INTO academy_exam_attempt(master_identity_id,course_slug,correct_answers,question_count,points,passed,ticket_nonce)
    VALUES('synthetic-learner-b','seo-aeo',5,5,100,true,'00000000-0000-4000-8000-000000000001');
    RAISE EXCEPTION 'Replayed ticket accepted after restore';
  EXCEPTION WHEN unique_violation THEN
    GET STACKED DIAGNOSTICS rejected_constraint = CONSTRAINT_NAME;
    IF rejected_constraint <> 'academy_exam_attempt_ticket_once_idx' THEN RAISE; END IF;
  END;
  BEGIN
    INSERT INTO academy_exam_version(course_slug,version,status,questions,created_by,reviewed_by,published_at)
    SELECT course_slug,2,'published',questions,created_by,reviewed_by,now() FROM academy_exam_version WHERE course_slug='seo-aeo';
    RAISE EXCEPTION 'Duplicate published exam accepted after restore';
  EXCEPTION WHEN unique_violation THEN NULL;
  END;
  BEGIN
    INSERT INTO academy_lesson_revision(course_slug,lesson_slug,revision,status,title,paragraphs,activity,created_by,reviewed_by,published_at)
    SELECT course_slug,lesson_slug,2,'published',title,paragraphs,activity,created_by,reviewed_by,now() FROM academy_lesson_revision WHERE course_slug='seo-aeo';
    RAISE EXCEPTION 'Duplicate published lesson accepted after restore';
  EXCEPTION WHEN unique_violation THEN NULL;
  END;
  BEGIN
    INSERT INTO academy_activity_submission(master_identity_id,course_slug,lesson_slug,response_text)
    VALUES('synthetic-learner-a','seo-aeo','lesson-1','Duplicate synthetic row');
    RAISE EXCEPTION 'Workbook uniqueness lost';
  EXCEPTION WHEN unique_violation THEN NULL;
  END;
END $$;
\if :orgs
DO $$
BEGIN
  IF (SELECT count(*) FROM academy_org_program_seat WHERE status='reserved') <> 1
  THEN RAISE EXCEPTION 'Missing restored organization seat'; END IF;
  BEGIN
    UPDATE academy_org_program_seat SET status='active';
    RAISE EXCEPTION 'External master grant requirement lost';
  EXCEPTION WHEN check_violation THEN NULL;
  END;
  BEGIN
    INSERT INTO academy_org_program_seat(organization_id,master_identity_id,program_slug,status)
    VALUES('00000000-0000-4000-8000-000000000003','synthetic-absent','digital-business','reserved');
    RAISE EXCEPTION 'Organization membership foreign key lost';
  EXCEPTION WHEN foreign_key_violation THEN NULL;
  END;
END $$;
\else
DO $$ BEGIN
  IF to_regclass('academy_organization') IS NOT NULL OR to_regclass('academy_org_membership') IS NOT NULL OR to_regclass('academy_org_program_seat') IS NOT NULL
  THEN RAISE EXCEPTION 'Optional organization migration unexpectedly present'; END IF;
END $$;
\endif
\if :labs
DO $$
BEGIN
  IF (SELECT count(*) FROM academy_lab_revision WHERE decision='accepted') <> 1
     OR (SELECT count(*) FROM academy_lab_share WHERE expires_at < now()) <> 1
  THEN RAISE EXCEPTION 'Missing restored lab or expired-share state'; END IF;
  DELETE FROM academy_lab_revision WHERE id='00000000-0000-4000-8000-000000000004';
  IF EXISTS(SELECT 1 FROM academy_lab_share) THEN RAISE EXCEPTION 'Share cascade lost'; END IF;
END $$;
\else
DO $$ BEGIN
  IF to_regclass('academy_lab_revision') IS NOT NULL OR to_regclass('academy_lab_share') IS NOT NULL
  THEN RAISE EXCEPTION 'Optional lab migration unexpectedly present'; END IF;
END $$;
\endif
ROLLBACK;
