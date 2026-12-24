import test from "node:test";
import assert from "node:assert/strict";
import { createHash, randomUUID } from "node:crypto";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { tables } from "../scripts/reconcile-recovery.mjs";
import {
  decisionKey as key, receipt, createJournal, readJournal, checkpoint,
  requirement, assessJournal, requestReopen
} from "../scripts/recovery-journal.mjs";

const run="a".repeat(32);
const plan=[
  ["publish","v1","course"],["consume","attempt"],["share","project"],
  ["issue","award"],["save","first"],["publish","v2","course"],
  ["withdraw","project"],["revoke","award"],["erase","first"],["save","second"]
];
const fixture=(count=plan.length)=>{
  const events=plan.slice(0,count).map(([kind,k,scope],i)=>receipt(run,i+1,kind,key(k),scope?key(scope):null));
  const data=Object.fromEntries(tables.map(name=>[name,[]]));
  const row=(name,state)=>({key:key(name),value:key("test",name),state});
  data.exam_version=[row("v1","retired"),row("v2","published")];
  data.exam_attempt=[row("attempt","spent")];
  data.program_award=[row("award","revoked")];
  if(count===10) data.activity_submission=[row("second","row")];
  const reference={run,cluster:"1",schema:key("schema"),sequence:{last:"7",called:true},data};
  const pin=createHash("sha256").update(JSON.stringify(reference)).digest("hex");
  const anchor=checkpoint(run,events,pin);
  return {events,reference,left:structuredClone({...reference,cluster:"2"}),
    right:structuredClone({...reference,cluster:"3"}),anchor,required:requirement(anchor)};
};
function blocked(context,reason) {
  const result=assessJournal(context);
  assert.equal(result.status,"BLOCKED");
  if(reason)assert.equal(result.reason,reason);
  assert.equal(result.reopen,false);
  assert.equal(result.hold,true);
  return result;
}

test("matching state still holds ingress",()=>{
  assert.deepEqual(assessJournal(fixture()),{status:"SYNTHETIC_MATCH",through:10,hold:true,reopen:false});
});
test("a consistent older cutoff cannot replace the current requirement",()=>{
  const older=fixture(9);
  assert.equal(assessJournal(older).status,"SYNTHETIC_MATCH");
  blocked({...older,required:fixture().required},"CUTOFF_MISMATCH");
});
test("missing or substituted external pin blocks",()=>{
  const c=fixture();
  for(const required of [null,{}, {...c.required,pin:key("other")}]){
    blocked({...c,required},"CUTOFF_MISMATCH");
  }
});
for(const [kind,edit,reason] of [
  ["leading gap",e=>e.shift(),"INTERVAL"],
  ["middle gap",e=>e.splice(2,4),"INTERVAL"],
  ["trailing gap",e=>e.pop(),"INTERVAL"],
  ["withdrawal absent",e=>e.splice(6,1),"INTERVAL"],
  ["revocation absent",e=>e.splice(7,1),"INTERVAL"],
  ["erasure absent",e=>e.splice(8,1),"INTERVAL"],
  ["same receipt twice",e=>e.push(e[1]),"DUPLICATE_RECEIPT"],
  ["reused spend",e=>e.push({...e[1],seq:11,id:randomUUID()}),"CONTRADICTORY_DECISION"],
  ["reissued revoked award",e=>e.push({...e[3],seq:11,id:randomUUID()}),"CONTRADICTORY_DECISION"],
  ["double erasure",e=>e.push({...e[8],seq:11,id:randomUUID()}),"CONTRADICTORY_DECISION"],
  ["replacement at same count",e=>{e[9]={...e[9],key:key("different")};},"RECEIPT_MISMATCH"],
  ["wrong run",e=>{e[0]={...e[0],run:"b".repeat(32)};},"OTHER_RUN"],
  ["unknown event",e=>{e[2]={...e[2],kind:"reopen"};},"INVALID_EVIDENCE"],
]){
  test("refuses "+kind,()=>{const c=fixture(); edit(c.events); blocked(c,reason);});
}
test("matching peers that resurrect erased data fail",()=>{
  const c=fixture();
  for(const db of [c.left,c.right])db.data.activity_submission[0].key=key("first");
  const r=blocked(c,"DECISION_DRIFT");
  assert.equal(r.agree,true);
  assert.deepEqual(r.mismatches,["activity_submission"]);
});
test("a current pin cannot bless a reference that contradicts the event log",()=>{
  const c=fixture();
  c.reference.data.program_award[0].state="active";
  const pin=createHash("sha256").update(JSON.stringify(c.reference)).digest("hex");
  const anchor=checkpoint(run,c.events,pin);
  blocked({...c,anchor,required:requirement(anchor)},"REFERENCE_DISAGREES_WITH_JOURNAL");
});
test("reference content changed without repinning",()=>{
  const c=fixture(); c.reference.data.program_award[0].state="active";blocked(c,"STALE_REFERENCE");
});
test("unwatched table or row content drift still fails",()=>{
  const c=fixture();
  c.left.data.lesson_progress=[{key:key("progress"),state:"row",value:key("changed")}];
  blocked(c,"OTHER_DRIFT");
  c.left.data.lesson_progress=[];
  c.right.data.activity_submission[0].value=key("changed");
  blocked(c,"OTHER_DRIFT");
});
test("distinct copies are required",()=>{
  const c=fixture();blocked({...c,left:c.right},"CLUSTER_REUSED");
});
test("missing metadata, rows or state cannot match",()=>{
  for(const c of [null,undefined,{}, {...fixture(),reference:null}])blocked(c);
  const c=fixture();delete c.right.sequence.called;blocked(c);
});
test("one exclusive append writer with no reopening or overwrite",()=>{
  const path=join(mkdtempSync(join(tmpdir(),"academy-journal-")),"events");
  const c=fixture(),writer=createJournal(path,run);
  c.events.forEach(e=>writer.append(e));
  writer.close();
  assert.throws(()=>writer.append(c.events[0]));
  assert.throws(()=>createJournal(path,run));
  assert.deepEqual(readJournal(path),c.events);
  assert.equal(requestReopen(path,c).reopen,false);
  const raw=readFileSync(path,"utf8");
  for(const broken of [raw.slice(0,-1),raw+"{",raw.replace('{"run"', '{"run":"extra","run"'),""]){
    const file=path+randomUUID();writeFileSync(file,broken,{flag:"wx"});
    assert.deepEqual(requestReopen(file,c),{status:"BLOCKED",reason:"UNREADABLE_JOURNAL",hold:true,reopen:false});
  }
});
test("a gap closes the writer, even when the next call would be valid",()=>{
  const path=join(mkdtempSync(join(tmpdir(),"academy-journal-")),"events");
  const writer=createJournal(path,run),c=fixture();
  assert.throws(()=>writer.append(c.events[1]));
  assert.throws(()=>writer.append(c.events[0]));
  assert.equal(requestReopen(path,c).reopen,false);
});
test("raw extra fields and out-of-order checkpoint inputs are refused",()=>{
  const c=fixture();
  assert.throws(()=>checkpoint(run,[{...c.events[0],text:"private"}],c.anchor.referencePin));
  assert.throws(()=>checkpoint(run,c.events.slice(1),c.anchor.referencePin));
  assert.throws(()=>key("Do not save raw workbook answers."));
});
