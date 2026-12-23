import { SIMS, band, consoleBox, slider, stat, tab } from "./consoles.js";
import { LESSONS, PHASES } from "./curriculum.js";
import { BACK, CHECK, CLOCK, Q_ICON, S_ICON, el, glyph, icon, svg, usd } from "./dom.js";
import { LIFE, newLife, nwOf, resolveEvent, runMonth } from "./life.js";
import {
  LEVELS,
  MAXPTS,
  S,
  hashOf,
  isDone,
  lessonPts,
  levelOf,
  nq,
  points,
  resetProgress,
  save,
  toast,
  updatePts,
} from "./progress.js";

/* ---------- quiz / scenario ---------- */
function quizBlock(l, q, qi, refresh) {
  const key = l.id + ":" + qi;
  let sel = -1;
  const fb = el("div", { "aria-live": "polite" });
  const check = el("button", { class: "btn", type: "button", disabled: true, text: "Check Answer" });
  const qid = "q-" + hashOf(l) + "-" + qi;
  const btns = q.o.map((t, i) =>
    el(
      "button",
      {
        class: "opt",
        type: "button",
        role: "radio",
        "aria-checked": "false",
        onclick: () => {
          if (S.q[key]) return;
          sel = i;
          btns.forEach((b, k) => {
            b.setAttribute("aria-checked", k === i ? "true" : "false");
            b.classList.remove("wrong");
          });
          check.disabled = false;
          fb.replaceChildren();
        },
      },
      el("span", { class: "k", text: "ABCD"[i] }),
      el("span", { text: t }),
    ),
  );
  const lock = () => {
    btns.forEach((b, i) => {
      b.disabled = true;
      b.setAttribute("aria-checked", "false");
      if (i === q.a) b.classList.add("right");
    });
    check.replaceWith(el("button", { class: "btn ok", type: "button", disabled: true, text: "✓ Correct!" }));
  };
  check.addEventListener("click", () => {
    if (sel < 0) return;
    if (sel === q.a) {
      S.q[key] = 1;
      save();
      updatePts();
      lock();
      fb.replaceChildren(el("div", { class: "fb good", text: "✓ Correct! " + q.why }));
      toast("+10 points! Quiz correct!");
      refresh();
    } else {
      btns[sel].classList.add("wrong");
      fb.replaceChildren(
        el("div", { class: "fb bad", text: "Not quite. Think it through again and pick another answer." }),
      );
    }
  });
  const blk = el(
    "div",
    { class: "qblock" },
    el("div", { class: "qnum", text: `Question ${qi + 1} of ${nq(l)}` }),
    el("p", { class: "qtext", id: qid, text: q.q }),
    el("div", { class: "opts", role: "radiogroup", "aria-labelledby": qid }, btns),
    check,
    fb,
  );
  if (S.q[key]) {
    lock();
    fb.append(el("div", { class: "fb good", text: "✓ Correct! " + q.why }));
  }
  return blk;
}
function quizCard(l, refresh) {
  const card = el(
    "section",
    { class: "qcard", "aria-label": "Quiz" },
    el(
      "div",
      { class: "qhead" },
      el("div", { class: "qicon" }, glyph(Q_ICON)),
      el("h3", { text: l.title + " Quiz" }),
      el("span", { class: "award", text: "+" + nq(l) * 10 + " points" }),
    ),
  );
  l.quiz.forEach((q, qi) => card.append(quizBlock(l, q, qi, refresh)));
  return card;
}
function scenCard(l, refresh) {
  const s = l.scen;
  const fb = el("div", { "aria-live": "polite" });
  const btns = s.o.map((o, i) =>
    el(
      "button",
      {
        class: "opt",
        type: "button",
        onclick: () => {
          if (S.s[l.id]) return;
          if (o.ok) {
            S.s[l.id] = 1;
            save();
            updatePts();
            btns.forEach((b) => (b.disabled = true));
            btns[i].classList.add("right");
            fb.replaceChildren(el("div", { class: "fb good", text: "✓ " + o.fb }));
            toast("+15 points! Smart call!");
            refresh();
          } else {
            btns[i].classList.add("wrong");
            fb.replaceChildren(el("div", { class: "fb bad", text: o.fb + " Try another option." }));
          }
        },
      },
      el("span", { class: "k", text: "ABC"[i] }),
      el("span", { text: o.t }),
    ),
  );
  const card = el(
    "section",
    { class: "qcard scen", "aria-label": "Scenario" },
    el(
      "div",
      { class: "qhead" },
      el("div", { class: "qicon" }, glyph(S_ICON)),
      el("h3", { text: "Scenario: what would you do?" }),
      el("span", { class: "award", text: "+15 points" }),
    ),
    el("p", { class: "qtext", text: s.setup }),
    el("div", { class: "opts" }, btns),
    fb,
  );
  if (S.s[l.id]) {
    const k = s.o.findIndex((o) => o.ok);
    btns.forEach((b) => (b.disabled = true));
    btns[k].classList.add("right");
    fb.append(el("div", { class: "fb good", text: "✓ " + s.o[k].fb }));
  }
  return card;
}

