// EP30 graphics, made for this film only: a globe and a flat map drawn in code from real coastlines (film/land50.json: Natural Earth
// 1:50m land, public domain, simplified), with routes computed on a sphere (the same formulas as tools/geo.py).
// A script line asks for a plate with its fx field:   { reg: [kind, ...args], regFrom: sentence, regUntil: sentence | [sentence, line offset], regLines: n }
//   geo    mode                         the plates of the flight
//          globe (orthographic):  "five" the five places · "arc" the string on the globe · "top" place 3 · "done" place 5
//                                 "cross" + "syd" | "hnl" | "scl"  the flights that do cross mid-ocean · "ai" Delhi–San Francisco, two ways round
//          flat map (Mercator):   "seat" the seat-back screen · "lat" 34° and 36° · "line" · "both" · "merc" equal circles on a world map
//                                 "ring60" · "ring180" (120 → 180 → 370 minutes) · "near" the nearest runways · "jet" · "tracks"
//          "final"                the flat map and the globe side by side
//   cards  head, [[title, sub, colour, at, k, boxAt?], …], note     boxes side by side
//   quote  head, [[text, at], …], note                      a quoted text, one line per sentence
//   list   head, [[text, at, k], …], note                   numbered points
//   bars   head, note, [[label, value, frac, colour, at, k], …], [row, at, text]?    rows with a bar; a line of text under them can follow
// Every plate sits between the film bars; the captions run on the dark strip under it.
// T(i, k = 0) = film time at which sentence i of line (this line + k) starts; fractions allowed. Coordinates are px inside the plate (1640 × 668).
import { readFileSync } from "node:fs";
import { r, esc } from "../kit/gen/lib.mjs";

export const K = { gold: "#ffc45e", sand: "#eef2f8", dim: "rgba(238,242,248,0.62)", turq: "#7fd6ff", red: "#ff7a66", sea: "#16284a", deep: "#050a16", land: "#3b4f73" };
const COL = (c) => K[c] || c;

export const REG_CSS = `
    .rg-w { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 36%, #16284a 0%, #0b1730 52%, ${K.deep} 86%); opacity: 0; overflow: hidden; }
    .rg-w.rg-dim { background: rgba(3,8,20,0.76); }
    .rg-s { position: absolute; left: 140px; top: 20px; width: 1640px; height: 668px; box-sizing: border-box; }
    .rg-fr { position: absolute; left: 0; top: 0; width: 1640px; height: 668px; box-sizing: border-box; border: 2px solid rgba(255,196,94,0.8); }
    .rg-fr2 { position: absolute; left: 8px; top: 8px; width: 1624px; height: 652px; box-sizing: border-box; border: 1px solid rgba(255,196,94,0.35); }
    .rg-h { position: absolute; left: 44px; top: 18px; width: 900px; font: 700 34px/1.5 "NK Serif Tamil", serif; color: ${K.gold}; white-space: nowrap; }
    .rg-n { position: absolute; right: 44px; top: 28px; width: 760px; text-align: right; font: 500 23px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; }
    .rg-r { position: absolute; left: 44px; top: 80px; width: 1552px; height: 1px; background: ${K.gold}; opacity: 0.55; }
    .rg-t { position: absolute; font: 600 28px/1.45 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; }
    .rg-b { position: absolute; font: 700 38px/1.45 "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; }
    .rg-e { position: absolute; font: 600 76px/1.25 "NK Oswald", "NK Sans Tamil", sans-serif; color: ${K.gold}; white-space: nowrap; }
    .rg-a { position: absolute; }
    .rg-ml { position: absolute; font: 600 24px/1.4 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; text-shadow: 0 0 6px ${K.deep}, 0 0 12px ${K.deep}; }
    .rg-pl { position: absolute; width: 40px; height: 40px; opacity: 0; filter: drop-shadow(0 0 6px rgba(0,0,0,0.9)); }`;

const q = (s) => JSON.stringify(s);
const show = (sel, t, from = "", to = "", d = 0.4, ease = "power3.out") => `      tl.fromTo(${q(sel)}, { opacity: 0${from ? ", " + from : ""} }, { opacity: 1${to ? ", " + to : ""}, duration: ${d}, ease: "${ease}" }, ${r(t)});\n`;
const hide = (sel, t, d = 0.3) => `      tl.to(${q(sel)}, { opacity: 0, duration: ${d}, ease: "power2.in" }, ${r(t)});\n`;
const grow = (sel, t, ax = "X", d = 0.8) => `      tl.fromTo(${q(sel)}, { scale${ax}: 0 }, { scale${ax}: 1, duration: ${d}, ease: "power2.out" }, ${r(t)});\n`;
const tx = (id, x, y, s, cls = "rg-t", st = "") => `<div id="${id}" class="${cls}" style="left:${x}px;top:${y}px;${st}">${esc(s)}</div>`;
const box = (id, x, y, w, h, st = "") => `<div id="${id}" class="rg-a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}"></div>`;

// ── the Earth. Positions are [longitude, latitude] in degrees; distances on a sphere of radius 6,371 km.
const LAND = JSON.parse(readFileSync(new URL("./land50.json", import.meta.url), "utf8"));
const D = Math.PI / 180, RE = 6371.0088, { sin, cos, asin, atan2, hypot, abs, round, log, tan, atan, exp, PI } = Math;
const vec = ([lo, la]) => [cos(la * D) * cos(lo * D), cos(la * D) * sin(lo * D), sin(la * D)];
const lonlat = (v) => [atan2(v[1], v[0]) / D, asin(Math.max(-1, Math.min(1, v[2]))) / D];
const ang = (a, b) => { const u = vec(a), v = vec(b); return Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1] + u[2] * v[2]))); };
export const km = (a, b) => ang(a, b) * RE;
/** n + 1 points along the great circle from a to b; f0..f1 picks a part of it. */
export function gc(a, b, n = 120, f0 = 0, f1 = 1) {
  const u = vec(a), v = vec(b), w = ang(a, b), out = [];
  for (let i = 0; i <= n; i++) { const t = f0 + ((f1 - f0) * i) / n, s1 = sin((1 - t) * w) / sin(w), s2 = sin(t * w) / sin(w); out.push(lonlat([s1 * u[0] + s2 * v[0], s1 * u[1] + s2 * v[1], s1 * u[2] + s2 * v[2]])); }
  return out;
}
const psi = (la) => log(tan(PI / 4 + (Math.max(-85, Math.min(85, la)) * D) / 2)) / D, unpsi = (p) => (2 * atan(exp(p * D)) - PI / 2) / D;
/** The straight line of a Mercator map (constant compass bearing), the short way round. */
export function rhumb(a, b, n = 60) {
  let dl = b[0] - a[0]; if (dl > 180) dl -= 360; if (dl < -180) dl += 360;
  const p0 = psi(a[1]), p1 = psi(b[1]);
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (dl * i) / n, unpsi(p0 + ((p1 - p0) * i) / n)]);
}
/** A circle of radius `d` km round c, as n points. */
function circle(c, d, n = 72) {
  const f = c[1] * D, l = c[0] * D, dl = d / RE, out = [];
  for (let i = 0; i <= n; i++) { const th = (2 * PI * i) / n, la = asin(sin(f) * cos(dl) + cos(f) * sin(dl) * cos(th)); out.push([(l + atan2(sin(th) * sin(dl) * cos(f), cos(dl) - sin(f) * sin(la))) / D, la / D]); }
  return out;
}
/** A path through way points, each leg a great circle. */
const legs = (pts, n = 24) => pts.slice(1).flatMap((b, i) => gc(pts[i], b, n).slice(i ? 1 : 0));
const thin = (P, d = 1.1) => { const o = []; for (const p of P) if (!o.length || hypot(p[0] - o.at(-1)[0], p[1] - o.at(-1)[1]) >= d) o.push(p); return o; };
const f1 = (x) => round(x * 10) / 10;
const dstr = (P, close = false) => (P.length > 1 ? "M" + P.map((p) => f1(p[0]) + " " + f1(p[1])).join("L") + (close ? "Z" : "") : "");

