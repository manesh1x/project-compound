import { LESSONS } from "./curriculum.js";
import { el } from "./dom.js";

// Progress lives in localStorage. Reads and writes are wrapped because storage can be blocked.
export const S = { q: {}, s: {}, life: 0 };
try {
  const r = JSON.parse(localStorage.getItem("vaultai-progress-v2") || "null");
  if (r && r.q && r.s) Object.assign(S, { life: 0 }, r);
} catch (e) {}
export const save = () => {
  try {
    localStorage.setItem("vaultai-progress-v2", JSON.stringify(S));
  } catch (e) {}
};
export const nq = (l) => l.quiz.length;
export const isDone = (l) => !!(l.quiz.every((_, i) => S.q[l.id + ":" + i]) && S.s[l.id]);
export const lessonPts = (l) => nq(l) * 10 + 15;
export const points = () => Object.keys(S.q).length * 10 + Object.keys(S.s).length * 15 + (S.life ? 25 : 0);
export const updatePts = () => {
  document.getElementById("pts").textContent = points();
};
export function toast(msg) {
  const t = el("div", { class: "toast", role: "status", text: msg });
  document.body.append(t);
  setTimeout(() => t.remove(), 2600);
}

export const MAXPTS = LESSONS.reduce((a, l) => a + lessonPts(l), 0) + 25;
export const LEVELS = [
  [0, "Rookie"],
  [Math.round(MAXPTS * 0.2), "Budgeter"],
  [Math.round(MAXPTS * 0.45), "Credit Smart"],
  [Math.round(MAXPTS * 0.7), "Investor"],
  [Math.round(MAXPTS * 0.92), "Vault Keeper"],
];
export const levelOf = (p) => {
  let i = 0;
  LEVELS.forEach((l, k) => {
    if (p >= l[0]) i = k;
  });
  return i;
};
export const lessonById = (id) => LESSONS.find((l) => l.id === id);
export const hashOf = (l) => "lesson-" + l.id.replace(".", "-");
export const lessonFromHash = (h) => LESSONS.find((l) => hashOf(l) === h);

export function resetProgress() {
  S.q = {};
  S.s = {};
  S.life = 0;
  save();
  updatePts();
}
