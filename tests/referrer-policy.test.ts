import assert from "node:assert/strict";
import test from "node:test";
import { unstable_getResponseFromNextConfig } from "next/experimental/testing/server";
import nextConfig from "../next.config";
import { callbackRedirect } from "../src/lib/callback-redirect";

const origin = "https://academy.test";

test("Next applies one effective referrer policy on sensitive routes and their neighbours", async () => {
  const sensitive = [
    "/shared/example",
    "/shared/example?view=plain",
    "/auth/callback?code=example&state=example",
    "/api/account/export",
  ];
  const ordinary = ["/", "/sharedness", "/auth/callback-info", "/api/account/exported"];
  for (const path of [...sensitive, ...ordinary]) {
    const response = await unstable_getResponseFromNextConfig({ url: origin + path, nextConfig });
    const policy = sensitive.includes(path) ? "no-referrer" : "strict-origin-when-cross-origin";
    // Headers.get joins repeated fields. Exact equality also rejects contradictory values.
    assert.equal(response.headers.get("referrer-policy"), policy, path);
    assert.equal(response.headers.get("x-content-type-options"), "nosniff", path);
    assert.equal(response.headers.get("x-frame-options"), "SAMEORIGIN", path);
  }
});

test("callback redirects keep the query private on failure, success and fallback", () => {
  const url = origin + "/auth/callback?code=example&state=example";
  for (const [result, path] of [
    [{ ok: false }, "/account?auth=failed"],
    [{ ok: true, returnPath: "/portfolio" }, "/portfolio"],
    [{ ok: true, returnPath: undefined }, "/account"],
    [{ ok: true, returnPath: "//other.test/" }, "/account"],
  ] as const) {
    const response = callbackRedirect(url, result);
    assert.equal(response.status, 303);
    assert.equal(response.headers.get("location"), origin + path);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.equal(response.headers.get("referrer-policy"), "no-referrer");
  }
});
