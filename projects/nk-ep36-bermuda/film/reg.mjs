// EP36 graphics, made for this film only. Nothing here is a picture: every plate is drawn in code.
// A script line asks for a plate with its fx field (script/fx_table.mjs):   { reg: [kind, ...args], regFrom: sentence, regUntil: sentence | [sentence, line offset], regLines: n }
//   tri    { tri, corners, pins, items, out, storm }           the film's form: the map (real coastlines), the triangle as its writers drew it, the five pins;
//                                                            a pin drops at its sentence and takes its mark (the record explains / the record has no answer) when read
//   f19    { show, items }                                    Flight 19, close view: the planned course, where the leader thought he was, where he was, the 17:50 fix, the search aircraft
//   line   head, note, [, total], events, gap                years on one line
//   cards  head, [[title, sub, colour, at, k, boxAt?], …], note     boxes side by side (story / record)
//   quote  head, [[text, at, k?, colour?], …], note         a quoted text, one line per sentence
//   list   head, [[text, at, k], …], note                   numbered points
//   bars   head, note, [[label, value, frac, colour, at, k], …], [row, at, text]?    rows with a bar; a line of text under them can follow
// Every plate sits between the film bars; the captions run on the dark strip under it.
// T(i, k = 0) = film time at which sentence i of line (this line + k) starts; fractions allowed. Coordinates are px inside the plate (1640 × 668).
// Coastlines: film/land50.json (Natural Earth 1:50m, public domain).
import { readFileSync } from "node:fs";
import { r, esc } from "../kit/gen/lib.mjs";

export const K = { gold: "#f2b950", sand: "#f4ecdc", dim: "rgba(244,236,220,0.62)", turq: "#bcdcea", red: "#e2674f", sea: "#0f2a3d", deep: "#061019", land: "#56676f" }; // lamp amber, chart paper, sea-glass green and signal red on deep sea blue
const COL = (c) => K[c] || c;

