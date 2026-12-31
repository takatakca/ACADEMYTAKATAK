import test from "node:test";
import assert from "node:assert/strict";
import { headerRules, noReferrerSources, securityHeaders } from "../src/lib/security-headers";
import { privatePaths, publicPaths, publicOrigin } from "../src/lib/public-pages";

test("baseline security headers are set on every response", () => {
  const headers = Object.fromEntries(securityHeaders.map(h => [h.key, h.value]));
  assert.equal(headers["X-Content-Type-Options"], "nosniff");
  assert.equal(headers["X-Frame-Options"], "SAMEORIGIN");
  assert.equal(headers["Referrer-Policy"], "strict-origin-when-cross-origin");
});

test("token and personal-data routes override the global referrer policy", () => {
  const global = headerRules.findIndex(rule => rule.source === "/:path*");
  for (const source of ["/shared/:token*", "/auth/callback", "/api/account/export"]) {
    assert.ok(noReferrerSources.includes(source), source);
    const index = headerRules.findIndex(rule => rule.source === source);
    assert.ok(index > global, source);
    assert.deepEqual(headerRules[index].headers, [{ key: "Referrer-Policy", value: "no-referrer" }]);
  }
});

test("sitemap lists unique overview pages only", () => {
  const paths = publicPaths();
  assert.equal(new Set(paths).size, paths.length);
  assert.ok(paths.some(p => p.startsWith("/courses/")) && paths.some(p => p.startsWith("/programs/")));
  for (const path of paths) {
    assert.ok(!privatePaths.some(prefix => path.startsWith(prefix)), path);
    assert.ok(path.split("/").length <= 3, "lesson or exam page in sitemap: " + path);
  }
  assert.equal(new URL(publicOrigin).protocol, "https:");
});
