// EP32 graphics, made for this film only. Nothing here is a picture: every plate is drawn in code.
// A script line asks for a plate with its fx field (script/fx_table.mjs):   { reg: [kind, ...args], regFrom: sentence, regUntil: sentence | [sentence, line offset], regLines: n }
//   msg    { no, time, from, to, text, stamp, path }        a wireless message on its form, and how far the paper got inside the ship
//   chart  { items }                                        a sea chart of the ice region, from the positions given in the messages
//   atl    { go, labs, x }                                  the North Atlantic from real coastlines (film/land50.json: Natural Earth 1:50m, public domain), with the voyage
//   hull   at damage, at water, at four, at five            the hull from the side with its sixteen compartments
//   tally  head, note, at, marks                            the six messages and the mark each one earns
//   line   head, note, [, minutes], events, gap             the night on one line
//   back   from, to, at                                     the clock turned back
//   cards  head, [[title, sub, colour, at, k, boxAt?], …], note     boxes side by side
//   quote  head, [[text, at], …], note                      a quoted text, one line per sentence
//   list   head, [[text, at, k], …], note                   numbered points
//   bars   head, note, [[label, value, frac, colour, at, k], …], [row, at, text]?    rows with a bar; a line of text under them can follow
// Every plate sits between the film bars; the captions run on the dark strip under it.
// T(i, k = 0) = film time at which sentence i of line (this line + k) starts; fractions allowed. Coordinates are px inside the plate (1640 × 668).
import { readFileSync } from "node:fs";
import { r, esc } from "../kit/gen/lib.mjs";

export const K = { gold: "#e3b866", sand: "#eef1f2", dim: "rgba(226,234,238,0.62)", turq: "#8fd0e6", red: "#ff7a66", sea: "#14293a", deep: "#050b12", land: "#3a5061" }; // brass, ice white, ice blue, signal red on night navy
const COL = (c) => K[c] || c;

export const REG_CSS = `
    .rg-w { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 36%, #14293a 0%, #0c1a27 52%, ${K.deep} 86%); opacity: 0; overflow: hidden; }
    .rg-w.rg-dim { background: rgba(4,9,14,0.76); }
    .rg-s { position: absolute; left: 140px; top: 20px; width: 1640px; height: 668px; box-sizing: border-box; }
    .rg-fr { position: absolute; left: 0; top: 0; width: 1640px; height: 668px; box-sizing: border-box; border: 2px solid rgba(227,184,102,0.8); }
    .rg-fr2 { position: absolute; left: 8px; top: 8px; width: 1624px; height: 652px; box-sizing: border-box; border: 1px solid rgba(227,184,102,0.35); }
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
    `<circle cx="${cx}" cy="${cy}" r="${R + 7}" fill="rgba(143,208,230,0.10)"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${uid}-og)"/>` +
    `<g clip-path="url(#${uid}-oc)"><path d="${grat}" fill="none" stroke="rgba(143,208,230,0.16)" stroke-width="1"/><path d="${land}" fill="${K.land}" stroke="rgba(226,234,238,0.55)" stroke-width="1" stroke-linejoin="round"/></g>` +
    `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(143,208,230,0.55)" stroke-width="2"/>`;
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
  const base = `<defs><clipPath id="${uid}-mc"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath></defs><rect x="0" y="0" width="${W}" height="${H}" fill="#0f2433"/>` +
    `<g clip-path="url(#${uid}-mc)"><path d="${grat}" fill="none" stroke="rgba(143,208,230,0.13)" stroke-width="1"/><path d="${land}" fill="${K.land}" stroke="rgba(226,234,238,0.55)" stroke-width="1" stroke-linejoin="round"/></g>`;
  const path = (pts) => { let d = "", cur = []; for (const ll of pts) { const sp = p(ll); if (cur.length && abs(sp[0] - cur.at(-1)[0]) > W / 2) { d += dstr(cur); cur = []; } cur.push(sp); } return d + dstr(cur); };
  return { p, path, base, W, H, latT, s, kind: "flat", frame: `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="rgba(227,184,102,0.55)" stroke-width="2"/>` };
}

