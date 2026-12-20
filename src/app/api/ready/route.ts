import { learningRecoveryHeld } from "@/lib/recovery-hold";
import { awardsHeld } from "@/lib/award-recovery";
import { activeGeneration } from "@/lib/share-generation";
import { identityBridgeConfigured } from "@/lib/bridge-config";
import { servedCommit } from "@/lib/release";
import { NextResponse } from "next/server";
import { learningDb } from "@/lib/progress";

export const runtime="nodejs";
export const dynamic="force-dynamic";
/**
 * Operational readiness, distinct from /api/health liveness.
 * No secrets or private learner data are returned.
 */
export async function GET(){
  if(learningRecoveryHeld(process.env.ACADEMY_LEARNING_RECOVERY_HOLD)){
    return NextResponse.json(
      {service:"takatak-academy",ready:false,commit:await servedCommit(),learningRecovery:"held"},
      {status:503,headers:{"Cache-Control":"no-store"}}
    );
  }
  const authConfigured=identityBridgeConfigured(process.env);
  let dataReady=false;
  const db=learningDb();
  if(db){
    try {
      const result=await db.query<{progress:string|null;exams:string|null;workbook:string|null;bank:string|null;awards:string|null;tickets:number;lessons:string|null}>(
        "SELECT to_regclass('academy_lesson_progress')::text AS progress, to_regclass('academy_exam_attempt')::text AS exams, to_regclass('academy_activity_submission')::text AS workbook, to_regclass('academy_exam_version')::text AS bank, to_regclass('academy_program_award')::text AS awards, (SELECT COUNT(*)::integer FROM pg_indexes WHERE schemaname=current_schema() AND indexname='academy_exam_attempt_ticket_once_idx') AS tickets, to_regclass('academy_lesson_revision')::text AS lessons"
      );
      if(result.rows[0]?.progress && result.rows[0]?.exams && result.rows[0]?.workbook && result.rows[0]?.bank && result.rows[0]?.awards && result.rows[0]?.tickets===1 && result.rows[0]?.lessons){
        await db.query("SELECT 1 FROM academy_lesson_progress LIMIT 1");
        await db.query("SELECT 1 FROM academy_exam_attempt LIMIT 1");
        await db.query("SELECT 1 FROM academy_activity_submission LIMIT 1");
        await db.query("SELECT 1 FROM academy_exam_version LIMIT 1");
        await db.query("SELECT 1 FROM academy_program_award LIMIT 1");
        await db.query("SELECT 1 FROM academy_lesson_revision LIMIT 1");
        if (process.env.ACADEMY_LABS_ENABLED === "true") {
          await db.query("SELECT revision, reviewer_id, decision, feedback, scores FROM academy_lab_revision LIMIT 0");
          if (process.env.ACADEMY_LAB_SHARING_ENABLED === "true")
            await db.query("SELECT token_hash, expires_at FROM academy_lab_share LIMIT 0");
        }
        dataReady=true;
      }
    } catch { dataReady=false; }
  }
  const requested = process.env.ACADEMY_LAB_SHARING_ENABLED === "true";
  const sharingConfigured = Boolean(activeGeneration(process.env));
  const held=awardsHeld(process.env.ACADEMY_AWARD_RECOVERY_HOLD);
  const ready=!held && authConfigured && dataReady && (!requested || sharingConfigured);
  return NextResponse.json(
    {service:"takatak-academy",ready,commit:await servedCommit(),identityBridge:authConfigured?"configured":"not_configured",
      awardRecovery:held?"held":"open",
      portfolioSharing:!requested?"disabled":sharingConfigured?"configured":"not_configured",
      learningStorage:dataReady?"ready":"not_ready",billingAuthority:"TAKATAK-V1"},
    {status:ready?200:503,headers:{"Cache-Control":"no-store"}}
  );
}
