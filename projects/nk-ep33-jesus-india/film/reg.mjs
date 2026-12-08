// EP33 graphics, made for this film only. Nothing here is a picture: every plate is drawn in code.
// A script line asks for a plate with its fx field (script/fx_table.mjs):   { reg: [kind, ...args], regFrom: sentence, regUntil: sentence | [sentence, line offset], regLines: n }
//   shelf  n, [[book, at, k], …], [caption, at, k]?          the shelf with its first n books; the named books arrive at their sentence
//   book   book, [[answer, at, k, colour], …]                the title page of a book and the film's three questions to it
//   qa     head, [[question, answer, atQ, atA], …], note     questions and answers (the lama's statement of 1895)
//   chain  head, nodes, links, note                          who rests on whom: boxes and arrows
//   name   head, [[language, form, at, k, colour], …], note  a name travelling through languages
//   dots   at one dot, at two dots                           the Arabic letter shape with one dot and with two (a drawing, not type)
//   trail  head, [left, right], [[when, left, right, at, k], …], note    two stories side by side, century by century
//   map    { go, dash, labs }                                the lands from the Mediterranean to India from real coastlines (film/land50.json:
//                                                            Natural Earth 1:50m, public domain); a route is always "the route this book tells"
//   line   head, note, [, total], events, gap                years on one line
//   cards  head, [[title, sub, colour, at, k, boxAt?], …], note     boxes side by side
//   quote  head, [[text, at], …], note                      a quoted text, one line per sentence
//   list   head, [[text, at, k], …], note                   numbered points
//   bars   head, note, [[label, value, frac, colour, at, k], …], [row, at, text]?    rows with a bar; a line of text under them can follow
// Every plate sits between the film bars; the captions run on the dark strip under it.
// T(i, k = 0) = film time at which sentence i of line (this line + k) starts; fractions allowed. Coordinates are px inside the plate (1640 × 668).
import { readFileSync } from "node:fs";
import { r, esc } from "../kit/gen/lib.mjs";

export const K = { gold: "#d9a441", sand: "#f3ead6", dim: "rgba(243,234,214,0.62)", turq: "#9fc5b0", red: "#e2674f", sea: "#2b1f16", deep: "#120c08", land: "#5b4a36" }; // ochre, parchment, verdigris, vermilion on walnut
const COL = (c) => K[c] || c;

export const REG_CSS = `
    .rg-w { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 36%, #2b1f16 0%, #1c140e 52%, ${K.deep} 86%); opacity: 0; overflow: hidden; }
    .rg-w.rg-dim { background: rgba(14,9,6,0.76); }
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
export const PLACES = {
  jer: [35.2, 31.8, "எருசலேம்"], alx: [29.9, 31.2, "அலெக்சாண்ட்ரியா"], rome: [12.5, 41.9, "ரோம்"], ber: [35.5, 23.9, "பெரனிகே"],
  muz: [76.2, 10.2, "முசிறி"], ari: [79.8, 11.9, "அரிக்கமேடு"], myl: [80.27, 13.03, "மயிலாப்பூர்"], kol: [76.6, 8.9, "கொல்லம்"],
  sind: [68.4, 25.4, "சிந்து"], pun: [74.3, 31.5, "பஞ்சாப்"], raj: [73.0, 26.3, "ராஜபுதனம்"], puri: [85.8, 19.8, "ஜகந்நாதர்"],
  rgr: [85.4, 25.0, "ராஜகிருகம்"], ben: [83.0, 25.3, "காசி"], nep: [83.3, 27.6, "நேபாளம்"], per: [52.0, 32.5, "பாரசீகம்"],
  nis: [41.2, 37.07, "நிசிபிஸ்"], kab: [69.2, 34.5, "ஆப்கானிஸ்தான்"], sri: [74.8, 34.1, "ஸ்ரீநகர்"], hem: [77.7, 33.9, "ஹெமிஸ்"],
  lhasa: [91.1, 29.65, "லாசா"], tax: [72.8, 33.7, "தக்ஷசீலம்"], edes: [38.8, 37.15, "எடெசா"], lanka: [80.7, 7.9, "இலங்கை"],
};
const ll = (k) => [PLACES[k][0], PLACES[k][1]];
const via = (...ks) => legs(ks.map((k) => (typeof k === "string" ? ll(k) : k)), 16);
export const LEGS = {
  issa: via("jer", [48, 31.5], "sind", "pun", "raj", "puri", "rgr", "ben"),   // Notovitch's Life of Issa, the way out (IV 12 – V 5)
  issan: via("ben", "nep"),                                                   // to the Nepalese hills (VI 1–2)
  issab: via("nep", "raj", "per", "jer"),                                     // and the way back (VI 5 – IX 1)
  ahmad: via("jer", "nis", "per", "kab", "sri"),                              // Ghulam Ahmad's book: after the cross, by Nisibis, Persia, Afghanistan to Kashmir
  sea: via("alx", "ber", [38.6, 19.0], [42.4, 13.6], [43.5, 12.4], [45.6, 12.0], [51.9, 12.9], "muz"),  // the monsoon trade: Egypt, the Red Sea, the open sea to Malabar
  thomas: via("muz", [77.6, 10.9], "myl"),                                    // the Thomas tradition: from the Malabar coast to Mylapore
  dw1: via("puri", "ben"), dw2: via("ben", "nep"), dw3: via("nep", "lhasa"), dw4: via("lhasa", "hem"), dw5: via("hem", "per"),  // Dowling's Aquarian Gospel: Orissa, Benares, Nepal, Lhasa, Leh, then Persia
};
const PLANE = `<svg width="40" height="40" viewBox="-20 -20 40 40"><circle cx="0" cy="0" r="9" fill="#ffffff" stroke="#1c140e" stroke-width="2.5"/><circle cx="0" cy="0" r="15" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.6"/></svg>`;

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

