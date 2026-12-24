// One lab supervisor per process. No credentials for the source or observer.
import pg from "pg";
const {LAB_RUN:run,LAB_ACTOR:actor,LAB_LEASE_PASSWORD:password}=process.env;
if(!process.send || !/^[a-f0-9]{32}$/.test(run) || !["supervisor_a","supervisor_b"].includes(actor) || !password)
  throw new Error("synthetic supervisor only");
const db=new pg.Client({host:"127.0.0.1",port:25374,user:actor,password,database:"authority",ssl:false,
  connectionTimeoutMillis:3500,statement_timeout:12000,options:"-c synchronous_commit=on -c search_path=pg_catalog"});
await db.connect();
const [meta]=(await db.query(`SELECT pg_backend_pid() AS pid, shobj_description(oid,'pg_database') AS tag,
 current_setting('listen_addresses') AS host,current_setting('fsync') AS sync
 FROM pg_database WHERE datname=current_database()`)).rows;
if(meta.host!=="127.0.0.1" || meta.sync!=="on" || meta.tag!=="synthetic-authority-"+run)
  throw new Error("synthetic authority only");
process.on("message",async ({action,ms,epoch,through,digest})=>{
  if(action==="finish"){await db.end();process.disconnect();return;}
  let answer;
  try{
    if(action==="acquire"){
      answer=(await db.query("SELECT fence.acquire($1)::int AS answer",[ms])).rows[0].answer;
    }else if(action==="commit"){
      await db.query("COMMIT");answer="COMMITTED";
    }else if(action==="publish" || action==="stage"){
      if(action==="stage")await db.query("BEGIN");
      answer=(await db.query("SELECT fence.publish($1,$2,$3,$4) AS answer",[epoch,run,through,digest])).rows[0].answer;
      if(action==="stage" && answer==="PUBLISHED")answer="STAGED";
    }else if(action==="privileges"){
      answer=(await db.query(`SELECT has_table_privilege('public.cutoffs','INSERT') OR
        has_table_privilege('fence.requirement','UPDATE') OR has_table_privilege('fence.lease','UPDATE') AS answer`)).rows[0].answer;
    }else throw new Error();
  }catch(e){answer=e.code==="P1001"?"EXPIRED":e.code==="P0001"?"REJECTED":"DATABASE_ERROR";}
  process.send({answer,hold:true,reopen:false});
});
process.send({pid:meta.pid});
