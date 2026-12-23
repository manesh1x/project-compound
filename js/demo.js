// Guided 50-second tour for screen recordings. Shift+D, or open the page with ?demo.
import { LESSONS, PHASES } from "./curriculum.js";
import { LEVELS, S, isDone, lessonById, levelOf, points, resetProgress, save } from "./progress.js";
import { chat, resetLife } from "./views.js";

export function installDemo() {
  const css = document.createElement("style");
  css.textContent = `html.demo{cursor:none;scrollbar-width:none}html.demo::-webkit-scrollbar{display:none}html.demo *{cursor:none!important}
  #app.zm{transition:transform 1.3s cubic-bezier(.45,0,.2,1)}
  #dcur{position:fixed;left:0;top:0;width:26px;height:26px;z-index:99999;pointer-events:none;transition:transform .8s cubic-bezier(.45,0,.2,1);filter:drop-shadow(0 3px 5px rgba(0,0,0,.35))}
  #dcur i{position:absolute;left:-10px;top:-10px;width:30px;height:30px;border-radius:50%;border:3px solid #2f6fe4;opacity:0;transform:scale(.3)}
  #dcur.click i{animation:dclick .5s ease-out}
  @keyframes dclick{0%{opacity:.9;transform:scale(.3)}100%{opacity:0;transform:scale(1.5)}}
  #dov{position:fixed;inset:0;z-index:99998;background:rgba(255,255,255,.96);display:grid;place-items:center;text-align:center;color:#1b2a73;font-family:inherit}
  #dov h2{font-size:34px;font-weight:800;margin:0 0 8px}#dov p{color:#5b6477;margin:0 0 18px;font-size:16px}
  #dov button{background:#1b2a73;color:#fff;border:0;border-radius:999px;padding:14px 30px;font-size:17px;font-weight:700;cursor:pointer;font-family:inherit}
  #dov .cd{font-size:120px;font-weight:800}`;
  document.head.append(css);
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let running = false,
    abort = false,
    t0 = 0;
  const until = async (s) => {
    const w = s * 1000 - (performance.now() - t0);
    if (w > 0) await sleep(w);
    if (abort) throw 0;
  };
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const cur = document.createElement("div");
  cur.id = "dcur";
  cur.innerHTML =
    '<i></i><svg viewBox="0 0 24 24" width="26" height="26"><path d="M4 2l15 9-6.5 1.5L9.5 19z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const place = (x, y) => {
    cur.style.transform = `translate(${x}px,${y}px)`;
  };
  const center = (e) => {
    const r = e.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  };
  async function moveTo(e, ms = 800) {
    cur.style.transitionDuration = ms + "ms";
    const [x, y] = center(e);
    place(x, y);
    await sleep(ms);
  }
  async function click(e, ms = 700) {
    await moveTo(e, ms);
    cur.classList.remove("click");
    void cur.offsetWidth;
    cur.classList.add("click");
    await sleep(160);
    e.click();
    await sleep(250);
  }
  function scrollTo(y, ms) {
    return new Promise((res) => {
      const a = scrollY,
        t = performance.now();
      const f = (n) => {
        const p = Math.min(1, (n - t) / ms);
        scrollTo_(a + (y - a) * ease(p));
        p < 1 ? requestAnimationFrame(f) : res();
      };
      requestAnimationFrame(f);
    });
  }
  const scrollTo_ = (y) => window.scrollTo(0, y);
  const maxY = () => document.documentElement.scrollHeight - innerHeight;
  async function focusOn(e, ms = 900) {
    const r = e.getBoundingClientRect();
    const y = Math.max(0, Math.min(maxY(), r.top + scrollY - Math.max(70, (innerHeight - r.height) / 2)));
    await scrollTo(y, ms);
  }
  const app = $("#app");
  function zoom(e, k) {
    const a = app.getBoundingClientRect(),
      r = e.getBoundingClientRect();
    const s = Math.max(1.05, Math.min(k, (innerWidth * 0.9) / r.width, (innerHeight * 0.85) / r.height));
    app.classList.add("zm");
    app.style.transformOrigin = `${r.left + r.width / 2 - a.left}px ${r.top + r.height / 2 - a.top}px`;
    app.style.transform = `scale(${s})`;
  }
  const unzoom = async () => {
    app.style.transform = "none";
    await sleep(1300);
    app.classList.remove("zm");
    app.style.transformOrigin = "";
  };
  const go = async (h) => {
    app.style.transform = "none";
    app.classList.remove("zm");
    location.hash = h;
    await sleep(250);
    scrollTo_(0);
  };
  async function drag(inp, to, ms = 1500) {
    const from = +inp.value,
      t = performance.now();
    while (true) {
      const p = Math.min(1, (performance.now() - t) / ms);
      inp.value = from + (to - from) * ease(p);
      inp.dispatchEvent(new Event("input", { bubbles: true }));
      if (p >= 1) break;
      await sleep(30);
    }
  }
  async function typeInto(inp, text, ms = 1400) {
    inp.focus();
    for (let i = 1; i <= text.length; i++) {
      inp.value = text.slice(0, i);
      await sleep(ms / text.length);
    }
  }

  const mark = (n) => {
    (window.__marks = window.__marks || []).push([n, Math.round(performance.now() - t0)]);
  };
  async function clickZ(e, k, nav) {
    await moveTo(e, 650);
    if (k) zoom(e, k);
    await sleep(k ? 900 : 150);
    cur.classList.remove("click");
    void cur.offsetWidth;
    cur.classList.add("click");
    await sleep(150);
    e.click();
    if (nav) {
      await sleep(300);
      unzoomNow();
    } else await sleep(200);
  }
  async function tour() {
    const l = lessonById("1.3");
    t0 = performance.now();
    window.__marks = [];
    place(innerWidth * 0.62, innerHeight * 0.6);
    await sleep(700);
    // scroll down to the path, click Money Foundations (zoom on click)
    const pc = $$(".pcard")[0];
    await focusOn(pc, 1000);
    mark("path");
    await until(2.0);
    await clickZ(pc, 1.25, true);
    mark("lessons");
    // lessons list, click 1.3
    await until(3.8);
    const row = $$(".lesson-row").find((r) => r.querySelector(".id").textContent === "1.3");
    await focusOn(row, 700);
    await clickZ(row, 1.12, true);
    mark("lesson");
    // quiz
    await until(6.0);
    const qb = $(".qblock");
    await focusOn(qb, 800);
    await clickZ(qb.querySelectorAll(".opt")[l.quiz[0].a], 1.3, false);
    await click(qb.querySelector(".btn:not(.ok)"), 450);
    mark("quizdone");
    await until(9.6);
    await unzoom();
    // one console
    const con = $(".console");
    await focusOn(con, 800);
    mark("console");
    const rs = con.querySelectorAll("input[type=range]");
    await clickZ(rs[0], 1.3, false);
    await drag(rs[0], +rs[0].max * 0.8, 1300);
    const r2 = rs[2] || rs[1];
    await moveTo(r2, 500);
    await drag(r2, +r2.min + (+r2.max - +r2.min) * 0.25, 1100);
    mark("consoledone");
    await until(16.4);
    await unzoom();
    // video: slow, show it playing
    const wc = $(".watch");
    await focusOn(wc, 1500);
    mark("video");
    const fr = wc.querySelector("iframe");
    await until(21.2);
    if (fr) {
      await clickZ(fr, 1.15, false);
      fr.src = fr.src + (fr.src.includes("?") ? "&" : "?") + "autoplay=1&mute=1";
    } else await moveTo(wc.querySelector(".vid") || wc, 900);
    await until(26.2);
    await unzoom();
    await until(27.2);
    // back to home: lessons complete, points and level jump
    await go("home");
    mark("home");
    LESSONS.slice(0, 12).forEach((x) => {
      x.quiz.forEach((q, i) => {
        S.q[x.id + ":" + i] = 1;
      });
      S.s[x.id] = 1;
    });
    S.life = 1;
    save();
    const st = $(".stats3");
    await focusOn(st, 700);
    zoom(st, 1.4);
    await sleep(750);
    await jump();
    await sleep(450);
    await unzoom();
    const pcs = $(".pcards");
    await focusOn(pcs, 700);
    zoom(pcs, 1.15);
    await sleep(700);
    fillMeters();
    await sleep(2100);
    mark("meters");
    await until(37.6);
    // Vault AI: full conversation
    await scrollTo(0, 350);
    unzoomNow();
    await clickZ($(".pill-btn"), 1.4, true);
    mark("chat");
    await sleep(200);
    await moveTo($("#m-in"), 350);
    await say("how do i build a budget?");
    await say("what is a credit score?");
    await say("is investing safe for a teen?");
    mark("sent");
    await until(50);
    mark("end");
  }
  const pulse = (b) =>
    b.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.3)", color: "#00a60e" }, { transform: "scale(1)" }],
      { duration: 240, easing: "ease-out" },
    );
  async function jump() {
    const bs = $$(".stats3 .stat3 b"),
      pts = $("#pts");
    const n = LESSONS.filter(isDone).length,
      P = points(),
      lv = levelOf(P);
    bs.forEach((b) => {
      b.style.transformOrigin = "left center";
    });
    const T = 2800,
      t = performance.now();
    let lN = -1,
      lP = -1,
      lL = -1;
    while (true) {
      const p = Math.min(1, (performance.now() - t) / T),
        e = ease(p);
      const cn = Math.round(n * e),
        cp = Math.round(P * e),
        cl = Math.min(lv, levelOf(P * e));
      bs[0].textContent = cn + "/" + LESSONS.length;
      bs[1].textContent = cp;
      pts.textContent = cp;
      bs[2].textContent = LEVELS[cl][1];
      if (cn !== lN) {
        lN = cn;
        pulse(bs[0]);
      }
      if (cp - lP >= 30 || (p >= 1 && cp !== lP)) {
        lP = cp;
        pulse(bs[1]);
        pulse(pts);
      }
      if (cl !== lL) {
        lL = cl;
        pulse(bs[2]);
      }
      if (p >= 1) break;
      await sleep(40);
    }
  }
  function fillMeters() {
    PHASES.forEach((ph, i) => {
      const ls = LESSONS.filter((l) => l.phase === ph.n),
        n = ls.filter(isDone).length,
        card = $$(".pcard")[i];
      const m = card.querySelector(".meter i");
      m.style.transition = "width 1.8s cubic-bezier(.3,0,.2,1)";
      m.style.width = (n / ls.length) * 100 + "%";
      card.querySelector("p").textContent = `${ls.length} lessons · ${n} complete`;
    });
  }
  async function say(text) {
    const inp = $("#m-in");
    await typeInto(inp, text, 650);
    await sleep(100);
    await click($(".sendb"), 350);
    const t = performance.now();
    while (($(".dots") || $(".sendb").disabled) && performance.now() - t < 6000) await sleep(100);
    await sleep(700);
  }
  async function start() {
    if (running) return;
    running = true;
    abort = false;
    $("#dov").remove();
    await sleep(150);
    resetProgress();
    resetLife();
    chat.length = 3;
    document.documentElement.classList.add("demo");
    document.body.append(cur);
    await go("home");
    try {
      await tour();
    } catch (e) {}
    document.documentElement.classList.remove("demo");
    cur.remove();
    unzoomNow();
    running = false;
  }
  function unzoomNow() {
    app.style.transform = "none";
    app.classList.remove("zm");
  }
  function arm() {
    if (running || $("#dov")) return;
    const ov = document.createElement("div");
    ov.id = "dov";
    ov.innerHTML =
      '<div><h2>Demo mode</h2><p>A 50-second guided tour. Start your screen recorder, then click Start.<br>Press Esc any time to stop. This resets your progress.</p><button type="button">Start tour</button></div>';
    ov.querySelector("button").onclick = start;
    document.body.append(ov);
  }
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && running) {
      abort = true;
    }
    if (e.shiftKey && e.key === "D") arm();
  });
  window.runDemo = arm;
  if (/[?&]demo\b/.test(location.search)) arm();
}
