-- Fictional rows only, never a production export.
BEGIN;
INSERT INTO academy_lesson_progress(master_identity_id,course_slug,lesson_slug)
VALUES('synthetic-learner-a','seo-aeo','lesson-1'),('synthetic-learner-b','seo-aeo','lesson-1');
INSERT INTO academy_activity_submission(master_identity_id,course_slug,lesson_slug,response_text)
VALUES('synthetic-learner-a','seo-aeo','lesson-1','Exercice fictif — café'),('synthetic-learner-b','seo-aeo','lesson-1','Independent synthetic exercise');
INSERT INTO academy_exam_attempt(master_identity_id,course_slug,correct_answers,question_count,points,passed,assessment_source,assessment_version,ticket_nonce)
VALUES('synthetic-learner-a','seo-aeo',5,5,100,true,'private_reviewed',1,'00000000-0000-4000-8000-000000000001'),
('synthetic-learner-b','seo-aeo',3,5,60,false,'public_practice',NULL,NULL);
INSERT INTO academy_exam_version(course_slug,version,status,questions,created_by,reviewed_by,published_at)
VALUES('seo-aeo',1,'published',(SELECT jsonb_agg(jsonb_build_object('id',i,'prompt','Fictional prompt '||i)) FROM generate_series(1,10) i),'synthetic-editor','synthetic-reviewer',now());
INSERT INTO academy_program_award(award_id,master_identity_id,program_slug,course_slugs,points_earned,status,revoked_at,revoked_by,revocation_reason)
VALUES('00000000-0000-4000-8000-000000000002','synthetic-learner-a','digital-business','["seo-aeo"]',100,'revoked',now(),'synthetic-admin','Fictional correction');
INSERT INTO academy_lesson_revision(course_slug,lesson_slug,revision,status,title,paragraphs,activity,created_by,reviewed_by,published_at)
VALUES('seo-aeo','lesson-1',1,'published','Synthetic published lesson','["Fictional paragraph one.","Fictional paragraph two."]','Write a fictional practice activity.','synthetic-editor','synthetic-reviewer',now());
\if :orgs
INSERT INTO academy_organization(organization_id,master_organization_ref,display_name,kind,status)
VALUES('00000000-0000-4000-8000-000000000003','synthetic-org','Fictional training org','nonprofit','approved');
INSERT INTO academy_org_membership(organization_id,master_identity_id,role,status)
VALUES('00000000-0000-4000-8000-000000000003','synthetic-learner-a','learner','active');
INSERT INTO academy_org_program_seat(organization_id,master_identity_id,program_slug,status)
VALUES('00000000-0000-4000-8000-000000000003','synthetic-learner-a','digital-business','reserved');
\endif
\if :labs
INSERT INTO academy_lab_revision(id,learner_id,lab_slug,revision,submission,reviewer_id,decision,feedback,scores)
VALUES('00000000-0000-4000-8000-000000000004','synthetic-learner-a','local-profile-audit',1,'Fictional lab response','synthetic-reviewer','accepted','Fictional feedback',ARRAY[2,2,2]::smallint[]);
INSERT INTO academy_lab_share(revision_id,token_hash,expires_at)
VALUES('00000000-0000-4000-8000-000000000004','synthetic-not-a-real-token-hash',now()-interval '1 day');
\endif
COMMIT;
