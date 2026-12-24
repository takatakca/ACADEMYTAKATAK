// Exercise a built Academy against an isolated schema on a disposable PostgreSQL server.
import assert from "node:assert/strict";
import { createHmac, randomBytes, randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createServer } from "node:net";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { setTimeout as wait } from "node:timers/promises";
import { Client } from "pg";

const dbUrl = new URL(process.env.ACADEMY_TEST_DATABASE_URL);
if (!["127.0.0.1", "localhost"].includes(dbUrl.hostname)) throw new Error("Use a local disposable test database");
const schema = "academy_portfolio_" + randomUUID().replaceAll("-", "");
const db = new Client({connectionString: dbUrl.href});
const key = randomBytes(32).toString("hex");
const lab = "local-profile-audit";
const generation = randomUUID();
let app;
let exit;
let origin;
function cookie(sub, reviewer = false) {
  const content = Buffer.from(JSON.stringify({sub, name:sub, exp:Math.floor(Date.now()/1000)+600, entitlements:Array.isArray(reviewer) ? reviewer : reviewer ? ["academy_reviewer"] : []})).toString("base64url");
  return "takatak_academy_session=" + content + "." + createHmac("sha256",key).update(content).digest("base64url");
}
async function post(path, user, body) {
  return fetch(origin + path, {method:"POST",headers:{origin, cookie:user, "Content-Type":"application/json"},body:JSON.stringify(body)});
}
const owner = cookie("learner"), other = cookie("another-learner"), teacher = cookie("teacher",true);
await db.connect();
try {
  await db.query("CREATE SCHEMA " + schema);
  await db.query("SET search_path TO " + schema);
  for (const file of ["001_academy","002_exam_attempt","003_lesson_workbook","004_private_exam_bank","005_program_awards","006_exam_ticket_once","007_lesson_revisions","009_lab_portfolio"]) {
    await db.query(await readFile(new URL("../db/"+file+".sql",import.meta.url),"utf8"));
  }
  dbUrl.searchParams.set("options","-c search_path="+schema);
  const reservation = createServer().listen(0, "127.0.0.1");
  await once(reservation, "listening");
  const port = reservation.address().port;
  await new Promise(resolve => reservation.close(resolve));
  origin = "http://localhost:" + port;
  function startCandidate(hold) {
    app = spawn(process.execPath,["node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p",String(port)],{
      env:{...process.env, ACADEMY_LEARNING_RECOVERY_HOLD:hold, DATABASE_URL:dbUrl.href, ACADEMY_SESSION_SECRET:key, ACADEMY_LABS_ENABLED:"true",
        ACADEMY_LAB_SHARING_ENABLED:"true", ACADEMY_LAB_SHARE_GENERATION:generation, TAKATAK_ACADEMY_SERVICE_TOKEN:key,
        TAKATAK_ACADEMY_LAUNCH_URL:"https://example.invalid/launch", TAKATAK_ACADEMY_EXCHANGE_URL:"https://example.invalid/exchange"},
      stdio:["ignore","ignore","inherit"],
    });
    exit = once(app,"exit");
  }
  startCandidate("false");
  let ready;
  for (let i=0; i<100; i++) {
    if (app.exitCode !== null) throw new Error("Candidate server exited");
    if (origin) {
      try { ready = await (await fetch(origin+"/api/ready")).json(); } catch {}
      if (ready?.ready) break;
    }
    await wait(200);
  }
  assert.equal(ready?.ready,true);
  assert.equal(ready.commit, (await readFile(".next/BUILD_ID","utf8")).trim());
  assert.match(ready.commit,/^[0-9a-f]{40}$/);
  assert.equal(ready.service,"takatak-academy");
  assert.equal(ready.identityBridge,"configured");
  assert.equal(ready.learningStorage,"ready");
  const healthResponse = await fetch(origin+"/api/health");
  assert.equal(healthResponse.status,200);
  assert.match(healthResponse.headers.get("cache-control"),/no-store/);
  const health = await healthResponse.json();
  assert.equal(health.service,"takatak-academy");
  assert.equal(health.status,"running");
  assert.equal(health.commit,ready.commit);
  // Never follow redirects to the placeholder V1 origin; these are local contract checks.
  const launch = await fetch(origin+"/auth/start", {redirect:"manual"});
  assert.equal(launch.status,303);
  const launchTarget = new URL(launch.headers.get("location"));
  assert.equal(launchTarget.origin,"https://example.invalid");
  assert.match(launchTarget.searchParams.get("state"),/^[A-Za-z0-9_-]{43}$/);
  assert.match(launch.headers.get("cache-control"),/no-store/);
  const expectedState = "a".repeat(43);
  for (const invalidState of ["b".repeat(43), "é".repeat(43), "a".repeat(42)]) {
    const callback = await fetch(origin+"/auth/callback?state="+encodeURIComponent(invalidState),{
      redirect:"manual",headers:{cookie:"takatak_academy_state="+expectedState}
    });
    assert.equal(callback.status,303);
    const destination = new URL(callback.headers.get("location"));
    assert.equal(destination.pathname,"/account");
    assert.equal(destination.searchParams.get("auth"),"failed");
    assert.match(callback.headers.get("cache-control"),/no-store/);
  }
  assert.equal((await fetch(origin+"/api/account/export")).status,401);
  // The root metadata template supplies the Academy suffix once.
  const routeManifest = JSON.parse(await readFile(new URL("./academy-public-routes.json", import.meta.url), "utf8"));
  const publicMetadataRoutes = [
    ...["/campus", "/organizations", "/universe"].map(path => ({path,kind:"static"})),
    {path:"/programs",kind:"directory"},
    ...routeManifest.programSlugs.map(slug => ({path:"/programs/"+slug,kind:"program"})),
    ...routeManifest.courseSlugs.map(slug => ({path:"/courses/"+slug,kind:"course"}))
  ];
  for (const route of publicMetadataRoutes) {
    const response = await fetch(origin+route.path, {redirect:"manual"});
    assert.equal(response.status,200,route.path);
    const html = await response.text();
    const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
    assert.ok(title,route.path+" missing title");
    assert.equal((title.match(/TAKATAK Academy/g)||[]).length,1,route.path+" duplicate brand");
    assert.ok(title.endsWith(" | TAKATAK Academy"),route.path+" missing root template suffix");
    if (route.kind === "directory")
      assert.ok((html.match(/class="program-card"/g)||[]).length >= 8,route.path+" missing program cards");
    if (route.kind === "program")
      assert.ok((html.match(/class="roadmap-item"/g)||[]).length >= 4,route.path+" incomplete program roadmap");
    if (route.kind === "course") {
      assert.ok(/class="lesson-list"/.test(html),route.path+" missing course outline");
      assert.ok((html.match(/class="lesson-item"/g)||[]).length >= 4,route.path+" incomplete course outline");
    }
  }
  console.log("Metadata and catalog HTTP checks passed: "+publicMetadataRoutes.length+" public routes, exactly one brand suffix.");
  // Synthetic, bounded requests only: never target a deployed Academy instance.
  const staff = cookie("transport-test-staff", ["academy_editor","academy_reviewer","academy_awards_admin"]);
  const bodyRoutes = [
    ["POST","/api/progress",1024,owner], ["POST","/api/exams",4096,owner],
    ["POST","/api/workbook",6000,owner], ["DELETE","/api/workbook",512,owner],
    ["DELETE","/api/account/workbooks",200,owner], ["POST","/api/awards",1024,owner],
    ["POST","/api/instructor/exams",110000,staff], ["POST","/api/instructor/exams/publish",1024,staff],
    ["POST","/api/instructor/lessons",35000,staff], ["POST","/api/instructor/lessons/publish",1024,staff],
    ["POST","/api/instructor/awards/revoke",1500,staff], ["POST","/api/portfolio",26000,owner],
    ["POST","/api/portfolio/review",14000,staff], ["POST","/api/portfolio/share",1024,owner]
  ];
  for (const [method,path,limit,user] of bodyRoutes) {
    const headers = {origin, cookie:user, "Content-Type":"application/json"};
    const send = async (options) => {
      const response=await fetch(origin+path,{...options,signal:AbortSignal.timeout(10000)});
      await response.arrayBuffer(); // Consume small, synthetic error responses before the next request.
      return response;
    };
    const known = await send({method,headers,body:"{}".padEnd(limit+1," ")});
    assert.equal(known.status,413,method+" "+path+" declared over-limit");
    assert.match(known.headers.get("cache-control")||"",/no-store/);
    const chunked = new ReadableStream({
      start(controller) {
        const encoder = new TextEncoder();
        controller.enqueue(encoder.encode("{}"));
        controller.enqueue(encoder.encode(" ".repeat(limit-1)));
        controller.close();
      }
    });
    const streamed = await send({method,headers,body:chunked,duplex:"half"});
    assert.equal(streamed.status,413,method+" "+path+" streamed over-limit");
    assert.match(streamed.headers.get("cache-control")||"",/no-store/);
    const exact = await send({method,headers,body:"{}".padEnd(limit," ")});
    assert.equal(exact.status,400,method+" "+path+" exact limit reaches domain validation");
    const malformed = await send({method,headers,body:"{"});
    assert.equal(malformed.status,400,method+" "+path+" malformed JSON");
    const media = await send({method,headers:{...headers,"Content-Type":"application/jsonp"},body:"{}"});
    assert.equal(media.status,415,method+" "+path+" invalid media type");
    const crossOrigin = await send({method,headers:{...headers,origin:"https://example.invalid"},body:"{}"});
    assert.equal(crossOrigin.status,403,method+" "+path+" cross-origin write");
    const guest = await send({method,headers:{origin,"Content-Type":"application/json"},body:"{}"});
    assert.equal(guest.status,user===staff?403:401,method+" "+path+" unauthenticated write");
    assert.match(guest.headers.get("cache-control")||"",/no-store/);
  }
  console.log("Request transport: 14 handlers x 7 HTTP checks passed against synthetic local identities.");
  // Synthetic entitlements and identity only, never a real provider or real learner.
  const accessCookie = (sub, entitlements) => {
    const payload=Buffer.from(JSON.stringify({sub,name:sub,exp:Math.floor(Date.now()/1000)+600,entitlements})).toString("base64url");
    return "takatak_academy_session="+payload+"."+createHmac("sha256",key).update(payload).digest("base64url");
  };
  const paid=accessCookie("paid-probe",["academy_plus"]);
  const protectedPath="/courses/shopify/checkout";
  const marker="Make taxes, shipping, return windows and contact options visible before payment.";
  for(const mode of [{}, {RSC:"1"}]){
    for(const user of ["", other]){
      const response=await fetch(origin+protectedPath,{headers:{...mode,...(user?{cookie:user}:{})}});
      assert.equal(response.status,200);
      assert.ok(!(await response.text()).includes(marker),"protected lesson leaked to guest/unentitled identity");
    }
    const permitted=await fetch(origin+protectedPath,{headers:{...mode,cookie:paid}});
    assert.equal(permitted.status,200);
    assert.ok((await permitted.text()).includes(marker),"entitled learner did not receive content");
    assert.match(permitted.headers.get("cache-control"),/no-store/);
  }
  const homeHtml=await (await fetch(origin+"/")).text();
  assert.match(homeHtml,/href="#main-content"/);
  assert.match(homeHtml,/<main id="main-content"/);
  const localized=await (await fetch(origin+"/portfolio?lang=fr",{headers:{cookie:owner}})).text();
  assert.match(localized,/lang="fr-CA"/);
  const deniedExam=await fetch(origin+"/api/instructor/exams?course=seo-aeo",{headers:{cookie:owner}});
  assert.equal(deniedExam.status,403);
  assert.match(deniedExam.headers.get("cache-control"),/no-store/);
  // Seed a fictional, independently reviewed bank and learner progress in disposable schema.
  const sample=Array.from({length:10},(_,i)=>({id:"synthetic"+i,prompt:"Synthetic reviewed question number "+i,choices:["Synthetic choice A","Synthetic choice B","Synthetic choice C","Synthetic choice D"],correctIndex:0,explanation:"PRIVATE_SYNTHETIC_EXPLANATION_"+i}));
  await db.query("INSERT INTO academy_exam_version(course_slug,version,status,questions,created_by,reviewed_by,published_at) VALUES('seo-aeo',1,'published',$1::jsonb,'synthetic-editor','synthetic-reviewer',now())",[JSON.stringify(sample)]);
  const learner="assessment-probe", learnerCookie=accessCookie(learner,[]);
  for(const lesson of ["search-fundamentals","topic-research","technical-foundations","aeo-citations","content-clusters","authority-links","measurement"]){
    await db.query("INSERT INTO academy_lesson_progress(master_identity_id,course_slug,lesson_slug) VALUES($1,'seo-aeo',$2)",[learner,lesson]);
  }
  const makeTicket=(source,version,questionIds)=>{
    const payload=Buffer.from(JSON.stringify({sub:learner,course:"seo-aeo",version,source,questionIds,expiresAt:Math.floor(Date.now()/1000)+600,nonce:randomUUID()})).toString("base64url");
    return payload+"."+createHmac("sha256",key).update("academy-exam-ticket:v1:").update(payload).digest("base64url");
  };
  const reviewedToken=makeTicket("private_reviewed",1,sample.slice(0,5).map(q=>q.id));
  const examBody={course:"seo-aeo",answers:[0,0,0,0,0],ticket:reviewedToken};
  assert.equal((await post("/api/exams",other,examBody)).status,403);
  const gradeResponse=await post("/api/exams",learnerCookie,examBody);
  assert.equal(gradeResponse.status,200,await gradeResponse.clone().text());
  assert.match(gradeResponse.headers.get("cache-control"),/no-store/);
  const gradeJson=await gradeResponse.json();
  assert.equal(gradeJson.source,"private_reviewed");
  assert.equal(gradeJson.grade.points,100);
  assert.deepEqual(gradeJson.grade.review,[]);
  assert.ok(!JSON.stringify(gradeJson).includes("PRIVATE_SYNTHETIC_EXPLANATION_"));
  assert.equal((await post("/api/exams",learnerCookie,examBody)).status,409);
  const practiceToken=makeTicket("public_practice",0,["q1","q2","q3","q4","q5"]);
  const practice=await post("/api/exams",learnerCookie,{...examBody,ticket:practiceToken});
  assert.equal(practice.status,200,await practice.clone().text());
  const practiceJson=await practice.json();
  assert.equal(practiceJson.source,"public_practice");
  assert.equal(practiceJson.grade.review.length,5);
  console.log("Extended HTTP checks passed: HTML/RSC paid denial & entitled access, skip navigation, FR-CA scope, instructor denial, reviewed aggregate only, cross-identity ticket denial, replay, practice feedback.");
  const api = "/api/portfolio";
  assert.equal((await fetch(origin+api)).status,401);
  const submit = (previous,submission) => post(api,owner,{lab,previous,submission,reviewer:"teacher"});
  const initial = await submit(0,"Fictional bakery field audit");
  assert.equal(initial.status,201, await initial.text());
  const retries = await Promise.all([submit(1,"Revised bakery audit"),submit(1,"Revised bakery audit")]);
  assert.deepEqual(retries.map(r=>r.status).sort(),[201,409]);
  const read = async user => (await (await fetch(origin+api,{headers:{cookie:user}})).json()).revisions;
  assert.equal((await read(other)).length,0);
  assert.equal((await read(owner)).length,2);
  const exported = await fetch(origin+api,{headers:{cookie:owner}});
  assert.equal(exported.status,200);
  assert.match(exported.headers.get("content-disposition"),/attachment; filename="academy-portfolio.json"/);
  assert.match(exported.headers.get("cache-control"),/no-store/);
  const exportedBody = await exported.json();
  assert.equal(exportedBody.version,1);
  assert.deepEqual(exportedBody.revisions.map(r=>r.revision),[2,1]);
  assert.equal(exportedBody.revisions[0].submission,"Revised bakery audit");
  assert.deepEqual((await read(other)),[]);
  const html = await (await fetch(origin+"/portfolio?lang=fr",{headers:{cookie:owner}})).text();
  assert.ok(html.includes("Mon portfolio de projets") && html.includes("Revised bakery audit"));
  const {id} = (await db.query("SELECT id FROM academy_lab_revision WHERE revision=2")).rows[0];
  const review = {id,decision:"accepted",feedback:"All three criteria are demonstrated.",scores:[2,2,2]};
  assert.equal((await post(api+"/review",owner,review)).status,403);
  assert.equal((await post(api+"/review",cookie("unassigned",true),review)).status,409);
  assert.equal((await post(api+"/review",teacher,review)).status,200);
  assert.equal((await post(api+"/review",teacher,review)).status,409);
  assert.equal((await read(owner))[0].decision,"accepted");
  const share = {lab,revision:2,action:"share",consent:true,generation};
  assert.equal((await post(api+"/share",owner,{...share,generation:undefined})).status,409);
  assert.equal((await post(api+"/share",owner,{...share,generation:randomUUID()})).status,409);
  assert.equal((await post(api+"/share",other,share)).status,404);
  assert.equal((await post(api+"/share",owner,{...share,consent:false})).status,400);
  async function newLink() {
    const response = await post(api+"/share",owner,share);
    assert.equal(response.status,201);
    return origin+(await response.json()).path;
  }
  const first = await newLink();
  const second = await newLink();
  assert.equal((await fetch(first)).status,404);
  assert.equal((await post(api+"/share",owner,{...share,generation:randomUUID()})).status,409);
  const shared = await fetch(second);
  assert.equal(shared.status,200);
  assert.match(shared.headers.get("cache-control"),/no-store/);
  assert.equal((await shared.text()).split("\n\n")[1],"Revised bakery audit");
  assert.equal((await post(api+"/share",owner,{...share,action:"revoke",generation:undefined,consent:false})).status,200);
  assert.equal((await fetch(second)).status,404);
  const third = await newLink();
  await db.query("UPDATE academy_lab_share SET expires_at=now()-interval '1 second'");
  assert.equal((await fetch(third)).status,404);
  console.log("Portfolio HTTP checks passed: private revisions, concurrent save, assigned review, export, consent, rotation, revocation, expiry and build identity.");

  // An isolated recovery process must block pre-existing authenticated sessions too.
  const entry = {course:"dashboard-essentials",lesson:"step-1",text:"Synthetic restored response"};
  assert.equal((await post("/api/workbook",owner,entry)).status,200);
  app.kill("SIGTERM");
  await exit;
  startCandidate("true");
  let held;
  for (let i=0; i<100; i++) {
    if (app.exitCode !== null) throw new Error("Recovery process exited");
    try {
      const response = await fetch(origin+"/api/ready");
      if (response.status === 503) { held = await response.json(); break; }
    } catch { /* Wait for this local process to start listening. */ }
    await wait(200);
  }
  assert.equal(held?.learningRecovery,"held");
  assert.equal(held.ready,false);
  assert.equal(held.commit,health.commit);
  assert.equal((await fetch(origin+"/api/health")).status,200);
  for (const path of ["/courses/dashboard-essentials/step-1","/api/account/export","/portfolio","/api/portfolio","/auth/start"]) {
    const response = await fetch(origin+path,{headers:{cookie:owner},redirect:"manual"});
    assert.equal(response.status,503,path);
    assert.match(response.headers.get("cache-control") || "",/no-store/);
    assert.equal(response.headers.get("set-cookie"),null);
    assert.ok(!(await response.text()).includes(entry.text));
  }
  assert.equal((await post("/api/workbook",owner,{...entry,text:"Blocked update"})).status,503);
  const result = await db.query("SELECT response_text FROM academy_activity_submission WHERE master_identity_id=$1 AND course_slug=$2 AND lesson_slug=$3",["learner",entry.course,entry.lesson]);
  assert.equal(result.rows[0]?.response_text,entry.text);
  console.log("Recovery isolation passed with an existing session, withheld reads and unchanged workbook.");
} finally {
  if (app && app.exitCode === null) { app.kill("SIGTERM"); await exit; }
  await db.query("DROP SCHEMA " + schema + " CASCADE");
  await db.end();
}
