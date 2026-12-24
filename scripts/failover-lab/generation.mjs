// Synthetic exercise only. Trust the supplied custodian key and floor separately
// from the proposed authority history. No success status grants release.
import {sign,verify} from "node:crypto";
import {block,summary} from "../witness-lab/cutoff.mjs";
const fields=["run","generation","leader","cluster","epoch","through","digest"];
const payload=(type,x)=>Buffer.from(JSON.stringify(["academy.lab.generation.v1",type,...fields.map(k=>x[k])]));
function valid(x){
  return x && Object.keys(x).length===fields.length && fields.every(k=>Object.hasOwn(x,k)) &&
    typeof x.run==="string" && /^[a-f0-9]{32}$/.test(x.run) &&
    ["node_a","node_b"].includes(x.leader) && typeof x.cluster==="string" && /^[0-9]{16,20}$/.test(x.cluster) &&
    [x.generation,x.epoch,x.through].every(n=>Number.isSafeInteger(n) && n>0 && n<2147483647) &&
    typeof x.digest==="string" && /^[0-9a-f]{64}$/.test(x.digest);
}
export function issue(type,body,key){
  if(!valid(body) || !["floor","proposal"].includes(type))throw new Error("invalid fixture");
  return {body:{...body},signature:sign(null,payload(type,body),key).toString("base64")};
}
export function genuine(type,record,key){
  try{
    if(!valid(record.body)||key.asymmetricKeyType!=="ed25519"||typeof record.signature!=="string")return false;
    const signature=Buffer.from(record.signature,"base64");
    return signature.length===64 && signature.toString("base64")===record.signature &&
      verify(null,payload(type,record.body),key,signature);
  }catch{return false;}
}

export function assess({run,authority,root,floor,proposal,live,receipts,frozen}){
  if(frozen!==true)return block("NOT_FROZEN");
  if(!genuine("floor",floor,root)||floor.body.run!==run)return block("NO_TRUSTED_GENERATION");
  if(!genuine("proposal",proposal,authority))return block("INVALID_PROPOSAL");
  const a=proposal.body,b=floor.body;
  if(!valid(live)||fields.some(k=>live[k]!==b[k]))return block("REGISTRY_DISAGREES");
  if(a.run!==run||a.generation!==b.generation)return block("STALE_GENERATION");
  if(a.leader!==b.leader||a.cluster!==b.cluster||a.epoch!==b.epoch)return block("WRONG_OWNER");
  if(a.through!==b.through||a.digest!==b.digest)return block("CONFLICTING_HISTORY");
  try{
    if(receipts.length!==b.through || summary(run,receipts).digest!==b.digest)return block("RECEIPTS_DIVERGED");
  }catch{return block("RECEIPTS_DIVERGED");}
  return {status:"ELIGIBLE_TO_SUBMIT",hold:true,reopen:false};
}
