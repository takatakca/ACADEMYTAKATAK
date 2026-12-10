import assert from "node:assert/strict";
import test from "node:test";
import { releaseCommit } from "../src/lib/release";

test("only a full Git SHA identifies a release build", () => {
  const sha = "0123456789abcdef0123456789abcdef01234567";
  assert.equal(releaseCommit(sha), sha);
  for (const invalid of [undefined, "", sha.slice(0, 7), sha + "\n", "g".repeat(40)]) {
    assert.equal(releaseCommit(invalid), null);
  }
});
