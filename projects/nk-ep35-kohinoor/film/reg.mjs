// EP35 graphics, made for this film only. Nothing here is a picture: every plate is drawn in code.
// A script line asks for a plate with its fx field (script/fx_table.mjs):   { reg: [kind, ...args], regFrom: sentence, regUntil: sentence | [sentence, line offset], regLines: n }
//   ledger { lit, done, cells, chips, pulse, col, hide }     the film's form: the register of handovers (year, from whom, to whom, how); a row is
//                                                            lit, cells are written at their sentence, name tags mark where a claim stops the ledger
//   route  { done, go, sea, items }                          where the stone went, on a map from real coastlines (film/land50.json: Natural Earth
//                                                            1:50m, public domain); marks and straight strokes, not roads
//   line   head, note, [, total], events, gap                years on one line
//   cards  head, [[title, sub, colour, at, k, boxAt?], …], note     boxes side by side (used for "two accounts" and "whose claim")
//   quote  head, [[text, at, k?, colour?], …], note         a quoted text, one line per sentence
//   list   head, [[text, at, k], …], note                   numbered points
//   bars   head, note, [[label, value, frac, colour, at, k], …], [row, at, text]?    rows with a bar; a line of text under them can follow
// Every plate sits between the film bars; the captions run on the dark strip under it.
// T(i, k = 0) = film time at which sentence i of line (this line + k) starts; fractions allowed. Coordinates are px inside the plate (1640 × 668).
import { readFileSync } from "node:fs";
import { r, esc } from "../kit/gen/lib.mjs";

export const K = { gold: "#e0b863", sand: "#f4ecdc", dim: "rgba(244,236,220,0.62)", turq: "#bcdcea", red: "#e2674f", sea: "#2b1230", deep: "#12060f", land: "#6b5a66" }; // champagne gold, paper, diamond ice and ink red on velvet plum
const COL = (c) => K[c] || c;

export const REG_CSS = `
    .rg-w { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 36%, #3a1a3c 0%, #23102a 52%, ${K.deep} 86%); opacity: 0; overflow: hidden; }
    .rg-w.rg-dim { background: rgba(16,5,14,0.78); }
    .rg-s { position: absolute; left: 140px; top: 20px; width: 1640px; height: 668px; box-sizing: border-box; }
    .rg-fr { position: absolute; left: 0; top: 0; width: 1640px; height: 668px; box-sizing: border-box; border: 2px solid rgba(224,184,99,0.8); }
    .rg-fr2 { position: absolute; left: 8px; top: 8px; width: 1624px; height: 652px; box-sizing: border-box; border: 1px solid rgba(224,184,99,0.35); }
    .rg-h { position: absolute; left: 44px; top: 18px; width: 900px; font: 700 34px/1.5 "NK Serif Tamil", serif; color: ${K.gold}; white-space: nowrap; }
    .rg-n { position: absolute; right: 44px; top: 28px; width: 760px; text-align: right; font: 500 23px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; }
    .rg-r { position: absolute; left: 44px; top: 80px; width: 1552px; height: 1px; background: ${K.gold}; opacity: 0.55; }
    .rg-t { position: absolute; font: 600 28px/1.45 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; }
    .rg-b { position: absolute; font: 700 38px/1.45 "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; }
    .rg-e { position: absolute; font: 600 76px/1.25 "NK Oswald", "NK Sans Tamil", sans-serif; color: ${K.gold}; white-space: nowrap; }
    .rg-a { position: absolute; }
    .rg-ml { position: absolute; font: 600 24px/1.4 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; text-shadow: 0 0 6px ${K.deep}, 0 0 12px ${K.deep}; }
    .rg-pl { position: absolute; width: 40px; height: 40px; opacity: 0; filter: drop-shadow(0 0 6px rgba(0,0,0,0.9)); }
    .rg-paper { background: linear-gradient(175deg, #efe8d6 0%, #e0d7c0 100%); box-shadow: 0 14px 50px rgba(0,0,0,0.6); box-sizing: border-box; }
    .rg-pk { position: absolute; font: 600 30px/1.6 "NK Sans Tamil", sans-serif; color: #1b2530; white-space: nowrap; }
    .rg-pf { position: absolute; font: 500 30px/1.5 "NK Sans Tamil", sans-serif; color: #46525e; white-space: nowrap; }
    .rg-pf b { font-weight: 700; color: #1b2530; }
    .rg-pt { position: absolute; left: 34px; font: 700 38px/1.5 "NK Serif Tamil", serif; color: #1b2530; white-space: nowrap; }
    .rg-pn { position: absolute; font: 500 22px/1.4 "NK Sans Tamil", sans-serif; color: #5a6570; white-space: nowrap; }
    .rg-stamp { position: absolute; padding: 4px 22px 8px; border: 5px solid; font: 700 38px/1.45 "NK Sans Tamil", sans-serif; white-space: nowrap; background: rgba(239,232,214,0.9); }`;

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
    `<circle cx="${cx}" cy="${cy}" r="${R + 7}" fill="rgba(188,220,234,0.10)"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${uid}-og)"/>` +
    `<g clip-path="url(#${uid}-oc)"><path d="${grat}" fill="none" stroke="rgba(188,220,234,0.16)" stroke-width="1"/><path d="${land}" fill="${K.land}" stroke="rgba(243,234,214,0.55)" stroke-width="1" stroke-linejoin="round"/></g>` +
    `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(188,220,234,0.55)" stroke-width="2"/>`;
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
  const base = `<defs><clipPath id="${uid}-mc"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath></defs><rect x="0" y="0" width="${W}" height="${H}" fill="#1d1220"/>` +
    `<g clip-path="url(#${uid}-mc)"><path d="${grat}" fill="none" stroke="rgba(188,220,234,0.13)" stroke-width="1"/><path d="${land}" fill="${K.land}" stroke="rgba(243,234,214,0.55)" stroke-width="1" stroke-linejoin="round"/></g>`;
  const path = (pts) => { let d = "", cur = []; for (const ll of pts) { const sp = p(ll); if (cur.length && abs(sp[0] - cur.at(-1)[0]) > W / 2) { d += dstr(cur); cur = []; } cur.push(sp); } return d + dstr(cur); };
  return { p, path, base, W, H, latT, s, kind: "flat", frame: `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="rgba(224,184,99,0.55)" stroke-width="2"/>` };
}

