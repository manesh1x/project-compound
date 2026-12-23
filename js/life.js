// The one-year money simulator. All randomness comes in through `rng`, so runs can be replayed in tests.
import { usd } from "./dom.js";

export const LIFE = { income: 2200, needs: 1100, limit: 2000, months: 12 };
const gauss = (rng) => {
  let u = 0,
    v = 0;
  while (!u) u = rng();
  while (!v) v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};
export const EVENTS = [
  {
    k: "cost",
    t: "Cracked phone screen",
    d: "You dropped your phone. A repair shop quotes $180.",
    amt: 180,
    skip: { msg: "You live with the crack. No cost this month.", fx: {} },
  },
  {
    k: "cost",
    t: "Friend’s birthday dinner",
    d: "A group dinner is planned. Your share is about $45.",
    amt: 45,
    skip: { msg: "You skip it. Your wallet is fine, and your friend understands.", fx: {} },
  },
  {
    k: "cost",
    t: "Concert tickets on sale",
    d: "Your favorite artist is touring. Tickets are $120 and may sell out.",
    amt: 120,
    skip: { msg: "You pass. Another show will come around.", fx: {} },
  },
  {
    k: "cost",
    t: "Car trouble",
    d: "Your ride to work needs a $350 repair.",
    amt: 350,
    skip: { msg: "You skip the repair, miss shifts, and lose $150 of income.", fx: { cash: -150 } },
  },
  {
    k: "cost",
    t: "Flash sale",
    d: "Sneakers you like are $90, and a 10-minute timer is ticking.",
    amt: 90,
    skip: { msg: "You let the timer run out. No harm done.", fx: {} },
  },
  {
    k: "cost",
    t: "Dentist visit",
    d: "A checkup and a filling leave you with a $200 bill.",
    amt: 200,
    skip: { msg: "You delay the visit. It may cost more later, so plan for it.", fx: {} },
  },
  {
    k: "cost",
    t: "School trip",
    d: "Your class trip costs $150 by the end of the month.",
    amt: 150,
    skip: { msg: "You skip the trip.", fx: {} },
  },
  { k: "gain", t: "Birthday money", d: "Relatives send you $100.", amt: 100 },
  { k: "gain", t: "Extra shifts bonus", d: "You worked extra and earned a $250 bonus.", amt: 250 },
  { k: "gain", t: "Tax refund", d: "You filed a return and got a $180 refund from withholding.", amt: 180 },
];
export function newLife(rng = Math.random) {
  const L = {
    m: 0,
    cash: 600,
    sav: 0,
    inv: 0,
    debt: 0,
    missed: 0,
    streak: 0,
    fees: 0,
    interestPaid: 0,
    invGain: 0,
    score: 700,
    hist: [600],
    log: ["Welcome. You start with $600 cash, a $2,000 card limit, and a steady job."],
    plan: { wants: 350, save: 15, inv: 5, pay: "full" },
    used: [],
    event: null,
    evDone: null,
    over: false,
  };
  L.event = drawEvent(L, rng);
  return L;
}
function drawEvent(L, rng) {
  if (rng() < 0.15) return null;
  const pool = EVENTS.map((e, i) => i).filter((i) => !L.used.includes(i));
  if (!pool.length) return null;
  const i = pool[Math.floor(rng() * pool.length)];
  L.used.push(i);
  return EVENTS[i];
}
export const calcScore = (L) =>
  Math.round(
    Math.max(
      300,
      Math.min(
        850,
        560 + 140 * (1 - Math.min(1, L.debt / LIFE.limit / 0.6)) + Math.min(60, L.streak * 5) - L.missed * 40,
      ),
    ),
  );
export const nwOf = (L) => L.cash + L.sav + L.inv - L.debt;