// ── the shelf: the six books that tell the journey, in the order of printing
export const BOOKS = [
  { y: "1894", who: "நோட்டோவிச்", ta: "இயேசு கிறிஸ்துவின் அறியப்படாத வாழ்க்கை", la: "La vie inconnue de Jésus-Christ", by: "Nicolas Notovitch", at: "பாரிஸ் · 1894", col: "#7a2e2a", h: 290, w: 96 },
  { y: "1908", who: "குலாம் அஹ்மத்", ta: "இந்தியாவில் மசீஹ்", la: "Masih Hindustan Mein", by: "Mirza Ghulam Ahmad", at: "காதியான், பஞ்சாப் · எழுதியது 1899 · அச்சு 1908", col: "#2f4a3a", h: 300, w: 92 },
  { y: "1908", who: "டவ்லிங்", ta: "இயேசு கிறிஸ்துவின் கும்ப யுக சுவிசேஷம்", la: "The Aquarian Gospel of Jesus the Christ", by: "Levi H. Dowling", at: "அமெரிக்கா · 1908", col: "#2d3f5c", h: 304, w: 104 },
  { y: "1929", who: "அபேதானந்தர்", ta: "காஷ்மீரிலும் திபெத்திலும்", la: "Kashmir O Tibbate", by: "Swami Abhedananda", at: "வங்காள மொழி · 1929", col: "#8a5a22", h: 288, w: 88 },
  { y: "1929", who: "ரோரிக்", ta: "பயண நூல்கள்", la: "Altai-Himalaya", by: "Nicholas Roerich", at: "1929", col: "#4d4a57", h: 276, w: 92 },
  { y: "1983", who: "கெர்ஸ்டன்", ta: "இயேசு இந்தியாவில் வாழ்ந்தார்", la: "Jesus lebte in Indien", by: "Holger Kersten", at: "ஜெர்மனி · 1983", col: "#5d2f44", h: 294, w: 100 },
];
export const SHELF_CSS = `
    .rg-bd { position: absolute; background: linear-gradient(180deg, #8a6238 0%, #5e3f22 55%, #3d2814 100%); box-shadow: 0 10px 26px rgba(0,0,0,0.7); border-radius: 2px; transform-origin: 0% 50%; }
    .rg-bk { position: absolute; box-sizing: border-box; border-radius: 4px 4px 0 0; box-shadow: 5px 0 12px rgba(0,0,0,0.55); overflow: hidden; opacity: 0; }
    .rg-by { position: absolute; left: 0; width: 100%; text-align: center; font: 600 30px/1.3 "NK Oswald", sans-serif; color: #e9c37a; white-space: nowrap; }
    .rg-bl { position: absolute; left: 14%; width: 72%; height: 2px; background: #e9c37a; opacity: 0.7; }
    .rg-bn { position: absolute; left: 0; width: 100%; display: flex; align-items: center; writing-mode: vertical-rl; text-orientation: sideways; font: 600 24px/1.3 "NK Sans Tamil", sans-serif; color: #f3ead6; white-space: nowrap; }`;