/** Globe: orthographic view centred on [lon0, lat0], radius R px, centre (cx, cy). p() gives null for a point on the far side. */
export function ortho(lon0, lat0, R, cx, cy, uid) {
  const s0 = sin(lat0 * D), c0 = cos(lat0 * D);
  const raw = ([lo, la]) => { const dl = (lo - lon0) * D, cf = cos(la * D), sf = sin(la * D); return [cf * sin(dl), c0 * sf - s0 * cf * cos(dl), s0 * sf + c0 * cf * cos(dl)]; };
  const p = (ll) => { const [x, y, z] = raw(ll); return z < 0 ? null : [cx + R * x, cy - R * y]; };
  // Land clipped to the visible half. A ring that leaves the disc is closed along the limb. The rings of the data run clockwise round
  // the land (seen from outside), so the land is on the right of the way and the limb is followed clockwise from an exit to the next entry.
  let land = "";
  const limb = (a, b) => { let d = a - b; while (d <= 1e-9) d += 2 * PI; const k = Math.max(1, Math.ceil(d / 0.06)), o = []; for (let j = 1; j < k; j++) { const t = a - (d * j) / k; o.push([cx + R * cos(t), cy - R * sin(t)]); } return o; };
  for (const ring of LAND) {
    let V = ring.slice(0, -1).map(raw); const h = V.findIndex((v) => v[2] < 0);
    if (h < 0) { land += dstr(thin(V.map(([x, y]) => [cx + R * x, cy - R * y])), true); continue; }
    if (!V.some((v) => v[2] >= 0)) continue;
    V = [...V.slice(h), ...V.slice(0, h)]; // start on the far side
    const runs = []; let cur = null;
    for (let i = 0; i < V.length; i++) {
      const a = V[i], b = V[(i + 1) % V.length];
      if (a[2] >= 0 && cur) cur.pts.push([cx + R * a[0], cy - R * a[1]]);
      if (a[2] >= 0 === b[2] >= 0) continue;
      const t = a[2] / (a[2] - b[2]), x = a[0] + t * (b[0] - a[0]), y = a[1] + t * (b[1] - a[1]), th = atan2(y, x), pt = [cx + R * cos(th), cy - R * sin(th)];
      if (b[2] >= 0) cur = { in: th, pts: [pt] }; else { cur.pts.push(pt); cur.out = th; runs.push(cur); cur = null; }
    }
    const left = new Set(runs);
    while (left.size) {
      const first = left.values().next().value; let run = first; const P = [];
      for (;;) {
        left.delete(run); P.push(...run.pts);
        const gap = (q) => { let d = run.out - q.in; while (d <= 1e-9) d += 2 * PI; return d; };
        const next = [first, ...left].reduce((m, q) => (gap(q) < gap(m) ? q : m), first);
        P.push(...limb(run.out, next.in));
        if (next === first) break; run = next;
      }
      land += dstr(thin(P), true);
    }
  }
  let grat = "";
  const seg = (pts) => { let cur = []; for (const ll of pts) { const s = p(ll); if (s) cur.push(s); else { grat += dstr(cur); cur = []; } } grat += dstr(cur); };
  for (let lo = -180; lo < 180; lo += 30) seg(Array.from({ length: 57 }, (_, i) => [lo, -84 + i * 3]));
  for (let la = -60; la <= 60; la += 30) seg(Array.from({ length: 121 }, (_, i) => [-180 + i * 3, la]));
  const base = `<defs><radialGradient id="${uid}-og" cx="42%" cy="36%" r="75%"><stop offset="0" stop-color="#27508f"/><stop offset="0.6" stop-color="#15305f"/><stop offset="1" stop-color="#0a1836"/></radialGradient><clipPath id="${uid}-oc"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs>` +
    `<circle cx="${cx}" cy="${cy}" r="${R + 7}" fill="rgba(127,214,255,0.10)"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${uid}-og)"/>` +
    `<g clip-path="url(#${uid}-oc)"><path d="${grat}" fill="none" stroke="rgba(127,214,255,0.16)" stroke-width="1"/><path d="${land}" fill="${K.land}" stroke="rgba(238,242,248,0.55)" stroke-width="1" stroke-linejoin="round"/></g>` +
    `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(127,214,255,0.55)" stroke-width="2"/>`;
  const path = (pts) => { let d = "", cur = []; for (const ll of pts) { const s = p(ll); if (s) cur.push(s); else { d += dstr(cur); cur = []; } } return d + dstr(cur); };
  return { p, path, base, W: cx * 2, H: cy * 2, kind: "globe" };
}

/** Flat map: Mercator, centred on longitude lonC, `span` degrees wide, bottom edge at latitude latB, W × H px. */
export function merc(lonC, span, latB, W, H, uid, gstep = 15) {
  const s = W / span, pB = psi(latB), latT = unpsi(pB + H / s);
  const wrap = (x) => ((((x + 180) % 360) + 360) % 360) - 180;
  const p = ([lo, la]) => [W / 2 + wrap(lo - lonC) * s, H - (psi(la) - pB) * s];
  let land = "";
  for (const ring0 of LAND) {
    const ring = [ring0[0]]; for (let i = 1; i < ring0.length; i++) { let lo = ring0[i][0]; const q = ring.at(-1)[0]; while (lo - q > 180) lo -= 360; while (lo - q < -180) lo += 360; ring.push([lo, ring0[i][1]]); }
    if (abs(ring.at(-1)[0] - ring[0][0]) > 180) ring.push([ring.at(-1)[0], -89], [ring[0][0], -89]);
    const ys = ring.map(([, la]) => H - (psi(la) - pB) * s); if (Math.max(...ys) < -40 || Math.min(...ys) > H + 40) continue;
    for (const k of [-2, -1, 0, 1, 2]) {
      const xs = ring.map(([lo]) => W / 2 + (lo - lonC + 360 * k) * s); if (Math.max(...xs) < -40 || Math.min(...xs) > W + 40) continue;
      land += dstr(thin(xs.map((x, i) => [x, Math.max(-60, Math.min(H + 60, ys[i]))])), true);
    }
  }
  let grat = "";
  for (let lo = -180; lo < 180; lo += gstep) { const x = f1(p([lo, 0])[0]); grat += `M${x} 0L${x} ${H}`; }
  for (let la = -75; la <= 75; la += gstep) { const y = f1(p([lonC, la])[1]); if (y > 0 && y < H) grat += `M0 ${y}L${W} ${y}`; }
  const base = `<defs><clipPath id="${uid}-mc"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath></defs><rect x="0" y="0" width="${W}" height="${H}" fill="#12284f"/>` +
    `<g clip-path="url(#${uid}-mc)"><path d="${grat}" fill="none" stroke="rgba(127,214,255,0.13)" stroke-width="1"/><path d="${land}" fill="${K.land}" stroke="rgba(238,242,248,0.55)" stroke-width="1" stroke-linejoin="round"/></g>`;
  const path = (pts) => { let d = "", cur = []; for (const ll of pts) { const sp = p(ll); if (cur.length && abs(sp[0] - cur.at(-1)[0]) > W / 2) { d += dstr(cur); cur = []; } cur.push(sp); } return d + dstr(cur); };
  return { p, path, base, W, H, latT, s, kind: "flat", frame: `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="rgba(255,196,94,0.55)" stroke-width="2"/>` };
}

// Places. Airports by their coordinates; the five places of the film are fractions of the Los Angeles–Narita great circle.
export const LAX = [-118.41, 33.94], NRT = [140.39, 35.76];
const SFO = [-122.38, 37.62], HNL = [-157.92, 21.32], SYD = [151.18, -33.95], SCL = [-70.79, -33.39], DEL = [77.1, 28.56];
const ANC = [-150, 61.17], CDB = [-162.73, 55.21], SYA = [174.11, 52.71], MDY = [-177.38, 28.2], SEA = [-122.31, 47.45], CTS = [141.69, 42.78], NEMO = [-123.39, -48.88];
export const FR = [0, 0.25, 0.5, 0.66, 0.9];
export const PLANE = `<svg width="40" height="40" viewBox="-20 -20 40 40"><path d="M0 -17L3.2 -5L17 4L17 7.5L3.2 3.5L2.4 11L7 14.5L7 17L0 15L-7 17L-7 14.5L-2.4 11L-3.2 3.5L-17 7.5L-17 4L-3.2 -5Z" fill="#ffffff" stroke="#0a1836" stroke-width="1.2" stroke-linejoin="round"/></svg>`;

