// Disposable, single-writer recovery lab. The current requirement and key
// come from the independent custodian, never from the presented archive.
import {createHash,verify,sign} from "node:crypto";
import {checkSeal,summary,block} from "../witness-lab/cutoff.mjs";

export const digest=bytes=>createHash("sha256").update(bytes).digest("hex");
const hash=x=>typeof x==="string" && /^[a-f0-9]{64}$/.test(x);
const message=body=>Buffer.from(JSON.stringify(["academy.synthetic.reserve.v1",body]));

export function attest(body,key){
  return {body,signature:sign(null,message(body),key).toString("base64")};
}
function authentic(record,key){
  if(!record || key?.asymmetricKeyType!=="ed25519" || typeof record.signature!=="string")return false;
  const bytes=Buffer.from(record.signature,"base64");
  return bytes.length===64 && bytes.toString("base64")===record.signature &&
    verify(null,message(record.body),key,bytes);
}

// A pre-dispatch reservation is a floor, not a receipt. A missing commit
// observation must never be treated as proof that the request aborted.
export function evaluate({run,reservation,proof,events,publicKey,archive,publication,local,stage="audit"}){
  try{
    if(!/^[a-f0-9]{32}$/.test(run)||!authentic(reservation,publicKey))return block("NO_TRUSTED_FLOOR");
    const floor=reservation.body;
    if(floor.run!==run || floor.type!=="pending" || !hash(floor.digest) ||
       !Number.isSafeInteger(floor.through) || floor.through<2)return block("INVALID_FLOOR");
    if(!proof)return block("UNRESOLVED_REQUEST");
    if(!authentic(proof,publicKey))return block("INVALID_PROOF");
    const p=proof.body;
    if(p.type!=="committed" || p.run!==run || p.through!==floor.through ||
       p.digest!==floor.digest)return block("WRONG_INTERVAL");
    if(!hash(p.image)||!hash(p.archive)||archive!==p.archive)return block("BAD_ARCHIVE");
    const error=checkSeal(run,p.seal,floor,publicKey);
    if(error)return block(error);
    if(!Array.isArray(events)||events.length!==p.through ||
       summary(run,events).digest!==floor.digest)return block("BAD_RECEIPTS");
    if(stage==="publish")return {status:"PREPARED",hold:true,reopen:false};
    if(!publication)return block("NOT_PUBLISHED");
    const bad=checkSeal(run,publication,floor,publicKey);
    if(bad)return block(bad);
    if(stage==="rebuild")return {status:"EVIDENCE_ONLY",hold:true,reopen:false};
    if(stage!=="audit")return block("INVALID_STAGE");
    const stale=checkSeal(run,publication,local,publicKey);
    if(stale)return block(stale);
    return {status:"REFERENCE_ONLY",hold:true,reopen:false};
  }catch{return block("MALFORMED_HISTORY");}
}