// Places [longitude, latitude, name]. Routes are great-circle legs between places: "the route this book tells", never a surveyed road.

const PLANE = "";

export function stage(id, M, MX, MY) {
  const o = { svg: "", html: "", js: "", snd: [], n: 0, M };
  const key = (k) => { if (k === "w") throw new Error("the key w is the plate wrapper"); return `${id}-${k}`; };
  const XY = (ll) => { const p = M.p(ll); if (!p) throw new Error("point on the far side: " + ll); return p; };
  o.xy = (ll) => { const [x, y] = XY(ll); return [round(MX + x), round(MY + y)]; };
  /** a line that draws itself from its first point */
  o.draw = (k, pts, t, d, col = K.gold, w = 4.5) => { o.svg += `<path id="${key(k)}" d="${M.path(pts)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" pathLength="10000" stroke-dasharray="10000" stroke-dashoffset="10000"/>`; o.js += `      tl.fromTo("#${key(k)}", { strokeDashoffset: 10000 }, { strokeDashoffset: 0, duration: ${r(d)}, ease: "none" }, ${r(t)});\n`; return "#" + key(k); };
  /** a dashed line that fades in */
  o.dash = (k, pts, t, col = K.red, w = 3.5, pat = "10 9", op = 1) => { o.svg += `<path id="${key(k)}" d="${M.path(pts)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${pat}" opacity="0"/>`; o.js += `      tl.fromTo("#${key(k)}", { opacity: 0 }, { opacity: ${op}, duration: 0.5, ease: "power2.out" }, ${r(t)});\n`; return "#" + key(k); };
  o.dot = (k, ll, t, col = K.sand, rad = 6) => { const [x, y] = XY(ll); o.svg += `<circle id="${key(k)}" cx="${f1(x)}" cy="${f1(y)}" r="${rad}" fill="${col}" stroke="${K.deep}" stroke-width="1.5" opacity="0"/>`; o.js += show("#" + key(k), t, "", "", 0.3); return "#" + key(k); };
  o.ring = (k, ll, t, rad = 16, col = K.gold) => { const [x, y] = XY(ll); o.svg += `<circle id="${key(k)}" cx="${f1(x)}" cy="${f1(y)}" r="${rad}" fill="none" stroke="${col}" stroke-width="3" opacity="0"/>`; o.js += `      tl.fromTo("#${key(k)}", { opacity: 0, scale: 2.2, svgOrigin: "${f1(x)} ${f1(y)}" }, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }, ${r(t)});\n`; return "#" + key(k); };
  /** a closed shape (a range circle) */
  o.area = (k, pts, t, c, fill = "rgba(188,220,234,0.13)", stroke = "rgba(188,220,234,0.8)") => { const [x, y] = XY(c); o.svg += `<path id="${key(k)}" d="${M.path(pts)}Z" fill="${fill}" stroke="${stroke}" stroke-width="2" opacity="0"/>`; o.js += `      tl.fromTo("#${key(k)}", { opacity: 0, scale: 0.4, svgOrigin: "${f1(x)} ${f1(y)}" }, { opacity: 1, scale: 1, duration: 0.7, ease: "power2.out" }, ${r(t)});\n`; return "#" + key(k); };
  /** a name on the map */
  o.lab = (k, ll, s, t, dx = 10, dy = -18, st = "") => { const [x, y] = o.xy(ll); o.html += tx(key(k), x + dx, y + dy, s, "rg-ml", "opacity:0;" + st); o.js += show("#" + key(k), t, "", "", 0.3); return "#" + key(k); };
  /** text in the plate: kind e (large figure), b (serif), t (small) */
  o.tx = (kind, k, x, y, s, t, st = "") => { o.html += tx(key(k), x, y, s, "rg-" + kind, "opacity:0;" + st); o.js += show("#" + key(k), t, "y: 12", "y: 0"); return "#" + key(k); };
  /** the aircraft: moves along pts from t for d seconds, at an even pace on the screen, and stays at the end */
  o.fly = (k, pts, t, d, n = 28, gone = null) => {
    const P = pts.map((ll) => M.p(ll)).filter(Boolean), L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const at = (s) => { let i = 1; while (i < P.length - 1 && L[i] < s) i++; const f = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f]; };
    const S = Array.from({ length: n + 1 }, (_, i) => at((L.at(-1) * i) / n)), rot = (i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(n, i + 1)]; return f1(atan2(b[0] - a[0], -(b[1] - a[1])) / D); };
    o.html += `<div id="${key(k)}" class="rg-pl" style="left:${MX - 20}px;top:${MY - 20}px">${PLANE}</div>`;
    o.js += `      tl.set("#${key(k)}", { x: ${f1(S[0][0])}, y: ${f1(S[0][1])}, rotation: ${rot(0)}, opacity: 0 }, 0);\n      tl.to("#${key(k)}", { opacity: 1, duration: 0.25 }, ${r(t)});\n`;
    let pr = rot(0);
    for (let i = 1; i <= n; i++) { let a = rot(i); while (a - pr > 180) a -= 360; while (a - pr < -180) a += 360; pr = a; o.js += `      tl.to("#${key(k)}", { x: ${f1(S[i][0])}, y: ${f1(S[i][1])}, rotation: ${f1(a)}, duration: ${r(d / n)}, ease: "none" }, ${r(t + (d * (i - 1)) / n)});\n`; }
    if (gone != null) o.js += `      tl.to("#${key(k)}", { opacity: 0, duration: 0.2 }, ${r(gone)});\n`;
    return "#" + key(k);
  };
  o.out = () => `<svg class="rg-a" style="left:${MX}px;top:${MY}px;overflow:visible" width="${M.W}" height="${M.H}" viewBox="0 0 ${M.W} ${M.H}">${M.base}${M.kind === "flat" ? `<g clip-path="url(#${id}-mc)">${o.svg}</g>${M.frame}` : o.svg}</svg>` + o.html;
  return o;
}