/** One map inside a plate, with the things drawn on it. Every maker takes the film time at which its thing appears. */
export function stage(id, M, MX, MY) {
  const o = { svg: "", html: "", js: "", snd: [], n: 0 };
  const key = (k) => { if (k === "w") throw new Error("the key w is the plate wrapper"); return `${id}-${k}`; };
  const XY = (ll) => { const p = M.p(ll); if (!p) throw new Error("point on the far side: " + ll); return p; };
  o.xy = (ll) => { const [x, y] = XY(ll); return [round(MX + x), round(MY + y)]; };
  /** a line that draws itself from its first point */
  o.draw = (k, pts, t, d, col = K.gold, w = 4.5) => { o.svg += `<path id="${key(k)}" d="${M.path(pts)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`; o.js += `      tl.fromTo("#${key(k)}", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: ${r(d)}, ease: "none" }, ${r(t)});\n`; return "#" + key(k); };
  /** a dashed line that fades in */
  o.dash = (k, pts, t, col = K.red, w = 3.5, pat = "10 9", op = 1) => { o.svg += `<path id="${key(k)}" d="${M.path(pts)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${pat}" opacity="0"/>`; o.js += `      tl.fromTo("#${key(k)}", { opacity: 0 }, { opacity: ${op}, duration: 0.5, ease: "power2.out" }, ${r(t)});\n`; return "#" + key(k); };
  o.dot = (k, ll, t, col = K.sand, rad = 6) => { const [x, y] = XY(ll); o.svg += `<circle id="${key(k)}" cx="${f1(x)}" cy="${f1(y)}" r="${rad}" fill="${col}" stroke="${K.deep}" stroke-width="1.5" opacity="0"/>`; o.js += show("#" + key(k), t, "", "", 0.3); return "#" + key(k); };
  o.ring = (k, ll, t, rad = 16, col = K.gold) => { const [x, y] = XY(ll); o.svg += `<circle id="${key(k)}" cx="${f1(x)}" cy="${f1(y)}" r="${rad}" fill="none" stroke="${col}" stroke-width="3" opacity="0"/>`; o.js += `      tl.fromTo("#${key(k)}", { opacity: 0, scale: 2.2, svgOrigin: "${f1(x)} ${f1(y)}" }, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }, ${r(t)});\n`; return "#" + key(k); };
  /** a closed shape (a range circle) */
  o.area = (k, pts, t, c, fill = "rgba(127,214,255,0.13)", stroke = "rgba(127,214,255,0.8)") => { const [x, y] = XY(c); o.svg += `<path id="${key(k)}" d="${M.path(pts)}Z" fill="${fill}" stroke="${stroke}" stroke-width="2" opacity="0"/>`; o.js += `      tl.fromTo("#${key(k)}", { opacity: 0, scale: 0.4, svgOrigin: "${f1(x)} ${f1(y)}" }, { opacity: 1, scale: 1, duration: 0.7, ease: "power2.out" }, ${r(t)});\n`; return "#" + key(k); };
  /** a name on the map */
  o.lab = (k, ll, s, t, dx = 10, dy = -18, st = "") => { const [x, y] = o.xy(ll); o.html += tx(key(k), x + dx, y + dy, s, "rg-ml", "opacity:0;" + st); o.js += show("#" + key(k), t, "", "", 0.3); return "#" + key(k); };
  /** text in the plate: kind e (large figure), b (serif), t (small) */
  o.tx = (kind, k, x, y, s, t, st = "") => { o.html += tx(key(k), x, y, s, "rg-" + kind, "opacity:0;" + st); o.js += show("#" + key(k), t, "y: 12", "y: 0"); return "#" + key(k); };
  /** the aircraft: moves along pts from t for d seconds, at an even pace on the screen, and stays at the end */
  o.fly = (k, pts, t, d, n = 28) => {
    const P = pts.map((ll) => M.p(ll)).filter(Boolean), L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const at = (s) => { let i = 1; while (i < P.length - 1 && L[i] < s) i++; const f = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f]; };
    const S = Array.from({ length: n + 1 }, (_, i) => at((L.at(-1) * i) / n)), rot = (i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(n, i + 1)]; return f1(atan2(b[0] - a[0], -(b[1] - a[1])) / D); };
    o.html += `<div id="${key(k)}" class="rg-pl" style="left:${MX - 20}px;top:${MY - 20}px">${PLANE}</div>`;
    o.js += `      tl.set("#${key(k)}", { x: ${f1(S[0][0])}, y: ${f1(S[0][1])}, rotation: ${rot(0)}, opacity: 0 }, 0);\n      tl.to("#${key(k)}", { opacity: 1, duration: 0.25 }, ${r(t)});\n`;
    let pr = rot(0);
    for (let i = 1; i <= n; i++) { let a = rot(i); while (a - pr > 180) a -= 360; while (a - pr < -180) a += 360; pr = a; o.js += `      tl.to("#${key(k)}", { x: ${f1(S[i][0])}, y: ${f1(S[i][1])}, rotation: ${f1(a)}, duration: ${r(d / n)}, ease: "none" }, ${r(t + (d * (i - 1)) / n)});\n`; }
    return "#" + key(k);
  };
  o.out = () => `<svg class="rg-a" style="left:${MX}px;top:${MY}px;overflow:visible" width="${M.W}" height="${M.H}" viewBox="0 0 ${M.W} ${M.H}">${M.base}${M.kind === "flat" ? `<g clip-path="url(#${id}-mc)">${o.svg}</g>${M.frame}` : o.svg}</svg>` + o.html;
  return o;
}

