import { el, glyph, svg, usd } from "./dom.js";
import { cardPayoff, futureValue, growth, loanPayment, paycheck, sideHustle } from "./finance.js";

export function slider(id, label, min, max, step, val, fmt, onchange) {
  const out = el("output", { for: id });
  const inp = el("input", { type: "range", id, min, max, step, value: val });
  const upd = () => {
    out.textContent = fmt(+inp.value);
    inp.style.setProperty("--p", ((+inp.value - min) / (max - min)) * 100 + "%");
  };
  inp.addEventListener("input", () => {
    upd();
    onchange(+inp.value);
  });
  upd();
  const n = el("div", { class: "ctl" }, el("label", { for: id }, el("span", { text: label }), out), inp);
  n._inp = inp;
  n._upd = upd;
  return n;
}
export const stat = (label, val, cls, small) =>
  el(
    "div",
    { class: "stat " + (cls || "") },
    el("span", { text: label }),
    el("b", { text: val }),
    small ? el("small", { text: (cls === "good" ? "▲ " : cls === "bad" ? "▼ " : "") + small }) : null,
  );
export const tab = (label, status, cls, pct) =>
  el(
    "div",
    { class: "ctab" },
    el("div", { class: "ct-top" }, el("span", { text: label }), el("b", { class: cls, text: status })),
    el(
      "div",
      { class: "ct-bar" },
      el("i", { class: cls, style: `width:${Math.max(4, Math.min(100, pct))}%` }),
    ),
  );
export const CONSOLE_ICON = "M3 17l6-6 4 4 8-8M15 7h6v6";
export function consoleBox(title, sub, tabsEl, statsEl, ...rest) {
  return el(
    "section",
    { class: "console", "aria-label": title },
    el(
      "div",
      { class: "c-head" },
      el("div", { class: "c-ico" }, glyph(CONSOLE_ICON)),
      el("div", {}, el("h4", { text: title }), el("small", { text: sub })),
      el("span", { class: "c-dot", "aria-hidden": "true" }),
    ),
    tabsEl,
    statsEl,
    ...rest,
  );
}
export const band = (v, good, ok, hi = true) =>
  hi ? (v >= good ? "g" : v >= ok ? "a" : "r") : v <= good ? "g" : v <= ok ? "a" : "r";

export function simBudget() {
  let inc = 3000,
    needs = 50,
    wants = 30;
  const tabs = el("div", { class: "c-tabs" }),
    stats = el("div", { class: "stats" });
  const draw = () => {
    const sv = 100 - needs - wants,
      sc = sv >= 20 ? "good" : sv >= 10 ? "warn" : "bad";
    tabs.replaceChildren(
      tab(
        "Needs",
        needs <= 50 ? "On track" : needs <= 60 ? "Tight" : "High",
        band(needs, 50, 60, false),
        needs,
      ),
      tab(
        "Wants",
        wants <= 30 ? "On track" : wants <= 40 ? "Tight" : "High",
        band(wants, 30, 40, false),
        (wants * 100) / 60,
      ),
      tab("Savings", sv >= 20 ? "Strong" : sv >= 10 ? "Low" : "Very low", band(sv, 20, 10), (sv * 100) / 40),
    );
    stats.replaceChildren(
      stat("Needs", usd((inc * needs) / 100), "", needs + "% of pay"),
      stat("Wants", usd((inc * wants) / 100), "", wants + "% of pay"),
      stat("Saved / month", usd((inc * sv) / 100), sc, sv + "% rate"),
      stat("Saved / year", usd(((inc * sv) / 100) * 12), sc, "on this plan"),
    );
  };
  const wantsS = slider(
    "b-wants",
    "Wants share",
    0,
    80,
    1,
    wants,
    (v) => v + "%",
    (v) => {
      wants = v;
      draw();
    },
  );
  const needsS = slider(
    "b-needs",
    "Needs share",
    20,
    90,
    1,
    needs,
    (v) => v + "%",
    (v) => {
      needs = v;
      if (needs + wants > 100) {
        wants = 100 - needs;
        wantsS._inp.value = wants;
        wantsS._upd();
      }
      draw();
    },
  );
  const incS = slider("b-inc", "Monthly take-home", 500, 8000, 100, inc, usd, (v) => {
    inc = v;
    draw();
  });
  draw();
  return consoleBox(
    "Budget console",
    "Monthly planner",
    tabs,
    stats,
    el("div", { class: "c-ctls" }, incS, needsS, wantsS),
    el(
      "p",
      { class: "c-note" },
      "Savings share is whatever is left after needs and wants. Take-home means pay after taxes.",
    ),
  );
}

