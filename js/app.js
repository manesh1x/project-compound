import { lessonFromHash, updatePts } from "./progress.js";
import { viewHome, viewLesson, viewLessons, viewMentor, viewVault } from "./views.js";
import { installDemo } from "./demo.js";

const app = document.getElementById("app");
function route() {
  const h = (location.hash || "#home").slice(1);
  let view,
    nav = "home",
    chatMode = false;
  const l = lessonFromHash(h);
  if (l) {
    view = viewLesson(l);
    nav = "lessons";
    document.title = l.title + " | Project Compound";
  } else if (h === "mentor") {
    view = viewMentor();
    chatMode = true;
    document.title = "Vault AI | Project Compound";
  } else if (h === "vault") {
    view = viewVault();
    nav = "vault";
    document.title = "My Vault | Project Compound";
  } else if (h === "lessons") {
    view = viewLessons();
    nav = "lessons";
    document.title = "Lessons | Project Compound";
  } else {
    view = viewHome();
    document.title = "Project Compound";
  }
  app.replaceChildren(view);
  document.getElementById("nav").hidden = chatMode;
  document.getElementById("pcard").hidden = chatMode;
  document.getElementById("prog").hidden = chatMode;
  document.body.style.overflow = chatMode ? "hidden" : "";
  document.querySelectorAll("[data-nav]").forEach((a) => {
    if (a.dataset.nav === nav) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  window.scrollTo(0, 0);
  updatePts();
  onScroll();
}
function onScroll() {
  const d = document.documentElement,
    m = d.scrollHeight - d.clientHeight;
  document.getElementById("prog").style.width = (m > 0 ? Math.min(100, (scrollY / m) * 100) : 0) + "%";
}
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("hashchange", route);
route();

installDemo();