// ── places of this film. [longitude, latitude, name]. The marks for Persia and Afghanistan stand at Mashhad and Kandahar (the seats of
// Nadir Shah and Ahmad Shah) as marks of the country; the film does not say the stone lay in those towns. Legs are straight great-circle
// strokes between marks: "from here to there", never a road.
export const STN = [[80.03, 16.72, "கொல்லூர்?"], [77.21, 28.61, "டெல்லி"], [59.6, 36.3, "பாரசீகம்"], [65.7, 31.6, "ஆப்கானிஸ்தான்"], [71.55, 34.01, "பெஷாவர்"], [74.34, 31.55, "லாகூர்"], [72.83, 18.96, "பம்பாய்"]];
const STN_AT = [[14, -16], [16, -6], [-128, -18], [-150, 22], [-124, -44], [16, -12], [16, -8]]; // label offsets

// ── the ledger: one row for each time the record shows the stone changing hands, the same four columns in every row.
// Row 0 is a "pencil row" (before the first sure mention, the 1740s); rows 1–4 are the four handovers; rows 5 and 6 are not handovers
// (the recut of 1852: the stone changed, not the hands; today: claims only) and stand under a double rule.
export const COLS = [["வருஷம்", 0.13], ["யார்கிட்ட இருந்து", 0.26], ["யாருக்கு", 0.27], ["எப்படி", 0.34]];
export const ROWS = [
  { c: ["1526? · 1665?", "?", "?", "உறுதியான பதிவு இல்லை"], kind: "pencil" },
  { c: ["1739", "முஹம்மது ஷா", "நாதிர் ஷா", "போரில் வென்றவர் எடுத்தார்"] },
  { c: ["1747", "நாதிர் ஷா குடும்பம்", "அஹ்மத் ஷா துரானி", "மன்னர் கொல்லப்பட்ட பின்"] },
  { c: ["1813", "ஷா ஷுஜா", "ரஞ்சித் சிங்", "அடைக்கலம் தேடி வந்தவரிடம்"] },
  { c: ["1849", "துலீப் சிங்", "விக்டோரியா ராணி", "போரில் தோற்ற அரசு · வயது 10"] },
  { c: ["1852", "186 காரட்", "105.6 காரட்", "கை மாறவில்லை · கல் மாறியது"], kind: "other" },
  { c: ["இன்று", "லண்டன் டவர்", "—", "கை மாறவில்லை · கோரிக்கை"], kind: "other" },
];
const INK = "#1f1a26", RED = "#b23a22";
export const LEDGER_CSS = `
    .lg-p { position: absolute; background: linear-gradient(175deg, #f3ecdb 0%, #e4dac2 100%); box-shadow: 0 16px 54px rgba(0,0,0,0.65); box-sizing: border-box; opacity: 0; }
    .lg-hd { position: absolute; top: 0; font: 700 24px/1.4 "NK Sans Tamil", sans-serif; color: ${INK}; white-space: nowrap; letter-spacing: 0.02em; }
    .lg-hl { position: absolute; left: 1.2%; width: 97.6%; height: 3px; background: ${INK}; opacity: 0.7; }
    .lg-vl { position: absolute; width: 1px; background: ${INK}; opacity: 0.28; }
    .lg-rl { position: absolute; left: 1.2%; width: 97.6%; height: 1px; background: ${INK}; opacity: 0.22; }
    .lg-r { position: absolute; left: 0; width: 100%; opacity: 0; }
    .lg-h { position: absolute; left: 0.6%; top: 3px; width: 98.8%; bottom: 3px; background: rgba(178,58,34,0.16); border-left: 10px solid ${RED}; box-sizing: border-box; opacity: 0; transform-origin: 0% 50%; }
    .lg-u { position: absolute; top: 5px; bottom: 5px; background: rgba(178,58,34,0.2); border-bottom: 3px solid ${RED}; box-sizing: border-box; opacity: 0; }
    .lg-c { position: absolute; top: 0; height: 100%; display: flex; align-items: center; font: 600 28px/1.4 "NK Sans Tamil", sans-serif; color: ${INK}; white-space: nowrap; }
    .lg-c.lg-y { font-family: "NK Oswald", "NK Sans Tamil", sans-serif; font-weight: 600; }
    .lg-c.lg-how { color: ${RED}; font-weight: 700; }
    .lg-pen .lg-c { color: #7d7888; font-weight: 500; }
    .lg-pen .lg-c.lg-how { color: #7d7888; }
    .lg-chip { position: absolute; right: 8px; top: 50%; transform: translateY(-50%); padding: 0 9px 2px; border-radius: 4px; font: 700 18px/1.4 "NK Sans Tamil", sans-serif; color: #f3ecdb; white-space: nowrap; opacity: 0; }
    .lg-cb { position: absolute; box-sizing: border-box; border: 5px solid ${RED}; opacity: 0; }`;
