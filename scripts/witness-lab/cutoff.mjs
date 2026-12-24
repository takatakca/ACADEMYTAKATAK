// Synthetic lab only. The public key and latest requirement must come from
// outside the restored application, collector and witness.
import {createHash,sign,verify} from "node:crypto";
import {audit,projectionMatches,validate} from "../collector-lab/protocol.mjs";
const hash=x=>createHash("sha256").update(JSON.stringify(x)).digest("hex");
export function summary(run,rows){
  validate(rows,run);
  if(!rows.length)throw new Error("EMPTY");
  return {run,through:rows.length,digest:hash(rows.map(e=>[e.run,e.seq,e.kind,e.key,e.scope]))};
}
const bytes=({run,through,digest})=>Buffer.from(JSON.stringify(["academy.synthetic.witness.v1",run,through,digest]));
export function seal(run,rows,privateKey){
  const body=summary(run,rows);
  return {...body,signature:sign(null,bytes(body),privateKey).toString("base64")};
}
export function checkSeal(run,token,latest,publicKey){
  if(!token)return "CUTOFF_MISSING";
  if(!latest)return "AUTHORITY_UNAVAILABLE";
  try{
    const {through,digest,signature}=token;
    if(token.run!==run || !/^[0-9a-f]{32}$/.test(run) ||
       Object.keys(token).length!==4 || !Number.isSafeInteger(through) || through<1 || through>10000 ||
       typeof digest!=="string" || !/^[0-9a-f]{64}$/.test(digest) ||
       typeof signature!=="string" || signature.length!==88 ||
       Buffer.from(signature,"base64").toString("base64")!==signature ||
       publicKey.asymmetricKeyType!=="ed25519" ||
       !verify(null,bytes(token),publicKey,Buffer.from(signature,"base64")))return "CUTOFF_INVALID";
    if(latest.run!==run || latest.through!==through || latest.digest!==digest)return "CUTOFF_STALE";
    return null;
  }catch{return "CUTOFF_INVALID";}
}
export const block=reason=>({status:"BLOCKED",hold:true,reopen:false,reason});
export function reconcile(data,token,latest,publicKey){
  try{
    const {run,source,expected,stored,effects,decisions}=data;
    const error=checkSeal(run,token,latest,publicKey);
    if(error)return block(error);
    for(const [rows,name] of [[source,"SOURCE"],[stored,"COLLECTOR"],[expected,"WITNESS"],[effects,"EFFECTS"]]){
      if(!Array.isArray(rows)||rows.length<token.through)return block(name+"_INCOMPLETE");
      if(rows.length>token.through)return block(name+"_AHEAD");
      if(summary(run,rows).digest!==token.digest)return block(name+"_DIVERGED");
    }
    if(!projectionMatches(expected,decisions))return block("APPLICATION_MISMATCH");
    return audit(data);
  }catch{return block("INVALID_HISTORY");}
}
