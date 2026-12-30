// EP34 graphics, made for this film only. Nothing here is a picture: every plate is drawn in code.
// A script line asks for a plate with its fx field (script/fx_table.mjs):   { reg: [kind, ...args], regFrom: sentence, regUntil: sentence | [sentence, line offset], regLines: n }
//   sheet  lit, [[text, at, k, colour], …], note             the agreement as a sheet: preamble and eight articles, the ones in `lit` marked,
//                                                            the ones before them ticked as read; beside it, short lines of text
//   strait { view, pts, line, isle, sides, dist, zone, labs, items }   the Palk Strait from real coastlines (film/palk10.json: Natural Earth
//                                                            1:10m, public domain, by way of the npm package world-atlas), the six positions of
//                                                            Article 1 and the line through them; view "near" is the sea round position 4
//   line   head, note, [, total], events, gap                years on one line
//   cards  head, [[title, sub, colour, at, k, boxAt?], …], note     boxes side by side (used for "whose reading": the title names the party)
//   quote  head, [[text, at, k?, colour?], …], note         a quoted text, one line per sentence
//   list   head, [[text, at, k], …], note                   numbered points
//   bars   head, note, [[label, value, frac, colour, at, k], …], [row, at, text]?    rows with a bar; a line of text under them can follow
// Every plate sits between the film bars; the captions run on the dark strip under it.
// T(i, k = 0) = film time at which sentence i of line (this line + k) starts; fractions allowed. Coordinates are px inside the plate (1640 × 668).
// The map is ours: positions 1–6 are the co-ordinates printed in Article 1; the island is a mark at 9°23′N 79°31′E, not a survey.
// T(i, k = 0) = film time at which sentence i of line (this line + k) starts; fractions allowed. Coordinates are px inside the plate (1640 × 668).
import { readFileSync } from "node:fs";
import { r, esc } from "../kit/gen/lib.mjs";

export const K = { gold: "#d9a441", sand: "#f3ead6", dim: "rgba(243,234,214,0.62)", turq: "#9fc5b0", red: "#e2674f", sea: "#12303a", deep: "#06131a", land: "#566f5c" }; // lamp amber, paper, sea green and coral on deep sea blue
const COL = (c) => K[c] || c;

export const REG_CSS = `
    .rg-w { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 36%, #143540 0%, #0c222b 52%, ${K.deep} 86%); opacity: 0; overflow: hidden; }
    .rg-w.rg-dim { background: rgba(5,16,22,0.78); }
    .rg-s { position: absolute; left: 140px; top: 20px; width: 1640px; height: 668px; box-sizing: border-box; }
    .rg-fr { position: absolute; left: 0; top: 0; width: 1640px; height: 668px; box-sizing: border-box; border: 2px solid rgba(217,164,65,0.8); }
    .rg-fr2 { position: absolute; left: 8px; top: 8px; width: 1624px; height: 652px; box-sizing: border-box; border: 1px solid rgba(217,164,65,0.35); }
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
    `<circle cx="${cx}" cy="${cy}" r="${R + 7}" fill="rgba(159,197,176,0.10)"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#${uid}-og)"/>` +
    `<g clip-path="url(#${uid}-oc)"><path d="${grat}" fill="none" stroke="rgba(159,197,176,0.16)" stroke-width="1"/><path d="${land}" fill="${K.land}" stroke="rgba(243,234,214,0.55)" stroke-width="1" stroke-linejoin="round"/></g>` +
    `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(159,197,176,0.55)" stroke-width="2"/>`;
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
  const base = `<defs><clipPath id="${uid}-mc"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath></defs><rect x="0" y="0" width="${W}" height="${H}" fill="#17262a"/>` +
    `<g clip-path="url(#${uid}-mc)"><path d="${grat}" fill="none" stroke="rgba(159,197,176,0.13)" stroke-width="1"/><path d="${land}" fill="${K.land}" stroke="rgba(243,234,214,0.55)" stroke-width="1" stroke-linejoin="round"/></g>`;
  const path = (pts) => { let d = "", cur = []; for (const ll of pts) { const sp = p(ll); if (cur.length && abs(sp[0] - cur.at(-1)[0]) > W / 2) { d += dstr(cur); cur = []; } cur.push(sp); } return d + dstr(cur); };
  return { p, path, base, W, H, latT, s, kind: "flat", frame: `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="rgba(217,164,65,0.55)" stroke-width="2"/>` };
}