export const SHEET_CSS = LEDGER_CSS; // the name the generator and the still tool load
const cpn = (s) => [...s].length;
const wem = (s, ta = 0.68) => [...s].reduce((a, ch) => a + (/[\u0B80-\u0BFF]/.test(ch) ? ta : ch === " " ? 0.3 : 0.5), 0); // rough width in em: Tamil code points and the rest
const fitpx = (s, w, max, ta) => Math.max(15, Math.min(max, Math.floor(w / Math.max(wem(s, ta), 0.5))));
/** The ledger at (x, y), w wide, rows of rh px. lit = the row being read (marked; its cells after the year start hidden);
 *  done = rows before this index stand complete (default: lit, or all). chips = [[row, col, text, colour], …] name tags inside a cell; sizes = [[row, col, px], …] sets a cell's font size by hand (the width estimate is by code point and is too small for wide letters next to a long tag). */
export function ledgerHtml(id, { x, y, w, rh = 62, lit = null, done = lit ?? ROWS.length, chips = [], hide = [], names = [], sizes = [] }) {
  const sc = rh / 62, f = (n) => round(n * sc), hh = f(56), H = hh + rh * ROWS.length + f(14), X = [0]; COLS.forEach(([, fr]) => X.push(X.at(-1) + fr * w));
  const pad = f(22), chipFs = f(18);
  let html = `<div id="${id}" class="lg-p" style="left:${x}px;top:${y}px;width:${w}px;height:${H}px">`;
  COLS.forEach(([nm], j) => { html += `<div class="lg-hd" style="left:${round(X[j] + pad)}px;top:${f(11)}px;font-size:${f(24)}px;${j === 3 ? `color:${RED}` : "opacity:0.75"}">${esc(nm)}</div>`; if (j) html += `<div class="lg-vl" style="left:${round(X[j])}px;top:${f(8)}px;height:${H - f(18)}px"></div>`; });
  html += `<div class="lg-hl" style="top:${hh - 4}px"></div>`;
  ROWS.forEach((R, i) => {
    const on = i === lit, full = i < done && !on, top = hh + i * rh;
    if (i) html += `<div class="lg-rl" style="top:${top}px${i === 5 ? ";height:2px;opacity:0.6" : ""}"></div>` + (i === 5 ? `<div class="lg-rl" style="top:${top + 5}px;height:2px;opacity:0.6"></div>` : "");
    html += `<div id="${id}-r${i}" class="lg-r${R.kind === "pencil" ? " lg-pen" : ""}" style="top:${top}px;height:${rh}px">${on ? `<div id="${id}-h${i}" class="lg-h"></div>` : ""}<div id="${id}-u${i}" class="lg-u" style="left:${round(X[3] + 6)}px;width:${round(X[4] - X[3] - 14)}px"></div>`;
    R.c.forEach((s, j) => {
      const cw = X[j + 1] - X[j], chip = chips.map((c, n) => [c, n]).filter(([c]) => c[0] === i && c[1] === j), chipW = chip.reduce((a, [c]) => a + wem(c[2], 0.62) * chipFs + 30, 0);
      const fs = sizes.find(([a, b]) => a === i && b === j)?.[2] ?? fitpx(s, cw - pad - 12 - chipW, f(j === 0 ? 32 : 31), j === 3 ? 0.86 : chipW ? 0.73 : 0.7), named = names.includes(i) && j < 3, vis = j === 0 ? (full || on || named ? 1 : 0.45) : (full || named) && !hide.some(([a, b]) => a === i && b === j) ? 1 : 0;
      html += `<div id="${id}-c${i}${j}" class="lg-c${j === 0 ? " lg-y" : j === 3 ? " lg-how" : ""}" style="left:${round(X[j])}px;width:${round(cw)}px;padding-left:${pad}px;box-sizing:border-box;font-size:${fs}px;opacity:${vis}">${esc(s)}` +
        chip.map(([c, n]) => `<span id="${id}-k${n}" class="lg-chip" style="font-size:${chipFs}px;background:${COL(c[3] || RED)}">${esc(c[2])}</span>`).join("") + `</div>`;
    });
    html += `</div>`;
  });
  html += `<div id="${id}-cb" class="lg-cb" style="left:${round(X[3] + 2)}px;top:${f(4)}px;width:${round(X[4] - X[3] - 6)}px;height:${H - f(8)}px"></div></div>`;
  return { html, H, sel: "#" + id, row: (i) => `#${id}-r${i}`, hi: (i) => `#${id}-h${i}`, cell: (i, j) => `#${id}-c${i}${j}`, pulse: (i) => `#${id}-u${i}`, chip: (n) => `#${id}-k${n}`, col: `#${id}-cb` };
}
/** Timeline code: the ledger arrives, its rows follow from the top, the lit row is marked at tl; then cells = [[row, col, t]] are written
 *  (the HOW column is written from left to right like a pen), chips = [t, …], pulse = [[row, t]] (a HOW cell lights and stays lit), col = t (the HOW column is framed). */
