// Small DOM helpers. Text always goes through textContent, never innerHTML.
export const el = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "class") e.className = v;
    else if (k === "text") e.textContent = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) e.setAttribute(k, v === true ? "" : v);
  }
  for (const k of kids.flat()) {
    if (k == null) continue;
    e.append(k.nodeType ? k : document.createTextNode(k));
  }
  return e;
};
export const usd = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
export const SVGNS = "http://www.w3.org/2000/svg";
export const svg = (tag, attrs = {}, ...kids) => {
  const e = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  kids.forEach((k) => e.append(k));
  return e;
};
export const icon = (d) => {
  const s = svg("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "2",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true",
  });
  s.append(svg("path", { d }));
  return s;
};
export const CHECK = "M5 12l5 5 9-10",
  CLOCK = "M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  BACK = "M15 6l-6 6 6 6";
export const glyph = (d) => icon(d);
export const Q_ICON = "M9 9a3 3 0 115 2c-1 .8-2 1.2-2 3M12 18h.01",
  S_ICON = "M4 17l6-6 4 4 6-8M16 7h4v4";