// Places [longitude, latitude, name]. Routes are great-circle legs between places: "the route this book tells", never a surveyed road.

// ── the strait. Positions are [longitude, latitude].
const PALK = JSON.parse(readFileSync(new URL("./palk10.json", import.meta.url), "utf8"));
const dm = (d, m) => d + m / 60;
/** Article 1 of the agreement of 26 and 28 June 1974: positions 1 to 6, as printed (latitude north, longitude east). */
export const POS = [[dm(80, 3), dm(10, 5)], [dm(79, 35), dm(9, 57)], [dm(79, 22.6), dm(9, 40.15)], [dm(79, 30.7), dm(9, 21.8)], [dm(79, 32), dm(9, 13)], [dm(79, 32), dm(9, 6)]];
export const ISLE = [dm(79, 31), dm(9, 23)]; // Kachchativu, to the minute
export const PLACES = {
  ram: [79.31, 9.288, "ராமேஸ்வரம்"], delft: [79.69, 9.515, "நெடுந்தீவு"], jaf: [80.01, 9.665, "யாழ்ப்பாணம்"], tal: [79.73, 9.1, "தலைமன்னார்"],
  kod: [79.86, 10.29, "கோடியக்கரை"], tn: [79.0, 9.95, "தமிழ்நாடு"], sl: [80.1, 9.2, "இலங்கை"], palk: [79.5, 9.84, "பாக் ஜலசந்தி"], pbay: [79.25, 9.62, "பாக் விரிகுடா"],
};
/** Nearest point of the line to a place, and the distance in nautical miles (measured on the sphere). */
export function nearest(pt) {
  let best = null;
  for (let i = 0; i + 1 < POS.length; i++) for (const q of gc(POS[i], POS[i + 1], 400)) { const d = km(pt, q) / 1.852; if (!best || d < best.nm) best = { nm: d, q, leg: i + 1 }; }
  return best;
}
/** Flat chart of a small sea: Mercator, centred on longitude lonC, s px per degree, bottom edge at latitude latB, W × H px. */
export function chart(lonC, s, latB, W, H, uid, gstep) {
  const pB = psi(latB), p = ([lo, la]) => [W / 2 + (lo - lonC) * s, H - (psi(la) - pB) * s];
  let land = "", grat = "";
  for (const ring of PALK) land += dstr(thin(ring.map(p), 0.6), true);
  for (let lo = Math.ceil((lonC - W / 2 / s) / gstep) * gstep; lo < lonC + W / 2 / s; lo += gstep) { const x = f1(p([lo, latB])[0]); grat += `M${x} 0L${x} ${H}`; }
  for (let la = Math.ceil(latB / gstep) * gstep; ; la += gstep) { const y = f1(p([lonC, la])[1]); if (y < 0) break; grat += `M0 ${y}L${W} ${y}`; }
  const base = `<defs><clipPath id="${uid}-mc"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath></defs><rect x="0" y="0" width="${W}" height="${H}" fill="#0e2b37"/>` +
    `<g clip-path="url(#${uid}-mc)"><path d="${grat}" fill="none" stroke="rgba(159,197,176,0.13)" stroke-width="1"/><path d="${land}" fill="${K.land}" stroke="rgba(243,234,214,0.6)" stroke-width="1.2" stroke-linejoin="round"/></g>`;
  const path = (pts) => dstr(pts.map(p));
  return { p, path, base, W, H, s, kind: "flat", frame: `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="rgba(217,164,65,0.55)" stroke-width="2"/>` };
}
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
  o.area = (k, pts, t, c, fill = "rgba(159,197,176,0.13)", stroke = "rgba(159,197,176,0.8)") => { const [x, y] = XY(c); o.svg += `<path id="${key(k)}" d="${M.path(pts)}Z" fill="${fill}" stroke="${stroke}" stroke-width="2" opacity="0"/>`; o.js += `      tl.fromTo("#${key(k)}", { opacity: 0, scale: 0.4, svgOrigin: "${f1(x)} ${f1(y)}" }, { opacity: 1, scale: 1, duration: 0.7, ease: "power2.out" }, ${r(t)});\n`; return "#" + key(k); };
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

