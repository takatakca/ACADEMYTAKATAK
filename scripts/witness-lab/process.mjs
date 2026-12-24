// The harness launches each role with only the credentials it needs.
import {once} from "node:events";
import {createPublicKey} from "node:crypto";
import pg from "pg";
import {checkSeal,summary,block,reconcile} from "./cutoff.mjs";
import {plan} from "../collector-lab/protocol.mjs";

const env=process.env,run=env.LAB_RUN;
const open=[];
const ports={source:25371,sink:25372,witness:25373,authority:25374};
const names={source:"assess",sink:"inbox",witness:"witness",authority:"authority"};
async function connect(label,role="independent_read",password=env.LAB_AUDIT_PASSWORD){
  const old=env.LAB_SET==="old" && label!=="authority" || env.LAB_SET==="mixed" && label==="witness";
  if(!password || !["old","mixed","current"].includes(env.LAB_SET))throw new Error();
  const db=new pg.Client({host:"127.0.0.1",port:ports[label],database:(old?"prior_":"")+names[label],
    user:role,password,ssl:false,connectionTimeoutMillis:4000,statement_timeout:6000,
    options:"-c search_path=pg_catalog -c synchronous_commit=on"+(role==="independent_read"?" -c default_transaction_read_only=on":"")});
  open.push(db);await db.connect();
  const {rows:[meta]}=await db.query(`SELECT shobj_description(oid,'pg_database') AS tag,
    current_setting('listen_addresses') AS host, current_setting('fsync') AS sync,system_identifier::text AS cluster
    FROM pg_database,pg_control_system() WHERE datname=current_database()`);
  if(meta.tag!=="synthetic-"+label+"-"+run || meta.host!=="127.0.0.1" || meta.sync!=="on")throw new Error();
  db.labCluster=meta.cluster;
  return db;
}
async function pause(stage,n=0){
  const answer=once(process,"message");process.send({stage,n});
  if((await answer)[0]!=="continue")throw new Error();
}
const rows=async(db,sql)=>(await db.query(sql)).rows;
async function snapshot(authority){
  const src=await connect("source"),dst=await connect("sink"),wit=await connect("witness");
  if(new Set([src,dst,wit,authority].map(c=>c.labCluster)).size!==4)throw new Error();
  const source=await rows(src,"SELECT * FROM synthetic.outbox ORDER BY seq");
  const stored=await rows(dst,"SELECT * FROM public.receipts ORDER BY seq");
  const effects=await rows(dst,"SELECT * FROM public.effects ORDER BY seq");
  const decisions=await rows(dst,"SELECT * FROM public.decisions");
  const expected=await rows(wit,"SELECT * FROM public.expected ORDER BY seq");
  const [progress]=await rows(wit,`SELECT coalesce(max(seq) FILTER(WHERE phase='ack'),0) AS ack,
    coalesce(max(seq) FILTER(WHERE phase='confirmed'),0) AS confirmed FROM public.progress`);
  return {run,source,stored,effects,decisions,expected,...progress};
}
const latestFrom=async authority=>(await rows(authority,"SELECT * FROM public.cutoffs ORDER BY through DESC LIMIT 1"))[0];
async function execute(){
  if(!process.send || !/^[a-f0-9]{32}$/.test(run))throw new Error();
  const input=once(process,"message");process.send({stage:"waiting"});
  const [{mode,token,events,delivery}]=await input;
  const publicKey=createPublicKey(env.LAB_PUBLIC);
  let authority,latest;
  try{authority=await connect("authority","authority_read",env.LAB_VIEW_PASSWORD);latest=await latestFrom(authority);}
  catch{return block("AUTHORITY_UNAVAILABLE");}
  const error=checkSeal(run,token,latest,publicKey);
  if(error)return block(error);
  if(mode==="witness"){
    if(summary(run,events).digest!==token.digest)return block("OBSERVATION_DIVERGED");
    await pause("captured",events.length);
    const db=await connect("witness","expectation_writer",env.LAB_EXPECT_PASSWORD);
    if(db.labCluster===authority.labCluster)throw new Error();
    await db.query("BEGIN");
    await db.query("SELECT pg_advisory_xact_lock(8315)");
    const stored=await rows(db,"SELECT * FROM public.expected ORDER BY seq");
    let pending;
    try{pending=plan(run,events,delivery,stored);}
    catch(e){return block(["DELIVERY_GAP","TRUNCATED","DELIVERY_CONFLICT","STORED_CONFLICT"].includes(e.message)?e.message:"BAD_RECEIPT");}
    for(const e of pending){
      await db.query("INSERT INTO public.expected VALUES($1,$2,$3,$4,$5)",[run,e.seq,e.kind,e.key,e.scope]);
    }
    await pause("before_write_commit",events.length);
    if(checkSeal(run,token,await latestFrom(authority),publicKey))return block("CUTOFF_CHANGED");
    await db.query("COMMIT");
    await pause("witness_durable",events.length);
    return {status:"RECORDED",added:pending.length,hold:true,reopen:false};
  }
  const data=await snapshot(authority);
  const counts={source:data.source.length,stored:data.stored.length,expected:data.expected.length,
    effects:data.effects.length,ack:data.ack,confirmed:data.confirmed};
  if(mode==="inspect"){
    const result=reconcile(data,token,await latestFrom(authority),publicKey);
    return {...result,...counts};
  }
  if(mode!=="checkpoint")throw new Error();
  // Require agreement through the supplied cutoff before writing either phase.
  if(data.confirmed>data.ack || data.ack>token.through)return block("PROGRESS_DIVERGED");
  const content=reconcile({...data,ack:token.through,confirmed:token.through},token,latest,publicKey);
  if(content.status!=="SYNTHETIC_MATCH")return content;
  const db=await connect("witness","checkpoint_writer",env.LAB_CHECKPOINT_PASSWORD);
  const put=async phase=>(await db.query("INSERT INTO public.progress(phase,seq) VALUES($1,$2) ON CONFLICT DO NOTHING",[phase,token.through])).rowCount;
  const ack=await put("ack");
  await pause("acknowledged",token.through);
  await db.query("BEGIN");
  const confirmed=await put("confirmed");
  await pause("before_confirmation",token.through);
  // Read back the durable acknowledgement and revalidate after the pause.
  // The uncommitted confirmation must not be mistaken for an external receipt.
  const again=await snapshot(authority);
  if(again.ack!==token.through || again.confirmed>again.ack)return block("PROGRESS_DIVERGED");
  const verified=reconcile({...again,confirmed:token.through},token,await latestFrom(authority),publicKey);
  if(verified.status!=="SYNTHETIC_MATCH")return verified;
  await db.query("COMMIT");
  await pause("confirmed",token.through);
  return {status:"CHECKPOINTED",ack,confirmed,hold:true,reopen:false};
}
let result;
try{result=await execute();}catch{result=block("INVALID_CONTEXT");}
finally{await Promise.allSettled(open.map(db=>db.end()));}
process.send?.({stage:"result",result});
if(result.status==="BLOCKED")process.exitCode=2;
