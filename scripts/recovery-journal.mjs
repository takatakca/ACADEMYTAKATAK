// Isolated synthetic qualification. Single writer, no service or deployment authority.
import { createHash, randomUUID } from "node:crypto";
import { closeSync, fsyncSync, openSync, readFileSync, writeFileSync } from "node:fs";
import { differences } from "./reconcile-recovery.mjs";

const rules = new Map([
  ["consume", ["exam_attempt",null,"spent"]],
  ["publish", ["exam_version",null,"published"]],
  ["share", ["lab_share",null,"row"]],
  ["withdraw", ["lab_share","row",null]],
  ["issue", ["program_award",null,"active"]],
  ["revoke", ["program_award","active","revoked"]],
  ["save", ["activity_submission",null,"row"]],
  ["erase", ["activity_submission","row",null]],
]);
const watched = [...new Set([...rules.values()].map(([table])=>table))];
const fingerprint = value => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const hash = x => typeof x==="string" && /^[0-9a-f]{64}$/.test(x);
const validRun = x => typeof x==="string" && /^[0-9a-f]{32}$/.test(x);
const limit = 10000;
const blocked = reason => ({status:"BLOCKED",reason,hold:true,reopen:false});
class Invalid extends Error {}
function check(ok,reason="INVALID_EVIDENCE") {
  if (!ok) throw new Invalid(reason);
}

// Synthetic fixture uses scalar identifiers only. Mirror the scanner's PostgreSQL
// JSONB array representation. Never pass answers, ticket strings, or share URLs.
export function decisionKey(...parts) {
  check(parts.length>0 && parts.every(v=>v===null || Number.isSafeInteger(v) ||
    (typeof v==="string" && /^[a-z0-9_-]{1,100}$/.test(v))));
  return createHash("sha256").update("["+parts.map(v=>JSON.stringify(v)).join(", ")+"]").digest("hex");
}

function normalized(event) {
  const {run,seq,id,kind,key,scope}=event;
  check(Object.keys(event).length===6 && validRun(run) && Number.isSafeInteger(seq) && seq>0 &&
    typeof id==="string" && /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(id) &&
    rules.has(kind) && hash(key) && (kind==="publish" ? hash(scope) : scope===null));
  return {run,seq,id,kind,key,scope};
}

export function receipt(run,seq,kind,key,scope=null) {
  return Object.freeze(normalized({run,seq,id:randomUUID(),kind,key,scope}));
}

// Start a new file exclusively. A failed write closes the writer permanently.
// No resume or overwrite path. The separate receiver retains its own receipts.
export function createJournal(path,run) {
  check(validRun(run));
  const fd=openSync(path,"ax",0o600);
  let count=0,closed=false;
  function close() {
    if(!closed){closed=true;closeSync(fd);}
  }
  return Object.freeze({
    append(event) {
      check(!closed);
      try {
        const e=normalized(event);
        check(e.run===run && e.seq===count+1 && count<limit,"INTERVAL");
        writeFileSync(fd,JSON.stringify(e)+"\n","utf8");
        fsyncSync(fd);
        count++;
      } catch(error) { close(); throw error; }
    },
    close,
  });
}

export function readJournal(path) {
  const raw=readFileSync(path,"utf8");
  check(raw.length>0 && raw.length<=limit*512 && raw.endsWith("\n"),"PARTIAL_RECORD");
  return raw.slice(0,-1).split("\n").map(line=>{
    const e=normalized(JSON.parse(line));
    check(JSON.stringify(e)===line,"NON_CANONICAL_RECORD");
    return e;
  });
}

// Obtain from the independent success observer BEFORE restoration. Never derive
// this cutoff from the journal under review or from either recovered database.
export function checkpoint(run,receipts,referencePin) {
  check(validRun(run) && hash(referencePin) && Array.isArray(receipts) &&
    receipts.length>0 && receipts.length<=limit);
  const ids=new Set(), ordered=[];
  for(const item of receipts) {
    const e=normalized(item);
    check(e.run===run && e.seq===ordered.length+1 && !ids.has(e.id));
    ids.add(e.id); ordered.push(e);
  }
  return Object.freeze({run,through:ordered.length,history:fingerprint(ordered),referencePin});
}

