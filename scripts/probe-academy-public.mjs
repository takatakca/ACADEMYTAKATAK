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
  console.log("Diagnostic completed; this is not a deployment or SSO/restore certification.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