/** The shelf at (x, y = top of the board), W wide, with the first n books at scale sc. Returns the html, the selector of each book and of the board. */
export function shelfHtml(id, { x, y, W, n, sc = 1 }) {
  let html = `<div id="${id}-bd" class="rg-bd" style="left:${x}px;top:${y}px;width:${W}px;height:${round(18 * sc)}px"></div>`, bx = x + round(40 * sc);
  const xs = [];
  for (let i = 0; i < n; i++) {
    const b = BOOKS[i], w = round(b.w * sc), h = round(b.h * sc);
    html += `<div id="${id}-b${i}" class="rg-bk" style="left:${bx}px;top:${y - h}px;width:${w}px;height:${h}px;background:linear-gradient(90deg, rgba(0,0,0,0.38) 0%, rgba(255,255,255,0.1) 16%, rgba(0,0,0,0) 42%, rgba(0,0,0,0.32) 100%), ${b.col}">` +
      `<div class="rg-by" style="top:${round(10 * sc)}px;font-size:${round(30 * sc)}px">${b.y}</div><div class="rg-bl" style="top:${round(54 * sc)}px"></div>` +
      `<div class="rg-bn" style="top:${round(66 * sc)}px;height:${h - round(78 * sc)}px;font-size:${round(Math.min(24, (b.h - 84) / ([...b.who].length * 0.66)) * sc)}px">${esc(b.who)}</div><div class="rg-bl" style="top:${h - round(12 * sc)}px"></div></div>`;
    xs.push(bx); bx += w + round(12 * sc);
  }
  return { html, xs, end: bx, book: (i) => `#${id}-b${i}`, board: `#${id}-bd` };
}
/** Timeline code: the board grows, the books before `first` stand there, the books from `first` drop in at their times (ts[i - first]). */
export function shelfJs(S, n, first, t0, ts = []) {
  let js = `      tl.fromTo(${q(S.board)}, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power2.out" }, ${r(t0)});\n`;
  for (let i = 0; i < n; i++) js += i < first ? show(S.book(i), t0 + 0.3 + i * 0.07, "", "", 0.3) : `      tl.fromTo(${q(S.book(i))}, { opacity: 0, y: -90 }, { opacity: 1, y: 0, duration: 0.55, ease: "bounce.out" }, ${r(ts[i - first] ?? t0 + 1.1 + (i - first) * 0.35)});\n`;
  return js;
}

