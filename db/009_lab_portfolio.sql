-- Optional Academy feature. Independent of 008. Apply after a verified backup and approval.
CREATE TABLE IF NOT EXISTS academy_lab_revision (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  learner_id text NOT NULL,
  lab_slug text NOT NULL,
  revision integer NOT NULL CHECK (revision BETWEEN 1 AND 100),
  submission text NOT NULL CHECK (length(trim(submission)) BETWEEN 1 AND 4000),
  created_at timestamptz NOT NULL DEFAULT now(),
  reviewer_id text CHECK (reviewer_id <> learner_id AND length(reviewer_id) BETWEEN 1 AND 150),
  decision text,
  feedback text,
  scores smallint[],
  UNIQUE (learner_id, lab_slug, revision),
  CONSTRAINT academy_lab_review_policy CHECK (
    (decision IS NULL AND feedback IS NULL AND scores IS NULL)
    OR (reviewer_id IS NOT NULL AND decision IS NOT NULL AND decision IN ('accepted','revise')
      AND feedback IS NOT NULL AND length(trim(feedback)) BETWEEN 1 AND 2000
      AND scores IS NOT NULL AND cardinality(scores) = 3 AND array_position(scores, NULL) IS NULL
      AND 0 <= ALL(scores) AND 2 >= ALL(scores))
  )
);
CREATE INDEX IF NOT EXISTS academy_lab_reviewer_idx ON academy_lab_revision (reviewer_id) WHERE reviewer_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS academy_lab_share (
  revision_id uuid PRIMARY KEY REFERENCES academy_lab_revision(id) ON DELETE CASCADE,
  token_hash text NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL
);