export function ledgerJs(S, lit, t0, { tl = t0 + 0.9, cells = [], chips = [], pulse = [], col = null } = {}) {
  let js = `      tl.fromTo(${q(S.sel)}, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, ${r(t0)});\n`;
  ROWS.forEach((_, i) => { js += show(S.row(i), t0 + 0.25 + i * 0.05, "", "", 0.25); });
  if (lit != null) js += `      tl.fromTo(${q(S.hi(lit))}, { opacity: 0, scaleX: 0 }, { opacity: 1, scaleX: 1, duration: 0.45, ease: "power2.out" }, ${r(tl)});\n`;
  for (const [i, j, t] of cells) js += j === 3 ? `      tl.set(${q(S.cell(i, j))}, { opacity: 0, clipPath: "inset(0% 100% 0% 0%)" }, 0);\n      tl.set(${q(S.cell(i, j))}, { opacity: 1 }, ${r(t)});\n      tl.to(${q(S.cell(i, j))}, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "none" }, ${r(t)});\n` : show(S.cell(i, j), t, "x: -10", "x: 0", 0.35);
  chips.forEach((t, n) => { js += `      tl.fromTo(${q(S.chip(n))}, { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, ${r(t)});\n`; });
  for (const [i, t] of pulse) js += show(S.pulse(i), t, "", "", 0.3);
  if (col != null) js += show(S.col, col, "", "", 0.45);
  return js;
}
/** Short lines of text beside a sheet or a map: [[text, at, k, colour], …] between y0 and y1. */
function panel(id, items, T, x, w, y0, y1) {
  let html = "", js = "";
  const n = items.length, step = Math.min(104, (y1 - y0) / Math.max(n, 1)), top = y0 + (y1 - y0 - step * n) / 2;
  items.forEach(([s, at, k = 0, col = "sand"], i) => {
    // Tamil serif bold runs to about 0.72 em a code point: the size follows the room; under 30 px the text stands on two lines instead
    const len = [...s].length, fit = Math.min(40, Math.floor((w - 30) / (0.72 * len))), wrap = fit < 30, fs = wrap ? 30 : fit, bh = (wrap ? 2 : 1) * fs * 1.35, t = T(at, k);
    html += box(`${id}-pb${i}`, x, r(top + i * step + (step - bh) / 2 + 2), 6, r(bh - 4), `background:${COL(col)};opacity:0`) + tx(`${id}-pi${i}`, x + 26, r(top + i * step + (step - bh) / 2), s, "rg-b", `font-size:${fs}px;line-height:1.35;width:${w - 30}px;${wrap ? "white-space:normal;text-wrap:balance;" : ""}color:${col === "sand" ? K.sand : COL(col)};opacity:0`);
    js += show(`#${id}-pb${i}`, t, "", "", 0.3) + show(`#${id}-pi${i}`, t + 0.05, "x: -14", "x: 0");
  });
  return { html, js, snd: items.map(([, at, k = 0]) => ["click-soft", T(at, k), 0.2]) };
}