const B = {
  geo(id, [mode, arg], T, a0, a1) {
    const ARC = gc(LAX, NRT, 120), RH = rhumb(LAX, NRT, 60), at = (f) => gc(LAX, NRT, 1, f, f)[0], part = (f0, f1_) => gc(LAX, NRT, 90, f0, f1_);
    let head = "", note = "", html = "", js = "", snd = [];
    const fin = (o) => { html += o.out(); js += o.js; snd.push(...o.snd); };
    const ends = (o, t, a = LAX, b = NRT, an = "லாஸ் ஏஞ்சலஸ்", bn = "டோக்கியோ", pa = [-150, 14], pb = [-40, 14]) => { o.dot("ea", a, t, K.sand, 7); o.dot("eb", b, t, K.sand, 7); o.lab("eal", a, an, t, ...pa); o.lab("ebl", b, bn, t, ...pb); };

    // ── the globe over the North Pacific
    if (["five", "arc", "top", "done"].includes(mode)) {
      const o = stage(id, ortho(-172, 22, 268, 300, 277, id), 44, 96), RX = 690;
      ends(o, a0 + 0.2, LAX, NRT, "லாஸ் ஏஞ்சலஸ்", "டோக்கியோ", [-150, 16], [-40, 16]);
      if (mode === "five") {
        head = "லாஸ் ஏஞ்சலஸ் → டோக்கியோ"; note = "இடங்கள்: குறுகிய வழியில் கணக்கிட்டவை";
        o.draw("arc", ARC, T(1), 2.0); o.fly("pl", ARC, T(1), 2.0);
        const N = [["லாஸ் ஏஞ்சலஸ்", "0 கி.மீ."], ["கரையை விட்டு கடலுக்குள்", "2,190 கி.மீ."], ["வழியின் வடக்கு உச்சி", "4,380 கி.மீ."], ["தேதிக் கோட்டைத் தாண்டி", "5,780 கி.மீ."], ["ஜப்பான் கரை அருகே", "7,880 கி.மீ."]];
        FR.forEach((f, i) => {
          const t = T(2) + 0.3 + 0.42 * i, y = 122 + i * 100;
          o.ring("m" + i, at(f), t, 13);
          o.tx("e", "n" + i, RX, y, String(i + 1), t, "font-size:60px;width:60px;text-align:center");
          o.tx("b", "t" + i, RX + 84, y + 2, N[i][0], t, "font-size:36px");
          o.tx("t", "k" + i, RX + 84, y + 54, N[i][1], t, `color:${K.turq};font-size:26px`);
          o.snd.push(["click-soft", t, 0.2]);
        });
      }
      if (mode === "arc") {
        head = "உருண்டை மேல் இழுத்த நூல்"; note = "உண்மையான கடற்கரைகள் · வழி: எங்கள் கணக்கு";
        o.dash("rh", RH, T(2) + 0.2); o.draw("arc", ARC, T(3), 5.0); o.fly("pl", ARC, T(3), 5.0);
        o.lab("ak", [-152, 64], "அலாஸ்கா", T(3) + 1.0, -20, -50); o.lab("al", [-176, 52], "அலூஷியன் தீவுகள்", T(3) + 2.2, -100, -52); o.lab("jp", [138, 37], "ஜப்பான்", T(3) + 3.6, -70, -62);
        o.tx("b", "t0", RX, 130, "நேராக மேற்கே போனால்", T(2) + 0.3, `color:${K.red}`); o.tx("t", "t0s", RX, 188, "வரைபடத்து நேர்கோடு · புள்ளிக் கோடு", T(2) + 0.5, `color:${K.dim}`);
        o.tx("b", "t1", RX, 290, "நூல் போகும் வழி", T(3) + 0.3, `color:${K.gold};font-size:46px`); o.tx("b", "t2", RX, 366, "வடமேற்காக மேலே ஏறி,", T(3) + 0.8, "font-size:36px"); o.tx("b", "t3", RX, 424, "அலூஷியன் தீவுகளுக்குத் தெற்கே போய்,", T(3) + 2.2, "font-size:36px"); o.tx("b", "t4", RX, 482, "ஜப்பானை நோக்கி இறங்கும்", T(3) + 3.6, "font-size:36px");
        o.tx("t", "t5", RX, 560, "பெயர்: பெரு வட்டப் பாதை", T(3) + 0.3, `color:${K.turq};font-size:30px`);
      }
      if (mode === "top") {
        head = "இடம் 3 · வழியின் வடக்கு உச்சி"; note = "எங்கள் கணக்கு · குறுகிய வழியில்";
        o.dash("rest", part(0.5, 1), a0 + 0.2, "rgba(255,196,94,0.55)", 3, "3 9"); o.draw("arc", part(0, 0.5), a0 + 0.3, 1.6); o.fly("pl", part(0, 0.5), a0 + 0.3, 1.6);
        o.dash("par", Array.from({ length: 61 }, (_, i) => [128 + i * 2, 47.7]), T(3), K.turq, 2.5, "2 8", 0.9);
        o.tx("e", "b", RX, 150, "48° வ", T(3)); o.tx("t", "bs", RX, 256, "வடக்கு அட்சரேகை · சுமார்", T(3) + 0.2, `color:${K.dim}`);
        o.tx("b", "h", RX, 330, "4,380 கி.மீ. · பயணத்தில் பாதி", a0 + 0.6, "font-size:36px");
        o.ring("alr", [-176, 52.3], T(5), 34, K.turq); o.lab("al", [-176, 52], "அலூஷியன் தீவுகள்", T(5), -100, -84);
        o.tx("b", "al2", RX, 420, "வடக்கே: அலூஷியன் தீவுச் சங்கிலி", T(5), `color:${K.turq};font-size:36px`);
      }
      if (mode === "done") {
        head = "இடம் 5 · ஜப்பான் கரை அருகே"; note = "எங்கள் கணக்கு · குறுகிய வழியில்";
        o.dash("rest", part(0.9, 1), a0 + 0.2, "rgba(255,196,94,0.55)", 3, "3 9"); o.draw("arc", part(0, 0.9), a0 + 0.3, 2.2); o.fly("pl", part(0, 0.9), a0 + 0.3, 2.2);
        o.tx("e", "b", RX, 140, "10 மணி நேரம்", T(1) + 1.0, "font-size:84px"); o.tx("t", "bs", RX, 256, "கிட்டத்தட்ட · முழுவதும் பசிபிக் மேல்", T(1) + 1.2, `color:${K.dim}`);
        o.lab("np", [-172, 24], "வட பசிபிக்", T(2), -90, -10, `font-size:40px;color:${K.gold};font-family:"NK Serif Tamil",serif;font-weight:700`);
        o.tx("b", "c", RX, 350, "வட பசிபிக்கும் பசிபிக்தான்", T(2) + 0.2, `color:${K.gold};font-size:46px`);
      }
      fin(o);
    }

    // ── the flights that do cross mid-ocean; Delhi–San Francisco
    if (mode === "cross") {
      const south = arg === "scl", o = stage(id, south ? ortho(-128, -46, 268, 300, 277, id) : ortho(-165, 4, 268, 300, 277, id), 44, 96), RX = 690;
      note = "உண்மையான கடற்கரைகள் · வழி: எங்கள் கணக்கு";
      if (arg === "syd") {
        head = "லாஸ் ஏஞ்சலஸ் → சிட்னி";
        const A = gc(LAX, SYD, 120);
        ends(o, a0 + 0.2, LAX, SYD, "லாஸ் ஏஞ்சலஸ்", "சிட்னி", [-150, -44], [-30, 14]);
        o.dash("rh", rhumb(LAX, SYD), T(2) + 0.3, K.red, 3, "4 9"); o.draw("arc", A, T(2) + 0.3, 2.6); o.fly("pl", A, T(2) + 0.3, 2.6);
        o.tx("t", "s0", RX, 126, "நூலுக்கும் வரைபடத்து நேர்கோட்டுக்கும் வித்தியாசம்", T(3) + 1.0, `color:${K.dim}`); o.tx("e", "b0", RX, 164, "31 கி.மீ.", T(3.7), "font-size:84px");
        o.tx("e", "b1", RX, 316, "12,000 கி.மீ.", T(4) + 0.5, `font-size:60px;color:${K.sand}`); o.tx("e", "b2", RX, 400, "15 மணி நேரம்", T(5), `font-size:60px;color:${K.sand}`);
        o.tx("b", "c", RX, 510, "முழுவதும் நடு பசிபிக் மேல்", T(6), `color:${K.gold};font-size:46px`);
      }
      if (arg === "hnl") {
        head = "கலிபோர்னியா → ஹவாய்";
        const A = gc(SFO, HNL, 60);
        ends(o, a0 + 0.2, SFO, HNL, "சான் பிரான்சிஸ்கோ", "ஹொனலுலு", [-200, -44], [-110, 14]);
        o.draw("arc", A, T(0) + 0.4, 1.6); o.fly("pl", A, T(0) + 0.4, 1.6);
        o.tx("e", "b0", RX, 150, "3,860 கி.மீ.", T(1) + 0.6, "font-size:84px"); o.tx("t", "s0", RX, 266, "சுமார் · சான் பிரான்சிஸ்கோவிலிருந்து", T(1) + 0.8, `color:${K.dim}`);
        o.tx("b", "c1", RX, 356, "நடுவில் ஒரு ஓடுபாதை கூட இல்லை", T(2), "font-size:36px"); o.tx("b", "c2", RX, 446, "தினமும் விமானங்கள் போய் வருகின்றன", T(3), `color:${K.gold};font-size:36px`);
      }
      if (south) {
        head = "சிட்னி → சான்டியாகோ";
        const A = gc(SYD, SCL, 120);
        ends(o, a0 + 0.2, SYD, SCL, "சிட்னி", "சான்டியாகோ", [-20, -46], [-130, -46]);
        o.dash("rh", rhumb(SYD, SCL), T(0) + 0.3, K.red, 3, "4 9"); o.draw("arc", A, T(0) + 0.3, 2.8); o.fly("pl", A, T(0) + 0.3, 2.8);
        o.tx("e", "b0", RX, 140, "11,340 கி.மீ.", T(1) + 0.3, "font-size:84px");
        o.lab("an", [-120, -80], "அண்டார்டிகா", T(2) + 1.2, -70, -14); o.tx("b", "c1", RX, 276, "நூல் தெற்கே, அண்டார்டிகாவை", T(2) + 0.3, "font-size:40px"); o.tx("b", "c1b", RX, 334, "நோக்கி வளையும்", T(2) + 0.3, "font-size:40px");
        o.tx("t", "c1s", RX, 400, "சிவப்பு புள்ளிக் கோடு: வரைபடத்து நேர்கோடு", T(2) + 0.6, `color:${K.dim}`);
        o.dot("nm", NEMO, T(3) + 1.2, K.turq, 8); o.ring("nmr", NEMO, T(3) + 1.2, 22, K.turq);
        o.tx("b", "c2", RX, 470, "நிலத்திலிருந்து மிகத் தூரமான புள்ளி", T(3) + 1.2, `color:${K.turq};font-size:40px`); o.tx("t", "c2s", RX, 530, "எல்லா நிலத்திலிருந்தும் சுமார் 2,700 கி.மீ.", T(3) + 1.4, `color:${K.dim}`);
      }
      fin(o);
    }
    if (mode === "ai") {
      const o = stage(id, ortho(-160, 72, 268, 300, 277, id), 44, 96), RX = 690;
      head = "டெல்லி → சான் பிரான்சிஸ்கோ · 2016"; note = "குறியீட்டு வழிகள் · எண்கள்: அன்றைய செய்திகள்";
      const ATL = legs([DEL, [50, 45], [10, 60], [-20, 64], [-60, 60], [-100, 50], SFO]), PAC = legs([DEL, [105, 30], [130, 33], [150, 38], [180, 42], [-150, 42], SFO]);
      ends(o, a0 + 0.2, DEL, SFO, "டெல்லி", "சான் பிரான்சிஸ்கோ", [-30, 12], [-210, 14]);
      o.draw("atl", ATL, T(1) + 0.3, 2.2, "rgba(238,242,248,0.75)", 3.5); o.draw("pac", PAC, T(1) + 3.4, 2.6); o.fly("pl", PAC, T(1) + 3.4, 2.6);
      o.tx("b", "a0", RX, 120, "அட்லாண்டிக் பக்கமாக", T(1) + 0.3, "font-size:36px"); o.tx("e", "a1", RX, 168, "13,900 கி.மீ.", T(1) + 0.8, `font-size:56px;color:${K.sand}`);
      o.tx("b", "p0", RX, 270, "பசிபிக் பக்கமாக", T(1) + 3.4, `font-size:36px;color:${K.gold}`); o.tx("e", "p1", RX, 318, "15,300 கி.மீ.", T(2), "font-size:56px"); o.tx("t", "p2", RX + 400, 342, "+1,400 கி.மீ.", T(2) + 1.0, `font-size:34px;color:${K.red}`);
      o.tx("b", "wnd", RX, 426, "ஆனால் காற்று முதுகில்", T(3), `font-size:40px;color:${K.turq}`);
      o.tx("e", "h", RX, 484, "−2 மணி நேரம்", T(4) + 1.2, "font-size:64px"); o.tx("t", "hs", RX, 578, "கிட்டத்தட்ட · நிறுவனம் சொன்னது", T(4) + 1.4, `color:${K.dim}`);
      fin(o);
    }

    // ── the flat map of the North Pacific
    if (["seat", "lat", "line", "both", "ring60", "ring180", "near", "jet", "tracks"].includes(mode)) {
      const M = merc(-172, 130, 14, 860, 555, id), o = stage(id, M, 44, 96), RX = 950;
      const JET = legs([[124, 31], [140, 34.5], [155, 37.5], [170, 40], [-175, 42], [-160, 43.5], [-145, 44], [-130, 42.5], [-112, 39]], 12);
      const band = () => { // the wind: a wide soft band and dashes that move east
        o.svg += `<path id="${id}-jw" d="${M.path(JET)}" fill="none" stroke="rgba(127,214,255,0.2)" stroke-width="64" stroke-linecap="round" stroke-linejoin="round" opacity="0"/><path id="${id}-jd" d="${M.path(JET)}" fill="none" stroke="rgba(190,236,255,0.95)" stroke-width="5" stroke-linecap="round" stroke-dasharray="34 30" opacity="0"/>`;
        o.js += show(`#${id}-jw`, a0 + 0.3, "", "", 0.8) + show(`#${id}-jd`, a0 + 0.5, "", "", 0.8) + `      tl.fromTo("#${id}-jd", { strokeDashoffset: 0 }, { strokeDashoffset: ${-Math.round((a1 - a0) * 90)}, duration: ${r(a1 - a0)}, ease: "none" }, ${r(a0)});\n`;
      };
      const pacific = (t) => o.lab("pc", [-168, 27], "பசிபிக் பெருங்கடல்", t, -150, -10, `font-size:34px;color:rgba(238,242,248,0.5);font-family:"NK Serif Tamil",serif`);
      if (mode === "seat") {
        head = "இருக்கை திரையில் · விமானம் போகும் வழி"; note = "விளக்க வரைபடம் · தட்டையான (மெர்க்கேட்டர்) முறை";
        ends(o, T(0) + 0.2, LAX, NRT, "லாஸ் ஏஞ்சலஸ்", "டோக்கியோ", [-150, 12], [12, 10]); pacific(T(1));
        o.dash("rh", RH, T(0) + 2.0, "rgba(238,242,248,0.6)", 3, "4 10"); o.lab("ak", [-152, 62.5], "அலாஸ்கா", T(3) + 0.6, -50, -8);
        const d = Math.max(4, a1 - T(2) - 0.6); o.draw("tr", part(0, 0.15), T(2), d); o.fly("pl", part(0, 0.15), T(2), d, 16);
        o.tx("t", "t0", RX, 130, "எதிர்பார்த்த வழி: நேராக இடது பக்கம்", T(0) + 2.0, `color:${K.dim}`);
        o.tx("b", "t1", RX, 230, "1 மணி நேரம் கழித்து", T(2) + 0.2, "font-size:40px"); o.tx("b", "t2", RX, 300, "கடலுக்குள் நேராகப் போகவில்லை", T(2) + 2.6, "font-size:30px");
        o.tx("b", "t3", RX, 400, "கரையை ஒட்டி வடமேற்காக,", T(3) + 0.3, `color:${K.gold};font-size:36px`); o.tx("b", "t4", RX, 454, "அலாஸ்கா பக்கமாக", T(3) + 0.3, `color:${K.gold};font-size:36px`);
      }
      if (mode === "lat") {
        head = "தட்டையான வரைபடத்தில்"; note = "மெர்க்கேட்டர் முறை";
        const hl = (k, la, t, col) => o.dash(k, Array.from({ length: 41 }, (_, j) => [124 + j * 3.2, la]), t, col, 2.5, "3 8", 0.9);
        o.dot("ea", LAX, T(0) + 0.6, K.sand, 7); o.lab("eal", LAX, "லாஸ் ஏஞ்சலஸ்", T(0) + 0.6, -150, 12); hl("h1", 33.94, T(0) + 1.4, K.gold);
        o.tx("e", "b1", RX, 130, "34° வ", T(0) + 2.2); o.tx("t", "b1s", RX, 232, "லாஸ் ஏஞ்சலஸ் · வடக்கு அட்சரேகை", T(0) + 2.4, `color:${K.dim}`);
        o.dot("eb", NRT, T(1) + 0.2, K.sand, 7); o.lab("ebl", NRT, "டோக்கியோ", T(1) + 0.2, 12, 10); hl("h2", 35.76, T(1) + 0.6, K.turq);
        o.tx("e", "b2", RX, 290, "36° வ", T(1) + 0.9, `color:${K.turq}`); o.tx("t", "b2s", RX, 392, "டோக்கியோ", T(1) + 1.1, `color:${K.dim}`);
        o.tx("b", "c", RX, 460, "கிட்டத்தட்ட ஒரே கோடு", T(2), "font-size:40px"); o.draw("rh", RH, T(3) + 0.3, 1.6, K.red, 4); o.tx("b", "c2", RX, 530, "நேராக மேற்கே போனால் போதுமா?", T(3) + 0.3, `color:${K.red};font-size:30px`);
      }
      if (mode === "line") {
        head = "வரைபடத்தில் நேர்கோடு"; note = "மெர்க்கேட்டர் முறை";
        ends(o, a0 + 0.1, LAX, NRT, "லாஸ் ஏஞ்சலஸ்", "டோக்கியோ", [-150, 12], [12, 10]); o.draw("rh", RH, a0 + 0.2, 1.0, K.red, 4.5);
        o.tx("b", "c0", RX, 190, "வரைபடத்தில் நேர்கோடு", T(0) + 0.2, `color:${K.red};font-size:42px`); o.tx("e", "c1", RX + 180, 262, "≠", T(0) + 1.6, `color:${K.sand}`); o.tx("b", "c2", RX, 380, "பூமியில் குறுகிய வழி", T(0) + 1.9, `color:${K.gold};font-size:42px`);
      }
      if (mode === "both") {
        head = "அதே நூல், தட்டையான வரைபடத்தில்"; note = "மெர்க்கேட்டர் முறை · வழி: எங்கள் கணக்கு";
        ends(o, a0 + 0.1, LAX, NRT, "லாஸ் ஏஞ்சலஸ்", "டோக்கியோ", [-150, 12], [12, 10]); o.dash("rh", RH, a0 + 0.2, K.red, 3.5);
        o.draw("arc", ARC, T(0) + 0.3, 3.0); o.fly("pl", ARC, T(0) + 0.3, 3.0);
        o.tx("b", "c0", RX, 150, "திரையில் வளைவாகத் தெரிகிறது", T(0) + 1.2, "font-size:30px"); o.tx("b", "c1", RX, 270, "வளைந்திருப்பது", T(1), "font-size:40px"); o.tx("b", "c1b", RX, 334, "விமானத்தின் வழி அல்ல", T(1) + 0.3, "font-size:40px");
        o.tx("e", "c2", RX, 440, "வரைபடம்", T(2), "font-size:84px");
      }
      const AP = [LAX, SFO, SEA, ANC, CDB, SYA, CTS, NRT, HNL, MDY];
      const rings = (k, mins, t, grow = 0.4) => { // range circles shown as one region: reachable within `mins` on one engine at about 740 km/h
        o.svg += `<g id="${id}-${k}" opacity="0">` + AP.map((c, i) => `<path id="${id}-${k}${i}" d="${M.path(circle(c, (mins / 60) * 740))}Z" fill="#7fd6ff"/>`).join("") + `</g>`;
        o.js += `      tl.to("#${id}-${k}", { opacity: 0.3, duration: 0.5, ease: "power2.out" }, ${r(t)});\n` + AP.map((c, i) => { const [x, y] = M.p(c); return `      tl.fromTo("#${id}-${k}${i}", { scale: ${grow}, svgOrigin: "${f1(x)} ${f1(y)}" }, { scale: 1, duration: 0.9, ease: "power2.out" }, ${r(t)});\n`; }).join("");
        return `#${id}-${k}`;
      };
      const ports = (t) => AP.forEach((c, i) => o.dot("ap" + i, c, t + i * 0.05, K.sand, 5));
      if (mode === "ring60") {
        head = "60 நிமிஷ விதி"; note = "விளக்க வரைபடம் · ஒரு இன்ஜினில் ~740 கி.மீ./மணி";
        ports(a0 + 0.2); rings("g60", 60, T(0) + 0.4);
        o.tx("e", "b", RX, 126, "60 நிமிஷம்", T(0) + 0.4, "font-size:72px"); o.tx("t", "bs", RX, 226, "ஓடுபாதையிலிருந்து அதிகபட்ச தூரம்", T(0) + 0.6, `color:${K.dim}`);
        o.lab("gap", [-158, 37], "வட்டங்களுக்கு வெளியே", T(0) + 2.4, -130, -16, `color:${K.red};font-size:30px`);
        o.tx("b", "c1", RX, 300, "நடுக்கடல்:", T(0) + 2.4, `color:${K.red};font-size:38px`); o.tx("b", "c1b", RX, 354, "எந்த ஓடுபாதையும் இல்லை", T(0) + 2.4, `color:${K.red};font-size:38px`);
        o.tx("b", "c2", RX, 456, "பல வருடம் கடலைத் தாண்டியது", T(1) + 1.6, "font-size:32px"); o.tx("b", "c3", RX, 506, "3, 4 இன்ஜின் விமானங்கள் மட்டும்", T(1) + 1.6, `color:${K.gold};font-size:32px`);
      }
      if (mode === "ring180") { // runs over two lines: 120 → 180 minutes, the Hawaii route, then 370
        head = "விதி தளர்ந்தது · 120 → 180 → 370 நிமிஷம்"; note = "விளக்க வரைபடம் · ஒரு இன்ஜினில் ~740 கி.மீ./மணி";
        ports(a0 + 0.1); const g1 = rings("g120", 120, a0 + 0.2, 0.5), g2 = rings("g180", 180, T(0) + 2.0, 0.67);
        js += hide(g1, T(0) + 2.4, 0.5);
        const e1 = o.tx("e", "b1", RX, 126, "120 நிமிஷம்", a0 + 0.3, `font-size:60px;color:${K.sand}`), e1s = o.tx("t", "b1s", RX, 208, "1985", a0 + 0.3, `color:${K.dim}`);
        js += hide(e1, T(0) + 1.8) + hide(e1s, T(0) + 1.8);
        const e2 = o.tx("e", "b2", RX, 126, "180 நிமிஷம்", T(0) + 2.1, "font-size:72px"), e2s = o.tx("t", "b2s", RX, 226, "1989 · சேவைகள் ஆரம்பம்", T(0) + 2.3, `color:${K.dim}`);
        const HW = gc(SFO, HNL, 40); o.draw("hw", HW, T(1) + 1.6, 1.6); o.fly("pl", HW, T(1) + 1.6, 1.6, 14); o.lab("hl", HNL, "ஹவாய்", T(1) + 1.6, -30, 14); o.lab("cl", SFO, "கலிபோர்னியா", T(1) + 1.6, -170, -40);
        const c1 = o.tx("b", "c1", RX, 300, "2 இன்ஜின் விமானங்கள்", T(1) + 1.6, "font-size:34px"), c1b = o.tx("b", "c1b", RX, 350, "ஹவாய்க்குப் போக முடிந்தது", T(1) + 1.6, "font-size:34px");
        o.dot("mid", gc(SFO, HNL, 2)[1], T(2) + 2.2, K.gold, 8);
        const c2 = o.tx("b", "c2", RX, 440, "நடுப் புள்ளி: இரு பக்கமும்", T(2) + 2.2, `color:${K.gold};font-size:32px`), c2b = o.tx("e", "c2b", RX, 488, "~150 நிமிஷம்", T(2) + 2.6, "font-size:52px");
        const t3 = T(1, 1) + 1.2; // the next line: ETOPS, 370 minutes
        const nm = o.tx("b", "nm", RX, 560, "இந்த அனுமதியின் பெயர்: ETOPS", T(0, 1) + 0.3, `color:${K.turq};font-size:30px`);
        js += hide(e2, t3 - 0.3) + hide(e2s, t3 - 0.3) + hide(c1, t3 - 0.3) + hide(c1b, t3 - 0.3) + hide(c2, t3 - 0.3) + hide(c2b, t3 - 0.3) + hide(g2, t3, 0.6);
        o.svg += `<rect id="${id}-all" x="0" y="0" width="${M.W}" height="555" fill="#7fd6ff" opacity="0"/>`; o.js += `      tl.to("#${id}-all", { opacity: 0.3, duration: 0.8, ease: "power2.out" }, ${r(t3)});\n`;
        o.tx("e", "b3", RX, 126, "370 நிமிஷம்", t3, "font-size:72px"); o.tx("t", "b3s", RX, 226, "ஏர்பஸ் A350 · இன்று", t3 + 0.2, `color:${K.dim}`);
        o.tx("b", "c4", RX, 300, "6 மணி 10 நிமிஷம்", T(2, 1), "font-size:44px"); o.tx("b", "c5", RX, 400, "இந்த வரைபடம் முழுவதும்", t3 + 0.6, "font-size:32px"); o.tx("b", "c6", RX, 450, "வட்டத்துக்குள்", t3 + 0.6, `color:${K.gold};font-size:40px`);
      }
      if (mode === "near") { // runs over two lines: the northern arc, then the flat-map line
        head = "பக்கத்தில் எந்த ஓடுபாதை?"; note = "தூரங்கள்: எங்கள் கணக்கு · சுமார்";
        const nearest = (c, P) => P.reduce((b, p) => (km(c, p) < km(c, b) ? p : b), P[0]), link = (k, a, b, t, col) => o.dash(k, gc(a, b, 12), t, col, 3, "3 8");
        ends(o, a0 + 0.1, LAX, NRT, "லாஸ் ஏஞ்சலஸ்", "டோக்கியோ", [-150, 12], [12, 10]); o.draw("arc", ARC, a0 + 0.2, 1.2);
        o.tx("b", "h1", RX, 116, "வடக்கு வழி", a0 + 0.4, `color:${K.gold};font-size:36px`);
        o.dot("sy", SYA, T(1), K.gold, 7); o.lab("syl", SYA, "ஷெம்யா", T(1), -40, -44); link("l1", SYA, nearest(SYA, ARC), T(1) + 0.8, K.gold);
        o.tx("b", "r1", RX, 172, "ஷெம்யா", T(1), "font-size:32px"); o.tx("e", "v1", RX + 290, 160, "660 கி.மீ.", T(1) + 2.6, "font-size:48px");
        o.dot("cb", CDB, T(2), K.gold, 7); o.lab("cbl", CDB, "கோல்ட் பே", T(2), -30, -44); link("l2", CDB, nearest(CDB, ARC), T(2) + 0.6, K.gold);
        o.tx("b", "r2", RX, 240, "கோல்ட் பே", T(2), "font-size:32px"); o.tx("e", "v2", RX + 290, 228, "860 கி.மீ.", T(2) + 1.6, "font-size:48px");
        const Q = [-170, RH.reduce((b, p) => (abs(p[0] + 170) < abs(b[0] + 170) || abs(p[0] - 190) < abs(b[0] - 190) ? p : b), RH[0])[1]];
        o.draw("rh", RH, T(0, 1) + 0.3, 1.4, K.red, 4); o.dot("q", Q, T(1, 1), K.red, 7);
        o.tx("b", "h2", RX, 340, "வரைபடத்து நேர்கோடு", T(0, 1) + 0.3, `color:${K.red};font-size:36px`);
        o.dot("md", MDY, T(2, 1) + 0.8, K.red, 7); o.lab("mdl", MDY, "மிட்வே", T(2, 1) + 0.8, -96, 2); link("l3", Q, MDY, T(2, 1) + 1.4, K.red);
        o.tx("b", "r3", RX, 396, "மிட்வே", T(2, 1) + 0.8, "font-size:32px"); o.tx("e", "v3", RX + 290, 384, "1,000 கி.மீ.", T(3, 1) + 0.5, `font-size:48px;color:${K.red}`);
        o.dot("hn", HNL, T(4, 1), K.red, 7); o.lab("hnl", HNL, "ஹொனலுலு", T(4, 1), 12, 6); link("l4", Q, HNL, T(4, 1) + 0.5, K.red);
        o.tx("b", "r4", RX, 464, "ஹொனலுலு", T(4, 1), "font-size:32px"); o.tx("e", "v4", RX + 290, 452, "1,900 கி.மீ.", T(5, 1), `font-size:48px;color:${K.red}`);
      }
      if (mode === "jet") {
        head = "ஜெட் ஸ்ட்ரீம்"; note = "குறியீட்டு வரைபடம் · காற்றின் இடம் நாளுக்கு நாள் மாறும்";
        band(); pacific(a0 + 0.3);
        o.tx("t", "t0", RX, 126, "உயரம்: சுமார் 10 கி.மீ.", T(0) + 0.3, "font-size:30px"); o.tx("b", "t1", RX, 180, "மேற்கிலிருந்து கிழக்காக", T(0) + 2.2, "font-size:38px");
        o.tx("e", "t2", RX, 256, "ஜெட் ஸ்ட்ரீம்", T(1), `font-size:64px;color:${K.turq}`);
        o.tx("e", "t3", RX, 372, "400+", T(2) + 1.8, "font-size:92px"); o.tx("t", "t3s", RX + 220, 420, "கி.மீ. / மணி · சில நேரம்", T(2) + 2.0, "font-size:28px");
        o.ring("jp", [158, 38], T(3) + 0.8, 46, K.gold); o.tx("b", "t4", RX, 510, "குளிர்காலத்தில், ஜப்பானுக்குக்", T(3), "font-size:30px"); o.tx("b", "t4b", RX, 554, "கிழக்கே மிகப் பலம்", T(3), `font-size:30px;color:${K.gold}`);
      }
      if (mode === "tracks") {
        head = "காற்றுக்கு எதிராக · காற்றோடு"; note = "குறியீட்டு வரைபடம் · பாதைகள் நாளுக்கு நாள் மாறும்";
        band(); ends(o, a0 + 0.1, LAX, NRT, "லாஸ் ஏஞ்சலஸ்", "டோக்கியோ", [-150, 12], [12, 10]);
        const bend = (dl) => ARC.map(([lo, la], i) => [lo, la + dl * sin((PI * i) / (ARC.length - 1))]), WEST = bend(3.5), EAST = bend(-5.5).reverse(); // symbolic: a little north of the shortest way, and south of it inside the wind
        o.tx("b", "w0", RX, 130, "மேற்கே போகும் விமானம்", T(0) + 0.2, `color:${K.gold};font-size:36px`); o.tx("b", "w1", RX, 186, "காற்றுக்கு எதிராக", T(1), "font-size:32px");
        o.draw("wst", WEST, T(2), 2.6); o.fly("pw", WEST, T(2), 2.6); o.tx("b", "w2", RX, 236, "தவிர்க்க: கொஞ்சம் வடக்காக", T(2) + 0.3, "font-size:32px");
        o.tx("b", "e0", RX, 350, "திரும்பி வரும் விமானம்", T(3), `color:${K.turq};font-size:36px`);
        o.draw("est", EAST, T(4) + 0.3, 2.8, K.turq); o.fly("pe", EAST, T(4) + 0.3, 2.8); o.tx("b", "e1", RX, 406, "காற்றை முதுகில் வாங்கி,", T(4) + 0.3, "font-size:32px"); o.tx("b", "e2", RX, 456, "காற்று பலமான இடத்திலேயே", T(4) + 2.4, "font-size:32px");
      }
      fin(o);
    }

    // ── equal circles on a Mercator world map
    if (mode === "merc") {
      const M = merc(-20, 360, -58, 900, 555, id, 30), o = stage(id, M, 44, 96), RX = 990;
      head = "மெர்க்கேட்டர் வரைபடம் · 1569"; note = "ஒவ்வொரு வட்டமும் பூமியில் அதே அளவு: ஆரம் 800 கி.மீ.";
      [0, 30, 50, 66].forEach((la, i) => { const c = [-150, la], t = T(2) + 0.6 + i * 0.7; o.area("c" + i, circle(c, 800), t, c, "rgba(255,196,94,0.3)", K.gold); o.lab("l" + i, c, la + "°", t, 16 + i * 14, -18, `color:${K.gold}`); o.snd.push(["click-soft", t, 0.2]); });
      o.tx("b", "t0", RX, 130, "மாலுமிகளுக்காக:", a0 + 0.4, "font-size:34px"); o.tx("b", "t0b", RX, 182, "ஒரே திசை = நேர்கோடு", a0 + 0.4, `font-size:34px;color:${K.turq}`);
      o.tx("b", "t1", RX, 300, "உருண்டையைத் தட்டையாக்கினால்", T(2) + 0.3, "font-size:28px");
      o.tx("b", "t2", RX, 380, "வடக்கே போகப் போக", T(2) + 2.2, `font-size:40px;color:${K.gold}`); o.tx("b", "t3", RX, 440, "இழுபட்டு பெரிதாகும்", T(2) + 2.2, `font-size:40px;color:${K.gold}`);
      fin(o);
    }

    // ── the last plate: the flat map and the globe side by side
    if (mode === "final") {
      head = "ஒரே வழி · இரண்டு தோற்றம்"; note = "வழி: எங்கள் கணக்கு";
      const o1 = stage(id + "a", merc(-172, 130, 14, 800, 444, id + "a"), 145, 92), o2 = stage(id + "b", ortho(-172, 40, 216, 222, 222, id + "b"), 1045, 92);
      for (const o of [o1, o2]) { o.dot("ea", LAX, a0 + 0.2, K.sand, 6); o.dot("eb", NRT, a0 + 0.2, K.sand, 6); o.draw("arc", ARC, a0 + 0.4, 2.2); o.fly("pl", ARC, a0 + 0.4, 2.2); }
      const rh = o1.draw("rh", RH, T(1) + 0.6, 1.2, K.red, 4.5), [mx, my] = o1.xy(RH[30]);
      js += show(`#${id}-x`, T(1) + 3.0, "scale: 2", "scale: 1", 0.35, "back.out(2)");
      o1.tx("t", "c1", 145, 546, "தட்டையான வரைபடம்: வளைவாகத் தெரியும் அதே வழி", a0 + 0.6, `color:${K.dim};font-size:26px`); o2.tx("t", "c2", 1045, 546, "பூமியில்: குறுகிய வழி", a0 + 0.6, `color:${K.dim};font-size:26px`);
      o1.tx("b", "f", 145, 588, "தவிர்ப்பது: வரைபடத்து நேர்கோட்டை", T(1) + 0.3, `color:${K.red};font-size:34px`); o2.tx("b", "g", 1045, 586, "பூமி தட்டை இல்லை", T(2), `color:${K.gold};font-size:44px`);
      snd.push(["impact-bass-1", T(1) + 3.0, 0.14]);
      html += o1.out() + o2.out() + `<div id="${id}-x" class="rg-e" style="left:${mx - 34}px;top:${my - 62}px;font-size:96px;color:${K.red};opacity:0">×</div>`; js += o1.js + o2.js; // the cross lies over the map
    }
    if (!html) throw new Error("no geo plate named " + mode);
    return { head, note, html, js, snd };
  },

  cards(id, [head, items, note = ""], T) {
    const N = items.length, gap = 26, w = Math.floor((1552 - (N - 1) * gap) / N);
    let html = "", js = "";
    const MXT = Math.max(...items.map(([a]) => [...a].length));
    items.forEach(([a, b, col, at, k = 0, boxAt], i) => {
      const x = 44 + i * (w + gap), c = COL(col), sub = boxAt != null, fs = MXT > 9 ? (N > 3 ? 38 : 52) : N > 3 ? 46 : 64;
      html += `<div id="${id}-c${i}" class="rg-a" style="left:${x}px;top:120px;width:${w}px;height:470px;box-sizing:border-box;border:2px solid ${c};border-top:14px solid ${c};background:rgba(4,18,26,0.55);opacity:0">` +
        `<div class="rg-b" style="left:0;top:92px;width:${w - 4}px;text-align:center;font-size:${fs}px;color:${c}">${esc(a)}</div>` +
        `<div class="rg-a" style="left:${(w - 120) / 2}px;top:212px;width:120px;height:2px;background:${c};opacity:0.7"></div>` +
        `<div id="${id}-s${i}" class="rg-t" style="left:24px;top:240px;width:${w - 52}px;text-align:center;font-size:${N > 3 ? 30 : 36}px;line-height:1.5;white-space:normal;text-wrap:balance${sub ? ";opacity:0" : ""}">${esc(b)}</div></div>`;
      js += show(`#${id}-c${i}`, (sub ? T(boxAt) : T(at, k)) - 0.05, "y: 20", "y: 0", 0.45) + (sub ? show(`#${id}-s${i}`, T(at, k), "y: 10", "y: 0", 0.4) : "");
    });
    return { head, note, html, js, snd: items.map(([, , , at, k = 0]) => ["click-soft", T(at, k), 0.2]) };
  },

  quote(id, [head, L, note = "தமிழாக்கம்"], T) {
    const mx = Math.max(...L.map(([t]) => [...t].length)), fs = mx > 34 ? 40 : mx > 28 || L.length > 3 ? 46 : 52, gap = Math.min(150, 520 / L.length), y0 = 110 + (540 - gap * L.length) / 2;
    let html = box(id + "-bar", 90, y0 + 6, 8, gap * L.length - 30, `background:${K.gold};transform-origin:50% 0%`), js = grow(`#${id}-bar`, T(L[0][1]) - 0.2, "Y", 0.5);
    L.forEach(([s, at], i) => { html += tx(`${id}-q${i}`, 136, r(y0 + i * gap), s, "rg-b", `font-size:${fs}px;opacity:0`); js += show(`#${id}-q${i}`, T(at) - 0.05, "x: -16", "x: 0", 0.45); });
    return { head, note, html, js, snd: [["key-press", T(L[0][1]), 0.2]] };
  },

  list(id, [head, items, note = ""], T) {
    let html = "", js = "";
    const step = Math.min(124, 480 / items.length), y0 = 96 + (556 - step * items.length) / 2, FS = Math.max(...items.map(([t]) => [...t].length)) > 42 ? 36 : 42;
    items.forEach(([s, at, k = 0], i) => {
      const y = r(y0 + i * step), t = T(at, k);
      html += `<div id="${id}-d${i}" class="rg-a" style="left:90px;top:${y + 4}px;width:76px;height:76px;border-radius:50%;box-sizing:border-box;border:3px solid ${K.gold};opacity:0"><div class="rg-e" style="left:0;top:6px;width:70px;text-align:center;font-size:44px">${i + 1}</div></div>` + tx(`${id}-i${i}`, 200, y + (FS < 40 ? 14 : 8), s, "rg-b", `font-size:${FS}px;opacity:0`);
      js += show(`#${id}-d${i}`, t, "scale: 0.5", "scale: 1", 0.3, "back.out(2)") + show(`#${id}-i${i}`, t + 0.1, "x: -14", "x: 0");
    });
    return { head, note, html, js, snd: items.map(([, at, k = 0]) => ["click-soft", T(at, k), 0.2]) };
  },

  bars(id, [head, note, rows, mark], T) {
    let html = "", js = "";
    const step = Math.min(120, 480 / rows.length), y0 = 112 + (500 - step * rows.length) / 2, BX = 660, BW = 540;
    rows.forEach(([lab, val, frac, col, at, k = 0], i) => {
      const y = r(y0 + i * step), w = Math.max(6, Math.round(BW * frac)), c = COL(col), t = T(at, k);
      html += tx(`${id}-l${i}`, 60, y + 14, lab, "rg-b", "width:580px;text-align:right;font-size:32px;opacity:0") + box(`${id}-b${i}`, BX, y + 14, w, 54, `background:${c};transform-origin:0% 50%;opacity:0`) + tx(`${id}-v${i}`, BX + w + 20, y - 2, val, "rg-e", `font-size:60px;color:${c};opacity:0`);
      js += show(`#${id}-l${i}`, t, "x: -12", "x: 0", 0.3) + show(`#${id}-b${i}`, t + 0.05, "scaleX: 0", "scaleX: 1", 0.7, "power2.out") + show(`#${id}-v${i}`, t + 0.5, "", "", 0.3);
    });
    const snd = [];
    if (mark) {
      const [row, at, text, k = 0] = mark, y = r(y0 + row * step), w = Math.max(6, Math.round(BW * rows[row][2]));
      html += box(`${id}-m`, 44, y, 1552, step - 8, `box-sizing:border-box;border:3px solid ${K.gold};background:rgba(230,192,103,0.1);opacity:0`) + tx(`${id}-mt`, 44, r(y0 + rows.length * step + 4), text, "rg-b", `width:1552px;text-align:center;font-size:36px;color:${K.gold};opacity:0`);
      js += show(`#${id}-m`, T(at, k), "", "", 0.3) + show(`#${id}-mt`, T(at, k) + 0.2, "x: -10", "x: 0");
      snd.push(["click-soft", T(at, k), 0.25]);
    }
    return { head, note, html, js, snd };
  },
};

export function buildReg(fx, { id, t0, tE, T }) {
  const [kind, ...args] = fx.reg;
  if (!B[kind]) throw new Error("no plate named " + kind);
  const a0 = fx.regFrom != null ? r(Math.max(t0, T(fx.regFrom) - 0.3)) : t0, a1 = fx.regUntil != null ? r(T(...[].concat(fx.regUntil)) - 0.1) : r(tE + (fx.regHold || 0));
  const g = B[kind](id, args, T, a0, a1);
  const frame = g.bare ? "" : `<div class="rg-fr"></div><div class="rg-fr2"></div><div class="rg-h">${esc(g.head)}</div><div class="rg-n">${esc(g.note || "")}</div><div class="rg-r"></div>`;
  const html = `      <div id="${id}-w" class="rg-w${g.dim ? " rg-dim" : ""}"><div class="rg-s">${frame}\n${g.html}\n      </div></div>`;
  const js = `      tl.fromTo("#${id}-w", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, ${a0});\n${g.js}      tl.to("#${id}-w", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`;
  return { a0, a1, html, js, snd: g.snd || [] };
}
