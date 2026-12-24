import test from "node:test";
import assert from "node:assert/strict";
import { awardsHeld, requireAvailableAwards } from "../src/lib/award-recovery";

test("award recovery preserves normal operation and treats malformed holds as held", () => {
  assert.equal(awardsHeld(undefined), false);
  assert.equal(awardsHeld("false"), false);
  for (const value of ["true", "1", "yes", "FALSE", "", " false"]) assert.equal(awardsHeld(value), true);
});

test("award availability follows the server process at call time", () => {
  const prior = process.env.ACADEMY_AWARD_RECOVERY_HOLD;
  try {
    process.env.ACADEMY_AWARD_RECOVERY_HOLD = "true";
    assert.throws(requireAvailableAwards, /award_recovery_hold/);
    process.env.ACADEMY_AWARD_RECOVERY_HOLD = "false";
    assert.doesNotThrow(requireAvailableAwards);
  } finally {
    if (prior === undefined) delete process.env.ACADEMY_AWARD_RECOVERY_HOLD;
    else process.env.ACADEMY_AWARD_RECOVERY_HOLD = prior;
  }
});
