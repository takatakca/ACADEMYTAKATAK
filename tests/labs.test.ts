import test from "node:test";
import assert from "node:assert/strict";
import { labs } from "../src/lib/labs";
import { getCourse, getLesson } from "../src/lib/catalog";
import { safeLearningReturnPath } from "../src/lib/return-path";

test("each applied lab links to a real lesson and has three bilingual criteria", () => {
  assert.equal(labs.length, new Set(labs.map(lab => lab.slug)).size);
  for (const lab of labs) {
    const course = getCourse(lab.course);
    assert.ok(course && getLesson(course, lab.lesson));
    assert.equal(lab.rubric.length, 3);
    for (const pair of [lab.title, lab.brief, ...lab.rubric]) {
      assert.equal(pair.length, 2);
      assert.ok(pair[0] && pair[1] && pair[0] !== pair[1]);
    }
  }
  assert.equal(safeLearningReturnPath("/portfolio"), "/portfolio");
});
