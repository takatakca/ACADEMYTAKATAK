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
let app;
let exit;
let origin;
function cookie(sub, reviewer = false) {
  const content = Buffer.from(JSON.stringify({sub, name:sub, exp:Math.floor(Date.now()/1000)+600, entitlements:reviewer ? ["academy_reviewer"] : []})).toString("base64url");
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
  app = spawn(process.execPath,["node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p",String(port)],{
    env:{...process.env, DATABASE_URL:dbUrl.href, ACADEMY_SESSION_SECRET:key, ACADEMY_LABS_ENABLED:"true",
      ACADEMY_LAB_SHARING_ENABLED:"true", TAKATAK_ACADEMY_SERVICE_TOKEN:key,
      TAKATAK_ACADEMY_LAUNCH_URL:"https://example.invalid/launch", TAKATAK_ACADEMY_EXCHANGE_URL:"https://example.invalid/exchange"},
    stdio:["ignore","ignore","inherit"],
  });
  exit = once(app,"exit");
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
  const share = {lab,revision:2,action:"share",consent:true};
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
  const shared = await fetch(second);
  assert.equal(shared.status,200);
  assert.match(shared.headers.get("cache-control"),/no-store/);
  assert.equal((await shared.text()).split("\n\n")[1],"Revised bakery audit");
  assert.equal((await post(api+"/share",owner,{...share,action:"revoke"})).status,200);
  assert.equal((await fetch(second)).status,404);
  const third = await newLink();
  await db.query("UPDATE academy_lab_share SET expires_at=now()-interval '1 second'");
  assert.equal((await fetch(third)).status,404);
  console.log("Portfolio HTTP checks passed: private revisions, concurrent save, assigned review, export, consent, rotation, revocation, expiry and build identity.");
} finally {
  if (app && app.exitCode === null) { app.kill("SIGTERM"); await exit; }
  await db.query("DROP SCHEMA " + schema + " CASCADE");
  await db.end();
}