// Retain this small requirement outside both the recovery package and its
// journal. The lab supervisor supplies it from the latest acknowledged cutoff.
export function requirement(anchor) {
  const {run,through,history,referencePin}=anchor;
  check(validRun(run) && hash(history) && hash(referencePin) &&
    Number.isSafeInteger(through) && through>0 && through<=limit);
  return Object.freeze({run,through,pin:fingerprint([run,through,history,referencePin])});
}

function replay(events,anchor,required) {
  check(validRun(anchor.run) && hash(anchor.history) && hash(anchor.referencePin) &&
    Number.isSafeInteger(anchor.through) && anchor.through>0 && anchor.through<=limit);
  const supplied=requirement(anchor);
  check(required && required.run===supplied.run && required.through===supplied.through &&
    required.pin===supplied.pin,"CUTOFF_MISMATCH");
  check(Array.isArray(events) && events.length>0 && events.length<=limit,"INTERVAL");
  const seen=new Set(), ordered=[], activeExam=new Map(), kinds=new Set();
  const expected=Object.fromEntries(watched.map(t=>[t,new Map()]));
  for(const item of events) {
    const e=normalized(item);
    check(e.run===anchor.run,"OTHER_RUN");
    check(!seen.has(e.id),"DUPLICATE_RECEIPT");
    check(e.seq===ordered.length+1,"INTERVAL");
    const [table,from,to]=rules.get(e.kind);
    const state=expected[table];
    check((state.get(e.key) ?? null)===from,"CONTRADICTORY_DECISION");
    if(e.kind==="publish") {
      const prior=activeExam.get(e.scope);
      if(prior) state.set(prior,"retired");
      activeExam.set(e.scope,e.key);
    }
    if(to===null) state.delete(e.key);
    else state.set(e.key,to);
    kinds.add(e.kind); seen.add(e.id); ordered.push(e);
  }
  check(ordered.length===anchor.through,"INTERVAL");
  check(fingerprint(ordered)===anchor.history,"RECEIPT_MISMATCH");
  // The full synthetic exercise must include all five families and a replacement.
  check(kinds.size===rules.size && [...expected.exam_version.values()].includes("retired"),"INCOMPLETE_PROFILE");
  return expected;
}

function projections(expected,snapshot) {
  const mismatch=[];
  for(const table of watched) {
    const data=snapshot.data[table],state=expected[table];
    if(data.length!==state.size || data.some(row=>state.get(row.key)!==row.state)) mismatch.push(table);
  }
  return mismatch;
}
function sameContent(a,b) {
  return Object.keys(differences(a.data,b.data)).length===0 &&
    a.schema===b.schema && a.sequence.last===b.sequence.last && a.sequence.called===b.sequence.called;
}

// Use only frozen snapshots produced by scan(). A match permits further review
// in this lab. No result authorizes re-opening, including with a complete journal.
export function assessJournal(context) {
  try {
    const {events,anchor,required,reference,left,right}=context;
    const expected=replay(events,anchor,required);
    for (const copy of [reference,left,right]) {
      check(copy.run===anchor.run && typeof copy.cluster==="string" && /^[0-9]+$/.test(copy.cluster));
      check(hash(copy.schema) && typeof copy.sequence?.called==="boolean" &&
        typeof copy.sequence.last==="string" && /^[1-9][0-9]*$/.test(copy.sequence.last));
      differences(copy.data,copy.data);
    }
    check(new Set([reference.cluster,left.cluster,right.cluster]).size===3,"CLUSTER_REUSED");
    check(fingerprint(reference)===anchor.referencePin,"STALE_REFERENCE");
    check(!projections(expected,reference).length,"REFERENCE_DISAGREES_WITH_JOURNAL");
    const agree=sameContent(left,right);
    const mismatches=[...new Set([...projections(expected,left),...projections(expected,right)])];
    if(mismatches.length) return {...blocked("DECISION_DRIFT"),agree,mismatches};
    check(agree && sameContent(reference,left),"OTHER_DRIFT");
    return {status:"SYNTHETIC_MATCH",through:anchor.through,hold:true,reopen:false};
  } catch(error) {
    return blocked(error instanceof Invalid ? error.message : "INVALID_EVIDENCE");
  }
}

// Fail closed on unreadable files as well as an incomplete or stale history.
export function requestReopen(path,context) {
  try { return assessJournal({...context,events:readJournal(path)}); }
  catch { return blocked("UNREADABLE_JOURNAL"); }
}
