// EP23 animated maps (30 Nov 2026). Drawn from real map data, not generated: coastlines are Natural Earth (film/maps/europe.json),
// fronts and the 1939 Polish border are hand-traced polygons in longitude/latitude (schematic, a few tens of km off in places).
// Every label, arrow, line and tint is a separate element moved by the clip's GSAP timeline, timed to the sentences of the line.
// A script line asks for a map with its fx field:  map: "1942" | "1944" | "trains" | "barbarossa" | "west1940" | "poland" | "poland2"
//   optional  mapFrom: n (appear at sentence n of the line),  mapUntil: n (leave at sentence n)
// The map covers the picture area between the black bars (y 104 … 976); tag, captions and number cards stay on top of it.
import { readFileSync } from "node:fs";
import { P, dPath, cam } from "./proj.mjs";

const GEO = JSON.parse(readFileSync(new URL("./europe.json", import.meta.url), "utf8"));
const r = (v) => Math.round(v * 1000) / 1000;
const BAR = 104, VH = 1080 - 2 * BAR;
const C = { land: "#343d46", coast: "#93a0a8", axis: "#8c2b26", sov: "#9a8546", cream: "#f6efdc", gold: "#f3d48a", red: "#e0503f", halo: "rgba(6,9,16,0.92)", navy: "rgba(10,14,34,0.88)" };
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");

// ── hand-traced geography (lon, lat) ────────────────────────────────────────────────────────────────────────────────────────
const NW = [[-15, 36], [-15, 72], [33, 72]];
// southern edge shared by 1941 and 1942: Black Sea → Aegean (Dodecanese in, Cyprus out) → Egypt → Libya → between Tunisia and Sicily → south of Sardinia
const SOUTH_42 = [[34, 43.5], [30, 42.6], [28.6, 41.9], [26.8, 40.4], [27.4, 37.0], [28.6, 36.0], [29.2, 35.0], [28.9, 30.9], [28.5, 30.0], [25, 29.3], [25, 24], [11, 24], [9.9, 26], [9.5, 30.2], [10.3, 31.7], [11.55, 33.2], [11.6, 34.5], [11.4, 37.2], [9.5, 38.2], [7.5, 38.6]];
// front of late summer 1942, north to south (Leningrad besieged, Moscow free, Stalingrad and the Caucasus foothills reached)
const FRONT_42 = [[31.5, 70.2], [30.8, 69.3], [30.2, 66.6], [32.6, 64.6], [34.6, 63.0], [35.3, 61.6], [33.2, 60.9], [31.6, 60.2], [31.0, 59.9], [31.4, 59.2], [31.3, 58.5], [32.6, 57.7], [33.3, 57.0], [34.3, 56.3], [35.0, 55.6], [35.3, 54.4], [36.3, 53.2], [37.6, 52.3], [39.1, 51.7], [40.2, 50.6], [41.5, 49.9], [43.0, 49.2], [44.4, 48.8], [44.3, 47.2], [45.0, 45.6], [45.3, 44.3], [44.7, 43.75], [44.0, 43.3], [42.5, 43.3], [40.5, 43.9], [39.0, 44.3], [38.2, 44.55], [37.8, 44.7], [37.0, 44.2]];
// German–Soviet frontier of 22 June 1941, north to south (Finland's 1940 border, the Baltic, Memel, East Prussia, Narew–Bug–San, the Carpathians, the Prut)
const BORDER_41 = [[31.5, 70.2], [30.9, 69.6], [28.9, 68.2], [29.1, 66.9], [30.1, 65.7], [29.6, 64.9], [30.5, 64.2], [31.58, 62.9], [30.1, 61.8], [28.8, 61.1], [27.75, 60.55], [27, 60], [22.5, 59.6], [20.8, 57.5], [20.6, 56.2], [21.07, 55.87], [22.0, 55.1], [22.6, 55.0], [22.9, 54.4], [23.5, 54.2], [22.8, 53.9], [22.3, 53.65], [21.85, 53.45], [21.75, 53.2], [21.57, 53.08], [22.0, 52.67], [22.9, 52.3], [23.65, 52.1], [23.55, 51.5], [23.95, 50.85], [24.2, 50.4], [23.4, 50.35], [22.6, 50.2], [22.8, 49.8], [22.6, 49.3], [22.9, 49.0], [23.6, 48.75], [24.3, 48.35], [24.9, 47.75], [26.0, 47.98], [26.6, 48.25], [27.3, 47.6], [27.8, 47.0], [28.2, 46.3], [28.1, 45.6], [29.7, 45.2], [30, 44.5]];
const BORDER_41_LAND = BORDER_41.slice(15, 46); // Memel … the Danube mouth (the part drawn as a line)
// Greater Germany, occupied Poland, Denmark and southern Norway on 10 May 1940 (the western neighbours are painted back to plain land)
const HELD_40 = [[4, 59.5], [19.5, 59.5], [19.5, 55], ...BORDER_41.slice(15, 36), [22.0, 49.2], [21.0, 49.35], [20.1, 49.2], [19.5, 49.4], [18.85, 49.5], [18.0, 49.0], [17.2, 48.85], [16.95, 48.6], [17.1, 48.1], [17.1, 47.9], [16.5, 47.5], [16.1, 46.85], [14.6, 46.4], [13.7, 46.5], [12.4, 46.7], [12.1, 47.0], [11.0, 46.8], [10.4, 46.85], [10.4, 46.0], [2, 46], [2, 54], [4, 54]];
// what Germany and its allies held at the end of July 1944
const HELD_44 = [[-15, 43], [-15, 72], [33, 72], [31.5, 70.2], [30.8, 69.3], [30.2, 66.6], [31.5, 64.5], [31.0, 62.9], [30.0, 61.8], [29.2, 61.0], [28.6, 60.7], [28.3, 60.3], [27.8, 59.4], [27.4, 58.3], [27.6, 57.6], [26.6, 56.8], [25.4, 56.2], [24.0, 56.3], [23.3, 55.6], [23.6, 55.0], [23.9, 54.6], [23.0, 54.0], [22.9, 53.3], [22.5, 52.8], [21.6, 52.4], [21.25, 52.2], [21.6, 51.5], [21.8, 50.9], [21.6, 50.5], [22.3, 49.9], [22.8, 49.5], [23.0, 49.1], [24.2, 48.4], [25.2, 47.9], [26.3, 47.4], [27.6, 47.3], [28.9, 47.2], [29.6, 46.8], [30.0, 46.5], [30.5, 46.1], [31, 45], [30, 43], [28.6, 41.9], [26.8, 40.4], [27.4, 37.0], [28.6, 36.0], [27.5, 34.6], [23, 34.4], [19.5, 36.5], [18.9, 39.5], [19.0, 40.6], [18.6, 41.2], [16.0, 43.0], [14.3, 43.9], [13.6, 43.62], [12.5, 43.7], [11.3, 43.75], [10.3, 43.7], [9.9, 43.6], [9.2, 43.5], [7.5, 43.3], [4, 42.7], [3.3, 42.2], [-2, 42.2]];
const NORMANDY = [[-2.2, 50.0], [-1.0, 50.0], [0.1, 49.5], [-0.2, 49.0], [-0.9, 48.85], [-1.4, 48.6], [-1.7, 48.6], [-2.2, 49.2]];
// Poland within its borders of 1939, clockwise from the coast (traced by hand from memory of the 1921–1939 frontier: schematic)
const POLAND_39 = [[18.0, 54.83], [18.4, 54.8], [18.55, 54.55], [18.5, 54.3], [18.8, 54.1], [19.0, 53.9], [19.3, 53.6], [19.7, 53.3], [20.2, 53.2], [21.5, 53.45], [22.3, 53.8], [22.8, 54.35], [23.0, 54.4], [23.6, 54.0], [24.4, 54.15], [24.8, 54.6], [25.6, 55.2], [26.6, 55.67], [27.6, 55.8], [28.2, 55.6], [28.0, 55.0], [27.3, 54.2], [27.0, 53.9], [26.8, 53.4], [27.0, 52.8], [27.5, 52.2], [27.6, 51.5], [27.0, 50.9], [26.5, 50.3], [26.2, 49.7], [26.15, 49.53], [26.4, 48.55], [25.73, 48.64], [25.1, 48.2], [24.6, 47.9], [23.5, 48.6], [22.9, 49.0], [22.0, 49.2], [21.0, 49.35], [20.1, 49.2], [19.5, 49.4], [18.85, 49.5], [18.35, 49.92], [18.4, 50.1], [18.7, 50.35], [18.85, 50.45], [18.6, 50.9], [18.2, 51.1], [17.8, 51.4], [17.2, 51.6], [16.3, 51.9], [15.92, 52.25], [15.85, 52.5], [16.0, 52.85], [16.3, 53.0], [17.0, 53.15], [17.35, 53.4], [17.4, 53.85], [17.6, 54.2], [17.9, 54.5]];
// the line of the secret protocol of 23 August 1939 (Pisa, Narew, Vistula, San) and the line agreed on 28 September (Pisa, Narew, Bug, San)
const LINE_AUG = [[21.85, 53.45], [21.75, 53.2], [21.57, 53.08], [21.1, 52.75], [20.7, 52.43], [21.03, 52.23], [21.3, 51.9], [21.85, 51.56], [21.8, 51.1], [21.75, 50.68], [22.3, 50.4], [22.7, 50.0], [22.77, 49.78], [22.6, 49.3], [22.9, 49.0]];
const LINE_SEP = [[21.85, 53.45], [21.75, 53.2], [21.57, 53.08], [22.0, 52.67], [22.9, 52.3], [23.65, 52.1], [23.55, 51.5], [23.95, 50.85], [24.2, 50.4], [23.4, 50.35], [22.6, 50.2], [22.8, 49.8], [22.6, 49.3], [22.9, 49.0]];
const westOf = (line) => [[10, 58], ...[[line[0][0], 58], ...line, [line.at(-1)[0], 44]], [10, 44]];
const eastOf = (line) => [[34, 58], ...[[line[0][0], 58], ...line, [line.at(-1)[0], 44]], [34, 44]];
const VOLGA = [[44.0, 51.5], [45.4, 50.4], [45.0, 49.5], [44.5, 48.7], [45.3, 48.3], [46.6, 47.6], [47.6, 46.6], [47.9, 46.0]];