/* ---------- views ---------- */
const tagsFor = (l) =>
  el(
    "div",
    { class: "tags" },
    el("span", { class: "tag t-quiz", text: nq(l) + " Quizzes" }),
    l.sim ? el("span", { class: "tag t-sim", text: "Console" }) : null,
    el("span", { class: "tag t-scen", text: "Scenario" }),
    el("span", { class: "tag t-vid", text: "Video" }),
  );
const lessonRow = (l) =>
  el(
    "a",
    { class: "lesson-row", href: "#" + hashOf(l) },
    el(
      "div",
      { class: "lr-top" },
      el("span", { class: "id", text: l.id }),
      el("h3", { text: l.title }),
      isDone(l) ? el("span", { class: "done-badge" }, icon(CHECK), "Mastered") : null,
      el("span", { class: "mins" }, icon(CLOCK), l.mins + " min"),
      el("span", { class: "go-arrow", "aria-hidden": "true", text: "→" }),
    ),
    el("p", { text: l.blurb }),
    tagsFor(l),
  );

export function viewHome() {
  const doneN = LESSONS.filter(isDone).length;
  const nextL = LESSONS.find((l) => !isDone(l)) || LESSONS[0];
  const wrap = el(
    "div",
    {},
    el(
      "section",
      { class: "hero" },
      el("h1", { text: "Learn money by doing." }),
      el("p", {
        text: "Short lessons, real calculators, videos, and Vault AI, a mentor who answers anything. Earn points as you go and unlock the vault.",
      }),
      el("a", {
        class: "go",
        href: "#" + hashOf(nextL),
        text: doneN ? "Continue: " + nextL.title : "Start lesson 1.1",
      }),
    ),
    el(
      "div",
      { class: "stats3" },
      el(
        "div",
        { class: "stat3" },
        el("b", { text: `${doneN}/${LESSONS.length}` }),
        el("span", { text: "lessons complete" }),
      ),
      el("div", { class: "stat3" }, el("b", { text: points() }), el("span", { text: "points earned" })),
      el(
        "div",
        { class: "stat3" },
        el("b", { text: LEVELS[levelOf(points())][1] }),
        el("span", { text: "current level" }),
      ),
    ),
    el("h2", { class: "sec-title", text: "Your path" }),
  );
  const list = el("div", { class: "pcards" });
  PHASES.forEach((ph) => {
    const ls = LESSONS.filter((l) => l.phase === ph.n),
      n = ls.filter(isDone).length;
    list.append(
      el(
        "a",
        { class: "pcard", href: "#lessons" },
        el("div", { class: "num", text: ph.n }),
        el(
          "div",
          { style: "flex:1" },
          el("h3", { text: ph.title.replace(/^Phase \d: /, "") }),
          el("p", { text: `${ls.length} lessons · ${n} complete` }),
          el("div", { class: "meter" }, el("i", { style: `width:${(n / ls.length) * 100}%` })),
        ),
        el("span", { class: "arr", "aria-hidden": "true", text: "→" }),
      ),
    );
  });
  wrap.append(list);
  return wrap;
}

export function viewLessons() {
  const wrap = el("div", {});
  PHASES.forEach((ph) => {
    const sec = el(
      "section",
      { class: "phase" },
      el("div", { class: "phase-h" }, el("div", { class: "num", text: ph.n }), el("h2", { text: ph.title })),
      el("p", { class: "phase-sub", text: ph.sub }),
    );
    LESSONS.filter((l) => l.phase === ph.n).forEach((l) => sec.append(lessonRow(l)));
    wrap.append(sec);
  });
  return wrap;
}

