import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { courses } from "../src/lib/catalog";
import { programs, getProgramCourses } from "../src/lib/programs";

const manifest = JSON.parse(readFileSync(new URL("../scripts/academy-public-routes.json", import.meta.url), "utf8"));

test("public route manifest exactly matches all Academy courses and programs", () => {
  assert.deepEqual([...manifest.courseSlugs].sort(), courses.map(course => course.slug).sort());
  assert.deepEqual([...manifest.programSlugs].sort(), programs.map(program => program.slug).sort());
  assert.equal(courses.length, 30);
  assert.equal(programs.length, 8);
  assert.equal(new Set(manifest.courseSlugs).size, manifest.courseSlugs.length);
  assert.equal(new Set(manifest.programSlugs).size, manifest.programSlugs.length);
});

test("all 151 Academy lessons have valid editorial structure and practical activities", () => {
  const lessons = courses.flatMap(course => course.lessons.map(lesson => ({course, lesson})));
  assert.equal(lessons.length, 151);
  for (const course of courses) {
    assert.ok(course.title.trim().length >= 4, course.slug + " missing title");
    assert.ok(course.description.trim().length >= 30, course.slug + " missing description");
    assert.ok(course.outcome.trim().length >= 20, course.slug + " missing learning outcome");
    assert.ok(Number.isFinite(course.estimatedHours) && course.estimatedHours > 0, course.slug + " invalid duration");
    assert.ok(course.lessons.length >= 4, course.slug + " too few lessons");
    assert.equal(new Set(course.lessons.map(lesson => lesson.slug)).size, course.lessons.length,
      course.slug + " has duplicate lesson identifiers");
    for (const lesson of course.lessons) {
      assert.ok(lesson.title.trim().length >= 4, course.slug + " has an untitled lesson");
      assert.ok(Number.isFinite(lesson.duration) && lesson.duration >= 5 && lesson.duration <= 180,
        course.slug + "/" + lesson.slug + " invalid lesson duration");
      assert.ok(["free","plus","purchase"].includes(lesson.access), course.slug + "/" + lesson.slug + " invalid access");
      assert.ok(Array.isArray(lesson.content) && lesson.content.length >= 1,
        course.slug + "/" + lesson.slug + " has no lesson content");
      assert.ok(lesson.content.every(paragraph => typeof paragraph === "string" && paragraph.trim().length > 0),
        course.slug + "/" + lesson.slug + " has empty lesson content");
      assert.ok(typeof lesson.activity === "string" && lesson.activity.trim().length >= 12,
        course.slug + "/" + lesson.slug + " has no practical activity");
      const allText = [lesson.title, ...lesson.content, lesson.activity].join(" ");
      assert.doesNotMatch(allText, /\b(?:TODO|TBD|lorem ipsum|insert content here)\b/i,
        course.slug + "/" + lesson.slug + " contains a placeholder");
    }
  }
  for (const program of programs) {
    const mapped = getProgramCourses(program);
    assert.equal(mapped.length, program.courseSlugs.length, program.slug + " has a missing course");
    assert.ok(mapped.length >= 4, program.slug + " has an incomplete path");
  }
});