// ── the sheet: the agreement of 26 and 28 June 1974 as one page, preamble and eight articles
export const ARTS = [["முன்னுரை", "நியாயமான, சமமான தீர்வு"], ["விதி 1", "எல்லைக் கோடு · ஆறு புள்ளி"], ["விதி 2", "வரைபடத்தில் கோடு"], ["விதி 3", "கடலில் குறிக்கும் முறை"],
  ["விதி 4", "இறையாண்மை · அவரவர் பக்கம்"], ["விதி 5", "மீனவர், யாத்ரீகர் வருகை"], ["விதி 6", "கலங்களின் பாரம்பரிய உரிமை"], ["விதி 7", "கோட்டுக்குக் குறுக்கே கனிமம்"], ["விதி 8", "உறுதிப்படுத்தல் · அமல்"]];
export const SHEET_CSS = `
    .sh-p { position: absolute; background: linear-gradient(175deg, #f1ebdc 0%, #e2dac4 100%); box-shadow: 0 16px 54px rgba(0,0,0,0.65); box-sizing: border-box; opacity: 0; }
    .sh-t { position: absolute; left: 0; width: 100%; text-align: center; font: 700 30px/1.4 "NK Serif Tamil", serif; color: #1b2530; white-space: nowrap; }
    .sh-d { position: absolute; left: 0; width: 100%; text-align: center; font: 500 20px/1.4 "NK Sans Tamil", sans-serif; color: #56616c; white-space: nowrap; }
    .sh-l { position: absolute; left: 6%; width: 88%; height: 2px; background: #1b2530; opacity: 0.55; }
    .sh-r { position: absolute; left: 0; width: 100%; opacity: 0; }
    .sh-h { position: absolute; left: 2.5%; top: 3px; width: 95%; bottom: 3px; background: rgba(226,103,79,0.2); border-left: 9px solid #c8452d; box-sizing: border-box; opacity: 0; transform-origin: 0% 50%; }
    .sh-m { position: absolute; box-sizing: border-box; border: 2px solid #1b2530; }
    .sh-k { position: absolute; font: 700 26px/1.4 "NK Sans Tamil", sans-serif; color: #1b2530; white-space: nowrap; }
    .sh-s { position: absolute; font: 500 24px/1.4 "NK Sans Tamil", sans-serif; color: #3d4852; white-space: nowrap; }
    .sh-out { position: absolute; left: 0; width: 100%; text-align: center; font: 700 26px/1.4 "NK Sans Tamil", sans-serif; color: #c8452d; white-space: nowrap; opacity: 0; }`;
