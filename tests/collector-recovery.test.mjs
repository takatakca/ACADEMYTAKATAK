import test from "node:test";
import assert from "node:assert/strict";
import {audit,plan,validate,projectionMatches} from "../scripts/collector-lab/protocol.mjs";
import {decisionKey as key} from "../scripts/recovery-journal.mjs";
const run="9".repeat(32);
const decisions=[
  ["publish","first"],["consume","a"],["issue","b"],["save","c"],["share","d"],
  ["publish","next"],["revoke","b"],["withdraw","d"],["erase","c"]
].map(([kind,k],i)=>({run,seq:i+1,kind,key:key(k),scope:kind==="publish"?key("course"):null}));
const full=()=>({run,expected:structuredClone(decisions),source:structuredClone(decisions),
  stored:structuredClone(decisions),effects:structuredClone(decisions),ack:9,confirmed:9});
const projection=[
  ["exam","first","retired",1],["exam","next","published",1],["attempt","a","spent",1],
  ["award","b","revoked",2],["workbook","c","erased",2],["share","d","withdrawn",2]
].map(([family,k,state,applications])=>({family,key:key(k),scope:family==="exam"?key("course"):null,state,applications}));
test("all durable prefixes resume at the first missing decision",()=>{
  for(let n=0;n<=decisions.length;n++){
    const stored=decisions.slice(0,n);
    const replay=decisions.flatMap(e=>[e,e]);
    assert.deepEqual(plan(run,decisions,replay,stored),decisions.slice(n));
    assert.deepEqual(plan(run,decisions,[...decisions,...decisions],stored),decisions.slice(n));
  }
});
test("every omitted delivery and truncated prefix fails before any write",()=>{
  for(let i=0;i<decisions.length;i++){
    const incoming=decisions.filter((_,index)=>index!==i);
    assert.throws(()=>plan(run,decisions,incoming,decisions),/DELIVERY_GAP|TRUNCATED/);
  }
});
test("duplicate with different subject conflicts even at a durable offset",()=>{
  const incoming=[...decisions,{...decisions[1],key:key("other")}];
  assert.throws(()=>plan(run,decisions,incoming,decisions),/DELIVERY_CONFLICT/);
});
test("same number different content in the sink is rejected",()=>{
  const stored=structuredClone(decisions);stored[1].key=key("different");
  assert.throws(()=>plan(run,decisions,decisions,stored),/STORED_CONFLICT/);
});
test("gaps, non-integral positions, run mixing and unrecognized decisions fail",()=>{
  for(const change of [{run:"b".repeat(32)},{seq:0},{seq:1.2},{seq:"1"},{key:null},
    {kind:"reopen"},{answer:"raw"},{scope:null}]){
    assert.throws(()=>validate([{...decisions[0],...change}],run));
  }
});
test("duplicate nonces and contradictory withdrawals fail under fresh offsets",()=>{
  for(const i of [0,1,2,6,7,8]){
    assert.throws(()=>validate([...decisions,{...decisions[i],seq:10}],run),/REPEATED_DECISION|CONTRADICTION/);
  }
});
test("exact history never authorizes opening",()=>{
  assert.deepEqual(audit(full()),{status:"SYNTHETIC_MATCH",through:9,hold:true,reopen:false});
});
for(const [name,change,reason] of [
  ["post-commit pre-poll",x=>{x.stored=[];x.effects=[];},"COLLECTOR_INCOMPLETE"],
  ["captured before durable",x=>{x.stored.pop();x.effects.pop();},"COLLECTOR_INCOMPLETE"],
  ["durable before ack",x=>x.ack--,"ACK_INCOMPLETE"],
  ["ack before checkpoint",x=>x.confirmed--,"CHECKPOINT_INCOMPLETE"],
  ["checkpoint ahead of witness",x=>x.confirmed++,"CHECKPOINT_INCOMPLETE"],
  ["witness without final commit",x=>x.expected.pop(),"SOURCE_INCOMPLETE"],
  ["two equal stale copies",x=>{x.source.pop();x.stored.pop();x.effects.pop();x.ack--;x.confirmed--;},"SOURCE_INCOMPLETE"],
  ["matching sequence but wrong subject",x=>x.stored[1].key=key("other"),"COLLECTOR_INCOMPLETE"],
  ["missing effect",x=>x.effects.pop(),"EFFECT_MISMATCH"],
  ["duplicate application",x=>x.effects.push(x.effects.at(-1)),"GAP"],
  ["hidden interval",x=>x.expected.splice(1,2),"GAP"],
  ["missing audit stream",x=>x.expected=null,"INVALID"],
  ["empty evidence",x=>{x.source=[];x.expected=[];x.stored=[];x.effects=[];},"SOURCE_INCOMPLETE"],
]){
  test("blocks "+name,()=>{
    const c=full();change(c);
    assert.deepEqual(audit(c),{hold:true,reopen:false,status:"BLOCKED",reason});
  });
}
test("independent materialized decisions agree regardless of row order",()=>{
  assert.equal(projectionMatches(decisions,[...projection].reverse()),true);
});
test("a duplicate update is visible even if its state did not change",()=>{
  for(let i=0;i<projection.length;i++){
    const records=structuredClone(projection);records[i].applications++;
    assert.equal(projectionMatches(decisions,records),false);
  }
});
test("revived awards, sharing, exams and workbook entries fail",()=>{
  for(const i of [0,3,4,5]){
    const records=structuredClone(projection);records[i].state="active";
    assert.equal(projectionMatches(decisions,records),false);
  }
});
test("a repeated subject cannot stand in for an omitted subject",()=>{
  assert.equal(projectionMatches(decisions,[projection[0],...projection.slice(0,-1)]),false);
});
