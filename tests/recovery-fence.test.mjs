import assert from "node:assert/strict";
import test from "node:test";
import {generateKeyPairSync} from "node:crypto";
import {summary,seal} from "../scripts/witness-lab/cutoff.mjs";
import {verifyComparison,verifyFreeze} from "../scripts/fence-lab/gate.mjs";

const {privateKey,publicKey:key}=generateKeyPairSync("ed25519");
const run="1".repeat(32);
const rows=["save","erase"].map((kind,i)=>({run,kind,key:"a".repeat(64),seq:i+1,scope:null}));
const required=summary(run,rows),token=seal(run,rows,privateKey);
const snapshot={run,frozen:true,head:2,rows,expected:rows,required,token,key};
const altered=rows.map(e=>({...e,key:"b".repeat(64)}));
const old=seal(run,rows.slice(0,1),privateKey);
const match={through:2,expected:2,stored:2,effects:2,source:2,ack:2,confirmed:2,
  status:"SYNTHETIC_MATCH",hold:true,reopen:false};
const closed={hold:true,reopen:false};
const blocked=reason=>({...closed,status:"BLOCKED",reason});

test("a verified freeze cannot authorize reopening",()=>{
  assert.deepEqual(verifyFreeze(snapshot),{...closed,status:"FROZEN_ONLY",through:2});
  assert.deepEqual(verifyComparison(snapshot,match,token),{...closed,status:"SYNTHETIC_MATCH",through:2});
});
for(const [label,patch,reason] of [
  ["in-flight writer",{frozen:false},"WRITERS_ACTIVE"],
  ["unverified freeze",{frozen:null},"WRITERS_ACTIVE"],
  ["newer commit",{head:3},"POSITION_MISMATCH"],
  ["missing tail",{rows:rows.slice(0,1)},"POSITION_MISMATCH"],
  ["wrong subject",{rows:altered},"SOURCE_DIVERGED"],
  ["observer disagreement",{expected:altered},"OBSERVER_DIVERGED"],
  ["duplicate receipt",{rows:[rows[0],rows[0]]},"UNPROVEN_HISTORY"],
  ["no reference",{required:null},"AUTHORITY_UNAVAILABLE"],
  ["missing proof",{token:null},"CUTOFF_MISSING"],
  ["old signed cutoff",{token:old},"CUTOFF_STALE"],
  ["untrusted key",{key:generateKeyPairSync("ed25519").publicKey},"CUTOFF_INVALID"]
]){
  test(label,()=>assert.deepEqual(verifyComparison({...snapshot,...patch},match,token),blocked(reason)));
}
for(const [label,proof,reason] of [
  ["prior comparison",old,"CUTOFF_STALE"],["missing comparison binding",null,"CUTOFF_MISSING"],
  ["other history at same position",seal(run,altered,privateKey),"CUTOFF_STALE"]
]){
  test(label,()=>assert.deepEqual(verifyComparison(snapshot,match,proof),blocked(reason)));
}
for(const field of ["through","source","expected","stored","effects","ack","confirmed"]){
  test(field+" lags the frozen position",()=>assert.deepEqual(
    verifyComparison(snapshot,{...match,[field]:1},token),blocked("RECONCILIATION_PENDING")));
}
for(const [field,v] of [["reopen",true],["hold",false],["status","BLOCKED"]]){
  test("reject invalid "+field,()=>assert.deepEqual(
    verifyComparison(snapshot,{...match,[field]:v},token),blocked("RECONCILIATION_PENDING")));
}
