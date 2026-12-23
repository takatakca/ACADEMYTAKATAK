import test from "node:test";
import assert from "node:assert/strict";
import {generateKeyPairSync} from "node:crypto";
import {issue,assess,genuine} from "../scripts/failover-lab/generation.mjs";
import {summary} from "../scripts/witness-lab/cutoff.mjs";

const key=()=>generateKeyPairSync("ed25519");
const root=key(),a=key(),b=key();
const run="a".repeat(32);
const receipts=["save","erase"].map((kind,i)=>({run,kind,key:"e".repeat(64),seq:i+1,scope:null}));
const current={...summary(run,receipts),leader:"node_b",cluster:"7654321012345678901",epoch:8,generation:2};
const prior={...current,leader:"node_a",cluster:"7654321012345678900",generation:1};
const pin=body=>issue("floor",body,root.privateKey);
const sign=body=>issue("proposal",body,b.privateKey);
const old=issue("proposal",prior,a.privateKey);
const base={run,receipts,frozen:true,live:current,proposal:sign(current),floor:pin(current),
  authority:b.publicKey,root:root.publicKey};
const deny=(label,patch,reason)=>test(label,()=>{
  assert.deepEqual(assess({...base,...patch}),{status:"BLOCKED",reason,hold:true,reopen:false});
});
test("matching generation grants only eligibility for the sink check",()=>{
  assert.deepEqual(assess(base),{status:"ELIGIBLE_TO_SUBMIT",hold:true,reopen:false});
});
test("independent signatures bind the purpose as well as the history",()=>{
  assert.equal(genuine("floor",base.proposal,b.publicKey),false);
  assert.equal(genuine("proposal",base.floor,root.publicKey),false);
  assert.equal(genuine("proposal",old,a.publicKey),true);
});
deny("old generation with reused epoch",{proposal:old,authority:a.publicKey},"STALE_GENERATION");
deny("same leader restored at old generation",{proposal:sign({...current,generation:1})},"STALE_GENERATION");
deny("future generation is unapproved",{proposal:sign({...current,generation:3})},"STALE_GENERATION");
deny("signed fork at same height",{proposal:sign({...current,digest:"a".repeat(64)})},"CONFLICTING_HISTORY");
deny("signed shorter proposal",{proposal:sign({...current,through:1})},"CONFLICTING_HISTORY");
deny("different cluster",{proposal:sign({...current,cluster:prior.cluster})},"WRONG_OWNER");
deny("different local ticket",{proposal:sign({...current,epoch:7})},"WRONG_OWNER");
deny("borrowed leader label",{proposal:sign({...current,leader:"node_a"})},"WRONG_OWNER");
deny("wrong signer",{authority:a.publicKey},"INVALID_PROPOSAL");
deny("foreign run",{run:"f".repeat(32)},"NO_TRUSTED_GENERATION");
deny("mutated floor",{floor:{...base.floor,body:prior}},"NO_TRUSTED_GENERATION");
deny("trusted generation missing",{floor:null},"NO_TRUSTED_GENERATION");
deny("custodian key missing",{root:null},"NO_TRUSTED_GENERATION");
deny("old signed floor against current registry",{floor:pin(prior)},"REGISTRY_DISAGREES");
deny("rollback with both local claims old",{proposal:old,authority:a.publicKey,live:prior},"REGISTRY_DISAGREES");
deny("offline registry",{live:null},"REGISTRY_DISAGREES");
deny("no verified writer freeze",{frozen:undefined},"NOT_FROZEN");
deny("open writer",{frozen:false},"NOT_FROZEN");
deny("missing event",{receipts:receipts.slice(0,1)},"RECEIPTS_DIVERGED");
deny("duplicate event",{receipts:[receipts[0],receipts[0]]},"RECEIPTS_DIVERGED");
deny("receipt gap",{receipts:receipts.slice(1)},"RECEIPTS_DIVERGED");
deny("unsigned changes",{proposal:{...base.proposal,body:prior}},"INVALID_PROPOSAL");
for(const k of ["generation","epoch","through"]){
 test("reject invalid "+k,()=>{
  for(const n of [0,-1,0.25,NaN,Infinity,2147483648,"8",null]){
    assert.throws(()=>sign({...current,[k]:n}));
  }
 });
}
