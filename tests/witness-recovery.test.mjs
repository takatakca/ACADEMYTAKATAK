import test from "node:test";
import assert from "node:assert/strict";
import {generateKeyPairSync} from "node:crypto";
import {checkSeal,summary,seal,reconcile} from "../scripts/witness-lab/cutoff.mjs";
import {decisionKey} from "../scripts/recovery-journal.mjs";
const {publicKey,privateKey}=generateKeyPairSync("ed25519");
const run="a".repeat(32);
const events=["issue","revoke"].map((kind,i)=>({run,seq:i+1,kind,key:decisionKey("award"),scope:null}));
const prefix=events.slice(0,1);
const signed=seal(run,events,privateKey),current=summary(run,events);
const historical=seal(run,prefix,privateKey);
function state(n=2){
  const copy=()=>structuredClone(events.slice(0,n));
  return {run,source:copy(),stored:copy(),effects:copy(),expected:copy(),ack:n,confirmed:n,
    decisions:[{key:events[0].key,family:"award",state:n===2?"revoked":"active",scope:null,applications:n}]};
}
function refused(data,reason,proof=signed,latest=current,pk=publicKey){
  const x=reconcile(data,proof,latest,pk);
  assert.deepEqual(x,{status:"BLOCKED",hold:true,reopen:false,reason});
}
test("verified decisions retain the hold",()=>{
  assert.deepEqual(reconcile(state(),signed,current,publicKey),{status:"SYNTHETIC_MATCH",through:2,hold:true,reopen:false});
});
test("authentic historical cutoff is rejected against the independently required position",()=>{
  assert.equal(checkSeal(run,historical,summary(run,prefix),publicKey),null);
  refused(state(1),"CUTOFF_STALE",historical);
});
test("a valid earlier checkpoint cannot hide a subsequent application commit",()=>{
  const s=state(1);s.source=events;
  refused(s,"SOURCE_AHEAD",historical,summary(run,prefix));
});
for(const [label,token,reason] of [
  ["absent",null,"CUTOFF_MISSING"],
  ["truncated",{},"CUTOFF_INVALID"],
  ["malformed",{...signed,signature:"-"},"CUTOFF_INVALID"],
  ["foreign run",{...signed,run:"c".repeat(32)},"CUTOFF_INVALID"],
  ["edited position",{...signed,through:1},"CUTOFF_INVALID"],
  ["nonintegral",{...signed,through:1.2},"CUTOFF_INVALID"],
  ["additional field",{...signed,open:true},"CUTOFF_INVALID"],
  ["replaced fingerprint",{...signed,digest:"0".repeat(64)},"CUTOFF_INVALID"]
])test("fail closed for "+label+" cutoff",()=>refused(state(),reason,token));
test("missing external authority",()=>refused(state(),"AUTHORITY_UNAVAILABLE",signed,null));
test("key unavailable",()=>refused(state(),"CUTOFF_INVALID",signed,current,null));
test("unexpected signer",()=>refused(state(),"CUTOFF_INVALID",signed,current,generateKeyPairSync("ed25519").publicKey));
test("current number but independently required history differs",()=>{
  refused(state(),"CUTOFF_STALE",signed,{...current,digest:"e".repeat(64)});
});
test("all three databases agree on an obsolete decision",()=>refused(state(1),"SOURCE_INCOMPLETE"));
for(const [field,domain] of [["source","SOURCE"],["expected","WITNESS"],["stored","COLLECTOR"],["effects","EFFECTS"]]){
  test("missing final "+field,()=>{
    const data=state();data[field].pop();refused(data,domain+"_INCOMPLETE");
  });
  test("same count but different "+field,()=>{
    const data=state();for(const e of data[field])e.key=decisionKey("other");
    refused(data,domain+"_DIVERGED");
  });
}
test("a matching witness without acknowledgement remains blocked",()=>refused({...state(),ack:1,confirmed:1},"ACK_INCOMPLETE"));
test("a matching witness without confirmation remains blocked",()=>refused({...state(),confirmed:1},"CHECKPOINT_INCOMPLETE"));
test("a receipt replayed twice is independently visible",()=>{
  const data=state();data.decisions[0].applications++;
  refused(data,"APPLICATION_MISMATCH");
});
test("missing effect of revocation is visible",()=>{
  const data=state();data.decisions[0].state="active";refused(data,"APPLICATION_MISMATCH");
});
test("duplicate and contradictory receipts cannot be sealed as a valid stream",()=>{
  assert.throws(()=>seal(run,[...events,events[1]],privateKey));
  assert.throws(()=>seal(run,[...events,{...events[1],seq:3}],privateKey));
  assert.throws(()=>seal(run,[events[1]],privateKey));
  assert.throws(()=>seal(run,[],privateKey));
});
test("a malformed decision array is ineligible",()=>{
  const data=state();data.expected[1].seq=9;refused(data,"INVALID_HISTORY");
});
