import {execFileSync} from "node:child_process";
import {generateKeyPairSync,createHash} from "node:crypto";
import {readFileSync,writeFileSync,openSync,closeSync,fsyncSync} from "node:fs";
import assert from "node:assert/strict";
import pg from "pg";
import {relay} from "./relay.mjs";
import {assess,issue,genuine} from "./generation.mjs";
import {summary,block} from "../witness-lab/cutoff.mjs";

export async function drill(receipts,held){
  const {LAB_RUN:run,LAB_FAIL_DIR:dir,NODE_A,NODE_B,LOCAL_HOLDER,PGPASSWORD}=process.env;
  assert.match(run,/^[a-f0-9]{32}$/);assert.match(dir,/\/replicas\.[a-zA-Z0-9]{8}$/);
  const clients=[],links=[];
  const current=summary(run,receipts);
  const fork=receipts.map(e=>({...e,key:createHash("sha256").update("alternate:"+e.key).digest("hex")}));
  const alternative=summary(run,fork);assert.notEqual(current.digest,alternative.digest);
  const key=()=>generateKeyPairSync("ed25519");
  const root=key(),left=key(),right=key();
  const one=async(db,q,params)=>(await db.query(q,params)).rows[0];
  const field=async(db,q,params)=>Object.values(await one(db,q,params))[0];
  async function db(port,database,user="labadmin",password=PGPASSWORD){
    const c=new pg.Client({host:"127.0.0.1",port,database,user,password,ssl:false,
      statement_timeout:8000,connectionTimeoutMillis:4000,query_timeout:11000,
      options:"-c synchronous_commit=on -c search_path=pg_catalog"});
    clients.push(c);await c.connect();
    const meta=await one(c,`SELECT shobj_description(oid,'pg_database') AS tag,
      current_setting('fsync') AS sync,current_setting('listen_addresses') AS addr
      FROM pg_database WHERE datname=current_database()`);
    const type=database==="authority"?"authority":"registry";
    assert.deepEqual(meta,{tag:"synthetic-"+type+"-"+run,sync:"on",addr:"127.0.0.1"});
    return c;
  }
  const local=port=>db(port,"authority","supervisor_a",LOCAL_HOLDER);
  const tool=(cmd,port,name,args)=>execFileSync(cmd,["-p",String(port),cmd==="createdb"?"--maintenance-db":"-d",name,...args],
    {env:{PATH:process.env.PATH,PGHOST:"127.0.0.1",PGUSER:"labadmin",PGPASSWORD},stdio:"pipe"});
  const cluster=c=>field(c,"SELECT system_identifier::text FROM pg_control_system()");
  const live=c=>one(c,"SELECT run,generation,leader,cluster,epoch,through,digest FROM custody.active WHERE available");
  const send=(c,b)=>field(c,"SELECT custody.accept($1,$2,$3,$4,$5,$6)",[b.run,b.generation,b.cluster,b.epoch,b.through,b.digest]);
  let refused=0;
  async function reject(label,result,reason){
    assert.equal(typeof result==="string"?result:result.reason,reason,label);
    const decision=block(reason);await held(decision);refused++;
    console.log("FAILOVER",label,JSON.stringify(decision));
  }
  function save(record){
    const path=dir+"/floor-"+record.body.generation;
    writeFileSync(path,JSON.stringify(record),{flag:"wx",mode:0o600,flush:true});
    const fd=openSync(dir,"r");try{fsyncSync(fd);}finally{closeSync(fd);}
    return JSON.parse(readFileSync(path,"utf8"));
  }
  try{
    const registry=await db(25493,"registry"),primary=await db(25491,"authority"),a=await local(25491);
    const first=await field(a,"SELECT fence.acquire(60000)::int");assert.equal(first,8);
    const a1={...current,generation:1,leader:"node_a",cluster:await cluster(primary),epoch:first};
    const pin1=save(issue("floor",a1,root.privateKey));
    const proofA=issue("proposal",a1,left.privateKey);
    await registry.query("INSERT INTO custody.active(run,generation,leader,cluster,epoch,through,digest) VALUES($1,1,'node_a',$2,8,$3,$4)",[run,a1.cluster,a1.through,a1.digest]);
    tool("pg_dump",25493,"registry",["-Fc","-f",dir+"/registry.dump"]);
    const ra=await relay(),rb=await relay();links.push(ra,rb);
    const clientA=await db(ra.port,"registry","node_a",NODE_A),clientB=await db(rb.port,"registry","node_b",NODE_B);
    for(const c of [clientA,clientB]){
      assert.equal(await field(c,"SELECT has_table_privilege('custody.active','UPDATE') OR has_table_privilege('custody.effects','INSERT')"),false);
    }
    const inputA={run,authority:left.publicKey,root:root.publicKey,floor:pin1,live:await live(registry),proposal:proofA,receipts,frozen:true};
    assert.equal(assess(inputA).status,"ELIGIBLE_TO_SUBMIT");
    ra.cut("request");
    const delayed=send(clientA,a1);
    await ra.delayed();
    assert.equal(await field(registry,"SELECT count(*)::int FROM custody.receipts"),0);
    await reject("leader_isolated",block("NO_CONFIRMATION"),"NO_CONFIRMATION");
    // A real older database is restored while A still believes it leads.
    tool("pg_restore",25492,"authority",["--single-transaction","--exit-on-error",dir+"/old.dump"]);
    const replica=await db(25492,"authority"),b=await local(25492);
    assert.equal(await field(replica,"SELECT epoch::int FROM fence.lease"),7);
    const second=await field(b,"SELECT fence.acquire(60000)::int");assert.equal(second,first);
    const b2={...current,generation:2,leader:"node_b",cluster:await cluster(replica),epoch:second};
    assert.equal(new Set([a1.cluster,b2.cluster,await cluster(registry)]).size,3);
    for(const c of [primary,replica]){
      assert.equal(await field(c,"SELECT owner_name='supervisor_a' AND epoch=8 AND deadline>clock_timestamp() FROM fence.lease"),true);
    }
    console.log("DUAL active local epochs 8/8, restored 7 to 8, distinct clusters 3");
    await reject("unpromoted_replica",await send(clientB,b2),"STALE_GENERATION");
    const returning=await db(25493,"registry","node_a",NODE_A);
    assert.equal((await registry.query("UPDATE custody.active SET available=false WHERE generation=1 AND available")).rowCount,1);
    await reject("old_owner_during_handover",await send(returning,a1),"NO_CUSTODY");
    const pin2=save(issue("floor",b2,root.privateKey));
    const proofB=issue("proposal",b2,right.privateKey);
    const inputB={...inputA,authority:right.publicKey,floor:pin2,proposal:proofB};
    await reject("handover_incomplete",assess(inputB),"REGISTRY_DISAGREES");
    const promoted=await registry.query("UPDATE custody.active SET leader='node_b',cluster=$1,generation=2,available=true WHERE generation=1 AND NOT available AND leader='node_a' AND run=$2 AND cluster=$3 AND through=$4 AND digest=$5",[b2.cluster,run,a1.cluster,current.through,current.digest]);
    assert.equal(promoted.rowCount,1);
    const now=await live(registry);assert.deepEqual(now,b2);
    const context={...inputB,live:now};
    ra.heal();await reject("delayed_pre_failover_packet",await delayed,"STALE_GENERATION");
    await reject("former_leader",await send(clientA,a1),"STALE_GENERATION");
    await reject("old_owner_borrows_new_ticket",await send(clientA,b2),"WRONG_OWNER");
    await reject("restored_peer_wrong_incarnation",await send(clientB,{...b2,cluster:a1.cluster}),"WRONG_OWNER");
    await reject("stale_signed_generation",assess({...inputA,floor:pin2,live:now}),"STALE_GENERATION");
    await reject("replayed_old_floor",assess({...context,floor:pin1}),"REGISTRY_DISAGREES");
    tool("createdb",25493,"postgres",["-T","template0","old_registry"]);
    tool("pg_restore",25493,"old_registry",["--single-transaction","--exit-on-error",dir+"/registry.dump"]);
    await registry.query("COMMENT ON DATABASE old_registry IS 'synthetic-registry-"+run+"'");
    const old=await db(25493,"old_registry");
    assert.deepEqual(await live(old),a1);
    const rolledBack=await db(25493,"old_registry","node_a",NODE_A);
    await reject("direct_old_registry_write",await send(rolledBack,a1),"UNBOUND_RESTORE");
    assert.equal(await field(old,"SELECT count(*)::int FROM custody.effects"),0);
    await reject("registry_rollback",assess({...context,live:await live(old)}),"REGISTRY_DISAGREES");
    await reject("joint_rollback_outside_floor_current",assess({...inputA,floor:pin2,live:await live(old)}),"REGISTRY_DISAGREES");
    const other=issue("proposal",{...b2,digest:alternative.digest},right.privateKey);
    const branchA=issue("proposal",{...a1,digest:alternative.digest},left.privateKey);
    assert.ok(genuine("proposal",branchA,left.publicKey)&&genuine("proposal",proofB,right.publicKey));
    assert.notEqual(branchA.body.digest,proofB.body.digest);
    await reject("old_signed_fork",assess({...context,proposal:branchA,authority:left.publicKey}),"STALE_GENERATION");
    assert.ok(genuine("proposal",other,right.publicKey));
    await reject("two_valid_signatures_same_generation",assess({...context,proposal:other}),"CONFLICTING_HISTORY");
    await reject("fork_at_sink",await send(clientB,other.body),"CONFLICTING_HISTORY");
    await reject("observer_disagrees",assess({...context,receipts:fork}),"RECEIPTS_DIVERGED");
    await reject("missing_tail",assess({...context,receipts:receipts.slice(0,-1)}),"RECEIPTS_DIVERGED");
    await reject("missing_generation",assess({...context,floor:null}),"NO_TRUSTED_GENERATION");
    await reject("wrong_custodian",assess({...context,root:right.publicKey}),"NO_TRUSTED_GENERATION");
    // Both paths are paused. Withdraw trust before delayed packets reach the sink.
    ra.cut("both");rb.cut("both");
    const blockedA=send(clientA,a1),blockedB=send(clientB,b2);
    await Promise.all([ra.delayed(),rb.delayed()]);
    await registry.query("UPDATE custody.active SET available=false");
    ra.heal();rb.heal();
    await reject("both_isolated_a",await blockedA,"NO_CUSTODY");
    await reject("both_isolated_b",await blockedB,"NO_CUSTODY");
    await reject("reference_offline",assess({...context,live:await live(registry)}),"REGISTRY_DISAGREES");
    assert.equal(await field(registry,"SELECT count(*)::int FROM custody.effects"),0);
    // Operator simulation. Recheck the retained generation and full independent history.
    const observed=await one(registry,"SELECT run,generation,leader,cluster,epoch,through,digest FROM custody.active");
    assert.equal(assess({...context,live:observed}).status,"ELIGIBLE_TO_SUBMIT");
    assert.equal((await registry.query("UPDATE custody.active SET available=true WHERE generation=2 AND cluster=$1 AND digest=$2 AND NOT available",[b2.cluster,current.digest])).rowCount,1);
    assert.equal(assess({...context,live:await live(registry)}).status,"ELIGIBLE_TO_SUBMIT");
    // Client B sees no reply despite durable success. Retry via a fresh session.
    rb.cut("reply");
    const lostReply=send(clientB,b2);
    await rb.delayed();
    assert.equal(await field(registry,"SELECT count(*)::int FROM custody.effects"),1);
    await reject("committed_reply_unavailable",block("NO_CONFIRMATION"),"NO_CONFIRMATION");
    const retry=await db(25493,"registry","node_b",NODE_B);
    const repeat=await send(retry,b2);
    assert.equal(repeat,"DUPLICATE");
    rb.heal();assert.equal(await lostReply,"RECORDED");
    await reject("old_leader_after_accept",await send(clientA,a1),"STALE_GENERATION");
    assert.deepEqual((await registry.query("SELECT * FROM custody.receipts")).rows,[{...current,leader:"node_b",generation:2}]);
    assert.deepEqual((await registry.query("SELECT * FROM custody.effects")).rows,[current]);
    console.log("FAILOVER single_publication",JSON.stringify({status:"SYNTHETIC_MATCH",through:current.through,generation:2,epoch:8,effects:1,hold:true,reopen:false}));
    await registry.query("UPDATE custody.active SET available=false");
    await reject("custody_lost_after_success",await send(retry,b2),"NO_CUSTODY");
    await reject("missing_floor_after_match",assess({...context,floor:null}),"NO_TRUSTED_GENERATION");
    assert.equal(await field(registry,"SELECT count(*)::int FROM custody.effects"),1);
    console.log("PASS independent generation refusals",refused,"one registry effect, response retry added zero, hold true");
    assert.equal(refused,27);return refused;
  }finally{
    for(const route of links)route.heal();
    await Promise.allSettled(clients.map(c=>c.end()));
    for(const route of links)route.stop();
  }
}
