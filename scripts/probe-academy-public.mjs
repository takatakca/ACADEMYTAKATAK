// Read-only production evidence. No credentials, redirects, writes or deployment calls.
import { Resolver } from "node:dns/promises";
import { pathToFileURL } from "node:url";

const host = "academy.takatak.ca";
const origin = "https://" + host;
const paths = ["/", "/api/health", "/api/ready"];
const validSha = (value) => typeof value === "string" && value.length === 40 && /^[0-9a-f]{40}$/.test(value);
const safeText = (value) => typeof value === "string"
  ? value.replace(/[\u0000-\u001f\u007f]/g, " ").slice(0, 150) : null;

export function summarizeEndpoints(probes, candidateSha = null) {
  const [home, health, ready] = paths.map(path => probes.find(p => p.path === path));
  const commit = health?.commit;
  const publicReady = home?.http === 200 && /academy/i.test(home.title || "") &&
    health?.http === 200 && health.service === "takatak-academy" && health.status === "running" &&
    ready?.http === 200 && ready.service === "takatak-academy" && ready.ready === true &&
    ready.identityBridge === "configured" && ready.learningStorage === "ready" &&
    validSha(commit) && ready.commit === commit;
  return {
    verdict: publicReady ? "PUBLIC_ENDPOINTS_READY" : "PUBLIC_ENDPOINTS_UNVERIFIED",
    servedCommit: publicReady ? commit : null,
    candidateMatches: publicReady && validSha(candidateSha) ? commit === candidateSha : null,
    productionCertified: false
  };
}

export function inspectResponse(path, http, body, contentType = "") {
  const result = { path, http };
  if (path === "/") {
    result.title = /text\/html/i.test(contentType)
      ? safeText(body.match(/<title(?:\s[^>]*)?>([\s\S]*?)<\/title>/i)?.[1]?.trim()) : null;
    return result;
  }
  try {
    if (!/application\/json/i.test(contentType)) throw new Error("unexpected_content_type");
    const json = JSON.parse(body);
    result.service = safeText(json?.service);
    result.commit = validSha(json?.commit) ? json.commit : null;
    if (path === "/api/health") result.status = safeText(json?.status);
    if (path === "/api/ready") {
      result.ready = json?.ready === true;
      result.identityBridge = safeText(json?.identityBridge);
      result.learningStorage = safeText(json?.learningStorage);
    }
  } catch {
    result.error = "INVALID_JSON_RESPONSE";
  }
  return result;
}

async function limitedBody(response, limit) {
  const reader = response.body?.getReader();
  if (!reader) return "";
  const parts = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) throw Object.assign(new Error("response_limit"), { code: "RESPONSE_LIMIT" });
      parts.push(Buffer.from(value));
    }
    return Buffer.concat(parts).toString("utf8");
  } finally {
    await reader.cancel().catch(() => {});
  }
}

async function probe(path) {
  let http = null;
  try {
    const response = await fetch(origin + path, {
      method: "GET", redirect: "manual", credentials: "omit",
      headers: { "Cache-Control": "no-cache", Accept: path === "/" ? "text/html" : "application/json" },
      signal: AbortSignal.timeout(8000)
    });
    http = response.status;
    const body = await limitedBody(response, path === "/" ? 1024 * 1024 : 32 * 1024);
    return inspectResponse(path, http, body, response.headers.get("content-type") || "");
  } catch (err) {
    return {path, http, error: safeText(err?.cause?.code || err?.code || err?.name) || "REQUEST_FAILED"};
  }
}

// Public, fixed guest routes. No auth start, cookies, writes or private response bodies.
const guestRoutes = [
  {path: "/programs", kind: "directory"},
  {path: "/courses/seo-aeo/search-fundamentals", kind: "free"},
  {path: "/courses/shopify/store-model", kind: "free"},
  {path: "/courses/shopify/checkout", kind: "locked"},
  {path: "/api/account/export", kind: "private-export", expected: 401},
  {path: "/api/instructor/exams?course=seo-aeo", kind: "private-instructor", expected: 403}
];