const bodySec = (b) => {
  const s = el("section", { class: "body-sec" }, el("h3", { text: b.h }));
  (b.p || []).forEach((t) => s.append(el("p", { text: t })));
  if (b.ul)
    s.append(
      el(
        "ul",
        {},
        b.ul.map((t) => el("li", { text: t })),
      ),
    );
  return s;
};
const CAN_EMBED = !(window.claude && window.claude.use) && /^https?:$/.test(location.protocol);
function watchCard(l) {
  const url = "https://www.youtube.com/watch?v=" + l.vid;
  const sec = el("section", { class: "watch" }, el("h3", { text: "Watch: " + l.vidTitle }));
  if (CAN_EMBED) {
    sec.append(
      el(
        "div",
        { class: "embed" },
        el("iframe", {
          src: "https://www.youtube-nocookie.com/embed/" + l.vid + "?rel=0",
          title: l.vidTitle,
          loading: "lazy",
          allow:
            "autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
          allowfullscreen: true,
          referrerpolicy: "strict-origin-when-cross-origin",
        }),
      ),
    );
    sec.append(
      el(
        "p",
        { class: "why" },
        el("b", { text: "Why watch this: " }),
        "hearing it explained a second way helps the ideas stick. ",
        el("a", {
          href: url,
          target: "_blank",
          rel: "noopener",
          text: "Video not playing? Open it on YouTube ↗",
        }),
      ),
    );
  } else {
    sec.append(
      el(
        "a",
        { class: "vid", href: url, target: "_blank", rel: "noopener" },
        el(
          "div",
          { class: "thumb" },
          el("div", { class: "play", "aria-hidden": "true" }, el("i")),
          el("strong", { text: l.title }),
        ),
        el(
          "div",
          { class: "bar" },
          el("span", { text: "YouTube" }),
          el("span", { text: "Watch on YouTube ↗" }),
        ),
      ),
    );
    sec.append(
      el(
        "p",
        { class: "why" },
        el("b", { text: "Why watch this: " }),
        "hearing it explained a second way helps the ideas stick." +
          (location.protocol === "file:"
            ? " Videos play right on the page once the site is hosted online."
            : ""),
      ),
    );
  }
  return sec;
}
function vocabBox(l) {
  return el(
    "section",
    { class: "vocab" },
    el("h3", { text: "Words to know" }),
    el(
      "dl",
      {},
      l.vocab.map((v) => el("div", { class: "vrow" }, el("dt", { text: v[0] }), el("dd", { text: v[1] }))),
    ),
  );
}
function takeBox(l) {
  return el(
    "section",
    { class: "take" },
    el("h3", { text: "Key takeaways" }),
    el(
      "ul",
      {},
      l.take.map((t) => el("li", { text: t })),
    ),
  );
}

export function viewLesson(l) {
  const idx = LESSONS.indexOf(l),
    next = LESSONS[idx + 1];
  const status = el("div");
  const refresh = () => {
    status.replaceChildren();
    if (isDone(l))
      status.append(
        el(
          "div",
          { class: "complete" },
          el(
            "div",
            {},
            el("b", { text: "Lesson complete" }),
            el("div", { text: `You earned all ${lessonPts(l)} points here.` }),
          ),
          next
            ? el("a", { class: "btn", href: "#" + hashOf(next), text: "Next: " + next.title })
            : el("a", { class: "btn", href: "#vault", text: "See My Vault" }),
        ),
      );
  };
  const wrap = el(
    "div",
    {},
    el("a", { class: "crumb", href: "#lessons" }, icon(BACK), "All lessons"),
    el(
      "header",
      { class: "l-head" },
      el("div", { class: "eyebrow", text: `${PHASES[l.phase - 1].title} · Lesson ${l.id} · ${l.mins} min` }),
      el("h1", { text: l.title }),
      el("p", { text: l.blurb }),
    ),
  );
  wrap.append(bodySec(l.body[0]));
  wrap.append(quizCard(l, refresh));
  l.body.slice(1).forEach((b) => {
    wrap.append(bodySec(b));
  });
  if (l.cards)
    wrap.append(
      el(
        "div",
        { class: "cards3" },
        l.cards.map((c) =>
          el(
            "div",
            { class: "info" },
            el("h4", { text: c[0] }),
            el("p", { text: c[1] }),
            el("em", { text: c[2] }),
          ),
        ),
      ),
    );
  (l.body2 || []).forEach((b) => wrap.append(bodySec(b)));
  if (l.sim) wrap.append(SIMS[l.sim]());
  wrap.append(
    el(
      "section",
      { class: "body-sec lifewrap" },
      el("h3", { text: "Put it all together: Life Simulator" }),
      el("p", {
        text: "Run 12 months of real money decisions and see how what you just learned plays out. Your progress carries across every lesson.",
      }),
      viewConsole(true),
    ),
  );
  wrap.append(watchCard(l), vocabBox(l), takeBox(l), scenCard(l, refresh), status);
  wrap.append(
    el(
      "button",
      {
        class: "ask-link",
        type: "button",
        onclick: () => {
          pendingAsk = `Explain "${l.title}" to me like I'm new to money. Use one real-life example.`;
          location.hash = "mentor";
        },
      },
      "Ask Val about this lesson →",
    ),
  );
  refresh();
  return wrap;
}

