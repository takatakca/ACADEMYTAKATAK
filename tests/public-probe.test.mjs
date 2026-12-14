import test from "node:test";
import assert from "node:assert/strict";
import { inspectResponse, summarizeEndpoints, guestRoutes, inspectGuestResponse, summarizeGuestChecks, shouldProbeGuestRoutes } from "../scripts/probe-academy-public.mjs";

const sha = "a".repeat(40);
const ready = {service: "takatak-academy", commit: sha, ready: true,
  identityBridge: "configured", learningStorage: "ready"};
const health = {service: "takatak-academy", commit: sha, status: "running"};
const json = (path, status, data) => inspectResponse(path, status, JSON.stringify(data), "application/json");
const complete = [
  inspectResponse("/", 200, "<html><title>TAKATAK Academy | Learn. Build. Grow.</title></html>", "text/html"),
  json("/api/health", 200, health),
  json("/api/ready", 200, ready)
];

test("public evidence requires same valid Academy SHA, both endpoints and unique homepage branding", () => {
  const result = summarizeEndpoints(complete, sha);
  assert.deepEqual(result, {verdict: "PUBLIC_ENDPOINTS_READY", servedCommit: sha,
    candidateMatches: true, productionCertified: false});
  assert.equal(summarizeEndpoints(complete, "b".repeat(40)).candidateMatches, false);
  assert.equal(summarizeEndpoints(complete).candidateMatches, null);
  const duplicateHome = [{...complete[0], titleBrandCount: 2}, ...complete.slice(1)];
  assert.equal(summarizeEndpoints(duplicateHome, sha).verdict, "PUBLIC_ENDPOINTS_UNVERIFIED");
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
});

test("public route manifest covers the complete 30-course and 8-program source inventory", () => {
  const courses = guestRoutes.filter(route => route.kind === "course");
  const programs = guestRoutes.filter(route => route.kind === "program-detail");
  assert.equal(courses.length, 30);
  assert.equal(programs.length, 8);
  assert.equal(new Set(guestRoutes.map(route => route.path)).size, guestRoutes.length);
  assert.ok(courses.every(route => /^\/courses\/[a-z0-9-]+$/.test(route.path)));
  assert.ok(programs.every(route => /^\/programs\/[a-z0-9-]+$/.test(route.path)));
});

test("guest smoke detects the duplicated brand suffix and requires complete route structures", () => {
  const html = "text/html", jsonType = "application/json";
  const suffix = " | TAKATAK Academy";
  const makeHtml = (pageTitle, body) => "<title>" + pageTitle + "</title>" + body;
  const results = guestRoutes.map(route => {
    if (route.kind === "private-export") return inspectGuestResponse(route,401,"",jsonType,"private, no-store, max-age=0");
    if (route.kind === "private-instructor") return inspectGuestResponse(route,403,"",jsonType,"private, no-store");
    if (route.kind === "directory") return inspectGuestResponse(route,200,makeHtml("Learning Programs"+suffix,"PROGRAM DIRECTORY <a class='program-card'>"),html);
    if (route.kind === "program-detail") return inspectGuestResponse(route,200,makeHtml("Program"+suffix,'<div class="roadmap-item"></div>'.repeat(4)),html);
    if (route.kind === "course") return inspectGuestResponse(route,200,makeHtml("Course"+suffix,'<div class="lesson-list">'+('<a class="lesson-item"></a>'.repeat(4))+'</div>'),html);
    if (route.kind === "free") return inspectGuestResponse(route,200,makeHtml("Free lesson"+suffix,'<div class="lesson-copy">Free lesson</div>PRACTICAL ACTIVITY'),html);
    if (route.kind === "locked") return inspectGuestResponse(route,200,makeHtml("Locked lesson"+suffix,'<section class="locked-panel">Content is protected until TAKATAK-V1 confirms your access.</section>'),html);
    throw new Error("Unhandled route kind "+route.kind);
  });
  assert.deepEqual(summarizeGuestChecks(results),{
    passed:guestRoutes.length,total:guestRoutes.length,
    routeCoverage:{programs:8,courses:30},
    verdict:"GUEST_SMOKE_PASS",authenticatedFlowsVerified:false
  });
  const duplicate = inspectGuestResponse(guestRoutes.find(r=>r.kind==="directory"),200,
    makeHtml("Learning Programs"+suffix+suffix,"PROGRAM DIRECTORY <a class='program-card'>"),html);
  assert.equal(duplicate.titleBrandCount,2);
  assert.equal(duplicate.pass,false);
  const missingRoadmap = inspectGuestResponse(guestRoutes.find(r=>r.kind==="program-detail"),200,
    makeHtml("Program"+suffix,'<div class="roadmap-item"></div>'),html);
  assert.equal(missingRoadmap.pass,false);
  const missingLessons = inspectGuestResponse(guestRoutes.find(r=>r.kind==="course"),200,
    makeHtml("Course"+suffix,'<div class="lesson-list"><a class="lesson-item"></a></div>'),html);
  assert.equal(missingLessons.pass,false);
  const exp = guestRoutes.find(r=>r.kind==="private-export");
  assert.equal(inspectGuestResponse(exp,200,"",jsonType,"no-store").pass,false);
  assert.equal(inspectGuestResponse(exp,401,"",jsonType,"private").pass,false);
});

test("guest route matrix is skipped when any core endpoint is unavailable", () => {
  assert.equal(shouldProbeGuestRoutes([
    {path:"/",http:200},{path:"/api/health",http:200},{path:"/api/ready",http:200}
  ]),true);
  assert.equal(shouldProbeGuestRoutes([
    {path:"/",http:200},{path:"/api/health",http:null},{path:"/api/ready",http:200}
  ]),false);
  assert.equal(shouldProbeGuestRoutes([
    {path:"/",http:200},{path:"/api/health",http:200},{path:"/api/ready",http:503}
  ]),false);
  assert.equal(shouldProbeGuestRoutes([{path:"/",http:200}]),false);
});