export function inspectGuestResponse(route, http, body = "", contentType = "", cacheControl = "") {
  const result = {path: route.path, kind: route.kind, http, pass: false};
  if (route.kind.startsWith("private-")) {
    result.noStore = /(?:^|,)\s*no-store\s*(?:,|$)/i.test(cacheControl);
    result.pass = http === route.expected && /application\/json/i.test(contentType) && result.noStore;
    return result;
  }
  const html = /text\/html/i.test(contentType);
  if (!html || http !== 200) return result;
  result.title = safeText(body.match(/<title(?:\s[^>]*)?>([\s\S]*?)<\/title>/i)?.[1]?.trim());
  const academy = /academy/i.test(result.title || "");
  if (route.kind === "directory") {
    result.directory = /PROGRAM DIRECTORY/i.test(body) && /program-card/.test(body);
    result.pass = academy && result.directory;
  } else if (route.kind === "free") {
    result.lessonCopy = /class=["']lesson-copy["']/.test(body);
    result.practice = /PRACTICAL ACTIVITY/i.test(body);
    result.pass = academy && result.lessonCopy && result.practice;
  } else if (route.kind === "locked") {
    result.locked = /class=["']locked-panel["']/.test(body) &&
      /Content is protected until TAKATAK-V1 confirms your access/i.test(body);
    result.lessonCopy = /class=["']lesson-copy["']/.test(body);
    // One known protected passage and activity are checked without recording their contents.
    const protectedSample = [
      "Make taxes, shipping, return windows and contact options visible before payment",
      "Map checkout steps and note one source of friction"
    ];
    result.protectedSampleVisible = protectedSample.some(text => body.includes(text));
    result.pass = academy && result.locked && !result.lessonCopy && !result.protectedSampleVisible;
  }
  return result;
}

export function summarizeGuestChecks(checks) {
  const passes = guestRoutes.filter(route =>
    checks.some(check => check.path === route.path && check.kind === route.kind && check.pass === true)).length;
  return {passed: passes, total: guestRoutes.length,
    verdict: passes === guestRoutes.length ? "GUEST_SMOKE_PASS" : "GUEST_SMOKE_INCOMPLETE",
    authenticatedFlowsVerified: false};
}

async function probeGuest(route) {
  let http = null;
  try {
    const privateRoute = route.kind.startsWith("private-");
    const response = await fetch(origin + route.path, {
      method: "GET", redirect: "manual", credentials: "omit",
      headers: {"Cache-Control": "no-cache", Accept: privateRoute ? "application/json" : "text/html"},
      signal: AbortSignal.timeout(8000)
    });
    http = response.status;
    const contentType = response.headers.get("content-type") || "";
    const cacheControl = response.headers.get("cache-control") || "";
    // Do not read protected API bodies at all, even on an unexpected 200.
    if (privateRoute) {
      await response.body?.cancel().catch(() => {});
      return inspectGuestResponse(route, http, "", contentType, cacheControl);
    }
    return inspectGuestResponse(route, http, await limitedBody(response, 1024 * 1024),
      contentType, cacheControl);
  } catch (err) {
    return {path: route.path, kind: route.kind, http, pass: false,
      error: safeText(err?.cause?.code || err?.code || err?.name) || "REQUEST_FAILED"};
  }
}

async function dnsEvidence(name) {
  const resolver = new Resolver({timeout: 2000, tries: 2});
  const results = await Promise.allSettled([resolver.resolve4(name), resolver.resolve6(name)]);
  return Object.fromEntries(results.map((result, i) => [
    i === 0 ? "A" : "AAAA",
    result.status === "fulfilled" ? {answers: result.value} :
      {error: safeText(result.reason?.code) || "DNS_QUERY_FAILED"}
  ]));
}

async function main() {
  const timestamp = new Date().toISOString();
  const [dns, controlDns, ...endpoints] = await Promise.all([
    dnsEvidence(host), dnsEvidence("github.com"), ...paths.map(probe)
  ]);
  const evidence = {timestamp, origin, dns, controlDns, endpoints,
    ...summarizeEndpoints(endpoints, process.env.CANDIDATE_SHA)};
  // One JSON record, allowlisted fields only; never log response bodies or redirect URLs.
  console.log("ACADEMY_PUBLIC_EVIDENCE " + JSON.stringify(evidence));
  const guestChecks = await Promise.all(guestRoutes.map(probeGuest));
  console.log("ACADEMY_GUEST_EVIDENCE " + JSON.stringify({timestamp: new Date().toISOString(), origin,
    checks: guestChecks, ...summarizeGuestChecks(guestChecks)}));
  console.log("Diagnostic completed; this is not a deployment or SSO/restore certification.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