export function simGrow(p = {}) {
  let c = p.c ?? 100,
    r = p.r ?? 7,
    y = p.y ?? 20,
    s0 = p.s ?? 500;
  const tabs = el("div", { class: "c-tabs" }),
    chartBox = el("div"),
    stats = el("div", { class: "stats" });
  const calc = () => growth({ start: s0, monthly: c, rate: r, years: y });
  const draw = () => {
    const pts = calc(),
      final = pts[pts.length - 1],
      contrib = s0 + c * 12 * y,
      gain = final - contrib;
    tabs.replaceChildren(
      tab("Time horizon", y >= 20 ? "Strong" : y >= 10 ? "Okay" : "Short", band(y, 20, 10), (y / 40) * 100),
      tab("Saving habit", c >= 200 ? "Strong" : c >= 50 ? "Okay" : "Low", band(c, 200, 50), (c / 500) * 100),
      tab(
        "Return guess",
        r <= 7 ? "Realistic" : r <= 9 ? "Optimistic" : "Aggressive",
        band(r, 7, 9, false),
        (r / 12) * 100,
      ),
    );
    const W = 600,
      H = 200,
      L = 8,
      R = 8,
      T = 26,
      B = 26,
      max = Math.max(final, 1);
    const X = (i) => L + ((W - L - R) * i) / y,
      Y = (v) => T + (H - T - B) * (1 - v / max);
    const line = (a) => a.map((v, i) => (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1)).join(" ");
    const cArr = pts.map((_, i) => s0 + c * 12 * i);
    const g = svg("svg", {
      class: "chart",
      viewBox: `0 0 ${W} ${H}`,
      role: "img",
      "aria-label": `Growth chart. After ${y} years: ${usd(final)} balance on ${usd(contrib)} contributed.`,
    });
    [0, 0.5, 1].forEach((f) =>
      g.append(
        svg("line", {
          x1: L,
          x2: W - R,
          y1: Y(max * f),
          y2: Y(max * f),
          stroke: "#1e2633",
          "stroke-width": 1,
        }),
      ),
    );
    g.append(
      svg("path", {
        d: line(pts) + ` L${X(y)} ${Y(0)} L${X(0)} ${Y(0)} Z`,
        fill: "#38bdf8",
        "fill-opacity": 0.14,
      }),
    );
    g.append(
      svg("path", {
        d: line(cArr),
        fill: "none",
        stroke: "#7c889c",
        "stroke-width": 2,
        "stroke-dasharray": "5 4",
      }),
    );
    g.append(svg("path", { d: line(pts), fill: "none", stroke: "#38bdf8", "stroke-width": 3 }));
    g.append(svg("circle", { cx: X(y), cy: Y(final), r: 5, fill: "#22c55e" }));
    const tx = (x, yy, t, anchor, fill) => {
      const e = svg("text", {
        x,
        y: yy,
        "text-anchor": anchor,
        fill: fill || "#7c889c",
        "font-size": 12,
        "font-family": "JetBrains Mono, monospace",
      });
      e.textContent = t;
      g.append(e);
    };
    tx(L, H - 8, "Year 0", "start");
    tx(W - R, H - 8, "Year " + y, "end");
    tx(W - R - 10, Y(final) - 10, usd(final), "end", "#22c55e");
    tx(L, 16, "Balance (solid) vs. what you put in (dashed)", "start");
    chartBox.replaceChildren(g);
    stats.replaceChildren(
      stat("Final balance", usd(final), "good", "example"),
      stat("You put in", usd(contrib)),
      stat(
        "Interest earned",
        usd(gain),
        gain > 0 ? "good" : "",
        final ? Math.round((gain / final) * 100) + "% of total" : "",
      ),
      stat("Doubling time", r > 0 ? (72 / r).toFixed(1) + " yrs" : "n/a", "", "rule of 72"),
    );
  };
  const ctls = el(
    "div",
    { class: "c-ctls" },
    slider("g-c", "Monthly deposit", 0, 1000, 25, c, usd, (v) => {
      c = v;
      draw();
    }),
    slider(
      "g-r",
      "Yearly return",
      0,
      12,
      0.5,
      r,
      (v) => v.toFixed(1) + "%",
      (v) => {
        r = v;
        draw();
      },
    ),
    slider(
      "g-y",
      "Years",
      1,
      40,
      1,
      y,
      (v) => v + " yrs",
      (v) => {
        y = v;
        draw();
      },
    ),
    slider("g-s", "Starting amount", 0, 5000, 100, s0, usd, (v) => {
      s0 = v;
      draw();
    }),
  );
  draw();
  return consoleBox(
    p.title || "Growth console",
    p.sub || "Compound interest simulator",
    tabs,
    stats,
    ctls,
    chartBox,
    el(
      "p",
      { class: "c-note" },
      "Example math with monthly compounding. Real returns vary and are never guaranteed.",
    ),
  );
}