const B = {
  // ── the ledger. args: [{ lit, done, cells: [[row, col, at, k]], chips: [[row, col, text, colour, at, k]], pulse: [[row, at, k]], col: [at, k], hide: [[row, col]], head, note }]
  //    names: rows whose "from" and "to" stand written from the start.
  //    A cell of the lit row (and any cell named in `hide`) starts empty and is written at its time; the year of every row is always there.
  ledger(id, [S], T, a0) {
    const at = (t, k = 0) => (Array.isArray(t) ? T(t[0], t[1]) + k : T(t, k));
    const cells = (S.cells || []).map(([i, j, t, k = 0]) => [i, j, at(t, k)]), chips = S.chips || [], pulse = (S.pulse || []).map(([i, t, k = 0]) => [i, at(t, k)]);
    const G = ledgerHtml(id + "-lg", { x: 44, y: 94, w: 1552, rh: 66, lit: S.lit ?? null, done: S.done, names: S.names || [], sizes: S.sizes || [], chips, hide: (S.hide || []).concat(cells.map(([i, j]) => [i, j])) });
    const chipT = chips.map(([, , , , t, k = 0]) => at(t, k));
    return { head: S.head || "பதிவேடு · கோஹினூர்", note: S.note ?? "எங்கள் வரைவு · எங்கள் சுருக்கம்", html: G.html, js: ledgerJs(G, S.lit ?? null, a0 + 0.1, { tl: a0 + 0.8, cells, chips: chipT, pulse, col: S.col ? at(...[].concat(S.col)) : null }),
      snd: [...cells.map(([, j, t]) => [j === 3 ? "key-press" : "click-soft", t, 0.2]), ...chipT.map((t) => ["pop", t, 0.12]), ...pulse.map(([, t]) => ["click-soft", t, 0.22])] };
  },

  // ── where the stone went. args: [{ head, note, done: n (marks and legs already there: stations 0 … n-1), go: [[station, at, k]], sea: [at, k], items: [[text, at, k, colour]] }]
  route(id, [S], T, a0) {
    const at = (t, k = 0) => (Array.isArray(t) ? T(t[0], t[1]) + k : T(t, k));
    const o = stage(id, merc(69, 56, 8, 900, 556, id, 10), 44, 92), done = S.done || 0, P = STN.map(([lo, la]) => [lo, la]);
    const mark = (i, t) => { o.dot("d" + i, P[i], t, i === 0 ? "#b9b3a2" : K.gold, 7); o.lab("l" + i, P[i], STN[i][2], t + 0.05, STN_AT[i][0], STN_AT[i][1], `font-size:25px;${i === 0 ? "color:" + K.dim : ""}`); };
    for (let i = 0; i < done; i++) { mark(i, a0 + 0.3); if (i) (i === 1 ? o.dash("g" + i, gc(P[0], P[1], 20), a0 + 0.3, "#b9b3a2", 3, "5 8", 0.8) : o.draw("g" + i, gc(P[i - 1], P[i], 30), a0 + 0.3, 0.01, K.gold, 4)); }
    for (const [i, t, k = 0] of S.go || []) { const t_ = at(t, k); if (i === 1) o.dash("g1", gc(P[0], P[1], 20), t_, "#b9b3a2", 3, "5 8", 0.8); else if (i) o.draw("g" + i, gc(P[i - 1], P[i], 30), t_, 0.9, K.gold, 4.5); mark(i, i ? t_ + (i === 1 ? 0.2 : 0.8) : t_); if (i) o.ring("r" + i, P[i], t_ + (i === 1 ? 0.3 : 0.9), 17, K.red); o.snd.push(["whoosh-short", t_, 0.1]); }
    if (S.sea) { const t_ = at(...[].concat(S.sea)); o.dash("sea", [P[6], [66, 13], [58, 8.4]], t_, K.turq, 4, "10 9", 1); o.lab("sl", [58.5, 11.2], "லண்டனுக்கு · கப்பலில்", t_ + 0.3, 0, 0, `font-size:25px;color:${K.turq}`); }
    const Pn = panel(id, S.items || [], T, 990, 606, 110, 640);
    return { head: S.head, note: S.note ?? "கரைகள்: Natural Earth · கோடுகள் குறியீடு மட்டும்", html: o.out() + Pn.html, js: o.js + Pn.js, snd: [...o.snd, ...Pn.snd] };
  },

  line(id, [head, note, [, TOT], ev, gapM], T) {
    const X0 = 200, XW = 1250, Y = 372, px = (m) => X0 + (XW * m) / TOT;
    let html = box(`${id}-ax`, X0, Y - 2, XW, 4, `background:${K.dim}`) + box(`${id}-fl`, X0, Y - 5, XW, 10, `background:${K.gold};transform-origin:0% 50%`), js = `      tl.set("#${id}-fl", { scaleX: 0 }, 0);\n`, snd = [];
    ev.forEach(([m, time, s, t, k = 0, col = "sand", up = true], i) => {
      const x = Math.round(px(m)), c = COL(col), t0_ = r(T(...[].concat(t)) + k);
      html += box(`${id}-d${i}`, x - 13, Y - 13, 26, 26, `border-radius:50%;background:${c};border:3px solid ${K.deep};box-sizing:border-box;opacity:0`) + box(`${id}-k${i}`, x - 1, up ? Y - 64 : Y + 14, 2, 50, `background:${c};opacity:0`) +
        `<div id="${id}-e${i}" class="rg-a" style="left:${x - 170}px;top:${up ? Y - 196 : Y + 66}px;width:340px;text-align:center;opacity:0"><div class="rg-e" style="position:static;font-size:52px;color:${c}">${esc(time)}</div><div class="rg-t" style="position:static;font-size:27px;white-space:normal;line-height:1.4">${esc(s)}</div></div>`;
      js += `      tl.to("#${id}-fl", { scaleX: ${f1((m / TOT) * 1000) / 1000}, duration: 0.6, ease: "power2.out" }, ${r(Math.max(0, t0_ - 0.5))});\n` + show(`#${id}-d${i}`, t0_, "scale: 2", "scale: 1", 0.3) + show(`#${id}-k${i}`, t0_, "", "", 0.3) + show(`#${id}-e${i}`, t0_ + 0.05, up ? "y: 10" : "y: -10", "y: 0", 0.35);
      snd.push(["click-soft", t0_, 0.2]);
    });
    if (gapM) { const [m0, m1, s, t, k = 0] = gapM, x0 = Math.round(px(m0)), x1 = Math.round(px(m1)), t0_ = r(T(t) + k);
      html += box(`${id}-g`, x0, Y - 100, x1 - x0, 40, `box-sizing:border-box;border:3px solid ${K.red};border-bottom:none;opacity:0`) + tx(`${id}-gt`, x0, Y - 152, s, "rg-b", `width:${x1 - x0}px;text-align:center;font-size:34px;color:${K.red};opacity:0`);
      js += show(`#${id}-g`, t0_, "", "", 0.4) + show(`#${id}-gt`, t0_ + 0.15, "y: 8", "y: 0"); }
    return { head, note, html, js, snd };
  },

  cards(id, [head, items, note = ""], T) {
    const N = items.length, gap = 26, w = Math.floor((1552 - (N - 1) * gap) / N);
    let html = "", js = "";
    const MXT = Math.max(...items.map(([a]) => [...a].length));
    items.forEach(([a, b, col, at, k = 0, boxAt], i) => {
      const x = 44 + i * (w + gap), c = COL(col), sub = boxAt != null, fs = Math.min(MXT > 9 ? (N > 3 ? 38 : 52) : N > 3 ? 46 : 64, Math.floor((w - 36) / ((N > 3 ? 0.84 : 0.72) * MXT)));
      html += `<div id="${id}-c${i}" class="rg-a" style="left:${x}px;top:120px;width:${w}px;height:470px;box-sizing:border-box;border:2px solid ${c};border-top:14px solid ${c};background:rgba(18,6,16,0.6);opacity:0">` +
        `<div class="rg-b" style="left:0;top:92px;width:${w - 4}px;text-align:center;font-size:${fs}px;color:${c}">${esc(a)}</div>` +
        `<div class="rg-a" style="left:${(w - 120) / 2}px;top:212px;width:120px;height:2px;background:${c};opacity:0.7"></div>` +
        `<div id="${id}-s${i}" class="rg-t" style="left:24px;top:240px;width:${w - 52}px;text-align:center;font-size:${N > 3 ? 27 : 36}px;line-height:1.45;white-space:normal;text-wrap:balance${sub ? ";opacity:0" : ""}">${esc(b)}</div></div>`;
      js += show(`#${id}-c${i}`, (sub ? T(boxAt) : T(at, k)) - 0.05, "y: 20", "y: 0", 0.45) + (sub ? show(`#${id}-s${i}`, T(at, k), "y: 10", "y: 0", 0.4) : "");
    });
    return { head, note, html, js, snd: items.map(([, , , at, k = 0]) => ["click-soft", T(at, k), 0.2]) };
  },

  quote(id, [head, L, note = "தமிழாக்கம்"], T) {
    const mx = Math.max(...L.map(([t]) => [...t].length)), fs = mx > 34 ? 40 : mx > 28 || L.length > 3 ? 46 : 52, gap = Math.min(150, 520 / L.length), y0 = 110 + (540 - gap * L.length) / 2;
    let html = box(id + "-bar", 90, y0 + 6, 8, gap * L.length - 30, `background:${K.gold};transform-origin:50% 0%`), js = grow(`#${id}-bar`, T(L[0][1]) - 0.2, "Y", 0.5);
    L.forEach(([s, at, k = 0, col], i) => { html += tx(`${id}-q${i}`, 136, r(y0 + i * gap), s, "rg-b", `font-size:${fs}px;${col ? `color:${COL(col)};` : ""}opacity:0`); js += show(`#${id}-q${i}`, T(at, k) - 0.05, "x: -16", "x: 0", 0.45); });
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
      html += box(`${id}-m`, 44, y, 1552, step - 8, `box-sizing:border-box;border:3px solid ${K.gold};background:rgba(224,184,99,0.1);opacity:0`) + tx(`${id}-mt`, 44, r(y0 + rows.length * step + 4), text, "rg-b", `width:1552px;text-align:center;font-size:36px;color:${K.gold};opacity:0`);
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
  const hw = [...(g.head || "")].length * 21.5, nw = [...(g.note || "")].length * 14.5, nfs = hw + nw > 1500 ? Math.max(16, Math.floor((23 * (1500 - hw)) / nw)) : 23; // the note shrinks when it would run into the head
  const frame = g.bare ? "" : `<div class="rg-fr"></div><div class="rg-fr2"></div><div class="rg-h">${esc(g.head)}</div><div class="rg-n" style="font-size:${nfs}px;top:${nfs < 23 ? 31 : 28}px">${esc(g.note || "")}</div><div class="rg-r"></div>`;
  const html = `      <div id="${id}-w" class="rg-w${g.dim ? " rg-dim" : ""}"><div class="rg-s">${frame}\n${g.html}\n      </div></div>`;
  const js = `      tl.fromTo("#${id}-w", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, ${a0});\n${g.js}      tl.to("#${id}-w", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`;
  return { a0, a1, html, js, snd: g.snd || [] };
}
