import test from "node:test";
import assert from "node:assert/strict";
import { inspectResponse, summarizeEndpoints, inspectGuestResponse, summarizeGuestChecks } from "../scripts/probe-academy-public.mjs";

const sha = "a".repeat(40);
const ready = {service: "takatak-academy", commit: sha, ready: true,
  identityBridge: "configured", learningStorage: "ready"};
const health = {service: "takatak-academy", commit: sha, status: "running"};
const json = (path, status, data) => inspectResponse(path, status, JSON.stringify(data), "application/json");
const complete = [
  inspectResponse("/", 200, "<html><title>TAKATAK Academy</title></html>", "text/html"),
  json("/api/health", 200, health),
  json("/api/ready", 200, ready)
];

test("public evidence requires same valid Academy SHA, both endpoints and successful homepage", () => {
  const result = summarizeEndpoints(complete, sha);
  assert.deepEqual(result, {verdict: "PUBLIC_ENDPOINTS_READY", servedCommit: sha,
    candidateMatches: true, productionCertified: false});
  assert.equal(summarizeEndpoints(complete, "b".repeat(40)).candidateMatches, false);
  assert.equal(summarizeEndpoints(complete).candidateMatches, null);
  for (const replacement of [
    json("/api/ready", 503, ready),
    json("/api/ready", 200, {...ready, commit: "b".repeat(40)}),
    json("/api/ready", 200, {...ready, ready: false}),
    json("/api/ready", 200, {...ready, learningStorage: "not_ready"}),
    json("/api/ready", 200, {...ready, service: "other-app"}),
    {path: "/api/ready", http: null, error: "ENOTFOUND"}
  ]) assert.equal(summarizeEndpoints([...complete.slice(0, 2), replacement], sha).verdict,
    "PUBLIC_ENDPOINTS_UNVERIFIED");
});

test("redirects, HTML masquerading as JSON, invalid commit and missing title never certify", () => {
  assert.equal(inspectResponse("/api/ready", 200, "<html>Error</html>", "text/html").error, "INVALID_JSON_RESPONSE");
  assert.equal(json("/api/ready", 200, {...ready, commit: "short"}).commit, null);
  assert.equal(summarizeEndpoints([{...complete[0], http: 302}, ...complete.slice(1)]).verdict,
    "PUBLIC_ENDPOINTS_UNVERIFIED");
  assert.equal(summarizeEndpoints([{...complete[0], title: "Unrelated site"}, ...complete.slice(1)]).verdict,
    "PUBLIC_ENDPOINTS_UNVERIFIED");
  assert.equal(summarizeEndpoints([]).productionCertified, false);
});

test("guest smoke requires six distinct expected routes and protected API no-store denial", () => {
  const html = "text/html", jsonType = "application/json";
  const base = "<title>TAKATAK Academy</title>";
  const directory = {path:"/programs",kind:"directory"};
  const free = {path:"/courses/seo-aeo/search-fundamentals",kind:"free"};
  const free2 = {path:"/courses/shopify/store-model",kind:"free"};
  const locked = {path:"/courses/shopify/checkout",kind:"locked"};
  const exp = {path:"/api/account/export",kind:"private-export",expected:401};
  const instructor = {path:"/api/instructor/exams?course=seo-aeo",kind:"private-instructor",expected:403};
  const freeHtml = base+'<div class="lesson-copy">Free lesson</div>PRACTICAL ACTIVITY';
  const lockHtml = base+'<section class="locked-panel">Content is protected until TAKATAK-V1 confirms your access.</section>';
  const good = [
    inspectGuestResponse(directory,200,base+"PROGRAM DIRECTORY <a class='program-card'>",html),
    inspectGuestResponse(free,200,freeHtml,html),
    inspectGuestResponse(free2,200,freeHtml,html),
    inspectGuestResponse(locked,200,lockHtml,html),
    inspectGuestResponse(exp,401,"",jsonType,"private, no-store, max-age=0"),
    inspectGuestResponse(instructor,403,"",jsonType,"private, no-store")
  ];
  assert.deepEqual(summarizeGuestChecks(good),{passed:6,total:6,verdict:"GUEST_SMOKE_PASS",authenticatedFlowsVerified:false});
  assert.equal(summarizeGuestChecks(good.slice(0,5)).verdict,"GUEST_SMOKE_INCOMPLETE");
  assert.equal(summarizeGuestChecks(Array(6).fill(good[0])).passed,1);
  assert.equal(inspectGuestResponse(exp,200,"",jsonType,"no-store").pass,false);
  assert.equal(inspectGuestResponse(exp,401,"",jsonType,"private").pass,false);
  assert.equal(inspectGuestResponse(instructor,403,"",html,"no-store").pass,false);
  assert.equal(inspectGuestResponse(free,200,base,html).pass,false);
  assert.equal(inspectGuestResponse(locked,200,lockHtml+freeHtml,html).pass,false);
  assert.equal(inspectGuestResponse(locked,200,lockHtml+"Map checkout steps and note one source of friction",html).pass,false);
  assert.equal(inspectGuestResponse(locked,302,lockHtml,html).pass,false);
});