/* ---------- life simulator console ---------- */
function nwChart(hist) {
  const W = 600,
    H = 210,
    Lm = 12,
    R = 70,
    T = 34,
    B = 28,
    max = Math.max(...hist, 1),
    min = Math.min(...hist, 0),
    span = Math.max(1, max - min),
    n = LIFE.months;
  const X = (i) => Lm + ((W - Lm - R) * i) / n,
    Y = (v) => T + (H - T - B) * (1 - (v - min) / span);
  const line = hist.map((v, i) => (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1)).join(" ");
  const g = svg("svg", {
    class: "chart",
    viewBox: `0 0 ${W} ${H}`,
    role: "img",
    "aria-label": `Net worth over ${hist.length - 1} months. Now ${usd(hist[hist.length - 1])}.`,
  });
  [0, 0.5, 1].forEach((f) =>
    g.append(
      svg("line", {
        x1: Lm,
        x2: W - R,
        y1: Y(min + span * f),
        y2: Y(min + span * f),
        stroke: "#1e2633",
        "stroke-width": 1,
      }),
    ),
  );
  g.append(svg("path", { d: line, fill: "none", stroke: "#38bdf8", "stroke-width": 3 }));
  const last = hist.length - 1;
  g.append(svg("circle", { cx: X(last), cy: Y(hist[last]), r: 5, fill: "#22c55e" }));
  const tx = (x, y, t, a, f) => {
    const e = svg("text", {
      x,
      y,
      "text-anchor": a,
      fill: f || "#7c889c",
      "font-size": 12,
      "font-family": "JetBrains Mono, monospace",
    });
    e.textContent = t;
    g.append(e);
  };
  tx(Lm, 16, "Net worth by month", "start");
  tx(Lm, H - 8, "Month 0", "start");
  tx(W - R, H - 8, "Month " + n, "end");
  tx(X(last) + 10, Y(hist[last]) + 4, usd(hist[last]), "start", "#22c55e");
  return g;
}

let L = null;
export const resetLife = () => {
  L = null;
};
function stepMonth() {
  if (runMonth(L) && !S.life) {
    S.life = 1;
    save();
    updatePts();
    toast("+25 points! Simulator complete!");
  }
}