/** the largest ring of a present-day country outline (its mainland) */
const MAIN = (k) => (GEO.c[k] || []).slice().sort((x, y) => y.length - x.length)[0];
// ── drawing helpers ─────────────────────────────────────────────────────────────────────────────────────────────────────────
/** Smooth open curve through base-px points (Catmull-Rom → cubic Béziers), with length and samples for the travelling head. */
function curve(ll) {
  const p = ll.map(([a, b]) => P(a, b)), seg = [];
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    seg.push([p1, [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6], p2]);
  }
  const at = (s, t) => { const m = 1 - t; return [m * m * m * s[0][0] + 3 * m * m * t * s[1][0] + 3 * m * t * t * s[2][0] + t * t * t * s[3][0], m * m * m * s[0][1] + 3 * m * m * t * s[1][1] + 3 * m * t * t * s[2][1] + t * t * t * s[3][1]]; };
  const pts = []; for (const s of seg) for (let k = 0; k < 24; k++) pts.push(at(s, k / 24)); pts.push(p.at(-1));
  const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const len = cum.at(-1);
  const pos = (f) => { const d = Math.max(0, Math.min(1, f)) * len; let i = 1; while (i < cum.length - 1 && cum[i] < d) i++; const t = (d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1), a = pts[i - 1], b = pts[i]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI]; };
  const d = "M" + p[0].map(r).join(",") + seg.map((s) => "C" + [s[1], s[2], s[3]].map((q) => q.map(r).join(",")).join(" ")).join("");
  return { d, len, pos };
}
const ease = (t) => 1 - (1 - t) * (1 - t); // power2.out, used for both the line and its head

/**
 * One map. `u(i)` is the film time at which sentence i of the line starts; a0/a1 are when the map comes and goes.
 * Returns { css, inner, js, sounds } for film/fx.mjs.
 */