export function simUtil() {
  let bal = 700,
    lim = 1000;
  const tabs = el("div", { class: "c-tabs" }),
    stats = el("div", { class: "stats" });
  const draw = () => {
    const u = lim ? (bal / lim) * 100 : 0,
      k = band(u, 10, 30, false),
      word = u <= 10 ? "Excellent" : u <= 30 ? "Good" : "Too high";
    tabs.replaceChildren(
      tab("Utilization", word, k, u),
      tab(
        "Score impact",
        u <= 30 ? "Positive" : u <= 50 ? "Negative" : "Harmful",
        u <= 30 ? "g" : u <= 50 ? "a" : "r",
        100 - Math.min(100, u),
      ),
      tab(
        "Available credit",
        usd(Math.max(0, lim - bal)),
        lim - bal >= lim * 0.7 ? "g" : lim - bal >= lim * 0.5 ? "a" : "r",
        ((lim - bal) / lim) * 100,
      ),
    );
    const cls = k === "g" ? "good" : k === "a" ? "warn" : "bad";
    stats.replaceChildren(
      stat("Utilization", u.toFixed(0) + "%", cls, word.toLowerCase()),
      stat("Safe balance", usd(lim * 0.3), "", "30% of limit"),
      stat("Pay to reach 30%", usd(Math.max(0, bal - lim * 0.3)), "", "this statement"),
      stat("Pay to reach 10%", usd(Math.max(0, bal - lim * 0.1)), "", "stronger"),
    );
  };
  const balS = slider("u-b", "Card balance", 0, 5000, 50, bal, usd, (v) => {
    bal = v;
    draw();
  });
  const limS = slider("u-l", "Credit limit", 500, 10000, 100, lim, usd, (v) => {
    lim = v;
    draw();
  });
  draw();
  return consoleBox(
    "Credit console",
    "Utilization checker",
    tabs,
    stats,
    el("div", { class: "c-ctls" }, balS, limS),
    el(
      "p",
      { class: "c-note" },
      "Card issuers usually report your balance once a month, around your statement date.",
    ),
  );
}

export const dur = (m) =>
  m >= 1200
    ? "100+ yrs"
    : ((m >= 12 ? Math.floor(m / 12) + " yr " : "") + (m % 12 ? (m % 12) + " mo" : "")).trim() || "0 mo";
