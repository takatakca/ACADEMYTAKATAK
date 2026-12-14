import test from "node:test";
import assert from "node:assert/strict";
import { inspectResponse, summarizeEndpoints } from "../scripts/probe-academy-public.mjs";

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
