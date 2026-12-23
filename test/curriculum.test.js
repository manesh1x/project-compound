import assert from "node:assert/strict";
import { test } from "node:test";
import { LESSONS, PHASES } from "../js/curriculum.js";

test("lesson ids are unique and belong to a real phase", () => {
  assert.equal(new Set(LESSONS.map((l) => l.id)).size, LESSONS.length);
  for (const l of LESSONS)
    assert.ok(
      PHASES.some((p) => p.n === l.phase),
      l.id,
    );
});

test("every quiz answer points at a real option and explains itself", () => {
  for (const l of LESSONS)
    for (const q of l.quiz) {
      assert.ok(q.a >= 0 && q.a < q.o.length, `${l.id}: ${q.q}`);
      assert.ok(q.why.length > 0, `${l.id}: ${q.q}`);
    }
});

test("every scenario has a right choice and feedback for all choices", () => {
  for (const l of LESSONS) {
    assert.ok(
      l.scen.o.some((o) => o.ok),
      l.id,
    );
    assert.ok(
      l.scen.o.every((o) => o.fb),
      l.id,
    );
  }
});