export function simPayoff() {
  let bal = 3000,
    apr = 24,
    pay = 100;
  const tabs = el("div", { class: "c-tabs" }),
    stats = el("div", { class: "stats" });
  const draw = () => {
    const mn = cardPayoff(bal, apr),
      cu = cardPayoff(bal, apr, pay);
    if (!cu) {
      tabs.replaceChildren(
        tab("Payoff speed", "Never", "r", 4),
        tab("Interest cost", "Rising", "r", 100),
        tab("Payment power", "Too low", "r", 4),
      );
      stats.replaceChildren(
        stat("Your payment", "Too low", "bad", "below monthly interest"),
        stat("Minimum only", dur(mn.months), "bad", usd(mn.interest) + " interest"),
      );
      return;
    }
    const ratio = pay / ((bal * apr) / 1200);
    tabs.replaceChildren(
      tab(
        "Payoff speed",
        cu.months <= 24 ? "Fast" : cu.months <= 60 ? "Steady" : "Slow",
        band(cu.months, 24, 60, false),
        100 - Math.min(96, cu.months / 1.2),
      ),
      tab(
        "Interest cost",
        cu.interest / bal < 0.25 ? "Low" : cu.interest / bal < 0.6 ? "Medium" : "High",
        band(cu.interest / bal, 0.25, 0.6, false),
        Math.min(100, (cu.interest / bal) * 100),
      ),
      tab(
        "Payment power",
        ratio >= 3 ? "Strong" : ratio >= 1.5 ? "Okay" : "Weak",
        band(ratio, 3, 1.5),
        (ratio / 4) * 100,
      ),
    );
    stats.replaceChildren(
      stat("Time to pay off", dur(cu.months), "good", "with your payment"),
      stat("Interest paid", usd(cu.interest), cu.interest < mn.interest ? "good" : "warn", ""),
      stat("Minimum only", dur(mn.months), "bad", usd(mn.interest) + " interest"),
      stat("You save", usd(Math.max(0, mn.interest - cu.interest)), "good", "vs. minimum only"),
    );
  };
  const ctls = el(
    "div",
    { class: "c-ctls" },
    slider("p-b", "Balance", 500, 10000, 100, bal, usd, (v) => {
      bal = v;
      draw();
    }),
    slider(
      "p-a",
      "APR",
      5,
      30,
      0.5,
      apr,
      (v) => v.toFixed(1) + "%",
      (v) => {
        apr = v;
        draw();
      },
    ),
    slider("p-p", "Monthly payment", 25, 800, 5, pay, usd, (v) => {
      pay = v;
      draw();
    }),
  );
  draw();
  return consoleBox(
    "Credit card console",
    "Payoff simulator",
    tabs,
    stats,
    ctls,
    el(
      "p",
      { class: "c-note" },
      "Minimum payment here is the larger of $25 or 1% of the balance plus that month’s interest. Card terms differ.",
    ),
  );
}

