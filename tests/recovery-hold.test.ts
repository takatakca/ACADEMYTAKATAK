import test from "node:test";
import assert from "node:assert/strict";
import { allowDuringRecovery, learningRecoveryHeld } from "../src/lib/recovery-hold";

test("explicit isolation holds even with a malformed setting", () => {
  for (const v of ["true","", "FALSE", "0", " false", "YES"]) assert.ok(learningRecoveryHeld(v));
  assert.equal(learningRecoveryHeld(undefined), false);
  assert.equal(learningRecoveryHeld("false"), false);
});

test("only GET and HEAD on exact operational paths can pass through a held application", () => {
  for (const path of ["/api/ready","/api/health"]) {
    for (const method of ["GET","HEAD"]) assert.ok(allowDuringRecovery(path, method));
    for (const method of ["POST","PUT","PATCH","DELETE","OPTIONS"]) assert.equal(allowDuringRecovery(path,method),false);
  }
  for (const path of ["/","/api/health/details","/api/ready/","/auth/start","/api/account/export","/api/portfolio","/account","/api/workbook","/api/instructor/lessons","/verify/id","/courses","/shared/link"]) {
    assert.equal(allowDuringRecovery(path,"GET"),false);
  }
});
