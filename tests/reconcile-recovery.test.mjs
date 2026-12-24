import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { differences, tables } from "../scripts/reconcile-recovery.mjs";

const fixture = overrides => ({...Object.fromEntries(tables.map(t=>[t,[]])), ...overrides});
const row = (state="row", k="a", v="b") => ({key:k.repeat(64),value:v.repeat(64),state});
const a = row(), b = row("row","d"), changed = row("row","a","f");
const spent = row("spent"), retired = row("retired"), published = row("published");
const revoked = row("revoked"), active = row("active");
for (const [table,before,after,result] of [
  ["exam_attempt",[spent],[],{consumed_attempt_missing:1}],
  ["exam_attempt",[spent],[row("spent","b")],{consumed_attempt_missing:1,exam_attempt_extra:1}],
  ["exam_attempt",[spent],[row("spent","a","d")],{exam_attempt_changed:1}],
  ["exam_attempt",[row("legacy")],[],{exam_attempt_missing:1}],
  ["exam_version",[retired],[published],{exam_reactivated:1}],
  ["exam_version",[],[published],{unexpected_published_exam:1}],
  ["exam_version",[published],[retired],{exam_version_changed:1}],
  ["lab_share",[],[a,b],{unapproved_sharing_permission:2}],
  ["lab_share",[a],[changed],{sharing_permission_changed:1}],
  ["program_award",[revoked],[active],{award_reactivated:1}],
  ["program_award",[revoked],[],{revocation_missing:1}],
  ["activity_submission",[],[a],{unexpected_workbook_answer:1}],
  ["activity_submission",[a],[changed],{workbook_answer_changed:1}],
  ["activity_submission",[a],[b],{activity_submission_missing:1,unexpected_workbook_answer:1}],
  ["activity_submission",[a,b],[b,a],{}],
  ["lesson_revision",[a],[changed],{lesson_revision_changed:1}],
  ["org_program_seat",[a],[],{org_program_seat_missing:1}],
]) {
  test(table+" "+JSON.stringify(result),()=>{
    assert.deepEqual(differences(fixture({[table]:before}),fixture({[table]:after})),result);
  });
}
test("every table must be explicitly present on both sides",()=>{
  assert.equal(tables.length,11);
  for(const table of tables){
    const broken=fixture();
    delete broken[table];
    assert.throws(()=>differences(broken,fixture()));
    assert.throws(()=>differences(fixture(),broken));
  }
  assert.throws(()=>differences(fixture(),fixture({extra:[]})));
});
test("malformed or repeated row evidence fails closed",()=>{
  for(const bad of [[a,a],[a,changed],[{...a,value:""}],[{...a,key:null}],[spent],null,{}]){
    const invalid=fixture({lab_share:bad});
    assert.throws(()=>differences(invalid,fixture()));
    assert.throws(()=>differences(fixture(),invalid));
  }
});
test("never emit a reason containing a record key or record value",()=>{
  const result=differences(fixture(),fixture({activity_submission:[a],lab_share:[a],exam_attempt:[spent]}));
  assert.deepEqual(result,{unexpected_workbook_answer:1,unapproved_sharing_permission:1,exam_attempt_extra:1});
});
test("CLI refuses absent context or unsupported modes without revealing supplied values",()=>{
  const script=fileURLToPath(new URL("../scripts/reconcile-recovery.mjs",import.meta.url));
  for(const args of [[],["check"],["pin"],["release"],["pin","extra"]]){
    const r=spawnSync(process.execPath,[script,...args],{encoding:"utf8",env:{LAB_READER_PASSWORD:"FICTIONAL_ONLY"}});
    assert.equal(r.status,2);
    assert.equal(r.stderr,"");
    assert.deepEqual(JSON.parse(r.stdout),{status:"INVALID_EVIDENCE",reopen:false});
  }
});
