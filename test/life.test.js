import assert from "node:assert/strict";
import { test } from "node:test";
import { LIFE, newLife, nwOf, resolveEvent, runMonth } from "../js/life.js";

// Small seeded generator (mulberry32) so every run is repeatable.
const seeded = (a) => () => {
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

function play(seed, plan) {
  const rng = seeded(seed);
  const life = newLife(rng);
  Object.assign(life.plan, plan);
  do {
    if (life.event) resolveEvent(life, life.event.k === "cost" ? "card" : "save");
  } while (!runMonth(life, rng));
  return life;
}

test("a year ends after 12 months with one net-worth point per month", () => {
  const life = play(1, {});
  assert.equal(life.m, LIFE.months);
  assert.equal(life.hist.length, LIFE.months + 1);
  assert.equal(life.over, true);
});

test("the same seed replays the same year", () => {
  assert.deepEqual(play(42, {}).hist, play(42, {}).hist);
});

test("score stays in the 300 to 850 range and cash never goes negative", () => {
  for (let seed = 0; seed < 300; seed++) {
    const life = play(seed, { wants: 800, save: 40, inv: 30, pay: "min" });
    assert.ok(life.score >= 300 && life.score <= 850);
    assert.ok(life.cash >= 0);
    assert.ok(Number.isFinite(nwOf(life)));
  }
});

test("a careful plan beats an overspending plan in the same year", () => {
  for (let seed = 0; seed < 50; seed++) {
    const careful = play(seed, { wants: 200, save: 20, inv: 10, pay: "full" });
    const loose = play(seed, { wants: 800, save: 0, inv: 0, pay: "min" });
    assert.ok(nwOf(careful) > nwOf(loose));
  }
});