/** The sheet at (x, y), w wide, rows of rh px. lit = articles being read (0 = preamble); the rows before them are ticked as read. out = a line under the rows. */
export function sheetHtml(id, { x, y, w, rh = 56, lit = [], read = lit.length ? Math.min(...lit) : 0, out = "" }) {
  const sc = rh / 56, hh = round(86 * sc), H = hh + rh * ARTS.length + round(out ? 58 * sc : 18 * sc), f = (n) => round(n * sc);
  let html = `<div id="${id}" class="sh-p" style="left:${x}px;top:${y}px;width:${w}px;height:${H}px"><div class="sh-t" style="top:${f(8)}px;font-size:${f(30)}px">இந்தியா – இலங்கை ஒப்பந்தம்</div><div class="sh-d" style="top:${f(48)}px;font-size:${f(20)}px">26, 28 ஜூன் 1974 · வரலாற்று நீர்ப்பரப்பில் எல்லை</div><div class="sh-l" style="top:${hh - 4}px"></div>`;
  ARTS.forEach(([k, s], i) => {
    const on = lit.includes(i), done = i < read && !on, m = f(18);
    html += `<div id="${id}-r${i}" class="sh-r" style="top:${hh + i * rh}px;height:${rh}px">${on ? `<div id="${id}-h${i}" class="sh-h"></div>` : ""}` +
      `<div class="sh-m" style="left:${f(34)}px;top:${round((rh - m) / 2)}px;width:${m}px;height:${m}px;${on ? "background:#c8452d;border-color:#c8452d" : done ? "background:#1b2530" : "opacity:0.45"}"></div>` +
      `<div class="sh-k" style="left:${f(70)}px;top:${round((rh - f(37)) / 2)}px;font-size:${f(26)}px;${on || done ? "" : "opacity:0.55"}">${esc(k)}</div><div class="sh-s" style="left:${f(250)}px;top:${round((rh - f(34)) / 2)}px;font-size:${f(24)}px;${on ? "color:#1b2530;font-weight:700" : done ? "" : "opacity:0.55"}">${esc(s)}</div></div>`;
  });
  if (out) html += `<div id="${id}-o" class="sh-out" style="top:${hh + rh * ARTS.length + f(6)}px;font-size:${f(26)}px">${esc(out)}</div>`;
  return { html: html + "</div>", H, sel: "#" + id, row: (i) => `#${id}-r${i}`, hi: (i) => `#${id}-h${i}`, out: out ? `#${id}-o` : null };
}
/** Timeline code: the sheet arrives, its rows follow from the top, then the lit rows are marked (tl = time of the mark). */
export function sheetJs(S, lit, t0, tl = t0 + 1.0) {
  let js = `      tl.fromTo(${q(S.sel)}, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, ${r(t0)});\n`;
  ARTS.forEach((_, i) => { js += show(S.row(i), t0 + 0.25 + i * 0.05, "", "", 0.25); });
  for (const i of lit) js += `      tl.fromTo(${q(S.hi(i))}, { opacity: 0, scaleX: 0 }, { opacity: 1, scaleX: 1, duration: 0.45, ease: "power2.out" }, ${r(tl)});\n`;
  if (S.out) js += show(S.out, tl, "", "", 0.4);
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
  // ── the agreement as a sheet. args: [lit articles, [[text, at, k, colour], …], note, mark time (sentence)?, line under the rows?]
  sheet(id, [lit, items = [], note = "", markAt, out = ""], T, a0) {
    const S = sheetHtml(id + "-sh", { x: 60, y: 98, w: 660, rh: 50, lit, out });
    const P = panel(id, items, T, 780, 816, 100, 650);
    return { head: "ஒப்பந்தம் · 1974", note, html: S.html + P.html, js: sheetJs(S, lit, a0 + 0.1, markAt != null ? T(markAt) : a0 + 0.9) + P.js, snd: [["click-soft", markAt != null ? T(markAt) : a0 + 0.9, 0.25], ...P.snd] };
  },

  // ── the strait. S = { view: "wide" | "near", head, note, pts: [at, s], line: [at, s, seconds], isle: [at, s], sides: [at, s], dist: [at, s], zone: [at, s, text],
  //    labs: [[place, at, s, dx, dy]], items: [[text, at, k, colour]] }; a time is (sentence | [sentence, lines further on]) plus seconds
  strait(id, [S], T, a0) {
    const at = (t, k = 0) => (t == null ? r(a0 + 0.3 + k) : r(T(...[].concat(t)) + k));
    const near = S.view === "near", o = stage(id, near ? chart(79.535, 2800, 9.288, 860, 556, id, 0.05) : chart(79.6, 445, 8.96, 860, 556, id, 0.5), 44, 92);
    (S.labs || []).forEach(([p, t, k = 0, dx = 12, dy = -18], i) => { const [lo, la, nm] = PLACES[p], land = p === "tn" || p === "sl", water = p === "palk" || p === "pbay"; if (!land && !water) o.dot("d" + i, [lo, la], at(t, k), K.sand, 5); o.lab("l" + i, [lo, la], nm, at(t, k) + 0.05, land || water ? 0 : dx, land || water ? 0 : dy, land ? "font-size:30px;font-weight:700;letter-spacing:1px" : water ? `font-size:21px;color:${K.turq};font-weight:500` : ""); });
    if (S.zone) { const [t, k = 0, text] = S.zone, c = [79.9, 9.52]; o.area("z", circle(c, 30), at(t, k), c, "rgba(226,103,79,0.2)", "rgba(226,103,79,0.9)"); if (text) o.lab("zt", c, text, at(t, k) + 0.3, -150, 62, `color:${K.red};font-size:24px`); }
    if (S.line) { const [t, k = 0, d = 2.5] = S.line; o.draw("ln", legs(POS, 30), at(t, k), d, K.gold, near ? 6 : 5); o.snd.push(["whoosh-short", at(t, k), 0.12]); }
    if (S.pts) { const [t, k = 0, gap = 0.22] = S.pts; POS.forEach((p, i) => { const [x, y] = o.M.p(p); if (x < 0 || x > o.M.W || y < 0 || y > o.M.H) return; const t_ = at(t, k) + i * gap; o.dot("p" + i, p, t_, K.gold, near ? 9 : 7); o.lab("n" + i, p, String(i + 1), t_, near ? -44 : i === 0 ? 12 : -30, near ? -8 : -22, `font: 600 ${near ? 34 : 28}px/1.2 "NK Oswald", sans-serif;color:${K.gold}`); }); }
    if (S.isle) {
      const [t, k = 0] = S.isle, t_ = at(t, k);
      if (near) { const [x, y] = o.M.p(ISLE), ry = (0.8 / 111.2) * o.M.s, rx = ry * 0.34; o.svg += `<ellipse id="${id}-is" cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" transform="rotate(18 ${f1(x)} ${f1(y)})" fill="#d8c79a" stroke="${K.sand}" stroke-width="1.5" opacity="0"/>`; o.js += show(`#${id}-is`, t_, "", "", 0.4); o.ring("ir", ISLE, t_ + 0.1, 44, K.red); o.lab("il", ISLE, "கச்சத்தீவு", t_ + 0.15, 56, -22, `font-size:32px;font-weight:700;color:${K.sand}`); }
      else { o.dot("is", ISLE, t_, "#f0dfae", 5); o.ring("ir", ISLE, t_ + 0.1, 17, K.red); o.lab("il", ISLE, "கச்சத்தீவு", t_ + 0.15, 22, -20, `font-size:27px;font-weight:700;color:${K.sand}`); }
      o.snd.push(["click-soft", t_, 0.25]);
    }
    if (S.sides) { const [t, k = 0] = S.sides, t_ = at(t, k), mid = near ? [79.5, 9.44] : [79.52, 9.78]; o.lab("sw", mid, "← இந்தியா பக்கம்", t_, near ? -318 : -250, 0, `font-size:24px;color:${K.turq}`); o.lab("se", mid, "இலங்கை பக்கம் →", t_ + 0.2, near ? 110 : 60, 0, `font-size:${near ? 28 : 24}px;color:${K.turq}`); }
    if (S.dist) { const [t, k = 0] = S.dist, nq = nearest(ISLE), t_ = at(t, k); o.dash("ds", [ISLE, nq.q], t_, K.sand, 3, "6 6", 1); o.lab("dl", ISLE, "கோட்டுக்கு சுமார் 1 கடல் மைல்", t_ + 0.2, 56, 26, `font-size:23px;font-weight:500;color:${K.sand}`); }
    const P = panel(id, S.items || [], T, 936, 664, 100, 650);
    return { head: S.head || "", note: S.note || "எங்கள் வரைவு · கரைகள்: Natural Earth", html: o.out() + P.html, js: o.js + P.js, snd: [...o.snd, ...P.snd] };
  },

  // ── years on one line. args: [head, note, [, total years], [[year, label, text, at, k, colour, up], …], [from year, to year, text, at, k]?]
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
      const x = 44 + i * (w + gap), c = COL(col), sub = boxAt != null, fs = Math.min(MXT > 9 ? (N > 3 ? 38 : 52) : N > 3 ? 46 : 64, Math.floor((w - 36) / (0.72 * MXT)));
      html += `<div id="${id}-c${i}" class="rg-a" style="left:${x}px;top:120px;width:${w}px;height:470px;box-sizing:border-box;border:2px solid ${c};border-top:14px solid ${c};background:rgba(6,19,26,0.6);opacity:0">` +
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
      html += box(`${id}-m`, 44, y, 1552, step - 8, `box-sizing:border-box;border:3px solid ${K.gold};background:rgba(217,164,65,0.1);opacity:0`) + tx(`${id}-mt`, 44, r(y0 + rows.length * step + 4), text, "rg-b", `width:1552px;text-align:center;font-size:36px;color:${K.gold};opacity:0`);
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