export function viewConsole(embed) {
  if (!L) L = newLife();
  const tabs = el("div", { class: "c-tabs" }),
    stats = el("div", { class: "stats", style: "grid-template-columns:repeat(3,1fr)" }),
    eventBox = el("div", { class: "lf-event" }),
    chartBox = el("div"),
    logBox = el("div", { class: "lf-log" }),
    actions = el("div", { class: "lf-actions" }),
    planNote = el("p", { class: "c-note" });
  const wS = slider("lf-w", "Wants spending per month", 0, 800, 25, L.plan.wants, usd, (v) => {
    L.plan.wants = v;
    draw();
  });
  const sS = slider(
    "lf-s",
    "Auto-save (share of pay)",
    0,
    40,
    1,
    L.plan.save,
    (v) => v + "%",
    (v) => {
      L.plan.save = v;
      draw();
    },
  );
  const iS = slider(
    "lf-i",
    "Auto-invest (share of pay)",
    0,
    30,
    1,
    L.plan.inv,
    (v) => v + "%",
    (v) => {
      L.plan.inv = v;
      draw();
    },
  );
  const payOpts = [
    ["min", "Minimum"],
    ["half", "Half"],
    ["full", "Full balance"],
  ];
  const payBtns = payOpts.map(([k, t]) =>
    el("button", {
      class: "seg",
      type: "button",
      text: t,
      onclick: () => {
        L.plan.pay = k;
        draw();
      },
    }),
  );
  const payRow = el(
    "div",
    { class: "ctl" },
    el("label", {}, el("span", { text: "Card payment each month" })),
    el("div", { class: "segs", role: "group", "aria-label": "Card payment" }, payBtns),
  );
  function draw() {
    const cushion = (L.cash + L.sav) / LIFE.needs,
      dr = L.debt / LIFE.limit;
    tabs.replaceChildren(
      tab(
        "Cash cushion",
        cushion >= 3 ? "Strong" : cushion >= 1 ? "Building" : "Thin",
        band(cushion, 3, 1),
        (cushion / 3) * 100,
      ),
      tab(
        "Card debt",
        L.debt < 1 ? "Clear" : dr < 0.3 ? "Low" : "High",
        L.debt < 1 ? "g" : dr < 0.3 ? "a" : "r",
        dr * 100,
      ),
      tab(
        "Credit score",
        String(L.score),
        L.score >= 720 ? "g" : L.score >= 660 ? "a" : "r",
        ((L.score - 300) / 550) * 100,
      ),
    );
    const nw = nwOf(L);
    stats.replaceChildren(
      stat(
        "Month",
        `${Math.min(L.m + 1, LIFE.months)}/${LIFE.months}`,
        "",
        L.over ? "finished" : "in progress",
      ),
      stat("Cash", usd(L.cash)),
      stat("Savings", usd(L.sav), "", "4% APY"),
      stat("Invested", usd(L.inv), "", "varies"),
      stat("Card debt", usd(L.debt), L.debt < 1 ? "good" : "bad", "24% APR"),
      stat("Net worth", usd(nw), nw >= 600 ? "good" : "warn", "assets − debt"),
    );
    payBtns.forEach((b, i) => b.setAttribute("aria-pressed", String(L.plan.pay === payOpts[i][0])));
    const left =
      LIFE.income -
      LIFE.needs -
      L.plan.wants -
      Math.round((LIFE.income * L.plan.save) / 100) -
      Math.round((LIFE.income * L.plan.inv) / 100);
    planNote.textContent = `Take-home ${usd(LIFE.income)}, needs ${usd(LIFE.needs)}. After wants, saving, and investing you keep ${usd(left)} a month${left < 0 ? " (that is a shortfall)" : ""}.`;
    planNote.className = "c-note" + (left < 0 ? " neg" : "");
    drawEvent_();
    chartBox.replaceChildren(nwChart(L.hist));
    logBox.replaceChildren(
      el("h5", { text: L.m ? `Month ${L.m} summary` : "Start" }),
      ...L.log.map((t) => el("p", { text: t })),
    );
    actions.replaceChildren(
      L.over
        ? el("button", {
            class: "lf-btn",
            type: "button",
            text: "Restart simulator",
            onclick: () => {
              L = newLife();
              draw();
            },
          })
        : el("button", {
            class: "lf-btn",
            type: "button",
            disabled: !!(L.event && !L.evDone),
            text: `Run month ${L.m + 1} of ${LIFE.months}`,
            onclick: () => {
              stepMonth();
              draw();
            },
          }),
    );
    [wS, sS, iS].forEach((s) => {
      s._inp.disabled = L.over;
    });
  }
  function drawEvent_() {
    if (L.over) {
      const nw = nwOf(L),
        emer = (L.cash + L.sav) / LIFE.needs;
      const grade =
        nw >= 6000 && L.score >= 720 && L.debt < 1
          ? "A"
          : nw >= 3500 && L.debt < 500
            ? "B"
            : nw >= 1500
              ? "C"
              : "D";
      const tips = [];
      tips.push(
        emer >= 3
          ? "You ended with 3+ months of needs saved. That is a strong emergency cushion."
          : emer >= 1
            ? "Your cushion is about " + emer.toFixed(1) + " months of needs. Keep building toward 3 to 6."
            : "Your cushion is thin. Try a higher auto-save rate next run.",
      );
      tips.push(
        L.interestPaid > 1
          ? `You paid ${usd(L.interestPaid)} in card interest and ${usd(L.fees)} in fees. Paying the full balance avoids both.`
          : "You paid almost no card interest. Paying in full is the best habit.",
      );
      tips.push(
        `Your investments ${L.invGain >= 0 ? "gained" : "lost"} ${usd(Math.abs(L.invGain))} over the year. Markets swing, which is why time horizon matters.`,
      );
      eventBox.replaceChildren(
        el(
          "div",
          { class: "lf-result" },
          el("div", { class: "grade", text: grade }),
          el(
            "div",
            {},
            el("h4", { text: `Year complete: ${usd(nw)} net worth` }),
            el("p", { text: `Credit score ${L.score}. Card debt ${usd(L.debt)}.` }),
            el(
              "ul",
              {},
              tips.map((t) => el("li", { text: t })),
            ),
          ),
        ),
      );
      return;
    }
    if (!L.event) {
      eventBox.replaceChildren(
        el("p", {
          class: "lf-none",
          text: "No surprises this month. Adjust your plan if you like, then run the month.",
        }),
      );
      return;
    }
    const e = L.event,
      box = el("div", {});
    box.append(
      el("div", { class: "lf-etag", text: e.k === "cost" ? "Surprise cost" : "Surprise income" }),
      el("h4", { text: e.t }),
      el("p", { text: e.d }),
    );
    const opts =
      e.k === "cost"
        ? [
            ["cash", "Pay with cash"],
            ["card", "Put it on the card"],
            ["sav", "Use savings", L.sav < e.amt],
            ["skip", "Skip it"],
          ]
        : [
            ["save", "Save it"],
            ["spend", "Spend it"],
            ["card", "Pay down the card"],
            ["inv", "Invest it"],
          ];
    if (L.evDone) {
      box.append(el("div", { class: "lf-done", text: L.evDone }));
    } else
      box.append(
        el(
          "div",
          { class: "lf-opts" },
          opts.map(([k, t, dis]) =>
            el("button", {
              class: "lf-opt",
              type: "button",
              disabled: !!dis,
              text: t + (dis ? " (not enough)" : ""),
              onclick: () => {
                resolveEvent(L, k);
                draw();
              },
            }),
          ),
        ),
      );
    eventBox.replaceChildren(box);
  }
  draw();
  const body = consoleBox(
    "Life console",
    "12-month money simulator",
    tabs,
    stats,
    eventBox,
    el("div", { class: "c-ctls" }, wS, sS, iS, payRow),
    planNote,
    chartBox,
    actions,
    logBox,
  );
  if (embed) return body;
  return el(
    "div",
    {},
    el(
      "div",
      { class: "v-top" },
      el("h1", { text: "Life Simulator" }),
      el("p", {
        text: "You earn $2,200 a month after taxes, pay $1,100 in needs, and carry a $2,000 credit card at 24% APR. Set your plan, handle surprises, and run 12 months.",
      }),
    ),
    body,
    el("p", {
      class: "fine",
      text: "Savings earn 4% a year. Investments use a random monthly return with a long-run average of about 7% a year, so every run is different. This is a learning tool, not a prediction.",
    }),
  );
}

