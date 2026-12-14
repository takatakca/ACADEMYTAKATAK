// Read-only production evidence. No credentials, redirects, writes or deployment calls.
import { Resolver } from "node:dns/promises";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const host = "academy.takatak.ca";
const origin = "https://" + host;
const paths = ["/", "/api/health", "/api/ready"];
const routeManifest = JSON.parse(readFileSync(new URL("./academy-public-routes.json", import.meta.url), "utf8"));
if (!Array.isArray(routeManifest.courseSlugs) || routeManifest.courseSlugs.length !== 30 ||
    !Array.isArray(routeManifest.programSlugs) || routeManifest.programSlugs.length !== 8 ||
    new Set(routeManifest.courseSlugs).size !== routeManifest.courseSlugs.length ||
    new Set(routeManifest.programSlugs).size !== routeManifest.programSlugs.length) {
  throw new Error("Invalid Academy public route manifest");
}
const validSha = (value) => typeof value === "string" && value.length === 40 && /^[0-9a-f]{40}$/.test(value);
const safeText = (value) => typeof value === "string"
  ? value.replace(/[\u0000-\u001f\u007f]/g, " ").slice(0, 150) : null;
const titleFrom = (body) => safeText(body.match(/<title(?:\s[^>]*)?>([\s\S]*?)<\/title>/i)?.[1]?.trim());
const brandCount = (title) => (title?.match(/TAKATAK Academy/g) || []).length;

export function summarizeEndpoints(probes, candidateSha = null) {
  const [home, health, ready] = paths.map(path => probes.find(p => p.path === path));
  const commit = health?.commit;
  const publicReady = home?.http === 200 && /academy/i.test(home.title || "") && home.titleBrandCount === 1 &&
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
    result.title = /text\/html/i.test(contentType) ? titleFrom(body) : null;
    result.titleBrandCount = brandCount(result.title);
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

// Fixed public routes derived from the source curriculum manifest. No auth start, cookies, or writes.
export const guestRoutes = [
  {path: "/programs", kind: "directory"},
  ...routeManifest.programSlugs.map(slug => ({path: "/programs/" + slug, kind: "program-detail"})),
  ...routeManifest.courseSlugs.map(slug => ({path: "/courses/" + slug, kind: "course"})),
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
  if (!/text\/html/i.test(contentType) || http !== 200) return result;
  result.title = titleFrom(body);
  result.titleBrandCount = brandCount(result.title);
  const academy = /academy/i.test(result.title || "");
  const singleBrandSuffix = result.titleBrandCount === 1 && result.title?.endsWith(" | TAKATAK Academy");
  if (route.kind === "directory") {
    result.directory = /PROGRAM DIRECTORY/i.test(body) && /program-card/.test(body);
    result.pass = academy && singleBrandSuffix && result.directory;
  } else if (route.kind === "program-detail") {
    result.roadmapItems = (body.match(/class=["']roadmap-item["']/g) || []).length;
    result.pass = academy && singleBrandSuffix && result.roadmapItems >= 4;
  } else if (route.kind === "course") {
    result.courseOutline = /class=["']lesson-list["']/.test(body);
    result.lessonsListed = (body.match(/class=["']lesson-item["']/g) || []).length;
    result.pass = academy && singleBrandSuffix && result.courseOutline && result.lessonsListed >= 4;
  } else if (route.kind === "free") {
    result.lessonCopy = /class=["']lesson-copy["']/.test(body);
    result.practice = /PRACTICAL ACTIVITY/i.test(body);
    result.pass = academy && singleBrandSuffix && result.lessonCopy && result.practice;
  } else if (route.kind === "locked") {
    result.locked = /class=["']locked-panel["']/.test(body) &&
      /Content is protected until TAKATAK-V1 confirms your access/i.test(body);
    result.lessonCopy = /class=["']lesson-copy["']/.test(body);
    const protectedSample = [
      "Make taxes, shipping, return windows and contact options visible before payment",
      "Map checkout steps and note one source of friction"
    ];
    result.protectedSampleVisible = protectedSample.some(text => body.includes(text));
    result.pass = academy && singleBrandSuffix && result.locked && !result.lessonCopy && !result.protectedSampleVisible;
  }
  return result;
}

export function shouldProbeGuestRoutes(endpoints) {
  return endpoints.length === 3 && endpoints.every(item => item.http === 200);
}

export function summarizeGuestChecks(checks) {
  const passes = guestRoutes.filter(route =>
    checks.some(check => check.path === route.path && check.kind === route.kind && check.pass === true)).length;
  return {
    passed: passes, total: guestRoutes.length,
    routeCoverage: {programs: routeManifest.programSlugs.length, courses: routeManifest.courseSlugs.length},
    verdict: passes === guestRoutes.length ? "GUEST_SMOKE_PASS" : "GUEST_SMOKE_INCOMPLETE",
    authenticatedFlowsVerified: false
  };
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

async function mapWithConcurrency(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({length: Math.min(limit, items.length)}, async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index]);
    }
  }));
  return results;
}

// Public GET only. Never follows login redirects or sends cookies/credentials.
async function probeCoolifyPanel() {
  const panelOrigin = "https://coolify.takatak.ca";
  try {
    const response = await fetch(panelOrigin + "/", {
      method: "GET", redirect: "manual", credentials: "omit",
      headers: {"Cache-Control": "no-cache", Accept: "text/html"},
      signal: AbortSignal.timeout(8000)
    });
    const result = {http: response.status, redirectPresent: response.status >= 300 && response.status < 400};
    if (response.status === 200 && /text\/html/i.test(response.headers.get("content-type") || "")) {
      const body = await limitedBody(response, 256 * 1024);
      result.title = titleFrom(body);
    } else {
      await response.body?.cancel().catch(() => {});
    }
    return result;
  } catch (err) {
    return {http: null, error: safeText(err?.cause?.code || err?.code || err?.name) || "REQUEST_FAILED", detail: safeText(err?.message)};
  }
}

async function main() {
  const timestamp = new Date().toISOString();
  const [dns, controlDns, coolifyDns, panel, ...endpoints] = await Promise.all([
    dnsEvidence(host), dnsEvidence("github.com"), dnsEvidence("coolify.takatak.ca"),
    probeCoolifyPanel(), ...paths.map(probe)
  ]);
  const evidence = {timestamp, origin, dns, controlDns, endpoints,
    ...summarizeEndpoints(endpoints, process.env.CANDIDATE_SHA)};
  console.log("ACADEMY_PUBLIC_EVIDENCE " + JSON.stringify(evidence));
  console.log("ACADEMY_COOLIFY_PANEL_EVIDENCE " + JSON.stringify({
    timestamp, host: "coolify.takatak.ca", dns: coolifyDns, panel,
    signInAttempted: false, inventoryVerified: false
  }));
  const coreEndpointsOk = endpoints.length === 3 && endpoints.every(item => item.http === 200);
  const guestChecks = coreEndpointsOk ? await mapWithConcurrency(guestRoutes, 4, probeGuest) : [];
  console.log("ACADEMY_GUEST_EVIDENCE " + JSON.stringify({
    timestamp: new Date().toISOString(), origin, skipped: !coreEndpointsOk,
    skipReason: coreEndpointsOk ? null : "core endpoint probe did not return HTTP 200 for all three routes",
    checks: guestChecks, ...summarizeGuestChecks(guestChecks)
  }));
  console.log("Diagnostic completed; this is not a deployment or SSO/restore certification.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