// Places [longitude, latitude, name] and the legs of the voyage.
export const PLACES = { sou: [-1.4, 50.9, "சவுத்தாம்ப்டன்"], chb: [-1.62, 49.65, "செர்போர்க்"], qtn: [-8.3, 51.85, "குயின்ஸ்டவுன்"], nyc: [-74.0, 40.7, "நியூயார்க்"], race: [-53.07, 46.66, "கேப் ரேஸ்"], wreck: [-49.95, 41.73, ""], corner: [-47, 42, ""] };
const ll = (k) => [PLACES[k][0], PLACES[k][1]];
export const LEGS = {
  sc: [ll("sou"), [-1.1, 50.6], ll("chb")],
  cq: [ll("chb"), [-3.5, 49.75], [-5.9, 49.85], [-7.2, 51.0], ll("qtn")],
  qx: [ll("qtn"), ...gc([-9.6, 51.39], ll("corner"), 40), ll("wreck")],
  xn: [ll("wreck"), ...rhumb(ll("wreck"), [-73.8, 40.45], 30).slice(1)],
  q1: [ll("qtn"), ...gc([-9.6, 51.39], ll("corner"), 40).slice(0, 9)],
  plan: [ll("qtn"), ...gc([-9.6, 51.39], ll("corner"), 40), ...rhumb(ll("corner"), [-73.8, 40.45], 30).slice(1)],
};
const PLANE = `<svg width="40" height="40" viewBox="-20 -20 40 40"><circle cx="0" cy="0" r="9" fill="#ffffff" stroke="#0c1a27" stroke-width="2.5"/><circle cx="0" cy="0" r="15" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.6"/></svg>`;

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
  o.area = (k, pts, t, c, fill = "rgba(143,208,230,0.13)", stroke = "rgba(143,208,230,0.8)") => { const [x, y] = XY(c); o.svg += `<path id="${key(k)}" d="${M.path(pts)}Z" fill="${fill}" stroke="${stroke}" stroke-width="2" opacity="0"/>`; o.js += `      tl.fromTo("#${key(k)}", { opacity: 0, scale: 0.4, svgOrigin: "${f1(x)} ${f1(y)}" }, { opacity: 1, scale: 1, duration: 0.7, ease: "power2.out" }, ${r(t)});\n`; return "#" + key(k); };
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

/** A clock face (ship's time). size px; ids `${id}-hh` (hour hand) and `${id}-mh` (minute hand); the hands point up and are turned by the timeline. */
export const clockAng = (h, m) => [((h % 12) + m / 60) * 30, m * 6];
export function clockSvg(id, size, col = K.sand, st = "") {
  let ticks = "";
  for (let i = 0; i < 60; i++) { const a = i * 6 * D, big = i % 5 === 0, r0 = big ? 82 : 88, x0 = 100 + r0 * sin(a), y0 = 100 - r0 * cos(a), x1 = 100 + 93 * sin(a), y1 = 100 - 93 * cos(a); ticks += `<line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${col}" stroke-width="${big ? 3 : 1}" opacity="${big ? 0.95 : 0.5}"/>`; }
  return `<svg id="${id}" class="rg-a" style="${st}" width="${size}" height="${size}" viewBox="0 0 200 200"><circle cx="100" cy="100" r="97" fill="rgba(5,11,18,0.72)" stroke="${K.gold}" stroke-width="3"/>${ticks}` +
    `<line id="${id}-hh" x1="100" y1="108" x2="100" y2="50" stroke="${col}" stroke-width="7" stroke-linecap="round"/><line id="${id}-mh" x1="100" y1="112" x2="100" y2="22" stroke="${col}" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="${K.gold}"/></svg>`;
}
/** Timeline code that turns the hands from one time to another (the long way round when `turns` is given). */
export const clockTurn = (id, from, to, t, d, ease = "power2.inOut", turns = 0) => {
  const [h0, m0] = clockAng(...from), [h1, m1] = clockAng(...to);
  return `      tl.fromTo("#${id}-hh", { rotation: ${f1(h0)}, svgOrigin: "100 100" }, { rotation: ${f1(h1 + 360 * turns)}, svgOrigin: "100 100", duration: ${d}, ease: "${ease}" }, ${r(t)});\n      tl.fromTo("#${id}-mh", { rotation: ${f1(m0)}, svgOrigin: "100 100" }, { rotation: ${f1(m1 + 360 * turns * 4)}, svgOrigin: "100 100", duration: ${d}, ease: "${ease}" }, ${r(t)});\n`;
};
/** The six ice messages of 14 April 1912 as the film counts them: number, sender, ship's time, and what became of the paper. */
export const SIX = [["1", "கரோனியா", "காலை 9:00", "yes"], ["2", "பால்டிக்", "மதியம் 1:42", "yes"], ["3", "அமெரிக்கா", "மதியம் 1:45", "no"], ["4", "கலிஃபோர்னியன்", "இரவு 7:30", "said"], ["5", "மெசாபா", "இரவு 9:40", "no"], ["6", "கலிஃபோர்னியன்", "இரவு 11:00", "no"]];
const MARK = { yes: [K.gold, `<path d="M20 44L36 60L66 26" fill="none" stroke="${K.gold}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`], said: [K.turq, `<text x="42" y="62" text-anchor="middle" font-family="NK Oswald, sans-serif" font-weight="600" font-size="56" fill="${K.turq}">?</text>`], no: [K.red, `<path d="M24 24L60 60M60 24L24 60" fill="none" stroke="${K.red}" stroke-width="8" stroke-linecap="round"/>`] };
export const markSvg = (kind, size = 84) => `<svg width="${size}" height="${size}" viewBox="0 0 84 84"><circle cx="42" cy="42" r="38" fill="rgba(5,11,18,0.7)" stroke="${MARK[kind][0]}" stroke-width="4"/>${MARK[kind][1]}</svg>`;