/* mentor */
let sample = null;
try {
  const p = window.claude && window.claude.use ? window.claude.use("sample") : null;
  if (p && p.then)
    p.then((s) => {
      sample = s;
    }).catch(() => {});
} catch (e) {}
let pendingAsk = null,
  busy = false,
  lastRead = "";
export const chat = [
  { r: "bot", t: "hey, i’m Val (aka Vault AI)!" },
  { r: "bot", t: "think of me as that friend who’s way too into money" },
  {
    r: "bot",
    t: "ask me anything about budgeting, credit, saving, investing... whatever you need, i got you",
  },
];
const CHIPS = [
  "build me a budget",
  "explain compound interest",
  "start building credit",
  "is investing safe for a teen",
];
const INSTR =
  'You are Val, the friendly mentor inside Project Compound (the AI mentor is called Vault AI), a financial literacy app for teens and young adults. Write like a smart friend texting: lowercase, casual, short sentences, concrete examples with small dollar amounts. When someone wants a plan or an explanation, give 3 to 5 numbered steps, each step as a bold line like **1. get specific about the goal** followed by one or two short sentences or a few "- " bullets. End plans with one line starting "bottom line:" that sums it up. Keep replies under 230 words. You give education, not personalized financial, tax or legal advice: no picking individual stocks or products, and for big decisions suggest talking with a parent, guardian or qualified professional. If asked something unrelated to money, steer back kindly in one sentence. Never claim returns are guaranteed.';
const FALLBACK = [
  [
    /budget/,
    "**1. start with take-home pay**\nsay you make $1,500 a month after taxes.\n\n**2. use 50/30/20**\n- $750 needs\n- $450 wants\n- $300 savings\n\n**3. track one month**\nwrite down every purchase, then adjust.\n\nbottom line: try the budget console in lesson 1.3.",
  ],
  [
    /compound/,
    "compound interest is interest earning interest. $100 a month at 7% for 30 years is about $122k on $36k put in (example math, not a promise). start early, even small. lesson 3.1 has a simulator.",
  ],
  [
    /credit/,
    "start with on-time payments (about 35% of your score) and low utilization. a common first step is a secured card or becoming an authorized user, then paying the full balance each month. lesson 2.1 covers it.",
  ],
  [
    /emergency|save|saving/,
    "**1. start tiny**\nput $500 to $1,000 in a separate savings account first.\n\n**2. automate it**\n- move $25 to $50 the day you get paid\n- use an fdic-insured bank or ncua credit union\n\n**3. build to 3-6 months of needs**\n\nbottom line: pay yourself first, even if it is small. lesson 1.6 has a savings console.",
  ],
  [
    /debt|loan|student/,
    "**1. know the 3 numbers**\nprincipal, rate, and term. a longer term means a smaller payment but more total interest.\n\n**2. federal before private**\nfederal loans usually have fixed rates and more protections.\n\nbottom line: borrow only what you need. try the loan console in lesson 2.4.",
  ],
  [
    /scam|fraud|phish/,
    "**watch for these red flags**\n- pressure to act right now\n- gift cards, wire transfers, or crypto as payment\n- anyone asking for a one-time code\n\nbottom line: if it feels off, go to the real app or website yourself. lesson 3.5 covers it.",
  ],
  [
    /tax|paycheck|job/,
    "gross pay is what you earn, net pay is what hits your account after taxes (federal, social security, medicare, maybe state). you fill out a w-4 so your employer withholds the right amount. lesson 3.4 walks through it.",
  ],
  [
    /invest|stock/,
    "investing has risk, and prices swing. most beginners start with broad index funds, only use money they won’t need for 5+ years, and keep an emergency fund first. a custodial account lets a parent help you open one. see lesson 3.2.",
  ],
];
function inline(parent, s) {
  s.split(/(\*\*[^*]+\*\*)/).forEach((p) => {
    if (/^\*\*[^*]+\*\*$/.test(p)) parent.append(el("strong", { text: p.slice(2, -2) }));
    else if (p) parent.append(p);
  });
}
function rich(node, text) {
  node.replaceChildren();
  let ul = null;
  for (const line of text.split("\n")) {
    const m = line.match(/^\s*[-*•]\s+(.*)/);
    if (m) {
      if (!ul) {
        ul = el("ul");
        node.append(ul);
      }
      const li = el("li");
      inline(li, m[1]);
      ul.append(li);
    } else {
      ul = null;
      if (line.trim()) {
        const p = el("p", { class: /^bottom line/i.test(line.trim()) ? "callout" : "" });
        inline(p, line.trim());
        node.append(p);
      }
    }
  }
}

