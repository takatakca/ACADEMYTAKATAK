// Synthetic only. All streams are ordered by a transactional, per-run counter.
const kinds=new Set(["publish","consume","issue","revoke","save","erase","share","withdraw"]);
const hash=v=>typeof v==="string" && /^[a-f0-9]{64}$/.test(v);
const same=(a,b)=>a.run===b.run && a.seq===b.seq && a.kind===b.kind && a.key===b.key && a.scope===b.scope;
function need(ok,code){ if(!ok) throw new Error(code); }
function valid(e,run){
  return e && Object.keys(e).length===5 && e.run===run && Number.isSafeInteger(e.seq) && e.seq>0 &&
    kinds.has(e.kind) && hash(e.key) && (e.kind==="publish" ? hash(e.scope) : e.scope===null);
}

export function validate(events,run){
  need(typeof run==="string" && /^[0-9a-f]{32}$/.test(run) && Array.isArray(events) && events.length<=10000,"SHAPE");
  const spent=new Set(), active=new Map();
  for(const [i,e] of events.entries()){
    need(valid(e,run) && e.seq===i+1,"GAP");
    if(["consume","publish","issue"].includes(e.kind)){
      const id=e.kind+e.key;
      need(!spent.has(id),"REPEATED_DECISION");
      spent.add(id);
    }
    const family={revoke:"issue",withdraw:"share",erase:"save"}[e.kind];
    if(family) need(active.delete(family+e.key),"CONTRADICTION");
    if(["issue","share","save"].includes(e.kind)) active.set(e.kind+e.key,true);
  }
}

// This lab replays the whole bounded stream. Reject a broken delivery before
// writing any part of it. A retry must agree on every field, including scope.
export function plan(run,source,delivered,stored){
  validate(source,run);validate(stored,run);
  need(source.length>0 && Array.isArray(delivered) && delivered.length<=20000,"EMPTY");
  need(stored.length<=source.length && stored.every((e,i)=>same(e,source[i])),"STORED_CONFLICT");
  let through=0;
  for(const e of delivered){
    need(valid(e,run) && e.seq<=through+1 && e.seq<=source.length,"DELIVERY_GAP");
    need(same(e,source[e.seq-1]),"DELIVERY_CONFLICT");
    through=Math.max(through,e.seq);
  }
  need(through===source.length,"TRUNCATED");
  return source.slice(stored.length);
}

// The independent observer supplies expected decisions. Check every receipt,
// every application effect and the separate acknowledgement and checkpoint.
export function audit({run,source,expected,stored,effects,ack,confirmed}){
  const result={hold:true,reopen:false};
  try{
    for(const rows of [source,expected,stored,effects]) validate(rows,run);
    const match=(a,b)=>a.length===b.length && a.every((e,i)=>same(e,b[i]));
    need(expected.length>0 && match(source,expected),"SOURCE_INCOMPLETE");
    need(match(stored,expected),"COLLECTOR_INCOMPLETE");
    need(match(effects,expected),"EFFECT_MISMATCH");
    need(ack===expected.length,"ACK_INCOMPLETE");
    need(confirmed===ack,"CHECKPOINT_INCOMPLETE");
    return {...result,status:"SYNTHETIC_MATCH",through:confirmed};
  }catch(error){
    const reason=["SOURCE_INCOMPLETE","COLLECTOR_INCOMPLETE","EFFECT_MISMATCH","ACK_INCOMPLETE",
      "CHECKPOINT_INCOMPLETE","REPEATED_DECISION","CONTRADICTION","GAP"].includes(error?.message)?error.message:"INVALID";
    return {...result,status:"BLOCKED",reason};
  }
}

// Independent reduction from the application observer's receipts. A duplicate
// side effect must be visible even when the end state would look identical.
export function projectionMatches(events,rows){
  const states=new Map(),published=new Map();
  const labels={
    publish:["exam","published"],consume:["attempt","spent"],share:["share","active"],
    withdraw:["share","withdrawn"],issue:["award","active"],revoke:["award","revoked"],
    save:["workbook","saved"],erase:["workbook","erased"]
  };
  for(const {kind,key,scope} of events){
    const [family,state]=labels[kind];
    const id=family+key;
    if(kind==="publish"){
      const previous=published.get(scope);
      if(previous) states.get(previous).state="retired";
      published.set(scope,id);
    }
    states.set(id,{state,scope,applications:1+(states.get(id)?.applications??0)});
  }
  if(!Array.isArray(rows) || rows.length!==states.size)return false;
  for(const row of rows){
    const id=row.family+row.key;
    const expected=states.get(id);
    if(!expected || expected.state!==row.state || expected.scope!==row.scope ||
      expected.applications!==row.applications)return false;
    states.delete(id);
  }
  return states.size===0;
}