export function simLoan() {
  let amt = 20000,
    rate = 6.5,
    yrs = 10;
  const tabs = el("div", { class: "c-tabs" }),
    stats = el("div", { class: "stats" });
  const draw = () => {
    const pm = loanPayment(amt, rate, yrs),
      total = pm * yrs * 12,
      ir = (total - amt) / amt;
    tabs.replaceChildren(
      tab(
        "Affordability",
        pm <= 300 ? "Strong" : pm <= 600 ? "Tight" : "Heavy",
        band(pm, 300, 600, false),
        pm / 10,
      ),
      tab(
        "Cost of borrowing",
        ir < 0.2 ? "Low" : ir < 0.4 ? "Medium" : "High",
        band(ir, 0.2, 0.4, false),
        ir * 150,
      ),
      tab(
        "Term length",
        yrs <= 10 ? "Short" : yrs <= 15 ? "Long" : "Very long",
        band(yrs, 10, 15, false),
        (yrs / 20) * 100,
      ),
    );
    stats.replaceChildren(
      stat("Monthly payment", usd(pm), "good", "each month"),
      stat("Total interest", usd(total - amt), ir < 0.4 ? "warn" : "bad", Math.round(ir * 100) + "% of loan"),
      stat("Total repaid", usd(total)),
      stat("Cost per $1", "$" + (total / amt).toFixed(2), "", "you borrow"),
    );
  };
  draw();
  return consoleBox(
    "Loan console",
    "Payment calculator",
    tabs,
    stats,
    el(
      "div",
      { class: "c-ctls" },
      slider("l-a", "Amount borrowed", 1000, 60000, 500, amt, usd, (v) => {
        amt = v;
        draw();
      }),
      slider(
        "l-r",
        "Interest rate",
        0,
        15,
        0.1,
        rate,
        (v) => v.toFixed(1) + "%",
        (v) => {
          rate = v;
          draw();
        },
      ),
      slider(
        "l-y",
        "Term",
        1,
        20,
        1,
        yrs,
        (v) => v + " yrs",
        (v) => {
          yrs = v;
          draw();
        },
      ),
    ),
    el("p", { class: "c-note" }, "Fixed-rate loan with equal monthly payments."),
  );
}
export function simSubs() {
  let n = 5,
    price = 9;
  const tabs = el("div", { class: "c-tabs" }),
    stats = el("div", { class: "stats" });
  const draw = () => {
    const mo = n * price,
      yr = mo * 12,
      fv = futureValue(mo, 7, 5),
      share = (mo / 660) * 100;
    tabs.replaceChildren(
      tab(
        "Monthly cost",
        mo <= 30 ? "Light" : mo <= 70 ? "Moderate" : "Heavy",
        band(mo, 30, 70, false),
        (mo / 150) * 100,
      ),
      tab(
        "Share of wants",
        share <= 10 ? "Small" : share <= 20 ? "Noticeable" : "Large",
        band(share, 10, 20, false),
        share,
      ),
      tab("Review need", n <= 3 ? "Low" : n <= 6 ? "Medium" : "High", band(n, 3, 6, false), (n / 12) * 100),
    );
    stats.replaceChildren(
      stat("Per month", usd(mo), "", n + " plans"),
      stat("Per year", usd(yr), yr > 400 ? "bad" : "warn", "adds up"),
      stat("Over 5 years", usd(yr * 5)),
      stat("If invested instead", usd(fv), "good", "7% example, 5 yrs"),
    );
  };
  draw();
  return consoleBox(
    "Subscription console",
    "Hidden cost calculator",
    tabs,
    stats,
    el(
      "div",
      { class: "c-ctls" },
      slider(
        "s-n",
        "Number of subscriptions",
        0,
        12,
        1,
        n,
        (v) => String(v),
        (v) => {
          n = v;
          draw();
        },
      ),
      slider("s-p", "Average price per month", 3, 25, 1, price, usd, (v) => {
        price = v;
        draw();
      }),
    ),
    el(
      "p",
      { class: "c-note" },
      "Share of wants uses $660 a month, which is 30% of $2,200 take-home pay. The investing figure is example math, not a promise.",
    ),
  );
}

export function simHustle() {
  let rate = 15,
    hrs = 8,
    wks = 12,
    cost = 40;
  const tabs = el("div", { class: "c-tabs" }),
    stats = el("div", { class: "stats" });
  const draw = () => {
    const {
      gross,
      profit,
      tax,
      net,
      hours: totalHrs,
      hourly: eff,
      margin,
    } = sideHustle({ rate, hours: hrs, weeks: wks, costs: cost });
    tabs.replaceChildren(
      tab(
        "Profit margin",
        margin >= 85 ? "Strong" : margin >= 60 ? "Okay" : "Thin",
        band(margin, 85, 60),
        margin,
      ),
      tab(
        "Time load",
        hrs <= 10 ? "Balanced" : hrs <= 20 ? "Busy" : "Heavy",
        band(hrs, 10, 20, false),
        (hrs / 30) * 100,
      ),
      tab(
        "Real hourly",
        eff >= 12 ? "Strong" : eff >= 8 ? "Fair" : "Low",
        band(eff, 12, 8),
        (eff / 25) * 100,
      ),
    );
    stats.replaceChildren(
      stat("Gross income", usd(gross), "", totalHrs + " hours"),
      stat("Profit", usd(profit), profit > 0 ? "good" : "bad", "after costs"),
      stat("Set aside (20%)", usd(tax), "", "for taxes"),
      stat("You keep", usd(net), net > 0 ? "good" : "bad", "after set-aside"),
      stat("Real hourly", "$" + eff.toFixed(2), eff >= 12 ? "good" : "warn", "after everything"),
    );
  };
  draw();
  return consoleBox(
    "Side hustle console",
    "Profit calculator",
    tabs,
    stats,
    el(
      "div",
      { class: "c-ctls" },
      slider("h-r", "Your rate per hour", 8, 40, 1, rate, usd, (v) => {
        rate = v;
        draw();
      }),
      slider(
        "h-h",
        "Hours per week",
        1,
        30,
        1,
        hrs,
        (v) => v + " hrs",
        (v) => {
          hrs = v;
          draw();
        },
      ),
      slider(
        "h-w",
        "Weeks of work",
        4,
        52,
        1,
        wks,
        (v) => v + " wks",
        (v) => {
          wks = v;
          draw();
        },
      ),
      slider("h-c", "Costs (gas, supplies, fees)", 0, 500, 10, cost, usd, (v) => {
        cost = v;
        draw();
      }),
    ),
    el(
      "p",
      { class: "c-note" },
      "The 20% set-aside is a rule of thumb for self-employed taxes. Your real amount depends on your situation, so ask a parent or tax professional.",
    ),
  );
}

