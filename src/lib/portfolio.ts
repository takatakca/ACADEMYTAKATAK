import "server-only";
import { activeGeneration } from "./share-generation";
import { createHash, randomBytes } from "node:crypto";
import { learningDb } from "./progress";
import type { AcademyIdentity } from "./access";

export type LabRevision = {
  lab_slug: string;
  revision: number;
  submission: string;
  created_at: string;
  decision: "accepted" | "revise" | null;
  feedback: string | null;
  scores: number[] | null;
};

function portfolioDb() {
  const db = learningDb();
  if (!db) throw new Error("portfolio_database_unavailable");
  return db;
}

export function labsEnabled() {
  return process.env.ACADEMY_LABS_ENABLED === "true";
}

export async function readPortfolio(identity: AcademyIdentity) {
  const result = await portfolioDb().query<LabRevision>(
    `SELECT lab_slug, revision, submission, created_at::text, decision, feedback, scores
     FROM academy_lab_revision WHERE learner_id=$1 ORDER BY lab_slug, revision DESC`,
    [identity.sub],
  );
  return result.rows;
}

export async function addRevision(identity: AcademyIdentity, slug: string, previous: number, submission: string, reviewer: string | null) {
  // A stale form or a repeated POST cannot overwrite an existing revision.
  const result = await portfolioDb().query(
    `INSERT INTO academy_lab_revision (learner_id, lab_slug, revision, submission, reviewer_id)
     SELECT $1, $2, $3::int + 1, $4, $5
     WHERE $3::int = (SELECT COALESCE(MAX(revision), 0) FROM academy_lab_revision WHERE learner_id=$1 AND lab_slug=$2)
     ON CONFLICT (learner_id, lab_slug, revision) DO NOTHING`,
    [identity.sub, slug, previous, submission.trim(), reviewer],
  );
  return result.rowCount === 1;
}

export async function assignedReviews(identity: AcademyIdentity) {
  const result = await portfolioDb().query<LabRevision & {id: string}>(
    `SELECT id, lab_slug, revision, submission, created_at::text, decision, feedback, scores
     FROM academy_lab_revision WHERE reviewer_id=$1 AND decision IS NULL ORDER BY created_at`,
    [identity.sub],
  );
  return result.rows;
}

export async function gradeRevision(identity: AcademyIdentity, id: string, decision: string, feedback: string, scores: number[]) {
  const result = await portfolioDb().query(
    `UPDATE academy_lab_revision SET decision=$3, feedback=$4, scores=$5
     WHERE id=$1 AND reviewer_id=$2 AND learner_id<>$2 AND decision IS NULL`,
    [id, identity.sub, decision, feedback, scores],
  );
  return result.rowCount === 1;
}

export function sharingGeneration() {
  return activeGeneration(process.env);
}

export async function issueShare(identity: AcademyIdentity, lab: string, revision: number, consentGeneration: string) {
  const generation = sharingGeneration();
  if (!generation || generation !== consentGeneration) return null;
  const token = randomBytes(32).toString("base64url");
  const result = await portfolioDb().query(
    `INSERT INTO academy_lab_share (revision_id, token_hash, expires_at)
     SELECT id, $4, now() + interval '7 days' FROM academy_lab_revision
     WHERE learner_id=$1 AND lab_slug=$2 AND revision=$3 AND decision='accepted'
     ON CONFLICT (revision_id) DO UPDATE SET token_hash=EXCLUDED.token_hash, expires_at=EXCLUDED.expires_at`,
    [identity.sub, lab, revision, hashToken(token, generation)],
  );
  return result.rowCount === 1 ? token : null;
}

export async function revokeShare(identity: AcademyIdentity, lab: string, revision: number) {
  await portfolioDb().query(
    `DELETE FROM academy_lab_share s USING academy_lab_revision r
     WHERE r.id=s.revision_id AND r.learner_id=$1 AND r.lab_slug=$2 AND r.revision=$3`,
    [identity.sub, lab, revision],
  );
}

// Bind the lookup to server configuration outside the restored database.
// No legacy fallback. An older reader cannot resolve a newly issued link.
const hashToken = (token: string, generation: string) =>
  createHash("sha256").update("academy-share-v2:" + generation + ":" + token).digest("hex");
export async function readSharedRevision(token: string) {
  const generation = sharingGeneration();
  if (!generation || !/^[a-zA-Z0-9_-]{43}$/.test(token)) return null;
  const result = await portfolioDb().query<{lab_slug: string; submission: string}>(
    `SELECT r.lab_slug, r.submission FROM academy_lab_share s JOIN academy_lab_revision r ON r.id=s.revision_id
     WHERE s.token_hash=$1 AND s.expires_at>now() AND r.decision='accepted'`, [hashToken(token, generation)],
  );
  return result.rows[0] ?? null;
}