export function buildMap({ id, kind, a0, a1, u, uEnd }) {
  const M = SPEC[kind]; if (!M) throw new Error("no map called " + kind);
  const S = M({ a0, a1, u, uEnd });
  const Z = S.z, z1 = S.z1 ?? S.z * 1.045, px = (v) => r(v / Z);
  const c0 = cam(S.at[0], S.at[1], Z, S.sx ?? 960, S.sy ?? 430), c1 = cam(S.at[0], S.at[1], z1, S.sx ?? 960, S.sy ?? 430);
  let defs = "", lay = "", top = "", html = "", js = "", n = 0;
  const T = (t) => r(Math.max(a0 + 0.05, Math.min(t, a1 - 0.3)));
  const show = (sel, t, d = 0.4) => { js += `      tl.fromTo("${sel}", { opacity: 0 }, { opacity: 1, duration: ${d}, ease: "power2.out" }, ${T(t)});\n`; };
  const hide = (sel, t, d = 0.5) => { js += `      tl.to("${sel}", { opacity: 0, duration: ${d}, ease: "power2.inOut" }, ${T(t)});\n`; };

  defs += `<path id="${id}-L" d="${dPath(GEO.land)}"/>`;
  let grid = "";
  for (let lo = -25; lo <= 65; lo += 5) grid += "M" + Array.from({ length: 13 }, (_, k) => P(lo, 22 + k * 4.5).join(",")).join("L");
  for (let la = 25; la <= 75; la += 5) grid += "M" + Array.from({ length: 19 }, (_, k) => P(-25 + k * 5, la).join(",")).join("L");
  lay += `<path class="mp-grid" stroke-width="${px(1)}" d="${grid}"/><use href="#${id}-L" fill="${C.land}" fill-rule="evenodd"/>`;

  // tinted areas: land inside a hand-traced polygon; `spread` grows it from a point, `at` fades it in
  for (const A of S.areas || []) {
    const k = `${id}-a${++n}`;
    defs += `<clipPath id="${k}-c"><path d="${dPath([A.ring])}"/></clipPath>`;
    let inner = `<use href="#${id}-L" fill="${A.fill}" fill-opacity="${A.op ?? 0.9}" fill-rule="evenodd"/>`;
    if (A.within) { defs += `<clipPath id="${k}-w"><path d="${dPath([A.within])}"/></clipPath>`; inner = `<g clip-path="url(#${k}-w)">${inner}</g>`; }
    if (A.spread) {
      const [cx, cy] = P(A.spread[0], A.spread[1]);
      defs += `<clipPath id="${k}-s"><circle id="${k}-sc" cx="${cx}" cy="${cy}" r="0"/></clipPath>`;
      inner = `<g clip-path="url(#${k}-s)">${inner}</g>`;
      js += `      tl.fromTo("#${k}-sc", { attr: { r: 0 } }, { attr: { r: ${A.spread[2]} }, duration: ${A.dur ?? 2.4}, ease: "power2.out" }, ${T(A.at)});\n`;
    }
    lay += `<g id="${k}" clip-path="url(#${k}-c)"${A.at != null && !A.spread ? ' style="opacity:0"' : ""}>${inner}</g>`;
    if (A.at != null && !A.spread) show(`#${k}`, A.at, A.dur ?? 0.7);
    if (A.out != null) hide(`#${k}`, A.out);
  }
  // countries and patches painted back to plain land (neutral, or not held)
  if (S.plain) lay += `<path d="${dPath(S.plain.flatMap((k) => (typeof k === "string" ? GEO.c[k] || [] : [])))}" fill="${C.land}"/>`;
  for (const k of (S.plain || []).filter((x) => typeof x !== "string")) { const cid = `${id}-p${++n}`; defs += `<clipPath id="${cid}"><path d="${dPath([k])}"/></clipPath>`; lay += `<use href="#${id}-L" clip-path="url(#${cid})" fill="${C.land}" fill-rule="evenodd"/>`; }
  lay += `<use href="#${id}-L" fill="none" stroke="${C.coast}" stroke-width="${px(1.5)}" stroke-linejoin="round" opacity="0.9"/>`;

  // outlines (closed or open), drawn or faded in
  for (const O of S.outlines || []) {
    const k = `${id}-o${++n}`, d = O.open ? curve(O.ring) : null, path = O.open ? d.d : dPath([O.ring]);
    lay += `<path id="${k}" d="${path}" fill="${O.fill || "none"}" stroke="${O.stroke || C.cream}" stroke-width="${px(O.w ?? 3)}" stroke-linejoin="round" stroke-linecap="round"${O.dash ? ` stroke-dasharray="${O.dash.map(px).join(" ")}"` : ""} style="opacity:${O.at != null ? 0 : (O.op ?? 1)}"/>`;
    if (O.at != null) js += `      tl.fromTo("#${k}", { opacity: 0 }, { opacity: ${O.op ?? 1}, duration: ${O.dur ?? 0.5}, ease: "power2.out" }, ${T(O.at)});\n`;
    if (O.out != null) hide(`#${k}`, O.out, O.outDur ?? 0.8);
  }
  // lines drawn along their length (a wipe: the dashes sit under a mask line that grows)
  for (const Ln of S.lines || []) {
    const k = `${id}-l${++n}`, cv = curve(Ln.pts), L = r(cv.len + 2), dur = Ln.dur ?? 1.2;
    if (Ln.dash) {
      defs += `<mask id="${k}-m" maskUnits="userSpaceOnUse" x="-3000" y="-3000" width="6000" height="6000"><path id="${k}-mp" d="${cv.d}" fill="none" stroke="#fff" stroke-width="${px((Ln.w ?? 4) * 3)}" stroke-dasharray="${L} ${L}" stroke-dashoffset="${L}"/></mask>`;
      lay += `<path d="${cv.d}" mask="url(#${k}-m)" fill="none" stroke="${Ln.stroke || C.cream}" stroke-width="${px(Ln.w ?? 4)}" stroke-dasharray="${Ln.dash.map(px).join(" ")}" stroke-linecap="butt" opacity="${Ln.op ?? 1}"/>`;
      js += `      tl.fromTo("#${k}-mp", { attr: { "stroke-dashoffset": ${L} } }, { attr: { "stroke-dashoffset": 0 }, duration: ${dur}, ease: "${Ln.ease || "power2.out"}" }, ${T(Ln.at)});\n`;
    } else {
      lay += `<path id="${k}" d="${cv.d}" fill="none" stroke="${Ln.stroke || C.cream}" stroke-width="${px(Ln.w ?? 4)}" stroke-linecap="round" stroke-dasharray="${L} ${L}" stroke-dashoffset="${L}" opacity="${Ln.op ?? 1}"/>`;
      js += `      tl.fromTo("#${k}", { attr: { "stroke-dashoffset": ${L} } }, { attr: { "stroke-dashoffset": 0 }, duration: ${dur}, ease: "${Ln.ease || "power2.out"}" }, ${T(Ln.at)});\n`;
    }
    if (Ln.train) { // a small dot that rides the line once
      top += `<circle id="${k}-t" r="${px(Ln.train)}" fill="${C.cream}" style="opacity:0"/>`;
      const t0 = T(Ln.at), F = Math.max(2, Math.round(dur * 30));
      js += `      tl.set("#${k}-t", { opacity: 1 }, ${t0});\n      { const Q = ${JSON.stringify(Array.from({ length: F + 1 }, (_, f) => { const q = cv.pos(ease(f / F)); return [r(q[0]), r(q[1])]; }))}; Q.forEach((q, f) => tl.set("#${k}-t", { attr: { cx: q[0], cy: q[1] } }, ${t0} + f / 30)); }\n      tl.to("#${k}-t", { opacity: 0, duration: 0.3 }, ${r(t0 + dur)});\n`;
    }
  }
  // arrows: a thick line that grows, with a head that travels at its tip
  for (const A of S.arrows || []) {
    const k = `${id}-r${++n}`, cv = curve(A.pts), L = r(cv.len + 2), w = A.w ?? 12, dur = A.dur ?? 1.4, t0 = T(A.at), F = Math.max(2, Math.round(dur * 30));
    const hl = px(w * 2.5), hw = px(w * 1.45);
    lay += `<path id="${k}" d="${cv.d}" fill="none" stroke="${A.color || C.cream}" stroke-width="${px(w)}" stroke-linecap="butt" stroke-linejoin="round" stroke-dasharray="${L} ${L}" stroke-dashoffset="${L}" opacity="${A.op ?? 0.95}"/>`;
    top += `<polygon id="${k}-h" points="${r(hl * 0.72)},0 ${r(-hl * 0.28)},${hw} ${r(-hl * 0.28)},${-hw}" fill="${A.color || C.cream}" style="opacity:0"/>`;
    js += `      tl.fromTo("#${k}", { attr: { "stroke-dashoffset": ${L} } }, { attr: { "stroke-dashoffset": 0 }, duration: ${dur}, ease: "power2.out" }, ${t0});\n      tl.set("#${k}-h", { opacity: ${A.op ?? 0.95} }, ${t0});\n      { const Q = ${JSON.stringify(Array.from({ length: F + 1 }, (_, f) => cv.pos(ease(f / F)).map((v) => Math.round(v * 10) / 10)))}; Q.forEach((q, f) => tl.set("#${k}-h", { attr: { transform: "translate(" + q[0] + " " + q[1] + ") rotate(" + q[2] + ")" } }, ${t0} + f / 30)); }\n`;
    if (A.out != null) { hide(`#${k}`, A.out); hide(`#${k}-h`, A.out); }
  }
  // dots (cities) with an optional pulse
  for (const D of S.dots || []) {
    const k = `${id}-d${++n}`, [x, y] = P(D.ll[0], D.ll[1]), col = D.color || C.cream;
    top += `<g id="${k}"${D.at != null ? ' style="opacity:0"' : ""}><circle cx="${x}" cy="${y}" r="${px(D.r ?? 6)}" fill="${col}" stroke="${C.halo}" stroke-width="${px(2)}"/>${D.pulse ? `<circle id="${k}-g" cx="${x}" cy="${y}" r="${px((D.r ?? 6) * 2.2)}" fill="none" stroke="${col}" stroke-width="${px(2.5)}"/>` : ""}</g>`;
    if (D.at != null) show(`#${k}`, D.at, 0.3);
    if (D.pulse) { const t0 = T(D.at ?? a0 + 0.3), rep = Math.max(0, Math.floor((a1 - t0 - 0.3) / 1.3) - 1); js += `      tl.fromTo("#${k}-g", { scale: 0.5, opacity: 1, svgOrigin: "${x} ${y}" }, { scale: 3, opacity: 0, duration: 1.3, repeat: ${rep}, ease: "power1.out" }, ${t0});\n`; }
  }
  // labels inside the map (they move with the camera)
  for (const Lb of S.labels || []) {
    const k = `${id}-t${++n}`, [x, y] = P(Lb.ll[0], Lb.ll[1]), size = (Lb.size ?? 30) * 1.28;
    top += `<text id="${k}" x="${r(x + px(Lb.dx ?? 0))}" y="${r(y + px(Lb.dy ?? 0))}" font-size="${px(size)}" text-anchor="${Lb.anchor || "middle"}" class="${Lb.cls || "mp-t"}" stroke-width="${px(Lb.cls === "mp-sea" ? 0 : size * 0.2)}"${Lb.fill ? ` fill="${Lb.fill}"` : ""}${Lb.at != null ? ' style="opacity:0"' : ""}>${esc(Lb.text)}</text>`;
    if (Lb.at != null) js += `      tl.fromTo("#${k}", { opacity: 0 }, { opacity: ${Lb.op ?? 1}, duration: 0.4, ease: "power2.out" }, ${T(Lb.at)});\n`;
    if (Lb.out != null) hide(`#${k}`, Lb.out, Lb.outDur ?? 0.8);
  }
  // small aircraft that cross the map once
  for (const B of S.planes || []) {
    const k = `${id}-b${++n}`, cv = curve(B.pts), dur = B.dur ?? 2.2, t0 = T(B.at), F = Math.max(2, Math.round(dur * 30)), s = px(B.size ?? 24);
    lay += `<path d="${cv.d}" id="${k}-p" fill="none" stroke="${C.cream}" stroke-width="${px(2)}" stroke-dasharray="${px(7)} ${px(9)}" style="opacity:0"/>`;
    top += `<g id="${k}" style="opacity:0"><path d="M${r(s)},0 L${r(-s * 0.2)},${r(s * 0.16)} L${r(-s * 0.35)},${r(s * 0.95)} L${r(-s * 0.6)},${r(s * 0.95)} L${r(-s * 0.5)},${r(s * 0.16)} L${r(-s * 0.9)},${r(s * 0.12)} L${r(-s * 1.05)},${r(s * 0.42)} L${r(-s * 1.2)},${r(s * 0.42)} L${r(-s * 1.12)},0 L${r(-s * 1.2)},${r(-s * 0.42)} L${r(-s * 1.05)},${r(-s * 0.42)} L${r(-s * 0.9)},${r(-s * 0.12)} L${r(-s * 0.5)},${r(-s * 0.16)} L${r(-s * 0.6)},${r(-s * 0.95)} L${r(-s * 0.35)},${r(-s * 0.95)} L${r(-s * 0.2)},${r(-s * 0.16)} Z" fill="${C.cream}" stroke="${C.halo}" stroke-width="${px(1.5)}"/></g>`;
    js += `      tl.fromTo("#${k}-p", { opacity: 0 }, { opacity: 0.45, duration: 0.4 }, ${t0});\n      tl.set("#${k}", { opacity: 1 }, ${t0});\n      { const Q = ${JSON.stringify(Array.from({ length: F + 1 }, (_, f) => cv.pos(f / F).map((v) => Math.round(v * 10) / 10)))}; Q.forEach((q, f) => tl.set("#${k}", { attr: { transform: "translate(" + q[0] + " " + q[1] + ") rotate(" + q[2] + ")" } }, ${t0} + f / 30)); }\n      tl.to("#${k}", { opacity: 0, duration: 0.25 }, ${r(t0 + dur - 0.05)});\n`;
    if (B.hit) { const [hx, hy] = P(B.hit[0], B.hit[1]); top += `<circle id="${k}-x" cx="${hx}" cy="${hy}" r="${px(9)}" fill="none" stroke="${C.gold}" stroke-width="${px(3)}" style="opacity:0"/>`; js += `      tl.fromTo("#${k}-x", { scale: 0.4, opacity: 1, svgOrigin: "${hx} ${hy}" }, { scale: 3.2, opacity: 0, duration: 0.9, repeat: 1, ease: "power1.out" }, ${r(t0 + dur - 0.15)});\n`; }
  }
  // screen-space text: a heading at the top left and a legend under it
  if (S.head) {
    html += `<div id="${id}-hd" class="mp-hd"><div class="mp-h1">${S.head[0]}</div>${S.head[1] ? `<div class="mp-h2">${esc(S.head[1])}</div>` : ""}</div>`;
    js += `      tl.fromTo("#${id}-hd", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }, ${T(S.headAt ?? a0 + 0.3)});\n`;
  }
  (S.legend || []).forEach((g, i) => {
    html += `<div id="${id}-lg${i}" class="mp-lg" style="top:${(S.head ? (S.head[1] ? 196 : 138) : 34) + i * 52}px"><span class="mp-sw" style="background:${g.color}"></span>${esc(g.text)}</div>`;
    js += `      tl.fromTo("#${id}-lg${i}", { opacity: 0 }, { opacity: 1, duration: 0.4 }, ${T(g.at ?? a0 + 0.5)});\n`;
  });
  if (S.note) html += `<div class="mp-note">${esc(S.note)}</div>`;

  const gid = `${id}-gr`, G = Array.from({ length: 24 }, (_, i) => [(i * 97) % 240, (i * 151 + 40) % 240]);
  const css = `
    #${id}-in { position: absolute; left: 0; top: ${BAR}px; width: 1920px; height: ${VH}px; overflow: hidden; opacity: 0; background: radial-gradient(ellipse at 50% 46%, #1b2732 0%, #111a23 58%, #0a1017 100%); }
    #${id}-cam { position: absolute; left: 0; top: 0; width: 1920px; height: ${VH}px; transform-origin: 0 0; }
    #${id}-cam svg { position: absolute; left: 0; top: 0; overflow: visible; }
    #${gid} { position: absolute; left: -256px; top: -256px; width: 2432px; height: 1640px; background: url("assets/tex/grain.png"); mix-blend-mode: overlay; opacity: 0.16; pointer-events: none; }`;
  const inner = `      <div id="${id}-in"><div id="${id}-cam"><svg width="1920" height="${VH}" viewBox="0 0 1920 ${VH}"><defs>${defs}</defs>${lay}${top}</svg></div><div class="mp-vig"></div>${html}<div id="${gid}" data-layout-ignore></div></div>`;
  js = `      tl.fromTo("#${id}-in", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, ${r(a0)});
      tl.to("#${id}-in", { opacity: 0, duration: 0.4, ease: "power2.in" }, ${r(a1 - 0.42)});
      tl.fromTo("#${id}-cam", { x: ${c0.x}, y: ${c0.y}, scale: ${c0.scale}, transformOrigin: "0 0", force3D: false }, { x: ${c1.x}, y: ${c1.y}, scale: ${c1.scale}, duration: ${r(a1 - a0)}, ease: "none" }, ${r(a0)});
      { const G = ${JSON.stringify(G)}; for (let f = 0; f < ${Math.ceil((a1 - a0) * 24)}; f++) tl.set("#${gid}", { x: G[f % 24][0], y: G[f % 24][1] }, ${r(a0)} + f / 24); }
` + js;
  return { css, inner, js };
}