/** Advance one month in place. Returns true when the year is over. */
export function runMonth(L, rng = Math.random) {
  const P = L.plan,
    inc = LIFE.income,
    log = [];
  const sv = Math.round((inc * P.save) / 100),
    iv = Math.round((inc * P.inv) / 100);
  L.cash += inc - LIFE.needs - P.wants - sv - iv;
  L.sav += sv;
  L.inv += iv;
  log.push(
    `Paid ${usd(LIFE.needs)} needs and ${usd(P.wants)} wants. Saved ${usd(sv)} and invested ${usd(iv)}.`,
  );
  const interest = L.debt * 0.02;
  L.debt += interest;
  L.interestPaid += interest;
  if (L.debt > 0.5) {
    const minPay = Math.min(L.debt, Math.max(25, L.debt * 0.03));
    let want = P.pay === "full" ? L.debt : P.pay === "half" ? L.debt / 2 : minPay;
    want = Math.max(want, minPay);
    const pay = Math.min(want, Math.max(0, L.cash));
    if (pay < minPay - 0.01) {
      L.missed++;
      L.streak = 0;
      L.debt += 30;
      L.fees += 30;
      log.push(
        "You could not cover the minimum card payment. A $30 late fee was added and your score dropped.",
      );
    } else L.streak++;
    L.cash -= pay;
    L.debt -= pay;
    log.push(`Card: ${usd(interest)} interest added (24% APR), you paid ${usd(pay)}.`);
  } else L.streak++;
  if (L.cash < 0) {
    const need = -L.cash,
      fromSav = Math.min(L.sav, need);
    L.sav -= fromSav;
    L.cash += fromSav;
    if (L.cash < 0) {
      L.debt += -L.cash;
      log.push(`Short on cash: ${usd(-L.cash)} went onto the card.`);
      L.cash = 0;
    } else log.push(`Short on cash: ${usd(fromSav)} came out of savings.`);
  }
  L.sav *= 1 + 0.04 / 12;
  const r = 0.006 + 0.035 * gauss(rng),
    before = L.inv;
  L.inv *= 1 + r;
  L.invGain += L.inv - before;
  log.push(
    `Savings earned interest. Your investments ${r >= 0 ? "rose" : "fell"} ${Math.abs(r * 100).toFixed(1)}% this month.`,
  );
  L.m++;
  L.score = calcScore(L);
  L.hist.push(nwOf(L));
  L.log = log;
  L.evDone = null;
  if (L.m >= LIFE.months) {
    L.over = true;
    L.event = null;
  } else L.event = drawEvent(L, rng);
  return L.over;
}
export function resolveEvent(L, opt) {
  const e = L.event;
  let msg = "";
  if (e.k === "cost") {
    if (opt === "cash") {
      L.cash -= e.amt;
      msg = `You paid ${usd(e.amt)} from cash.`;
    } else if (opt === "card") {
      L.debt += e.amt;
      msg = `You put ${usd(e.amt)} on the card. At 24% APR it costs extra if you carry it.`;
    } else if (opt === "sav") {
      L.sav -= e.amt;
      msg = `You used ${usd(e.amt)} of savings. That is what an emergency fund is for.`;
    } else {
      msg = e.skip.msg;
      if (e.skip.fx.cash) L.cash += e.skip.fx.cash;
    }
  } else {
    if (opt === "save") {
      L.sav += e.amt;
      msg = `You saved all ${usd(e.amt)}.`;
    } else if (opt === "spend") {
      msg = `You spent ${usd(e.amt)} on yourself. Fun, and gone.`;
    } else if (opt === "card") {
      const p = Math.min(L.debt, e.amt);
      L.debt -= p;
      L.sav += e.amt - p;
      msg = p > 0 ? `You paid ${usd(p)} toward your card.` : "You had no card debt, so it went to savings.";
    } else {
      L.inv += e.amt;
      msg = `You invested ${usd(e.amt)}.`;
    }
  }
  L.evDone = msg;
  L.hist[L.hist.length - 1] = nwOf(L);
}
