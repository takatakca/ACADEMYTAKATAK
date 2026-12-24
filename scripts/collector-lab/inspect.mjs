// Independent, read-only witness check, run after the source and collector stop writing.
import pg from "pg";
import {audit,projectionMatches} from "./protocol.mjs";
const {LAB_RUN:run,LAB_AUDIT_PASSWORD:password}=process.env;
async function read(port,database,role,queries){
  const client=new pg.Client({host:"127.0.0.1",port,database,user:"independent_read",password,
    ssl:false,connectionTimeoutMillis:4000,statement_timeout:5000,
    options:"-c default_transaction_read_only=on -c search_path=pg_catalog"});
  try{
    await client.connect();
    await client.query("BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY");
    const {rows:[meta]}=await client.query(`SELECT shobj_description(oid,'pg_database') AS tag,
      current_setting('listen_addresses') AS host,system_identifier::text AS cluster
      FROM pg_database,pg_control_system() WHERE datname=current_database()`);
    if(meta.tag!=="synthetic-"+role+"-"+run || meta.host!=="127.0.0.1") throw new Error();
    const data=[];
    for(const q of queries) data.push((await client.query(q)).rows);
    return [meta.cluster,...data];
  } finally {await client.end();}
}
try{
  if(!/^[0-9a-f]{32}$/.test(run)||!password)throw new Error();
  const [[s,source],[d,stored,effects,decisions],[w,expected,[progress]]]=await Promise.all([
    read(25371,"assess","source",["SELECT * FROM synthetic.outbox ORDER BY seq"]),
    read(25372,"inbox","sink",["SELECT * FROM public.receipts ORDER BY seq","SELECT * FROM public.effects ORDER BY seq","SELECT * FROM public.decisions"]),
    read(25373,"witness","witness",["SELECT * FROM public.expected ORDER BY seq",
      "SELECT coalesce(max(seq) FILTER (WHERE phase='ack'),0) AS ack,coalesce(max(seq) FILTER (WHERE phase='confirmed'),0) AS confirmed FROM public.progress"])
  ]);
  if(new Set([s,d,w]).size!==3)throw new Error();
  const answer=audit({run,source,expected,stored,effects,...progress});
  const projected=projectionMatches(expected.slice(0,stored.length),decisions);
  if(!projected)throw new Error();
  console.log(JSON.stringify({...answer,projected,applications:decisions.reduce((n,r)=>n+r.applications,0),source:source.length,expected:expected.length,
    stored:stored.length,effects:effects.length,...progress}));
  if(answer.status!=="SYNTHETIC_MATCH")process.exitCode=1;
}catch{
  console.log(JSON.stringify({status:"BLOCKED",reason:"AUDIT_UNAVAILABLE",hold:true,reopen:false}));
  process.exitCode=2;
}