export const MAP_CSS = `
    .mp-grid { fill: none; stroke: rgba(170,195,210,0.06); }
    .mp-t { font-family: "NK Sans Tamil", sans-serif; font-weight: 650; fill: ${C.cream}; paint-order: stroke; stroke: ${C.halo}; stroke-linejoin: round; }
    .mp-c { font-family: "NK Sans Tamil", sans-serif; font-weight: 500; fill: rgba(246,239,220,0.86); paint-order: stroke; stroke: ${C.halo}; stroke-linejoin: round; }
    .mp-big { font-family: "NK Serif Tamil", serif; font-weight: 700; fill: ${C.cream}; paint-order: stroke; stroke: ${C.halo}; stroke-linejoin: round; letter-spacing: 0.04em; }
    .mp-sea { font-family: "NK Serif Tamil", serif; font-weight: 400; fill: rgba(165,190,208,0.5); letter-spacing: 0.1em; }
    .mp-vig { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 50%, rgba(3,6,11,0.6) 100%), linear-gradient(180deg, rgba(3,6,11,0) 64%, rgba(3,6,11,0.72) 100%); }
    .mp-hd { position: absolute; left: 64px; top: 30px; padding: 12px 30px 14px 26px; background: ${C.navy}; border-left: 6px solid ${C.gold}; border-radius: 4px 14px 14px 4px; box-shadow: 0 10px 40px rgba(0,0,0,0.5); opacity: 0; }
    .mp-h1 { font: 600 60px/1.2 "NK Oswald", "NK Sans Tamil", sans-serif; color: ${C.cream}; white-space: nowrap; letter-spacing: 0.01em; }
    .mp-h1 span { font: 600 44px/1.2 "NK Sans Tamil", sans-serif; color: ${C.gold}; padding-left: 16px; }
    .mp-h2 { font: 500 28px/1.45 "NK Sans Tamil", sans-serif; color: ${C.gold}; white-space: nowrap; }
    .mp-lg { position: absolute; left: 70px; display: flex; align-items: center; gap: 14px; font: 500 31px/1.4 "NK Sans Tamil", sans-serif; color: rgba(246,239,220,0.92); white-space: nowrap; text-shadow: 0 0 6px rgba(0,0,0,0.9), 0 2px 10px rgba(0,0,0,0.8); opacity: 0; }
    .mp-sw { width: 34px; height: 22px; border-radius: 4px; border: 1.5px solid rgba(246,239,220,0.5); }
    .mp-note { position: absolute; right: 60px; top: 26px; font: 500 26px/1.3 "NK Sans Tamil", sans-serif; color: rgba(217,226,220,0.5); }`;