export function simPaycheck() {
  let wage = 15,
    hrs = 20,
    wh = 8;
  const tabs = el("div", { class: "c-tabs" }),
    stats = el("div", { class: "stats" });
  const draw = () => {
    const { gross, fica, federal: fed, net } = paycheck({ wage, hours: hrs, withholding: wh }),
      share = gross ? (net / gross) * 100 : 0;
    tabs.replaceChildren(
      tab(
        "Take-home share",
        share >= 90 ? "High" : share >= 80 ? "Typical" : "Low",
        band(share, 90, 80),
        share,
      ),
      tab("FICA (SS + Medicare)", "7.65%", "a", 7.65 * 5),
      tab("Federal withholding", wh + "%", band(wh, 8, 14, false), (wh / 20) * 100),
    );
    stats.replaceChildren(
      stat("Gross (2 weeks)", usd(gross), "", hrs * 2 + " hours"),
      stat("FICA", usd(fica), "", "7.65%"),
      stat("Fed withholding", usd(fed), "", wh + "% of gross"),
      stat("Take-home", usd(net), "good", "what you can budget"),
      stat("Net per hour", "$" + (hrs ? net / (hrs * 2) : 0).toFixed(2), "", "vs $" + wage + " gross"),
    );
  };
  draw();
  return consoleBox(
    "Paycheck console",
    "Gross to net calculator",
    tabs,
    stats,
    el(
      "div",
      { class: "c-ctls" },
      slider("k-w", "Hourly wage", 8, 40, 1, wage, usd, (v) => {
        wage = v;
        draw();
      }),
      slider(
        "k-h",
        "Hours per week",
        5,
        40,
        1,
        hrs,
        (v) => v + " hrs",
        (v) => {
          hrs = v;
          draw();
        },
      ),
      slider(
        "k-f",
        "Federal withholding",
        0,
        20,
        1,
        wh,
        (v) => v + "%",
        (v) => {
          wh = v;
          draw();
        },
      ),
    ),
    el(
      "p",
      { class: "c-note" },
      "Example only. Real withholding depends on your W-4 and income, and some states add their own tax. Over the year, withholding can come back as a refund when you file.",
    ),
  );
}

export const SIMS = {
  budget: simBudget,
  grow: () => simGrow(),
  "grow-save": () => simGrow({ c: 50, r: 4, y: 5, s: 200, title: "Savings console", sub: "Savings growth" }),
  "grow-bank": () =>
    simGrow({ c: 0, r: 4, y: 5, s: 1000, title: "Bank console", sub: "Savings account growth" }),
  "grow-invest": () =>
    simGrow({ c: 100, r: 7, y: 25, s: 0, title: "Investing console", sub: "Index fund example" }),
  "grow-roth": () =>
    simGrow({ c: 150, r: 7, y: 40, s: 0, title: "Roth console", sub: "Retirement growth example" }),
  util: simUtil,
  payoff: simPayoff,
  loan: simLoan,
  subs: simSubs,
  hustle: simHustle,
  paycheck: simPaycheck,
};