export const REG_CSS = `
    .rg-w { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 36%, #16384c 0%, #0d2434 52%, ${K.deep} 86%); opacity: 0; overflow: hidden; }
    .rg-w.rg-dim { background: rgba(5,14,22,0.78); }
    .rg-s { position: absolute; left: 140px; top: 20px; width: 1640px; height: 668px; box-sizing: border-box; }
    .rg-fr { position: absolute; left: 0; top: 0; width: 1640px; height: 668px; box-sizing: border-box; border: 2px solid rgba(242,185,80,0.8); }
    .rg-fr2 { position: absolute; left: 8px; top: 8px; width: 1624px; height: 652px; box-sizing: border-box; border: 1px solid rgba(242,185,80,0.35); }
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
  const base = `<defs><clipPath id="${uid}-mc"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath></defs><rect x="0" y="0" width="${W}" height="${H}" fill="#0b2030"/>` +
    `<g clip-path="url(#${uid}-mc)"><path d="${grat}" fill="none" stroke="rgba(188,220,234,0.13)" stroke-width="1"/><path d="${land}" fill="${K.land}" stroke="rgba(243,234,214,0.55)" stroke-width="1" stroke-linejoin="round"/></g>`;
  const path = (pts) => { let d = "", cur = []; for (const ll of pts) { const sp = p(ll); if (cur.length && abs(sp[0] - cur.at(-1)[0]) > W / 2) { d += dstr(cur); cur = []; } cur.push(sp); } return d + dstr(cur); };
  return { p, path, base, W, H, latT, s, kind: "flat", frame: `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="rgba(242,185,80,0.55)" stroke-width="2"/>` };
}

// Places [longitude, latitude, name]. Routes are great-circle legs between places: "the route this book tells", never a surveyed road.

const PLANE = "";

export function stage(id, M, MX, MY) {
  const o = { svg: "", html: "", js: "", snd: [], n: 0, M, id };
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

// ── the map of this film. Corners of the triangle as Gaddis named them (1964). A pin stands where the record puts the last known
// position; pin 2 (Cyclops) has no known position: it stands half-way along the intended course and its name carries a question mark.
// Ways are great-circle strokes between marks ("from here to there"), never a track flown or sailed.
export const CORN = [[-80.19, 25.76, "மயாமி", -106, -34], [-64.75, 32.3, "பெர்முடா", -52, -46], [-66.1, 18.45, "சான் ஹுவான்", 14, 4]]; // label offsets keep clear of pins 3 and 4
const BGI = [-59.6, 13.1], VCAPE = [-75.6, 36.95], BWI = [-76.6, 39.29], AZO = [-25.1, 36.97], CHS = [-79.93, 32.78], HAV = [-82.38, 23.13];
export const PINS = [null,
  { ll: [-79, 29], name: "ஃப்ளைட் 19", yr: "1945", st: "yes", at: [18, -42] },
  { ll: gc(BGI, VCAPE, 2)[1], name: "சைக்ளாப்ஸ் ?", yr: "1918", st: "no", at: [20, -14] },
  { ll: [-59.06, 33.89], name: "ஸ்டார் டைகர்", yr: "1948", st: "no", at: [-56, -48] },
  { ll: [-80.2, 25.05], name: "DC-3", yr: "1948", st: "no", at: [-78, 14] },
  { ll: [-80.64, 29.9], name: "கோட்டோபாக்ஸி", yr: "1925", st: "yes", at: [-196, -40] },
];
const WAYS = {
  2: () => [...gc(BGI, VCAPE, 40), BWI],
  3: (lonE) => gc(AZO, [-64.75, 32.3], 80).filter(([lo]) => lo < lonE),
  4: () => gc([-66.1, 18.45], [-80.19, 25.76], 30),
  5: () => legs([CHS, [-79.3, 30.2], [-79.6, 26.6], [-80.7, 24.2], HAV], 8),
};
export const PC = { open: K.sand, yes: "#6fd3c3", no: K.gold };
export const MAP_CSS = `
    .rg-a { position: absolute; }
    .rg-ml { position: absolute; font: 600 24px/1.4 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; text-shadow: 0 0 6px ${K.deep}, 0 0 12px ${K.deep}; }
    .rg-pin { position: absolute; width: 30px; height: 30px; border-radius: 50%; box-sizing: border-box; border: 2.5px solid ${K.deep}; background: ${K.sand}; color: ${K.deep}; font: 600 18px/25px "NK Oswald", sans-serif; text-align: center; box-shadow: 0 3px 10px rgba(0,0,0,0.8); opacity: 0; }
    .rg-leg { position: absolute; font: 600 21px/1.4 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; text-shadow: 0 0 6px ${K.deep}, 0 0 12px ${K.deep}; opacity: 0; }
    .rg-leg i { display: inline-block; width: 16px; height: 16px; border-radius: 50%; margin: 0 9px 0 0; vertical-align: -2px; border: 2px solid ${K.deep}; box-sizing: border-box; }
    .rg-leg span { margin-right: 30px; }`;
export const SHEET_CSS = MAP_CSS; // the name the generator and the still tool load
export const LEGEND = (id, x, y) => `<div id="${id}" class="rg-leg" style="left:${x}px;top:${y}px"><span><i style="background:${PC.yes}"></i>பதிவில் விளக்கம் உண்டு</span><span><i style="background:${PC.no}"></i>பதிவிலும் விடை இல்லை</span></div>`;
/** Draws the film's map on a stage `o` (see stage()).
 *  t0 = arrival; tri = time the triangle draws itself (0: there from the start; null: no triangle); corners = [t, t, t] (default: there from the start);
 *  pins = { n: { at: time it drops (default: there from the start), st: the state it arrives in ("open" | "yes" | "no"; default "open"),
 *               mark: time it takes its final mark (PINS[n].st), lit: a ring round it, way: time its dashed way appears (true: from the start), name: false hides the name } } */
export function triMap(o, { t0, tri = 0, corners = null, pins = {}, fs = 22, lonE = -42.3 }) {
  const C = CORN.map(([lo, la]) => [lo, la]), closed = [C[0], C[1], C[2], C[0]];
  const key = (k) => `${o.id}-${k}`;
  CORN.forEach(([lo, la, s, dx, dy], i) => {
    const t = corners ? corners[i] : t0 + 0.3;
    o.dot("c" + i, [lo, la], t, K.gold, 6.5); o.lab("cl" + i, [lo, la], s, t + 0.05, dx, dy, `font-size:${fs + 2}px;color:${K.gold}`);
    if (corners) o.snd.push(["click-soft", t, 0.25]);
  });
  if (tri !== null) {
    const tt = tri || t0 + 0.3;
    o.svg += `<path id="${key("trf")}" d="${o.M.path(closed)}Z" fill="rgba(242,185,80,0.13)" stroke="none" opacity="0"/>`;
    o.js += `      tl.fromTo("#${key("trf")}", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, ${r(tri ? tt + 1.5 : tt)});\n`;
    o.draw("tri", closed, tt, tri ? 1.7 : 0.01, K.gold, 3.5);
    if (tri) o.snd.push(["whoosh-short", tt, 0.12]);
  }
  for (const [n_, S] of Object.entries(pins)) {
    const n = +n_, P = PINS[n], [x, y] = o.xy(P.ll), t = S.at ?? t0 + 0.4, st = S.st || "open", id = key("p" + n);
    if (S.way) o.dash("w" + n, WAYS[n](lonE), S.way === true ? t0 + 0.3 : S.way, K.turq, 2.5, "7 8", 0.8);
    if (S.lit) o.ring("pr" + n, P.ll, t + 0.35, 24, K.sand);
    o.html += `<div id="${id}" class="rg-pin" style="left:${x - 15}px;top:${y - 15}px;background:${PC[st]}">${n}</div>`;
    o.js += S.at != null ? `      tl.fromTo("#${id}", { opacity: 0, y: -46 }, { opacity: 1, y: 0, duration: 0.55, ease: "bounce.out" }, ${r(t)});\n` : show("#" + id, t, "", "", 0.3);
    if (S.at != null) o.snd.push(["pop", t + 0.2, 0.16]);
    if (S.mark != null) { o.js += `      tl.to("#${id}", { backgroundColor: "${PC[P.st]}", duration: 0.35, ease: "power2.out" }, ${r(S.mark)});\n      tl.fromTo("#${id}", { scale: 1.7 }, { scale: 1, duration: 0.45, ease: "back.out(2)", immediateRender: false }, ${r(S.mark)});\n`; o.snd.push(["key-press", S.mark, 0.22]); }
    if (S.name !== false) o.lab("pn" + n, P.ll, P.name, t + 0.1, P.at[0], P.at[1], `font-size:${fs}px`);
  }
  return o;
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
  // ── the map and the pins. args: [{ head, note, tri: at | null, corners: [at, at, at], pins: { n: { at, st, mark, lit, way, name } }, items: [[text, at, k, colour]],
  //    out: at (the words "outside the triangle" by pin 3), storm: at (the storm of 10 March 1918 off the Virginia Capes), legend: at | true }]
  //    Every `at` is a sentence of this line, or [sentence, line offset].
  tri(id, [S], T, a0) {
    const at = (t) => (Array.isArray(t) ? T(t[0], t[1] || 0) : T(t));
    const o = stage(id, merc(-68, 52, 11.5, 900, 556, id, 10), 44, 92), pins = {};
    for (const [n, p] of Object.entries(S.pins || {})) pins[n] = { ...p, at: p.at != null ? at(p.at) : undefined, mark: p.mark != null ? at(p.mark) : undefined, way: p.way == null || p.way === true ? p.way : at(p.way) };
    triMap(o, { t0: a0, tri: S.tri === undefined ? 0 : S.tri === null ? null : at(S.tri), corners: S.corners ? S.corners.map(at) : null, pins });
    if (S.out != null) { const t = at(S.out); o.lab("out", PINS[3].ll, "முக்கோணத்துக்கு வெளியே", t, -150, 22, `font-size:22px;color:${K.red}`); o.snd.push(["click-soft", t, 0.25]); }
    if (S.storm != null) { const t = at(S.storm); o.ring("st", VCAPE, t, 20, K.red); o.lab("stl", VCAPE, "புயல் · 10 மார்ச்", t + 0.1, 30, -16, `font-size:22px;color:${K.red}`); o.snd.push(["click-soft", t, 0.25]); }
    let leg = "";
    if (S.legend != null) { leg = LEGEND(id + "-leg", 56, 610); o.js += show(`#${id}-leg`, S.legend === true ? a0 + 0.5 : at(S.legend), "", "", 0.4); }
    const Pn = panel(id, S.items || [], T, 990, 606, 110, 640);
    return { head: S.head || "வரைபடம் · ஐந்து ஊசி", note: S.note ?? (Object.keys(S.pins || {}).length ? "ஊசி: பதிவில் உள்ள கடைசி இடம் · முனைகள்: காடிஸ், 1964" : "கரைகள்: Natural Earth · முக்கோணம்: காடிஸ் சொன்ன முனைகள் (1964)"), html: o.out() + leg + Pn.html, js: o.js + Pn.js, snd: [...o.snd, ...Pn.snd] };
  },

  // ── Flight 19, close view (Florida and the Bahamas). args: [{ head, note, show: { plan, think, real, turn, fix, mar, fire }, items }]
  //    A value in `show` is the sentence at which the element appears ([sentence, line offset] allowed), or true: there from the start.
  //    The planned course is from the Navy's "navigation problem No. 1" (091° 56 + 67 nmi, 346° 73 nmi, 241° 120 nmi). The marks for "where he thought he was"
  //    (the Florida Keys) and "where the board placed him" (the Bahamas, Abaco side) are marks of the region, not positions. The dashed stroke to the north-east
  //    shows a direction, not a track. The circle is the radio fix of 17:50 (29°N 79°W, within 100 nautical miles).
  f19(id, [S], T, a0) {
    const at = (t) => (t === true ? a0 + 0.35 : Array.isArray(t) ? T(t[0], t[1] || 0) : T(t)), W = S.show || {}, has = (k) => W[k] != null;
    const o = stage(id, merc(-78, 12.9, 23.8, 900, 556, id, 2), 44, 92);
    const FLL = [-80.15, 26.07], P1 = [-77.87, 26.03], HC = [-79.11, 26.05], P2 = [-78.2, 27.21], P3 = [-80.16, 26.24], KEYS = [-81.1, 24.72], ABA = [-77.25, 26.75], FIX = [-79, 29], BAN = [-80.61, 28.23], EXP = [-80.25, 28.59];
    const L = (k, ll, s, t, dx, dy, col = K.sand, fs = 23) => o.lab(k, ll, s, t, dx, dy, `font-size:${fs}px;color:${col}`);
    o.dot("fl", FLL, a0 + 0.3, K.sand, 7); L("fll", FLL, "ஃபோர்ட் லாடர்டேல்", a0 + 0.35, -214, -14);
    if (has("plan")) { const t = at(W.plan), d = W.plan === true ? 0.01 : 2; o.draw("pl", [FLL, P1, P2, P3], t, d, K.turq, 3.5); o.dot("hc", HC, t + d * 0.25, K.turq, 5); L("pll", P1, "பயிற்சிப் பாதை", t + d * 0.5, 16, -8, K.turq); if (W.plan !== true) o.snd.push(["whoosh-short", t, 0.1]); }
    if (has("think")) { const t = at(W.think); o.ring("th", KEYS, t, 20, K.red); L("thl", KEYS, "தலைவர் நினைத்த இடம்: கீஸ்", t + 0.1, 30, 6, K.red); if (W.think !== true) o.snd.push(["click-soft", t, 0.25]); }
    if (has("real")) { const t = at(W.real); o.ring("re", ABA, t, 20, K.gold); L("rel", ABA, "இருந்த இடம்: பஹாமாஸ்", t + 0.1, 30, -16, K.gold); if (W.real !== true) o.snd.push(["click-soft", t, 0.25]); }
    if (has("turn")) { const t = at(W.turn), E = [-76.35, 28.25]; o.dash("tu", gc(ABA, E, 10), t, K.red, 4, "10 9", 1); const [x, y] = o.M.p(E); o.svg += `<path id="${id}-tua" d="M${f1(x - 15)} ${f1(y + 3)}L${f1(x + 2)} ${f1(y - 6)}L${f1(x - 5)} ${f1(y + 12)}Z" fill="${K.red}" opacity="0"/>`; o.js += show(`#${id}-tua`, t + 0.2, "", "", 0.3); L("tul", E, "வடகிழக்கு", t + 0.2, 14, -30, K.red); if (W.turn !== true) o.snd.push(["whoosh-short", t, 0.1]); }
    if (has("fix")) { const t = at(W.fix); o.area("fx", circle(FIX, 185.2), t, FIX, "rgba(111,211,195,0.14)", "rgba(111,211,195,0.9)"); o.dot("fxd", FIX, t + 0.3, "#6fd3c3", 5); L("fxl", FIX, "5:50 · ரேடியோ கணிப்பு", t + 0.3, -120, -64, "#6fd3c3"); if (W.fix !== true) o.snd.push(["click-soft", t, 0.25]); }
    if (has("mar")) { const t = at(W.mar); o.dot("bn", BAN, t, K.sand, 6); o.dash("mr", [BAN, EXP], t + 0.2, K.sand, 3, "6 7", 1); L("mrl", BAN, "மரைனர் · 7:27", t + 0.1, -196, 0); if (W.mar !== true) o.snd.push(["click-soft", t, 0.25]); }
    if (has("fire")) { const t = at(W.fire); o.dot("fi", EXP, t, K.red, 9); o.ring("fir", EXP, t, 20, K.red); L("fil", EXP, "கப்பல் பார்த்த தீ", t + 0.1, 30, -40, K.red); if (W.fire !== true) o.snd.push(["click-soft", t, 0.25]); }
    const Pn = panel(id, S.items || [], T, 990, 606, 110, 640);
    return { head: S.head || "ஃப்ளைட் 19 · 5 டிசம்பர் 1945", note: S.note ?? "கரைகள்: Natural Earth · குறிகள் பகுதியைக் காட்டும், சரியான இடத்தை அல்ல", html: o.out() + Pn.html, js: o.js + Pn.js, snd: [...o.snd, ...Pn.snd] };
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
      html += `<div id="${id}-c${i}" class="rg-a" style="left:${x}px;top:120px;width:${w}px;height:470px;box-sizing:border-box;border:2px solid ${c};border-top:14px solid ${c};background:rgba(6,16,25,0.6);opacity:0">` +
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
      html += box(`${id}-m`, 44, y, 1552, step - 8, `box-sizing:border-box;border:3px solid ${K.gold};background:rgba(242,185,80,0.1);opacity:0`) + tx(`${id}-mt`, 44, r(y0 + rows.length * step + 4), text, "rg-b", `width:1552px;text-align:center;font-size:36px;color:${K.gold};opacity:0`);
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