const B = {
  // ── a wireless message on its form, and the way of the paper from the wireless room to the bridge.
  //    S = { no ("5" → "எச்சரிக்கை 5 / 6"; or kind: a label of its own), time, from, to, text: [[line, at, k], …], fs, src,
  //          stamp: [text, colour, at, k], path: [mode, at, k, label, at2, k2, label2] }
  //    path modes: yes (reaches the bridge) · late (held on the way, goes on at at2) · said (reaches it by the operator's word only) ·
  //                none (sent on to the shore; no evidence it went up) · no (stays in the room) · cut (broken off)
  msg(id, [S], T, a0) {
    const at = (t, k = 0) => (t == null ? a0 + 0.25 : r(T(...[].concat(t)) + k)); // t: a sentence of this line, or [sentence, lines further on]; k: seconds after it
    const hasPath = !!S.path, PW = 930, PX = hasPath ? 44 : 355, PY = 100, PH = 540, fs = S.fs || 36, gap = Math.round(fs * 1.62);
    let js = "", snd = [];
    let inner = `<div class="rg-pk" style="left:34px;top:20px">${esc(S.no ? `எச்சரிக்கை ${S.no} / 6` : S.kind || "தந்தி")}</div><div class="rg-pk" style="right:34px;top:20px;text-align:right">கப்பல் நேரம் · ${esc(S.time)}</div>` +
      `<div class="rg-a" style="left:34px;top:78px;width:${PW - 68}px;height:2px;background:#1b2530;opacity:0.55"></div>` +
      `<div class="rg-pf" style="left:34px;top:90px">அனுப்பியது: <b>${esc(S.from)}</b></div><div class="rg-pf" style="left:34px;top:136px">பெறுநர்: <b>${esc(S.to)}</b></div>` +
      `<div class="rg-a" style="left:34px;top:192px;width:${PW - 68}px;height:1px;background:#1b2530;opacity:0.4"></div>`;
    S.text.forEach(([s, t, k = 0], i) => { inner += `<div id="${id}-t${i}" class="rg-pt" style="top:${206 + i * gap}px;font-size:${fs}px;opacity:0">${esc(s)}</div>`; js += show(`#${id}-t${i}`, at(t, k), "x: -10", "x: 0", 0.35); });
    inner += `<div class="rg-pn" style="left:34px;bottom:12px">${esc(S.src || "தமிழாக்கம் · மூலம்: பிரிட்டிஷ் விசாரணை அறிக்கை, 1912")}</div>`;
    if (S.stamp) { const [s, col, t, k = 0] = S.stamp, c = COL(col); inner += `<div id="${id}-st" class="rg-stamp" style="right:30px;bottom:40px;border-color:${c};color:${c};opacity:0">${esc(s)}</div>`; js += `      tl.fromTo("#${id}-st", { opacity: 0, scale: 1.9, rotation: -6 }, { opacity: 1, scale: 1, rotation: -6, duration: 0.3, ease: "power3.in" }, ${at(t, k)});\n`; snd.push(["impact-bass-1", at(t, k) + 0.25, 0.14]); }
    let html = `<div id="${id}-pp" class="rg-a rg-paper" style="left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px">${inner}</div>`;
    snd.push(["key-press", at(S.text[0][1], S.text[0][2] || 0), 0.18]);
    if (hasPath) {
      const [mode, t, k = 0, lab = "", t2, k2 = 0, lab2 = ""] = S.path, X = 1070, YB = 190, YW = 560, t0_ = at(t, k), WR = `width:${1596 - X - 44}px;white-space:normal;line-height:1.35;`;
      const col = mode === "yes" || mode === "late" ? K.gold : mode === "said" ? K.turq : K.red;
      html += `<div class="rg-a" style="left:${X - 2}px;top:${YB + 22}px;width:0;height:${YW - YB - 44}px;border-left:4px dashed ${K.dim}"></div>` +
        `<div id="${id}-nb" class="rg-a" style="left:${X - 22}px;top:${YB - 22}px;width:44px;height:44px;box-sizing:border-box;border-radius:50%;border:4px solid ${K.sand};background:${K.deep}"></div>` +
        `<div class="rg-a" style="left:${X - 22}px;top:${YW - 22}px;width:44px;height:44px;box-sizing:border-box;border-radius:50%;border:4px solid ${K.sand};background:${K.deep}"></div>` +
        tx(`${id}-lb`, X + 44, YB - 44, "பிரிட்ஜ்", "rg-b", "font-size:42px") + tx(`${id}-lb2`, X + 44, YB + 16, "அதிகாரிகள் நிற்கும் மேடை", "rg-t", `font-size:24px;color:${K.dim}`) +
        tx(`${id}-lw`, X + 44, YW - 30, "வயர்லெஸ் அறை", "rg-b", "font-size:36px") +
        `<div id="${id}-sl" class="rg-a rg-paper" style="left:${X - 30}px;top:${YW - 20}px;width:60px;height:40px;opacity:0"></div>` +
        tx(`${id}-r1`, X + 44, mode === "no" || mode === "cut" || mode === "none" ? 316 : mode === "late" ? 318 : YB + 62, lab, "rg-t", `${WR}font-size:30px;color:${mode === "none" ? K.dim : col};opacity:0`) + (lab2 ? tx(`${id}-r2`, X + 44, YB + 62, lab2, "rg-t", `${WR}font-size:30px;color:${col};opacity:0`) : "");
      js += show(`#${id}-sl`, Math.max(a0 + 0.4, t0_ - 1.2), "scale: 0.4", "scale: 1", 0.3, "back.out(2)");
      const up = (y, tt, d = 1.1) => `      tl.to("#${id}-sl", { y: ${y}, duration: ${d}, ease: "power2.inOut" }, ${r(tt)});\n`;
      const node = (tt, c) => `      tl.to("#${id}-nb", { backgroundColor: "${c}", borderColor: "${c}", duration: 0.3 }, ${r(tt)});\n`;
      if (mode === "yes" || mode === "said") { js += up(YB - YW, t0_) + node(t0_ + 1.0, col) + show(`#${id}-r1`, t0_ + 1.0, "x: -10", "x: 0"); snd.push(["click-soft", t0_ + 1.0, 0.25]); }
      else if (mode === "late") { js += up((YB - YW) * 0.52, t0_, 0.9) + `      tl.to("#${id}-sl", { boxShadow: "0 0 0 5px ${K.red}", duration: 0.3 }, ${r(t0_ + 0.9)});\n` + show(`#${id}-r1`, t0_ + 0.8, "x: -10", "x: 0"); if (t2 != null) { const t2_ = at(t2, k2); js += up(YB - YW, t2_) + node(t2_ + 1.0, col) + show(`#${id}-r2`, t2_ + 1.0, "x: -10", "x: 0"); snd.push(["click-soft", t2_ + 1.0, 0.25]); } }
      else if (mode === "none") { const t2_ = t2 != null ? at(t2, k2) : t0_ + 0.9; js += `      tl.to("#${id}-sl", { x: -150, opacity: 0, duration: 0.9, ease: "power2.in" }, ${r(t0_)});\n` + show(`#${id}-r1`, t0_ + 0.5, "x: -10", "x: 0") + `      tl.to("#${id}-nb", { borderColor: "${col}", duration: 0.3 }, ${r(t2_)});\n` + (lab2 ? show(`#${id}-r2`, t2_, "x: -10", "x: 0") : ""); }
      else { js += `      tl.to("#${id}-sl", { boxShadow: "0 0 0 5px ${K.red}", duration: 0.3 }, ${r(t0_)});\n` + `      tl.to("#${id}-nb", { borderColor: "${col}", duration: 0.3 }, ${r(t0_)});\n` + show(`#${id}-r1`, t0_ + 0.1, "x: -10", "x: 0"); if (mode === "cut") js += `      tl.to("#${id}-sl", { opacity: 0.3, duration: 0.4 }, ${r(t0_ + 0.2)});\n`; }
    }
    return { head: S.head || "வயர்லெஸ் தந்தி", note: S.note || "தந்தியின் வாசகம்: விசாரணைப் பதிவில் உள்ளபடி", html, js, snd };
  },

  // ── a chart of the ice region south of Newfoundland, drawn from the positions given in the messages. Longitudes west are negative.
  //    S = { head, note, items: [[kind, …], …] }
  //    band  lat, lonW, lonE, label, at, k          ice reported along a parallel
  //    pt    lat, lon, label, at, k, dx, dy         ice reported at a point
  //    box   latS, latN, lonW, lonE, label, at, k   ice reported over an area
  //    go    lat1, lon1, lat2, lon2, at, dur, k     the ship's track drawing itself, with the ship
  //    past  lat1, lon1, lat2, lon2                 track already sailed
  //    x     lat, lon, label, at, k, dx, dy         the collision
  //    ship  lat, lon, label, at, k, dx, dy, colour another ship
  //    link  lat1, lon1, lat2, lon2, label, at, k   a distance between two points
  chart(id, [S], T, a0) {
    const at = (t, k = 0) => (t == null ? a0 + 0.25 : r(T(...[].concat(t)) + k)); // t: a sentence of this line, or [sentence, lines further on]; k: seconds after it
    const W = 1552, H = 556, MX = 44, MY = 92, LON0 = S.lon0 ?? -51.9, SPAN = S.span ?? 5.4, s = W / SPAN, LATM = S.latm ?? 41.72, sy = s / cos(LATM * D), LATT = LATM + H / 2 / sy;
    const P = (lat, lon) => [f1((lon - LON0) * s), f1((LATT - lat) * sy)];
    let svg = `<defs><clipPath id="${id}-cc"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath></defs><rect x="0" y="0" width="${W}" height="${H}" fill="#0f2433"/><g clip-path="url(#${id}-cc)">`, html = "", js = "", snd = [], n = 0;
    for (let lo = Math.ceil(LON0); lo < LON0 + SPAN; lo++) { const [x] = P(LATM, lo); svg += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="rgba(143,208,230,0.22)" stroke-width="1"/>`; html += tx(`${id}-gx${lo}`, MX + x + 8, MY + 6, `${-lo}° W`, "rg-t", `font-size:22px;color:${K.dim}`); }
    for (let la2 = Math.ceil((LATT - H / sy) * 2); la2 / 2 < LATT; la2++) { const la = la2 / 2, [, y] = P(la, LON0); svg += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="rgba(143,208,230,0.22)" stroke-width="1"/>`; html += tx(`${id}-gy${la2}`, MX + 8, MY + y - 34, Number.isInteger(la) ? `${la}° N` : `${Math.floor(la)}°30' N`, "rg-t", `font-size:22px;color:${K.dim}`); }
    const lab = (key, x, y, s_, t, st = "") => { html += tx(`${id}-${key}`, MX + x, MY + y, s_, "rg-ml", "opacity:0;" + st); js += show(`#${id}-${key}`, t, "", "", 0.3); };
    const berg = (x, y, c) => `<path d="M${x - 11} ${y + 9}L${x - 3} ${y - 12}L${x + 3} ${y - 4}L${x + 7} ${y - 9}L${x + 12} ${y + 9}Z" fill="${c}" stroke="${K.deep}" stroke-width="1.5"/>`;
    for (const [kind, ...A] of S.items) {
      const k_ = `i${n++}`;
      if (kind === "band") { const [la, lw, le, s_, t, k = 0] = A, [x0, y] = P(la, lw), [x1] = P(la, le), t0_ = at(t, k); svg += `<g id="${id}-${k_}" opacity="0"><line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${K.turq}" stroke-width="22" stroke-linecap="round" opacity="0.3"/>${[0.1, 0.3, 0.5, 0.7, 0.9].map((f) => berg(x0 + (x1 - x0) * f, y, K.sand)).join("")}</g>`; js += show(`#${id}-${k_}`, t0_, "", "", 0.5); lab(k_ + "l", x0 + 10, y - 62, s_, t0_ + 0.2); }
      else if (kind === "pt") { const [la, lo, s_, t, k = 0, dx = 18, dy = -20] = A, [x, y] = P(la, lo), t0_ = at(t, k); svg += `<g id="${id}-${k_}" opacity="0"><circle cx="${x}" cy="${y}" r="22" fill="rgba(143,208,230,0.25)"/>${berg(x, y, K.sand)}</g>`; js += show(`#${id}-${k_}`, t0_, "", "", 0.4); lab(k_ + "l", x + dx, y + dy, s_, t0_ + 0.1); snd.push(["click-soft", t0_, 0.18]); }
      else if (kind === "box") { const [ls, ln, lw, le, s_, t, k = 0] = A, [x0, y0] = P(ln, lw), [x1, y1] = P(ls, le), t0_ = at(t, k); svg += `<rect id="${id}-${k_}" x="${x0}" y="${y0}" width="${f1(x1 - x0)}" height="${f1(y1 - y0)}" fill="rgba(255,122,102,0.16)" stroke="${K.red}" stroke-width="4" opacity="0"/>`; js += `      tl.fromTo("#${id}-${k_}", { opacity: 0, scale: 1.25, svgOrigin: "${f1((x0 + x1) / 2)} ${f1((y0 + y1) / 2)}" }, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }, ${t0_});\n`; lab(k_ + "l", x0 + 14, y1 + 8, s_, t0_ + 0.3, `color:${K.red};font-size:28px`); snd.push(["impact-bass-1", t0_ + 0.3, 0.1]); }
      else if (kind === "past") { const [la1, lo1, la2, lo2] = A, [x0, y0] = P(la1, lo1), [x1, y1] = P(la2, lo2); svg += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${K.gold}" stroke-width="4" opacity="0.5"/><circle cx="${x1}" cy="${y1}" r="9" fill="#ffffff" stroke="${K.deep}" stroke-width="2.5"/>`; }
      else if (kind === "go") { const [la1, lo1, la2, lo2, t, d = 3, k = 0] = A, [x0, y0] = P(la1, lo1), [x1, y1] = P(la2, lo2), t0_ = at(t, k), len = hypot(x1 - x0, y1 - y0); svg += `<line id="${id}-${k_}" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${K.gold}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${f1(len)}" stroke-dashoffset="${f1(len)}"/><g id="${id}-${k_}s" opacity="0"><circle cx="0" cy="0" r="9" fill="#ffffff" stroke="${K.deep}" stroke-width="2.5"/><circle cx="0" cy="0" r="16" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.6"/></g>`;
        js += `      tl.fromTo("#${id}-${k_}", { strokeDashoffset: ${f1(len)} }, { strokeDashoffset: 0, duration: ${r(d)}, ease: "none" }, ${t0_});\n      tl.set("#${id}-${k_}s", { x: ${x0}, y: ${y0} }, 0);\n      tl.to("#${id}-${k_}s", { opacity: 1, duration: 0.2 }, ${r(Math.max(0, t0_ - 0.2))});\n      tl.to("#${id}-${k_}s", { x: ${x1}, y: ${y1}, duration: ${r(d)}, ease: "none" }, ${t0_});\n`; }
      else if (kind === "x") { const [la, lo, s_, t, k = 0, dx = 22, dy = -22] = A, [x, y] = P(la, lo), t0_ = at(t, k); svg += `<g id="${id}-${k_}" opacity="0"><circle cx="${x}" cy="${y}" r="20" fill="none" stroke="${K.red}" stroke-width="3"/><path d="M${x - 12} ${y - 12}L${x + 12} ${y + 12}M${x + 12} ${y - 12}L${x - 12} ${y + 12}" stroke="${K.red}" stroke-width="6" stroke-linecap="round"/></g>`; js += `      tl.fromTo("#${id}-${k_}", { opacity: 0, scale: 2.4, svgOrigin: "${x} ${y}" }, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" }, ${t0_});\n`; lab(k_ + "l", x + dx, y + dy, s_, t0_ + 0.15, `color:${K.red}`); snd.push(["impact-bass-2", t0_, 0.14]); }
      else if (kind === "ship") { const [la, lo, s_, t, k = 0, dx = 20, dy = -20, c = K.turq] = A, [x, y] = P(la, lo), t0_ = at(t, k); svg += `<g id="${id}-${k_}" opacity="0"><circle cx="${x}" cy="${y}" r="8" fill="${COL(c)}" stroke="${K.deep}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="15" fill="none" stroke="${COL(c)}" stroke-width="2" opacity="0.7"/></g>`; js += show(`#${id}-${k_}`, t0_, "", "", 0.4); lab(k_ + "l", x + dx, y + dy, s_, t0_ + 0.1, `color:${COL(c)}`); }
      else if (kind === "link") { const [la1, lo1, la2, lo2, s_, t, k = 0] = A, [x0, y0] = P(la1, lo1), [x1, y1] = P(la2, lo2), t0_ = at(t, k); svg += `<line id="${id}-${k_}" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${K.sand}" stroke-width="3" stroke-dasharray="10 9" opacity="0"/>`; js += `      tl.fromTo("#${id}-${k_}", { opacity: 0 }, { opacity: 0.85, duration: 0.5 }, ${t0_});\n`; lab(k_ + "l", (x0 + x1) / 2 + 18, (y0 + y1) / 2 - 10, s_, t0_ + 0.2, "font-size:30px"); }
      else throw new Error("chart: no item kind " + kind);
    }
    svg += `</g><rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="rgba(227,184,102,0.55)" stroke-width="2"/>`;
    return { head: S.head || "பனி எங்க இருக்குன்னு தந்திகள் சொன்னது", note: S.note || "கடல் வரைபடம்: எங்கள் வரைவு · இடங்கள்: தந்திகளில் சொன்னபடி", html: `<svg class="rg-a" style="left:${MX}px;top:${MY}px;overflow:visible" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${svg}</svg>` + html, js, snd };
  },

  // ── the North Atlantic from real coastlines, with the voyage. S = { head, note, go: [[leg, at, dur, k], …], labs: [[place, at, k, dx, dy], …], x: [at, k, label] }
  //    legs: sc Southampton → Cherbourg · cq Cherbourg → Queenstown · qx Queenstown → the place of the collision · xn the rest of the way to New York (never sailed; dashed)
  atl(id, [S], T, a0) {
    const at = (t, k = 0) => (t == null ? a0 + 0.25 : r(T(...[].concat(t)) + k)); // t: a sentence of this line, or [sentence, lines further on]; k: seconds after it
    const o = stage(id, merc(-38, 92, 30, 1552, 556, id, 10), 44, 92);
    (S.labs || []).forEach(([p, t, k = 0, dx = 12, dy = -18], i) => { const [lo, la, name] = PLACES[p], t0_ = at(t, k); o.dot("d" + i, [lo, la], t0_, K.sand, 6); o.lab("l" + i, [lo, la], name, t0_ + 0.05, dx, dy); });
    (S.go || []).forEach(([leg, t, d = 2, k = 0], i) => { const P = LEGS[leg], t0_ = at(t, k); if (leg === "xn" || leg === "plan") o.dash("r" + i, P, t0_, K.dim, 3.5, "10 9", 0.9); else { o.draw("r" + i, P, t0_, d, K.gold, 5); o.fly("m" + i, P, t0_, d, Math.max(12, Math.min(40, P.length)), S.go[i + 1] && S.go[i + 1][0] !== "xn" && S.go[i + 1][0] !== "plan" ? at(S.go[i + 1][1], S.go[i + 1][3] || 0) : null); } });
    if (S.x) { const [t, k = 0, s_ = ""] = S.x, t0_ = at(t, k), [x, y] = o.xy(PLACES.wreck); o.ring("x", PLACES.wreck, t0_, 18, K.red); o.html += `<div id="${id}-X" class="rg-e" style="left:${x - 17}px;top:${y - 33}px;font-size:52px;line-height:1.25;color:${K.red};opacity:0">×</div>` + (s_ ? tx(`${id}-XL`, x - 130, y + 22, s_, "rg-ml", `opacity:0;color:${K.red}`) : ""); o.js += show(`#${id}-X`, t0_, "scale: 2", "scale: 1", 0.3, "back.out(2)") + (s_ ? show(`#${id}-XL`, t0_ + 0.2) : ""); o.snd.push(["impact-bass-1", t0_, 0.1]); }
    return { head: S.head || "", note: S.note || "எங்கள் வரைவு · கரைகள்: Natural Earth · பாதை தோராயம்", html: o.out(), js: o.js, snd: o.snd };
  },

  // ── the hull from the side: sixteen watertight compartments, the damage along the bow, the first five filling.
  //    args: [at damage, at water, at "four: floats", at "five: sinks"] (each a sentence number or [sentence, seconds])
  hull(id, [tD, tW, t4, t5], T) {
    const A = (t) => (Array.isArray(t) ? r(T(t[0]) + t[1]) : r(T(t)));
    const X0 = 120, X1 = 1500, YD = 300, YK = 470, YWL = 420, N = 16, cw = (X1 - 60 - X0 - 40) / N, bx = (i) => X1 - 60 - i * cw; // i-th bulkhead from the bow
    let svg = "", html = "", js = "";
    svg += `<rect x="0" y="${YWL}" width="1640" height="${668 - YWL}" fill="rgba(143,208,230,0.08)"/><line x1="0" y1="${YWL}" x2="1640" y2="${YWL}" stroke="${K.turq}" stroke-width="2" opacity="0.6"/>`;
    for (let i = 0; i < 5; i++) svg += `<rect id="${id}-w${i}" x="${f1(bx(i + 1))}" y="${YD + 40}" width="${f1(cw)}" height="${YK - YD - 40}" fill="${K.turq}" opacity="0"/>`;
    svg += `<path d="M${X0} ${YD}L${X1} ${YD}L${X1 - 60} ${YK}L${X0 + 40} ${YK}Z" fill="none" stroke="${K.sand}" stroke-width="4" stroke-linejoin="round"/>` +
      `<path d="M${X0} ${YD}L${X1} ${YD}L${X1 - 60} ${YK}L${X0 + 40} ${YK}Z" fill="rgba(5,11,18,0.35)"/>` +
      `<rect x="${X0 + 230}" y="${YD - 46}" width="900" height="46" fill="rgba(238,241,242,0.12)" stroke="${K.sand}" stroke-width="3"/>`;
    for (const fx_ of [420, 620, 820, 1020]) svg += `<path d="M${X0 + fx_ - 10} ${YD - 46}L${X0 + fx_ - 22} ${YD - 150}L${X0 + fx_ + 26} ${YD - 150}L${X0 + fx_ + 38} ${YD - 46}Z" fill="rgba(227,184,102,0.35)" stroke="${K.gold}" stroke-width="3"/>`;
    svg += `<line x1="${X0 + 150}" y1="${YD}" x2="${X0 + 130}" y2="${YD - 190}" stroke="${K.sand}" stroke-width="3"/><line x1="${X1 - 210}" y1="${YD}" x2="${X1 - 230}" y2="${YD - 190}" stroke="${K.sand}" stroke-width="3"/>`;
    for (let i = 1; i < N; i++) svg += `<line x1="${f1(bx(i))}" y1="${YD + 40}" x2="${f1(bx(i))}" y2="${YK}" stroke="${K.sand}" stroke-width="2" opacity="0.75"/>`;
    for (let i = 0; i < 5; i++) { html += tx(`${id}-n${i}`, Math.round(bx(i + 1) + cw / 2 - 12), YK + 12, String(i + 1), "rg-e", `font-size:40px;opacity:0;color:${i < 4 ? K.gold : K.red}`); js += show(`#${id}-n${i}`, A(tW) + i * 0.3, "", "", 0.3) + `      tl.fromTo("#${id}-w${i}", { opacity: 0, scaleY: 0, svgOrigin: "0 ${YK}" }, { opacity: 0.55, scaleY: 1, duration: 1.6, ease: "power1.out" }, ${r(A(tW) + i * 0.3)});\n`; }
    const dx0 = bx(5) - 30;
    svg += `<path id="${id}-dm" d="M${X1 - 36} ${YWL + 22}L${f1(dx0)} ${YWL + 22}" fill="none" stroke="${K.red}" stroke-width="7" stroke-dasharray="16 9" pathLength="10000" opacity="0"/>`;
    js += show(`#${id}-dm`, A(tD), "", "", 0.5);
    html += tx(`${id}-dl`, 340, 98, "சேதம்: சுமார் 90 மீ நீளம் · நீர்மட்டத்துக்குக் கீழே", "rg-b", `font-size:30px;color:${K.red};opacity:0`) + tx(`${id}-bow`, X1 - 96, YD - 60, "முன்பக்கம்", "rg-t", `font-size:24px;color:${K.dim}`) + tx(`${id}-wl`, 60, YWL + 6, "நீர்மட்டம்", "rg-t", `font-size:22px;color:${K.turq}`);
    js += show(`#${id}-dl`, A(tD) + 0.2, "y: 10", "y: 0");
    html += tx(`${id}-f4`, 120, 530, "முதல் 4 அறை நிறைந்தால்: மிதக்கும்", "rg-b", `font-size:36px;color:${K.gold};opacity:0`) + tx(`${id}-f5`, 120, 588, "5 அறை நிறைந்தால்: மிதக்காது", "rg-b", `font-size:36px;color:${K.red};opacity:0`);
    js += show(`#${id}-f4`, A(t4), "x: -12", "x: 0") + show(`#${id}-f5`, A(t5), "x: -12", "x: 0");
    return { head: "பக்கவாட்டுத் தோற்றம் · நீர் புகாத 16 அறைகள்", note: "எளிய வரைவு · அளவுகள் தோராயம்", html: `<svg class="rg-a" style="left:0;top:0" width="1640" height="668" viewBox="0 0 1640 668">${svg}</svg>` + html, js, snd: [["impact-bass-2", A(tD), 0.14], ["click-soft", A(t4), 0.2], ["impact-bass-1", A(t5), 0.14]] };
  },

  // ── the six messages side by side, then the mark each one earns. args: [head, note, at slips, [[slip 0–5, caption, at, k], …]]
  tally(id, [head, note, tS, marks], T) {
    const w = 236, gap = 27;
    let html = "", js = "", snd = [];
    SIX.forEach(([no, ship, time], i) => {
      const x = 44 + i * (w + gap);
      const y0 = marks.length ? 112 : 196, fsS = Math.min(32, Math.floor(208 / ([...ship].length * 0.8)));
      html += `<div id="${id}-s${i}" class="rg-a rg-paper" style="left:${x}px;top:${y0}px;width:${w}px;height:${marks.length ? 210 : 250}px;opacity:0"><div class="rg-pk" style="left:18px;top:6px;font:600 ${marks.length ? 64 : 84}px/1.3 'NK Oswald',sans-serif">${no}</div><div class="rg-pt" style="left:14px;top:${marks.length ? 98 : 128}px;font-size:${fsS}px;line-height:52px">${esc(ship)}</div><div class="rg-pf" style="left:18px;top:${marks.length ? 152 : 186}px;font-size:26px">${esc(time)}</div></div>`;
      js += show(`#${id}-s${i}`, Array.isArray(tS) ? r(T(tS[i][0]) + (tS[i][1] || 0)) : T(tS) + i * 0.12, "y: 16", "y: 0", 0.35);
    });
    for (const [i, cap, t, k = 0] of marks) {
      const x = 44 + i * (w + gap), kind = SIX[i][3], c = MARK[kind][0], t0_ = r(T(...[].concat(t)) + k);
      html += `<div id="${id}-m${i}" class="rg-a" style="left:${x + (w - 96) / 2}px;top:344px;width:96px;height:96px;opacity:0">${markSvg(kind, 96)}</div><div id="${id}-c${i}" class="rg-t" style="left:${x - 8}px;top:454px;width:${w + 16}px;text-align:center;white-space:normal;font-size:26px;line-height:1.45;color:${c};opacity:0">${esc(cap)}</div>`;
      js += show(`#${id}-m${i}`, t0_, "scale: 1.8", "scale: 1", 0.3, "back.out(2)") + show(`#${id}-c${i}`, t0_ + 0.15, "", "", 0.3) + `      tl.to("#${id}-s${i}", { boxShadow: "0 0 0 5px ${c}", duration: 0.3 }, ${t0_});\n`;
      snd.push(["click-soft", t0_, 0.22]);
    }
    return { head, note, html, js, snd };
  },

  // ── the night on one line. args: [head, note, [first minute label, total minutes], [[minute, time, text, at, k, colour, up], …], [from minute, to minute, text, at, k]?]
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

  // ── the clock turned back (opening). args: [[date, time, [h, m]], [date, time, [h, m]], at]
  back(id, [A_, B_, t, d = 1.3], T) {
    const t0_ = r(T(...[].concat(t)));
    const html = clockSvg(`${id}-ck`, 420, K.sand, "left:190px;top:150px") +
      `<div id="${id}-a" class="rg-a" style="left:730px;top:240px;width:860px"><div class="rg-b" style="position:static;font-size:46px;color:${K.dim}">${esc(A_[0])}</div><div class="rg-e" style="position:static;font-size:96px;white-space:nowrap">${esc(A_[1])}</div></div>` +
      `<div id="${id}-b" class="rg-a" style="left:730px;top:240px;width:860px;opacity:0"><div class="rg-b" style="position:static;font-size:46px;color:${K.dim}">${esc(B_[0])}</div><div class="rg-e" style="position:static;font-size:96px;white-space:nowrap">${esc(B_[1])}</div></div>` +
      tx(`${id}-n`, 734, 480, "கப்பல் நேரம்", "rg-t", `font-size:30px;color:${K.turq}`);
    const js = clockTurn(`${id}-ck`, A_[2], B_[2], t0_, d, "power2.inOut", -2) + hide(`#${id}-a`, t0_ + 0.15, 0.3) + show(`#${id}-b`, t0_ + d - 0.55, "y: 12", "y: 0", 0.35);
    return { head: "கடிகாரம்", note: "இந்தப் படத்தில் எல்லா நேரமும் கப்பல் நேரம்", html, js, snd: [["whoosh-short", t0_ + 0.2, 0.14], ["click-soft", t0_ + d, 0.3]] };
  },

  cards(id, [head, items, note = ""], T) {
    const N = items.length, gap = 26, w = Math.floor((1552 - (N - 1) * gap) / N);
    let html = "", js = "";
    const MXT = Math.max(...items.map(([a]) => [...a].length));
    items.forEach(([a, b, col, at, k = 0, boxAt], i) => {
      const x = 44 + i * (w + gap), c = COL(col), sub = boxAt != null, fs = MXT > 9 ? (N > 3 ? 38 : 52) : N > 3 ? 46 : 64;
      html += `<div id="${id}-c${i}" class="rg-a" style="left:${x}px;top:120px;width:${w}px;height:470px;box-sizing:border-box;border:2px solid ${c};border-top:14px solid ${c};background:rgba(7,15,24,0.55);opacity:0">` +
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
      html += box(`${id}-m`, 44, y, 1552, step - 8, `box-sizing:border-box;border:3px solid ${K.gold};background:rgba(227,184,102,0.1);opacity:0`) + tx(`${id}-mt`, 44, r(y0 + rows.length * step + 4), text, "rg-b", `width:1552px;text-align:center;font-size:36px;color:${K.gold};opacity:0`);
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
