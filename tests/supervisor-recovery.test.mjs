import test from "node:test";
import assert from "node:assert/strict";
import {generateKeyPairSync} from "node:crypto";
import {attest,digest,evaluate} from "../scripts/supervisor-lab/custody.mjs";
import {seal,summary} from "../scripts/witness-lab/cutoff.mjs";

const {privateKey,publicKey}=generateKeyPairSync("ed25519");
const run="a".repeat(32),key=digest("learner subject"),archive=digest("isolated dump");
const events=["save","share","withdraw","erase"].map((kind,n)=>({run,seq:n+1,kind,key,scope:null}));
const local=summary(run,events),publication=seal(run,events,privateKey);
const reservation=attest({type:"pending",...local},privateKey);
const body={type:"committed",...local,seal:publication,image:digest("state"),archive};
const proof=attest(body,privateKey);
const base={publicKey,run,reservation,proof,archive,events,local,publication};
const earlier=events.slice(0,-1),old=summary(run,earlier),obsolete=seal(run,earlier,privateKey);
const check=(label,patch,reason)=>test(label,()=>{
  assert.deepEqual(evaluate({...base,...patch}),{status:"BLOCKED",reason,hold:true,reopen:false});
});
for(const [stage,status] of [["audit","REFERENCE_ONLY"],["rebuild","EVIDENCE_ONLY"],["publish","PREPARED"]]){
 test(stage+" never releases",()=>assert.deepEqual(evaluate({...base,stage}),{status,hold:true,reopen:false}));
 for(const [name,reason] of [["reservation","NO_TRUSTED_FLOOR"],["publicKey","NO_TRUSTED_FLOOR"],
   ["proof","UNRESOLVED_REQUEST"],["events","BAD_RECEIPTS"],["archive","BAD_ARCHIVE"]]){
   check(stage+" missing "+name,{stage,[name]:null},reason);
 }
}
check("lost publication",{publication:null},"NOT_PUBLISHED");
check("restore cannot rely on unpublished proof",{stage:"rebuild",publication:null},"NOT_PUBLISHED");
check("old local authority",{local:old},"CUTOFF_STALE");
check("empty local authority",{local:null},"AUTHORITY_UNAVAILABLE");
check("local fork at same height",{local:{...local,digest:key}},"CUTOFF_STALE");
check("signed old publication",{publication:obsolete},"CUTOFF_STALE");
check("complete but obsolete set against independent reservation",
 {proof:attest({...body,...old,seal:obsolete},privateKey),publication:obsolete,events:earlier,local:old},"WRONG_INTERVAL");
check("forged confirmation",{proof:{...proof,body:{...body,image:key}}},"INVALID_PROOF");
check("wrong reservation purpose",{reservation:proof},"INVALID_FLOOR");
check("foreign run",{run:"b".repeat(32)},"INVALID_FLOOR");
check("wrong key",{publicKey:generateKeyPairSync("ed25519").publicKey},"NO_TRUSTED_FLOOR");
check("wrong dump",{archive:key},"BAD_ARCHIVE");
check("tail absent",{events:earlier},"BAD_RECEIPTS");
check("hole",{events:events.filter(x=>x.seq!==2)},"BAD_RECEIPTS");
check("repeated position",{events:[events[0],events[0],...events.slice(2)]},"MALFORMED_HISTORY");
check("changed subject",{events:events.map(e=>({...e,key:archive}))},"BAD_RECEIPTS");
check("bad seal",{publication:{...publication,signature:"bad"}},"CUTOFF_INVALID");
check("invalid operation",{stage:"release"},"INVALID_STAGE");
