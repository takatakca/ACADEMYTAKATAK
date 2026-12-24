// Coordinated PostgreSQL race. Each contender owns its own OS process and
// database backend. The admin connection deliberately queues both requests.
import assert from "node:assert/strict";
import {once} from "node:events";
import {fork} from "node:child_process";
import {setTimeout as delay} from "node:timers/promises";

export async function until(probe){
  const stop=Date.now()+8500;
  do{if(await probe())return;await delay(15);}while(Date.now()<stop);
  throw new Error("Expected lock or deadline was not observed");
}
async function actor(run,name,password){
  const child=fork(new URL("./supervisor.mjs",import.meta.url),[],{execArgv:[],
    env:{LAB_RUN:run,LAB_ACTOR:name,LAB_LEASE_PASSWORD:password},stdio:["ignore","ignore","inherit","ipc"]});
  const end=once(child,"exit");
  const next=async()=>Promise.race([once(child,"message").then(([data])=>data),
    end.then(()=>{throw new Error("Supervisor exited early");})]);
  const {pid}=await next();
  const call=async m=>{
    const response=next();child.send(m);
    const r=await response;assert.equal(r.hold,true);assert.equal(r.reopen,false);return r.answer;
  };
  return {pid,name,claim:ms=>call({action:"acquire",ms}),
    publish:(epoch,data)=>call({action:"publish",epoch,through:data.through,digest:data.digest}),
    stage:(epoch,data)=>call({action:"stage",epoch,through:data.through,digest:data.digest}),
    commit:()=>call({action:"commit"}),
    privileges:()=>call({action:"privileges"}),
    close:async()=>{if(child.connected)child.send({action:"finish"});await end;}};
}

export async function contest({run,admin,credentials,prior,required,observe,deny}){
  const actors=[];
  const query=(s,args)=>admin.query(s,args);
  const scalar=async(s,args)=>Object.values((await query(s,args)).rows[0])[0];
  const blocked=async pid=>scalar("SELECT cardinality(pg_blocking_pids($1))>0",[pid]);
  const lock=async()=>{await query("BEGIN");await query("SELECT * FROM fence.lease FOR UPDATE");};
  const expire=()=>until(()=>scalar("SELECT clock_timestamp()>=deadline FROM fence.lease"));
  const reject=async(label,value,why)=>{assert.equal(value,why,label);await deny(label,why);};
  try{
    for(const [name,password] of credentials)actors.push(await actor(run,name,password));
    assert.equal(new Set(actors.map(x=>x.pid)).size,2);
    for(const a of actors)assert.equal(await a.privileges(),false);
    console.log("PASS two restricted supervisor processes, database pids",...actors.map(x=>x.pid));
    // No scheduling assumption. Both must be observed waiting before release.
    let winner,other;
    for(let n=1;n<=5;n++){
      await lock();
      const pending=Promise.all(actors.map(x=>x.claim(n===5?1800:180)));
      await until(async()=>await blocked(actors[0].pid) && await blocked(actors[1].pid));
      await query("COMMIT");
      const result=await pending;
      assert.equal(result.filter(x=>x===null).length,1);
      const id=result.indexOf(n);assert.ok(id>=0);
      winner=actors[id];other=actors[1-id];
      console.log("RACE queued 2 epoch",n,"winner",winner.name,"other denied");
      if(n<5)await expire();
    }
    await reject("missing_requirement",await winner.publish(5,required),"NO_EVIDENCE");
    await observe(true);
    await reject("borrowed_epoch",await other.publish(5,required),"STALE_EPOCH");
    await reject("obsolete_cutoff",await winner.publish(5,prior),"WRONG_HISTORY");
    assert.equal(await other.claim(60000),null);
    await lock();
    const queued=winner.publish(5,required);
    await until(()=>blocked(winner.pid));
    assert.equal(await scalar("SELECT deadline>clock_timestamp() FROM fence.lease"),true);
    await expire();
    await query("COMMIT");
    await reject("expired_while_queued",await queued,"EXPIRED");
    assert.equal(await scalar("SELECT count(*)::int FROM fence.published"),0);
    // Force expiry after the first insert but before the publication receipt.
    assert.equal(await winner.claim(1250),6);
    await query("BEGIN");
    await query("LOCK TABLE fence.published IN SHARE MODE");
    const delayed=winner.publish(6,required);
    await until(()=>blocked(winner.pid));
    assert.equal(await scalar("SELECT deadline>clock_timestamp() FROM fence.lease"),true);
    await expire();
    await query("COMMIT");
    await reject("expired_during_writes",await delayed,"EXPIRED");
    assert.equal(await scalar("SELECT count(*)::int FROM fence.published"),0);
    assert.equal(await scalar("SELECT max(through) FROM public.cutoffs"),prior.through);
    // A staged operation inside a longer transaction is not a committed success.
    assert.equal(await winner.claim(1250),7);
    assert.equal(await winner.stage(7,required),"STAGED");
    assert.equal(await scalar("SELECT max(through) FROM public.cutoffs"),prior.through);
    await expire();
    await reject("expired_before_commit",await winner.commit(),"EXPIRED");
    assert.equal(await scalar("SELECT count(*)::int FROM fence.published"),0);
    assert.equal(await scalar("SELECT max(through) FROM public.cutoffs"),prior.through);
    assert.equal(await other.claim(60000),8);
    await reject("current_epoch_wrong_digest",await other.publish(8,{...required,digest:prior.digest}),"WRONG_HISTORY");
    await observe(false);
    await reject("evidence_lost",await other.publish(8,required),"NO_EVIDENCE");
    await observe(true);
    // Deliberately overlap a returning former owner with the successor.
    await lock();
    const two=Promise.all([winner.publish(5,required),other.publish(8,required)]);
    await until(async()=>await blocked(winner.pid) && await blocked(other.pid));
    await query("COMMIT");
    const [stale,current]=await two;
    await reject("returning_owner",stale,"STALE_EPOCH");
    assert.equal(current,"PUBLISHED");
    assert.equal(await other.publish(8,required),"DUPLICATE");
    await reject("old_ticket_same_owner",await other.publish(5,required),"STALE_EPOCH");
    await reject("old_owner_after_publish",await winner.publish(5,prior),"STALE_EPOCH");
    const result=(await query("SELECT through,epoch::int,owner_name FROM fence.published")).rows;
    assert.deepEqual(result,[{through:required.through,epoch:8,owner_name:other.name}]);
    console.log("PASS exactly one publication at",required.through,"epoch 8 by",other.name,"duplicate suppressed");
  }finally{
    await query("ROLLBACK");
    await Promise.allSettled(actors.map(a=>a.close()));
  }
}
