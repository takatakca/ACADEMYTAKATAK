// Disposable PostgreSQL 16 loopback lab. Passwords arrive only in the isolated
// worker environment. Neither database connection can write to the witness.
import pg from "pg";
import {once} from "node:events";
import {plan} from "./protocol.mjs";

const {LAB_RUN:run,LAB_SOURCE_PASSWORD:sourcePassword,LAB_SINK_PASSWORD:sinkPassword}=process.env;
const client=(port,database,user,password)=>new pg.Client({
  host:"127.0.0.1",ssl:false,port,database,user,password,connectionTimeoutMillis:3000,
  statement_timeout:5000,options:"-c synchronous_commit=on -c search_path=pg_catalog"
});
async function step(stage,seq=0){
  const reply=once(process,"message");
  process.send({stage,seq});
  const [msg]=await reply;
  if(msg!=="continue") throw new Error("STOP");
}
async function identify(db,label){
  const {rows:[meta]}=await db.query(`SELECT shobj_description(oid,'pg_database') AS tag,
    current_setting('fsync') AS fsync, current_setting('synchronous_commit') AS sync,
    current_setting('listen_addresses') AS addr FROM pg_database WHERE datname=current_database()`);
  if(meta.tag!=="synthetic-"+label+"-"+run || meta.addr!=="127.0.0.1" || meta.fsync!=="on" || meta.sync!=="on")
    throw new Error("INVALID_LAB");
}
async function collect(){
  if(!process.send || !/^[a-f0-9]{32}$/.test(run) || !sourcePassword || !sinkPassword)throw new Error("INVALID_LAB");
  const src=client(25371,"assess","delivery_source",sourcePassword);
  const dst=client(25372,"inbox","delivery_sink",sinkPassword);
  try {
    await src.connect();await dst.connect();
    await identify(src,"source");await identify(dst,"sink");
    await step("before_receipt");
    const source=(await src.query("SELECT * FROM synthetic.outbox ORDER BY seq")).rows;
    await step("captured",source.length);
    const delivery=structuredClone(source);
    switch(process.env.LAB_DELIVERY){
      case "duplicate":delivery.splice(1,0,{...delivery[0]});break;
      case "missing":delivery.splice(1,1);break;
      case "truncated":delivery.pop();break;
      case "contradictory":delivery.splice(1,0,{...delivery[0],kind:"consume",scope:null});break;
      case "normal":break;
      default:throw new Error("INVALID_LAB");
    }
    // One collector owns this bounded stream until the session ends, including
    // during restart. A killed process releases its session lock in PostgreSQL.
    await dst.query("SELECT pg_advisory_lock(7191)");
    const stored=(await dst.query("SELECT * FROM public.receipts ORDER BY seq")).rows;
    const pending=plan(run,source,delivery,stored);
    await step("replayed",stored.length);
    for(const e of pending){
      await dst.query("BEGIN");
      const values=[e.run,e.seq,e.kind,e.key,e.scope];
      await dst.query("INSERT INTO public.receipts VALUES($1,$2,$3,$4,$5)",values);
      // The effect deliberately allows duplicate entries so the audit would
      // notice a second application. Both writes must commit together.
      await dst.query("INSERT INTO public.effects VALUES($1,$2,$3,$4,$5)",values);
      await step("uncommitted",e.seq);
      await dst.query("COMMIT");
      await step("durable",e.seq);
    }
    await step("ack",source.length);
    await step("finished",source.length);
  } finally {await Promise.allSettled([src.end(),dst.end()]);}
}
collect().then(()=>{process.exitCode=0;},error=>{
  const reason=["DELIVERY_GAP","DELIVERY_CONFLICT","TRUNCATED","STORED_CONFLICT"].includes(error.message)
    ? error.message:"COLLECTOR_ERROR";
  process.send?.({stage:"refused",reason});
  process.exitCode=2;
});