// ── the seven maps ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const PLAIN_WAR = ["SE", "CH", "ES", "PT", "IE", "GB", "TR", "CY", "N_CY", "IS"];
const SPEC = {
  // N83 line 0: "1942, summer. On the map he is at his peak. From the Atlantic to the Volga. From Norway to the African desert."
  1942: ({ a0, u }) => ({
    at: [18, 48.5], z: 0.62, sx: 1150, sy: 343,
    head: [`1942<span>கோடை</span>`], headAt: u(1) - 0.1,
    legend: [{ color: C.axis, text: "ஜெர்மனி, கூட்டாளிகள் பிடியில", at: u(2) + 0.5 }],
    areas: [{ ring: [...NW, ...FRONT_42, ...SOUTH_42], fill: C.axis, spread: [13.4, 52.5, 1500], at: u(2) - 0.1, dur: 2.6 }],
    plain: PLAIN_WAR,
    outlines: [{ ring: VOLGA, open: true, stroke: "#7fb2d6", w: 4, at: u(3) + 0.9 }],
    dots: [{ ll: [13.4, 52.5], r: 6, at: u(2) }, { ll: [37.6, 55.75], r: 5, at: u(2) + 1.2 }, { ll: [44.5, 48.7], r: 6, color: C.gold, at: u(3) + 0.9, pulse: true }, { ll: [28.9, 30.85], r: 6, color: C.gold, at: u(4) + 1.1, pulse: true }],
    lines: [
      { pts: [[-4.6, 48.4], [20, 51.6], [44.3, 48.75]], stroke: C.gold, w: 4, dash: [14, 10], at: u(3), dur: 1.6 },
      { pts: [[11.5, 63.6], [19.5, 48], [28.8, 31.0]], stroke: C.gold, w: 4, dash: [14, 10], at: u(4), dur: 1.6 },
    ],
    labels: [
      { ll: [13.4, 52.5], text: "பெர்லின்", size: 26, dy: -16, cls: "mp-c", at: u(2) },
      { ll: [37.6, 55.75], text: "மாஸ்கோ", size: 26, dy: -15, cls: "mp-c", at: u(2) + 1.2 },
      { ll: [-13, 47.6], text: "அட்லாண்டிக் கடல்", size: 34, at: u(3) },
      { ll: [47.2, 49.3], text: "வோல்கா நதி", size: 34, anchor: "start", at: u(3) + 0.9 },
      { ll: [45.4, 47.9], text: "ஸ்டாலின்கிராட்", size: 24, anchor: "start", dy: 30, cls: "mp-c", at: u(3) + 1.2 },
      { ll: [5.6, 63.6], text: "நார்வே", size: 34, anchor: "end", at: u(4) },
      { ll: [26.0, 33.7], text: "ஆப்பிரிக்க பாலைவனம்", size: 32, anchor: "end", at: u(4) + 1.0 },
    ],
  }),
  // N87 line 4: "A front in the west. A front in the east. Italy in the south. Bombs from above."
  1944: ({ a0, u }) => ({
    at: [12.5, 49.5], z: 1.2, sx: 1010, sy: 350,
    head: [`1944<span>கோடை</span>`], headAt: a0 + 0.25,
    legend: [{ color: C.axis, text: "ஜெர்மனி கையில மிச்சம்", at: a0 + 0.5 }],
    areas: [{ ring: HELD_44, fill: C.axis }],
    plain: [...PLAIN_WAR, NORMANDY],
    dots: [{ ll: [13.4, 52.5], r: 7, pulse: true }],
    arrows: [
      { pts: [[-3.2, 50.4], [-0.6, 49.2], [3.2, 48.9]], at: u(0), w: 15, dur: 1.3 },
      { pts: [[31.5, 54.6], [27.5, 53.9], [23.2, 52.9]], at: u(1), w: 15, dur: 1.3 },
      { pts: [[30.4, 57.7], [27.6, 57.1], [24.8, 56.6]], at: u(1) + 0.25, w: 11, dur: 1.2 },
      { pts: [[32.0, 49.6], [28.2, 49.9], [24.4, 50.3]], at: u(1) + 0.4, w: 11, dur: 1.2 },
      { pts: [[14.6, 40.6], [12.9, 41.9], [11.6, 43.3]], at: u(2), w: 13, dur: 1.2 },
    ],
    planes: [
      { pts: [[-0.5, 52.6], [3, 52.9], [7.0, 51.6]], hit: [7.0, 51.5], at: u(3), dur: 1.6 },
      { pts: [[0.3, 53.0], [5, 54.2], [10.0, 53.55]], hit: [10.0, 53.55], at: u(3) + 0.35, dur: 1.8 },
      { pts: [[0.8, 52.0], [6.5, 53.0], [13.2, 52.5]], hit: [13.4, 52.5], at: u(3) + 0.7, dur: 2.1 },
    ],
    labels: [
      { ll: [13.4, 52.5], text: "பெர்லின்", size: 28, dy: 40, at: a0 + 0.3 },
      { ll: [-5.0, 45.3], text: "மேற்கு முனை", size: 34, anchor: "middle", at: u(0) + 0.2 },
      { ll: [33.2, 52.3], text: "கிழக்கு முனை", size: 34, anchor: "middle", at: u(1) + 0.2 },
      { ll: [16.3, 40.3], text: "இத்தாலி", size: 34, anchor: "start", at: u(2) + 0.2 },
      { ll: [2.0, 55.4], text: "வான் தாக்குதல்", size: 34, at: u(3) + 0.2 },
    ],
  }),
  // N80 line 1: "Trains from all over Europe. France. Holland. Greece. Italy."
  trains: ({ a0, a1, u }) => {
    const AU = [19.2, 50.03], far = [[13.4, 52.52], [16.37, 48.21], [14.15, 50.51], [19.04, 47.5], [17.11, 48.15], [4.48, 51.03], [15.98, 45.81], [19.46, 51.76], [10.75, 59.91], [28.22, 36.43]];
    const bend = (a, k = 0.1) => [a, [(a[0] + AU[0]) / 2 + (AU[1] - a[1]) * k, (a[1] + AU[1]) / 2 + (a[0] - AU[0]) * k * 0.5], AU];
    const main = [[[2.45, 48.92], "பிரான்ஸ்", 1, -14, "end"], [[6.6, 52.9], "ஹாலந்து", 2, -16, "end"], [[22.94, 40.64], "கிரீஸ்", 3, 12, "start"], [[12.5, 41.9], "இத்தாலி", 4, 12, "end"]];
    return {
      at: [13, 47.5], z: 1.2, sx: 960, sy: 411,
      head: [`<span style="padding-left:0;color:${C.cream}">ஐரோப்பா முழுக்க இருந்து</span>`], headAt: u(0),
      lines: [
        ...far.map((p, i) => ({ pts: bend(p, i % 2 ? 0.08 : -0.08), stroke: "#b9c2c8", w: 3, dash: [9, 7], op: 0.55, at: u(0) + 0.15 + i * 0.07, dur: 2.2 })),
        ...main.map(([p, , k]) => ({ pts: bend(p, k % 2 ? 0.07 : -0.07), stroke: C.red, w: 5.5, dash: [16, 8], at: u(k) - 0.05, dur: 1.3, train: 7 })),
      ],
      dots: [...far.map((p, i) => ({ ll: p, r: 4, color: "#b9c2c8", at: u(0) + 0.15 + i * 0.07 })), ...main.map(([p, , k]) => ({ ll: p, r: 6.5, color: C.red, at: u(k) - 0.05 })), { ll: AU, r: 9, color: C.cream, pulse: true }],
      labels: [{ ll: AU, text: "அவுஷ்விட்ஸ்", size: 34, anchor: "start", dx: 22, dy: -14, cls: "mp-big" }, ...main.map(([p, t, k, dy, an]) => ({ ll: p, text: t, size: 32, dy, dx: an === "end" ? -16 : an === "start" ? 16 : 0, anchor: an, at: u(k) }))],
    };
  },
  // N72 line 1: "1941, June 22. The pact with Stalin is torn up. More than 30 lakh soldiers."
  barbarossa: ({ a0, a1, u }) => ({
    at: [26.5, 53], z: 1.15, sx: 1250, sy: 345,
    areas: [{ ring: [...NW, ...BORDER_41, [29.5, 43], ...SOUTH_42.slice(2)], fill: C.axis }],
    plain: PLAIN_WAR,
    lines: [{ pts: BORDER_41_LAND, stroke: C.cream, w: 4, dash: [12, 8], at: a0 + 0.3, dur: 1.4 }],
    arrows: [
      { pts: [[21.6, 54.7], [25.2, 56.6], [28.3, 58.3], [29.9, 59.5]], color: C.red, w: 14, at: u(1) + 0.15, dur: Math.max(2.5, a1 - u(1) - 0.9) },
      { pts: [[22.6, 52.4], [27.5, 53.8], [32.0, 54.8], [36.4, 55.5]], color: C.red, w: 17, at: u(1), dur: Math.max(2.5, a1 - u(1) - 0.8) },
      { pts: [[23.6, 50.6], [27.5, 50.4], [30.4, 50.3], [34.6, 48.6]], color: C.red, w: 14, at: u(1) + 0.3, dur: Math.max(2.5, a1 - u(1) - 1.0) },
    ],
    dots: [{ ll: [30.3, 59.94], r: 6 }, { ll: [37.6, 55.75], r: 7 }, { ll: [30.5, 50.45], r: 6 }, { ll: [13.4, 52.5], r: 6 }],
    labels: [
      { ll: [30.3, 59.94], text: "லெனின்கிராட்", size: 28, dy: -18, anchor: "start", dx: 10 },
      { ll: [37.6, 55.75], text: "மாஸ்கோ", size: 30, dy: -18, anchor: "start", dx: 10 },
      { ll: [30.5, 50.45], text: "கீவ்", size: 28, dy: 40 },
      { ll: [13.4, 52.5], text: "பெர்லின்", size: 26, dy: 38, cls: "mp-c" },
      { ll: [38.6, 51.5], text: "சோவியத் யூனியன்", size: 40, cls: "mp-big", op: 0.75, at: a0 + 0.3 },
      { ll: [15.5, 49.9], text: "ஜெர்மனி", size: 36, cls: "mp-big", op: 0.75, at: a0 + 0.3 },
    ],
  }),
  // N70 line 0: "1940, May 10. An attack in the west. Holland, Belgium, France."
  west1940: ({ a0, a1, u }) => {
    const f = (k) => u(2 + k);
    return {
      at: [5.2, 50.6], z: 2.4, sx: 1010, sy: 331,
      head: [`1940<span>மே 10</span>`], headAt: a0 + 0.2,
      areas: [{ ring: HELD_40, fill: C.axis }],
      plain: ["NL", "BE", "LU", "FR", "CH", "IT", "SE"],
      outlines: [
        { ring: MAIN("NL"), stroke: C.cream, w: 2.5, op: 0.55 }, { ring: MAIN("BE"), stroke: C.cream, w: 2.5, op: 0.55 }, { ring: MAIN("LU"), stroke: C.cream, w: 2, op: 0.4 }, { ring: MAIN("FR"), stroke: C.cream, w: 2.5, op: 0.55 },
      ],
      arrows: [
        { pts: [[7.6, 52.45], [6.3, 52.3], [5.0, 52.15]], color: C.red, w: 13, at: u(1), dur: 1.3 },
        { pts: [[6.8, 50.95], [5.6, 50.85], [4.5, 50.8]], color: C.red, w: 13, at: u(1) + 0.2, dur: 1.3 },
        { pts: [[6.9, 50.05], [5.4, 49.8], [3.6, 49.85], [1.9, 50.15]], color: C.red, w: 16, at: u(1) + 0.4, dur: Math.max(2.2, a1 - u(1) - 1.0) },
      ],
      labels: [
        { ll: [10.4, 51.3], text: "ஜெர்மனி", size: 42, cls: "mp-big", op: 0.85 },
        { ll: [4.4, 53.7], text: "ஹாலந்து", size: 34, at: f(0), anchor: "start" },
        { ll: [2.9, 51.42], text: "பெல்ஜியம்", size: 32, at: f(0.34), anchor: "end" },
        { ll: [2.6, 47.9], text: "பிரான்ஸ்", size: 44, cls: "mp-big", at: f(0.66) },
        { ll: [-2.2, 52.3], text: "பிரிட்டன்", size: 30, cls: "mp-c" },
      ],
    };
  },
  // N67 line 4: "The pact had a secret page. Poland to be cut in two. Half for you. Half for me."
  poland: ({ a0, a1, u }) => ({
    at: [21.6, 52], z: 2.6, sx: 1010, sy: 335,
    head: [`<span style="padding-left:0;color:${C.cream}">ரகசிய பக்கம்</span>`, "23 ஆகஸ்ட் 1939"], headAt: a0 + 0.25,
    note: "1939 எல்லைகள் · தோராயமான வரைபடம்",
    areas: [
      { ring: POLAND_39, within: eastOf(LINE_AUG), fill: C.sov, op: 0.8, at: u(2) - 0.05, dur: 0.6 },
      { ring: POLAND_39, within: westOf(LINE_AUG), fill: C.axis, op: 0.9, at: u(3) - 0.05, dur: 0.6 },
    ],
    outlines: [{ ring: POLAND_39, stroke: C.cream, w: 4, fill: "rgba(246,239,220,0.08)" }],
    lines: [{ pts: LINE_AUG, stroke: C.red, w: 7, dash: [18, 10], at: u(1) + 0.1, dur: Math.max(1.2, u(2) - u(1) - 0.3), ease: "power1.inOut" }],
    dots: [{ ll: [21.01, 52.23], r: 6 }],
    labels: [
      { ll: [21.01, 52.23], text: "வார்சா", size: 26, anchor: "start", dx: 12, dy: -12, cls: "mp-c" },
      { ll: [19.4, 51.0], text: "போலந்து", size: 54, cls: "mp-big" },
      { ll: [15.1, 51.9], text: "ஜெர்மனி", size: 35, cls: "mp-big", op: 0.8, anchor: "end" },
      { ll: [28.6, 51.3], text: "சோவியத் யூனியன்", size: 35, cls: "mp-big", op: 0.8, anchor: "start" },
    ],
  }),
  // N68 line 4, from "exactly as the secret page said": the two armies meet and Poland is gone from the map
  poland2: ({ a0, a1, u }) => ({
    at: [21.6, 52], z: 2.6, sx: 1010, sy: 335,
    head: [`1939<span>செப்டம்பர்</span>`], headAt: a0 + 0.2,
    note: "1939 எல்லைகள் · தோராயமான வரைபடம்",
    areas: [
      { ring: POLAND_39, within: westOf(LINE_SEP), fill: C.axis, op: 0.9, at: a0 + 0.35, dur: 1.2 },
      { ring: POLAND_39, within: eastOf(LINE_SEP), fill: C.sov, op: 0.8, at: a0 + 0.6, dur: 1.2 },
    ],
    outlines: [{ ring: POLAND_39, stroke: C.cream, w: 4, out: a1 - 2.0, outDur: 1.2 }, { ring: LINE_SEP, open: true, stroke: C.cream, w: 4, dash: [14, 9], at: a0 + 1.2 }],
    arrows: [
      { pts: [[15.6, 52.6], [18.0, 52.5], [20.2, 52.35]], color: C.red, w: 13, at: a0 + 0.3, dur: 1.4 },
      { pts: [[17.6, 50.0], [19.6, 50.2], [21.6, 50.5]], color: C.red, w: 11, at: a0 + 0.4, dur: 1.4 },
      { pts: [[28.4, 53.3], [26.3, 53.1], [24.4, 52.8]], color: "#e2c56a", w: 13, at: a0 + 0.6, dur: 1.4 },
      { pts: [[27.4, 50.6], [25.9, 50.4], [24.6, 50.1]], color: "#e2c56a", w: 11, at: a0 + 0.7, dur: 1.4 },
    ],
    dots: [{ ll: [21.01, 52.23], r: 6 }],
    labels: [
      { ll: [21.01, 52.23], text: "வார்சா", size: 26, anchor: "start", dx: 12, dy: -12, cls: "mp-c" },
      { ll: [19.4, 51.0], text: "போலந்து", size: 54, cls: "mp-big", out: a1 - 2.0, outDur: 1.2 },
      { ll: [15.1, 51.9], text: "ஜெர்மனி", size: 35, cls: "mp-big", op: 0.8, anchor: "end" },
      { ll: [28.6, 51.3], text: "சோவியத் யூனியன்", size: 35, cls: "mp-big", op: 0.8, anchor: "start" },
    ],
  }),
};
