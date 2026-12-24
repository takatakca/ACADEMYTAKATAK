import assert from "node:assert/strict";
import test from "node:test";
import { identityBridgeConfigured, parseBridgeEndpoint } from "../src/lib/bridge-config";

const valid = {
  NODE_ENV: "production",
  TAKATAK_ACADEMY_LAUNCH_URL: "https://example.invalid/launch",
  TAKATAK_ACADEMY_EXCHANGE_URL: "https://example.invalid/exchange",
  TAKATAK_ACADEMY_SERVICE_TOKEN: "x".repeat(20),
  ACADEMY_SESSION_SECRET: "y".repeat(32)
};

test("identity bridge configuration requires both valid endpoints and minimum key lengths", () => {
  assert.equal(identityBridgeConfigured(valid), true);
  for (const field of ["TAKATAK_ACADEMY_LAUNCH_URL", "TAKATAK_ACADEMY_EXCHANGE_URL"] as const) {
    for (const value of [undefined, "", "broken", "http://example.invalid/path", "http://localhost/path",
      "https://user:pass@example.invalid/path", "https://example.invalid/#fragment", " https://example.invalid/path"]) {
      assert.equal(identityBridgeConfigured({...valid, [field]: value}), false);
    }
  }
  assert.equal(identityBridgeConfigured({...valid, TAKATAK_ACADEMY_SERVICE_TOKEN: "x".repeat(19)}), false);
  assert.equal(identityBridgeConfigured({...valid, ACADEMY_SESSION_SECRET: "y".repeat(31)}), false);
});

test("only explicit loopback HTTP is allowed outside production", () => {
  assert.equal(parseBridgeEndpoint("http://localhost:3000/launch", false)?.hostname, "localhost");
  assert.equal(parseBridgeEndpoint("http://127.0.0.1:3000/exchange", false)?.hostname, "127.0.0.1");
  assert.equal(parseBridgeEndpoint("ftp://localhost/launch", false), null);
  assert.equal(parseBridgeEndpoint("http://localhost.example.invalid/launch", false), null);
  assert.equal(parseBridgeEndpoint("http://localhost:3000/launch", true), null);
});