const B = {
  // ── the shelf. args: [n, [[book, at, k], …] (books that arrive now; the others stand there already), [caption, at, k]?]
  shelf(id, [n, news = [], cap], T, a0) {
    const S = shelfHtml(id + "-sh", { x: 110, y: 540, W: 1420, n, sc: 1.4 }), first = news.length ? Math.min(...news.map(([b]) => b)) : n;
    let html = S.html + tx(`${id}-lb`, 110, 568, "இயேசுவின் இந்தியப் பயணத்தைச் சொல்லும் நூல்கள் · அச்சான வரிசையில்", "rg-t", `font-size:25px;color:${K.sand};opacity:0.6`);
    let js = shelfJs(S, n, first, a0 + 0.1, news.map(([, at, k = 0]) => T(at, k)));
    if (n === 0) { html += tx(`${id}-em`, 110, 330, "இன்னும் ஒரு நூலும் இல்லை", "rg-b", `width:1420px;text-align:center;font-size:44px;color:${K.dim};opacity:0`); js += show(`#${id}-em`, a0 + 0.8); }
    if (cap) { const [s_, at, k = 0] = cap; html += tx(`${id}-cp`, 110, 604, s_, "rg-b", `width:1420px;text-align:right;font-size:36px;color:${K.gold};opacity:0`); js += show(`#${id}-cp`, T(at, k), "y: 10", "y: 0"); }
    return { head: "அலமாரி", note: n ? `${n} நூல் · ${BOOKS[0].y}–${BOOKS[n - 1].y}` : "", html, js, snd: news.map(([, at, k = 0]) => ["click-soft", T(at, k) + 0.3, 0.3]) };
  },

  // ── a book: its title page on paper, and the three questions the film asks every book. args: [book index, [[answer, at, k, colour], …]]
  book(id, [bi, rows], T, a0) {
    const b = BOOKS[bi], QS = ["எழுதியவர் பார்த்ததாகச் சொல்வது", "அவரைத் தவிர பார்த்தவர்", "அதற்கு முன் எழுத்தில்"];
    const INK = "#2a2118", PW = 470;
    let html = `<div id="${id}-pg" class="rg-a rg-paper" style="left:${rows.length ? 56 : 585}px;top:100px;width:${PW}px;height:548px;box-sizing:border-box;opacity:0;border-top:14px solid ${b.col};display:flex;flex-direction:column;align-items:center;padding:18px 30px 22px;text-align:center;color:${INK}">` +
      `<div style="font:500 23px/1.4 'NK Sans Tamil',sans-serif;opacity:0.7">நூல் ${bi + 1} / 6</div>` +
      `<div style="margin-top:26px;font:600 33px/1.3 'NK Oswald',sans-serif">${esc(b.la)}</div>` +
      `<div style="margin:20px 0 16px;width:120px;height:2px;background:${INK};opacity:0.6"></div>` +
      `<div style="font:700 ${[...b.ta].length > 30 ? 29 : 33}px/1.5 'NK Serif Tamil',serif">${esc(b.ta)}</div>` +
      `<div style="flex:1"></div>` +
      `<div style="font:500 27px/1.4 'NK Oswald',sans-serif">${esc(b.by)}</div>` +
      `<div style="margin-top:6px;font:500 22px/1.4 'NK Sans Tamil',sans-serif;opacity:0.75">${esc(b.at)}</div></div>`;
    let js = show(`#${id}-pg`, a0 + 0.1, "x: -30, rotation: -3", "x: 0, rotation: -1.2", 0.5);
    rows.forEach(([ans, at, k = 0, col = "sand"], i) => {
      const y = 108 + i * 182, t = T(at, k);
      html += tx(`${id}-q${i}`, 566, y, `${i + 1} · ${QS[i]}`, "rg-t", `font-size:27px;color:${K.turq};opacity:0`) + box(`${id}-r${i}`, 566, y + 44, 1010, 1, `background:${K.gold};opacity:0.4`) +
        tx(`${id}-a${i}`, 566, y + 54, ans, "rg-b", `width:1010px;white-space:normal;font-size:${[...ans].length > 44 ? 34 : 38}px;line-height:1.4;color:${COL(col)};opacity:0`);
      js += show(`#${id}-q${i}`, a0 + 0.4 + i * 0.12, "", "", 0.3) + show(`#${id}-a${i}`, t, "x: -14", "x: 0");
    });
    return { head: b.who + " · " + b.y, note: "தலைப்புப் பக்கம்: எங்கள் வரைவு", html, js, snd: rows.map(([, at, k = 0]) => ["click-soft", T(at, k), 0.2]) };
  },

  // ── questions and answers. args: [head, [[question, answer, at question, at answer], …], note]
  qa(id, [head, P, note = "தமிழாக்கம்"], T) {
    const step = Math.min(250, 546 / P.length), y0 = 96 + (556 - step * P.length) / 2;
    let html = "", js = "";
    P.forEach(([qs, an, atQ, atA, k = 0], i) => {
      const y = r(y0 + i * step), fs = [...an].length > 60 ? 34 : 38;
      html += tx(`${id}-q${i}`, 90, y, "கேள்வி · " + qs, "rg-t", `font-size:29px;color:${K.turq};opacity:0`) + box(`${id}-b${i}`, 90, y + 54, 8, step - 76, `background:${K.gold};transform-origin:50% 0%;opacity:0`) +
        tx(`${id}-a${i}`, 124, y + 46, an, "rg-b", `width:1440px;white-space:normal;font-size:${fs}px;line-height:1.4;opacity:0`);
      js += show(`#${id}-q${i}`, T(atQ, k) - 0.05, "x: -12", "x: 0", 0.35) + show(`#${id}-b${i}`, T(atA, k) - 0.1, "scaleY: 0", "scaleY: 1", 0.4) + show(`#${id}-a${i}`, T(atA, k), "x: -14", "x: 0", 0.45);
    });
    return { head, note, html, js, snd: P.map(([, , , atA, k = 0]) => ["click-soft", T(atA, k), 0.2]) };
  },

  // ── who rests on whom. args: [head, [[key, x, y, w, big, small, colour, at, k], …], [[from, to, at, k, colour, dashed], …], note]
  chain(id, [head, nodes, links, note = ""], T) {
    const H = 132, N = Object.fromEntries(nodes.map((n) => [n[0], n]));
    const edge = ([, x, y, w], dx, dy) => { const cx = x + w / 2, cy = y + H / 2, sx = dx ? (w / 2 + 6) / abs(dx) : 1e9, sy = dy ? (H / 2 + 6) / abs(dy) : 1e9, f = Math.min(sx, sy); return [cx + dx * f, cy + dy * f]; };
    let svg = "", html = "", js = "";
    links.forEach(([a, b, at, k = 0, col = "gold", dashed], i) => {
      const A = N[a], Bn = N[b], dx = Bn[1] + Bn[3] / 2 - (A[1] + A[3] / 2), dy = Bn[2] - A[2], [x0, y0] = edge(A, dx, dy), [x1, y1] = edge(Bn, -dx, -dy), c = COL(col), an = atan2(y1 - y0, x1 - x0);
      svg += `<g id="${id}-l${i}" opacity="0"><line x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x1)}" y2="${f1(y1)}" stroke="${c}" stroke-width="3.5"${dashed ? ' stroke-dasharray="9 8"' : ""}/><path d="M${f1(x1)} ${f1(y1)}L${f1(x1 - 18 * cos(an - 0.42))} ${f1(y1 - 18 * sin(an - 0.42))}L${f1(x1 - 18 * cos(an + 0.42))} ${f1(y1 - 18 * sin(an + 0.42))}Z" fill="${c}"/></g>`;
      js += show(`#${id}-l${i}`, T(at, k), "", "", 0.4);
    });
    nodes.forEach(([key, x, y, w, big, small, col = "sand", at, k = 0]) => {
      const c = COL(col);
      html += `<div id="${id}-n${key}" class="rg-a" style="left:${x}px;top:${y}px;width:${w}px;height:${H}px;box-sizing:border-box;border:2px solid ${c};border-left:10px solid ${c};background:rgba(22,15,10,0.8);opacity:0">` +
        `<div class="rg-b" style="left:20px;top:10px;font-size:${[...big].length > 14 ? 34 : 40}px;color:${c}">${esc(big)}</div><div class="rg-t" style="left:20px;top:74px;font-size:27px;color:${K.sand};opacity:0.75">${esc(small)}</div></div>`;
      js += show(`#${id}-n${key}`, T(at, k) - 0.05, "y: 14", "y: 0", 0.4);
    });
    return { head, note, html: `<svg class="rg-a" style="left:0;top:0;overflow:visible" width="1640" height="668" viewBox="0 0 1640 668">${svg}</svg>` + html, js, snd: nodes.map(([, , , , , , , at, k = 0]) => ["click-soft", T(at, k), 0.18]) };
  },

  // ── a name travelling through languages. args: [head, [[language, form, at, k, colour, latin?], …], note]. More than four: two rows.
  name(id, [head, steps, note = ""], T) {
    const per = steps.length > 4 ? Math.ceil(steps.length / 2) : steps.length, gap = 64, w = Math.floor((1552 - (per - 1) * gap) / per), rows = Math.ceil(steps.length / per), H = 190, y0 = 100 + (548 - rows * H - (rows - 1) * 50) / 2;
    let html = "", js = "";
    steps.forEach(([lang, form, at, k = 0, col = "sand", la = ""], i) => {
      const cx = i % per, cy = Math.floor(i / per), x = 44 + cx * (w + gap), y = r(y0 + cy * (H + 50)), c = COL(col), t = T(at, k);
      html += `<div id="${id}-s${i}" class="rg-a" style="left:${x}px;top:${y}px;width:${w}px;height:${H}px;box-sizing:border-box;border:2px solid ${c};border-top:10px solid ${c};background:rgba(22,15,10,0.6);opacity:0">` +
        `<div class="rg-t" style="left:0;top:14px;width:${w - 4}px;text-align:center;font-size:25px;color:${K.sand};opacity:0.75">${esc((rows > 1 ? i + 1 + " · " : "") + lang)}</div>` +
        `<div class="rg-b" style="left:0;top:${la ? 54 : 66}px;width:${w - 4}px;text-align:center;font-size:${[...form].length > 9 ? 38 : 46}px;color:${c}">${esc(form)}</div>` +
        (la ? `<div class="rg-t" style="left:0;top:128px;width:${w - 4}px;text-align:center;font:500 26px/1.4 'NK Oswald',sans-serif;color:${K.sand};opacity:0.6">${esc(la)}</div>` : "") + `</div>`;
      if (i && cx) html += tx(`${id}-a${i}`, x - gap + 12, y + 56, "→", "rg-e", `font-size:48px;opacity:0`);
      js += (i && cx ? show(`#${id}-a${i}`, t - 0.15, "", "", 0.25) : "") + show(`#${id}-s${i}`, t, "x: -16", "x: 0", 0.4);
    });
    return { head, note, html, js, snd: steps.map(([, , at, k = 0]) => ["click-soft", T(at, k), 0.2]) };
  },

  // ── the dot: one letter shape, one dot under it or two (a drawing of the shape, not type). args: [at one dot, at two dots, at result]
  dots(id, [t1, t2, t3], T) {
    const G = (x, n) => `<g transform="translate(${x} 150)"><path d="M250 0 C250 92 232 110 190 110 L40 110" fill="none" stroke="${K.sand}" stroke-width="16" stroke-linecap="round"/>` +
      (n === 1 ? `<circle cx="212" cy="176" r="15" fill="${K.gold}"/>` : `<circle cx="186" cy="176" r="15" fill="${K.red}"/><circle cx="238" cy="176" r="15" fill="${K.red}"/>`) + `</g>`;
    const html = `<svg id="${id}-g1" class="rg-a" style="left:150px;top:60px;opacity:0" width="400" height="380" viewBox="0 0 400 380">${G(60, 1)}</svg><svg id="${id}-g2" class="rg-a" style="left:1010px;top:60px;opacity:0" width="400" height="380" viewBox="0 0 400 380">${G(60, 2)}</svg>` +
      tx(`${id}-x1`, 150, 430, "கீழே ஒரு புள்ளி: ப", "rg-b", `width:460px;text-align:center;font-size:42px;color:${K.gold};opacity:0`) + tx(`${id}-x2`, 1010, 430, "கீழே இரண்டு புள்ளி: ய", "rg-b", `width:460px;text-align:center;font-size:42px;color:${K.red};opacity:0`) +
      tx(`${id}-ar`, 700, 250, "→", "rg-e", `width:240px;text-align:center;font-size:96px;opacity:0`) +
      tx(`${id}-n1`, 150, 520, "புதாசஃப்", "rg-e", `width:460px;text-align:center;font-size:66px;line-height:1.5;color:${K.gold};opacity:0`) + tx(`${id}-n2`, 1010, 520, "யூதாசஃப்", "rg-e", `width:460px;text-align:center;font-size:66px;line-height:1.5;color:${K.red};opacity:0`);
    const js = show(`#${id}-g1`, T(t1), "scale: 0.9", "scale: 1") + show(`#${id}-x1`, T(t1) + 0.2) + show(`#${id}-g2`, T(t2), "scale: 0.9", "scale: 1") + show(`#${id}-x2`, T(t2) + 0.2) +
      show(`#${id}-n1`, T(t3), "y: 10", "y: 0") + show(`#${id}-ar`, T(t3) + 0.3, "x: -20", "x: 0") + show(`#${id}-n2`, T(t3) + 0.6, "y: 10", "y: 0");
    return { head: "அரபு எழுத்தில் ஒரு புள்ளி", note: "எழுத்தின் வடிவம்: எங்கள் வரைவு (அச்சு எழுத்து அல்ல)", html, js, snd: [["click-soft", T(t1), 0.2], ["click-soft", T(t2), 0.2], ["pop", T(t3) + 0.6, 0.12]] };
  },

  // ── two stories side by side, century by century. args: [head, [left name, right name], [[when, left, right, at, k], …], note]
  trail(id, [head, [LN, RN], rows, note = ""], T, a0) {
    const step = Math.min(84, 456 / rows.length), y0 = 176;
    let html = tx(`${id}-hl`, 390, 104, LN, "rg-b", `width:600px;font-size:36px;color:${K.gold}`) + tx(`${id}-hr`, 990, 104, RN, "rg-b", `width:600px;font-size:36px;color:${K.red}`) + box(`${id}-hx`, 44, 164, 1552, 2, `background:${K.dim}`) + box(`${id}-vx`, 960, 104, 2, 60 + step * rows.length + 8, `background:${K.dim};opacity:0.5`), js = "";
    rows.forEach(([when, l, rr, at, k = 0], i) => {
      const y = r(y0 + i * step), t = T(at, k);
      html += `<div id="${id}-r${i}" class="rg-a" style="left:44px;top:${y}px;width:1552px;height:${step}px;opacity:0">` + `<div class="rg-t" style="left:0;top:${(step - 44) / 2}px;width:330px;font:600 30px/1.45 'NK Oswald','NK Sans Tamil',sans-serif;color:${K.sand}">${esc(when)}</div>` +
        `<div class="rg-t" style="left:346px;top:${(step - 44) / 2}px;width:550px;font-size:30px;color:${l ? K.sand : K.dim}">${esc(l || "—")}</div><div class="rg-t" style="left:946px;top:${(step - 44) / 2}px;width:600px;font-size:30px;color:${rr ? K.red : K.dim}">${esc(rr || "—")}</div>` +
        `<div class="rg-a" style="left:0;top:${step - 1}px;width:1552px;height:1px;background:${K.dim};opacity:0.3"></div></div>`;
      js += show(`#${id}-r${i}`, t, "x: -12", "x: 0", 0.35);
    });
    return { head, note, html, js, snd: rows.map(([, , , at, k = 0]) => ["click-soft", T(at, k), 0.18]) };
  },

  // ── the lands from the Mediterranean to India. S = { head, note, go: [[route, at, seconds, k, colour]], dash: [[route, at, k, colour]], labs: [[place, at, k, dx, dy, name?]] }
  map(id, [S], T, a0) {
    const at = (t, k = 0) => (t == null ? a0 + 0.25 : r(T(...[].concat(t)) + k));
    const o = stage(id, merc(62, 118, 4, 1552, 556, id, 10), 44, 92);
    (S.go || []).forEach(([leg, t, d = 2.5, k = 0, col = "gold"], i) => o.draw("r" + i, LEGS[leg], at(t, k), d, COL(col), 5));
    (S.dash || []).forEach(([leg, t, k = 0, col = "turq"], i) => o.dash("h" + i, LEGS[leg], at(t, k), COL(col), 4, "10 9", 0.95));
    (S.labs || []).forEach(([p, t, k = 0, dx = 12, dy = -18, name], i) => { const [lo, la, nm] = PLACES[p], t0_ = at(t, k); o.dot("d" + i, [lo, la], t0_, K.sand, 6); o.lab("l" + i, [lo, la], name || nm, t0_ + 0.05, dx, dy); });
    return { head: S.head || "", note: S.note || "எங்கள் வரைவு · கரைகள்: Natural Earth · பாதை தோராயம்", html: o.out(), js: o.js, snd: o.snd };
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
      const x = 44 + i * (w + gap), c = COL(col), sub = boxAt != null, fs = MXT > 9 ? (N > 3 ? 38 : 52) : N > 3 ? 46 : 64;
      html += `<div id="${id}-c${i}" class="rg-a" style="left:${x}px;top:120px;width:${w}px;height:470px;box-sizing:border-box;border:2px solid ${c};border-top:14px solid ${c};background:rgba(22,15,10,0.55);opacity:0">` +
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
