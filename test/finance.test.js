import assert from "node:assert/strict";
import { test } from "node:test";
import { cardPayoff, futureValue, growth, loanPayment, paycheck, sideHustle } from "../js/finance.js";

const near = (a, b, tolerance = 0.01) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not close to ${b}`);

test("growth starts at the opening balance and has one point per year", () => {
  const points = growth({ start: 500, monthly: 100, rate: 7, years: 20 });
  assert.equal(points.length, 21);
  assert.equal(points[0], 500);
});

test("growth at 0% is just the deposits", () => {
  assert.equal(growth({ start: 200, monthly: 50, rate: 0, years: 3 }).at(-1), 200 + 50 * 36);
});

test("closed-form future value matches month-by-month growth", () => {
  near(futureValue(100, 7, 30), growth({ start: 0, monthly: 100, rate: 7, years: 30 }).at(-1));
});

test("the $122k example that Val gives in chat is right", () => {
  assert.equal(Math.round(futureValue(100, 7, 30) / 1000), 122);
});

test("loan payment matches the textbook $20,000 at 6.5% over 10 years", () => {
  near(loanPayment(20000, 6.5, 10), 227.1);
  assert.equal(loanPayment(12000, 0, 10), 100);
});

test("a payment that never beats the interest returns null", () => {
  assert.equal(cardPayoff(3000, 24, 60), null);
  assert.notEqual(cardPayoff(3000, 24, 61), null);
});

test("paying more than the minimum is faster and cheaper", () => {
  const minimum = cardPayoff(3000, 24);
  const fixed = cardPayoff(3000, 24, 150);
  assert.ok(fixed.months < minimum.months);
  assert.ok(fixed.interest < minimum.interest);
});

test("paycheck deductions add back up to gross", () => {
  const p = paycheck({ wage: 15, hours: 20, withholding: 8 });
  assert.equal(p.gross, 600);
  near(p.net + p.fica + p.federal, p.gross);
});

test("side hustle does not set aside tax on a loss", () => {
  const p = sideHustle({ rate: 10, hours: 1, weeks: 4, costs: 100 });
  assert.equal(p.tax, 0);
  assert.equal(p.net, -60);
});