export function viewMentor() {
  const scroll = el("div", {
    class: "c-scroll",
    role: "log",
    "aria-live": "polite",
    "aria-label": "Conversation with Val",
  });
  const col = el("div", { class: "c-col" });
  scroll.append(col);
  const input = el("input", {
    id: "m-in",
    type: "text",
    placeholder: "Message",
    "aria-label": "Message Val",
    autocomplete: "off",
  });
  const send = el("button", { class: "sendb", type: "submit", "aria-label": "Send" });
  const sv = svg("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" });
  sv.append(svg("path", { d: "M3 11.5L20.5 3.5 13 21l-2.4-7.1z" }));
  send.append(sv);
  const chips = el(
    "div",
    { class: "chips" },
    CHIPS.map((c) => el("button", { class: "chipbtn", type: "button", text: c, onclick: () => ask(c) })),
  );
  const paint = () => {
    col.replaceChildren(el("div", { class: "c-day", text: "Today" }));
    chat.forEach((m, i) => {
      const b = el("div", { class: "bub " + (m.r === "me" ? "me" : "bot") });
      if (m.pending)
        b.append(el("span", { class: "dots", "aria-label": "Val is typing" }, el("i"), el("i"), el("i")));
      else if (m.r === "me") b.textContent = m.t;
      else rich(b, m.t);
      col.append(b);
      if (m.r === "me" && i === chat.length - 2 && chat[i + 1] && !chat[i + 1].pending && lastRead)
        col.append(el("div", { class: "read", text: "Read " + lastRead }));
    });
    scroll.scrollTop = scroll.scrollHeight;
  };
  async function ask(text) {
    text = (text || "").trim();
    if (!text || busy) return;
    busy = true;
    send.disabled = true;
    chips.hidden = true;
    lastRead = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    chat.push({ r: "me", t: text });
    const bot = { r: "bot", t: "", pending: true };
    chat.push(bot);
    paint();
    try {
      if (!sample) {
        await new Promise((r) => setTimeout(r, 700));
        const f = FALLBACK.find((x) => x[0].test(text.toLowerCase()));
        bot.t = f
          ? f[1]
          : "good question. here’s how i’d start: figure out whether it’s a need or a want, check what it costs per month and per year, and see if it fits your budget before you buy. the lessons and consoles go deeper, and you can ask me about budgeting, saving, credit, loans, investing, or scams.";
        bot.pending = false;
        return;
      }
      const hist = chat
        .filter((m) => !m.pending)
        .slice(-12)
        .map((m) => (m.r === "me" ? "Student: " : "Val: ") + m.t)
        .join("\n");
      const r = await sample(
        `${INSTR}\n\nConversation so far:\n${hist}\n\nWrite Val's next reply only, with no speaker label.`,
        {
          modelTier: "quick",
          cache: false,
          onText: ({ text: t }) => {
            bot.t = t;
            bot.pending = false;
            paint();
          },
        },
      );
      bot.t = r.text || bot.t;
      bot.pending = false;
    } catch (e) {
      bot.pending = false;
      bot.t =
        e && e.code === "rate_limited"
          ? "i’m getting a lot of questions right now. give me a minute and ask again."
          : e && e.code === "not_granted"
            ? "live answers need permission in this view. you can still use every lesson and console."
            : (e && e.text) || "something went wrong on my end. try asking again.";
    } finally {
      busy = false;
      send.disabled = false;
      paint();
      input.focus();
    }
  }
  const form = el(
    "form",
    {
      class: "composer",
      onsubmit: (e) => {
        e.preventDefault();
        const v = input.value;
        input.value = "";
        ask(v);
      },
    },
    el(
      "div",
      { class: "comp-in" },
      el("span", { class: "plus", "aria-hidden": "true", text: "+" }),
      input,
      send,
    ),
  );
  paint();
  if (pendingAsk) {
    const q = pendingAsk;
    pendingAsk = null;
    setTimeout(() => ask(q), 0);
  } else if (chat.length > 3) chips.hidden = true;
  const back = el("a", { class: "c-back", href: "#home", "aria-label": "Back" });
  const bs = svg("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" });
  bs.append(svg("path", { d: BACK }));
  back.append(bs);
  return el(
    "div",
    { class: "chat-page" },
    el(
      "div",
      { class: "c-top" },
      back,
      el(
        "div",
        { class: "c-who" },
        el("div", { class: "avatar", "aria-hidden": "true", text: "V" }),
        el("b", { text: "Val" }),
        el("span", { text: "Vault AI" }),
      ),
      el("span"),
    ),
    scroll,
    chips,
    form,
    el("p", {
      class: "disc",
      text: "Val teaches the basics. For big money decisions, talk with a parent, guardian, or qualified professional.",
    }),
  );
}

