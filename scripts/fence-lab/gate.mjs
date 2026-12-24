// Offline synthetic control. No path in this module releases a reader.
import {block,checkSeal,summary} from "../witness-lab/cutoff.mjs";

export function verifyFreeze({run,frozen,head,rows,expected,required,token,key}){
  try{
    if(frozen!==true)return block("WRITERS_ACTIVE");
    const invalid=checkSeal(run,token,required,key);
    if(invalid)return block(invalid);
    if(head!==required.through || rows.length!==head)return block("POSITION_MISMATCH");
    if(summary(run,rows).digest!==required.digest)return block("SOURCE_DIVERGED");
    if(summary(run,expected).digest!==required.digest)return block("OBSERVER_DIVERGED");
    return {status:"FROZEN_ONLY",through:head,hold:true,reopen:false};
  }catch{return block("UNPROVEN_HISTORY");}
}

// Each verification is tied to one comparison and its current independent
// inputs. A prior MATCH cannot be used if trusted evidence disappears.
export function verifyComparison(snapshot,observed,inspectionToken){
  const checked=verifyFreeze(snapshot);
  if(checked.status==="BLOCKED")return checked;
  const error=checkSeal(snapshot.run,inspectionToken,snapshot.required,snapshot.key);
  if(error)return block(error);
  if(observed?.status!=="SYNTHETIC_MATCH" || observed.hold!==true || observed.reopen!==false ||
     ["through","source","stored","effects","expected","ack","confirmed"].some(k=>observed[k]!==checked.through))
    return block("RECONCILIATION_PENDING");
  return {status:"SYNTHETIC_MATCH",through:checked.through,hold:true,reopen:false};
}