/* my vault */
const doorSvg = (open) => {
  const s = svg("svg", { viewBox: "0 0 56 56", "aria-hidden": "true" });
  s.append(svg("rect", { x: 3, y: 3, width: 50, height: 50, rx: 13, fill: open ? "#16a34a" : "#1b2a73" }));
  s.append(svg("circle", { cx: 28, cy: 28, r: 15, fill: "none", stroke: "#ffd45e", "stroke-width": 3 }));
  s.append(svg("circle", { cx: 28, cy: 28, r: 4, fill: "#ffd45e" }));
  s.append(
    svg("path", {
      d: open ? "M28 13v6M28 37v6M13 28h6" : "M28 13v6M28 37v6M13 28h6M37 28h6",
      stroke: "#ffd45e",
      "stroke-width": 3,
      "stroke-linecap": "round",
    }),
  );
  return s;
};
let resetArmed = false;
export function viewVault() {
  const p = points(),
    li = levelOf(p),
    nextL = LEVELS[li + 1];
  const max = MAXPTS;
  const wrap = el(
    "div",
    {},
    el(
      "div",
      { class: "v-top" },
      el("h1", { text: "My Vault" }),
      el("p", { text: "Your points, level, and which vault doors you have opened." }),
    ),
    el(
      "div",
      { class: "level" },
      el("span", { class: "sm", text: "Level" }),
      el("div", { class: "big", text: LEVELS[li][1] }),
      el(
        "div",
        {
          class: "meter-l",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": max,
          "aria-valuenow": p,
          "aria-label": "Points",
        },
        el("i", { style: `width:${(p / max) * 100}%` }),
      ),
      el("div", {
        class: "sm",
        text:
          `${p} of ${max} points` +
          (nextL ? ` · ${nextL[0] - p} more for ${nextL[1]}` : " · top level reached"),
      }),
    ),
  );
  const doors = el("div", { class: "doors" });
  PHASES.forEach((ph) => {
    const ls = LESSONS.filter((l) => l.phase === ph.n),
      n = ls.filter(isDone).length,
      open = n === ls.length;
    doors.append(
      el(
        "div",
        { class: "door" + (open ? " open" : "") },
        doorSvg(open),
        el("h3", { text: ph.title.replace(/^Phase \d: /, "") }),
        el("small", {
          text: open ? "Door open. All lessons complete." : `${n} of ${ls.length} lessons complete`,
        }),
        el("a", {
          href: "#" + hashOf(ls.find((l) => !isDone(l)) || ls[0]),
          class: "btn ghost",
          text: open ? "Review" : "Continue",
        }),
      ),
    );
  });
  wrap.append(doors);
  const reset = el("button", {
    class: "btn ghost",
    type: "button",
    text: "Reset progress",
    onclick: (e) => {
      if (!resetArmed) {
        resetArmed = true;
        e.target.textContent = "Click again to erase all points";
        return;
      }
      resetArmed = false;
      resetProgress();
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    },
  });
  wrap.append(
    el(
      "div",
      { class: "fine" },
      "Project Compound and Vault AI are for education and are not personalized financial, tax, or legal advice. Dollar figures and returns in the consoles are examples.",
      el("br"),
      reset,
    ),
  );
  return wrap;
}

/* ---------- router ---------- */
