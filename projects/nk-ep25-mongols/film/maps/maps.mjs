// EP25 animated maps (Kumari Kandam). Drawn from real map data, not generated:
//   coastlines and the 200 m depth line are Natural Earth (film/maps/ocean.json, built by build_geo.mjs);
//   everything imagined or estimated (the claimed continent, Sclater's land bridge, the Mauritia fragment, India's old position)
//   is a hand-drawn shape, hatched or dashed, and the map says "திட்ட வடிவம்" (schematic) on screen.
// The ice-age land is the shelf down to the 200 m line (the real fall was about 120 m; on this coast the two lines lie close together
// because the shelf edge drops steeply) and is labelled "தோராயம்" (approximate). The rising sea is shown by shrinking that land back
// towards today's coast at an even pace from every shore: a picture of the idea, not a depth-by-depth reconstruction.
// A script line asks for a map with its fx field:  map: "claim" | "lemur" | "drift" | "mauritia" | "iceage" | "cape" | "rise" | "rise2" | "verdict1" | "verdict3"
//   optional  mapFrom: n (appear at sentence n),  mapUntil: n (leave at sentence n),  mapLines: k (stay up through k lines; uu(j, i) = sentence i of the j-th of them)
// The map covers the picture area between the black bars (y 104 … 976); tag, captions and number cards stay on top of it.
import { readFileSync } from "node:fs";
import { P, dPath, cam, K } from "./proj.mjs";

const GEO = JSON.parse(readFileSync(new URL("./ocean.json", import.meta.url), "utf8"));
const r = (v) => Math.round(v * 1000) / 1000;
const BAR = 104, VH = 1080 - 2 * BAR;
const C = { deep: "#0a1c28", shallow: "#143746", land: "#3d4a45", coast: "#a3b3a8", shelf: "#b3975c", cream: "#f6efdc", gold: "#f3d48a", red: "#e0503f", halo: "rgba(5,12,18,0.92)", navy: "rgba(8,22,32,0.9)" };
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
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

/** Smooth closed shape through lon/lat points (Catmull-Rom → cubic Béziers). */
function blobPath(ll) {
  const p = ll.map(([a, b]) => P(a, b)), n = p.length; let d = "M" + p[0].map(r).join(",");
  for (let i = 0; i < n; i++) { const p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n]; d += "C" + [[p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6], p2].map((q) => q.map(r).join(",")).join(" "); }
  return d + "Z";
}
const smooth = (t) => t * t * (3 - 2 * t);

/**
 * One map. `u(i)` is the film time at which sentence i of the line starts; `uu(j, i)` the same for the j-th line the map stays up for;
 * a0/a1 are when the map comes and goes. Returns { css, inner, js } for film/fx.mjs.
 */
export function buildMap({ id, kind, a0, a1, u, uu }) {
  const M = SPEC[kind]; if (!M) throw new Error("no map called " + kind);
  const S = M({ a0, a1, u, uu });
  const D = GEO[S.view || "world"], B = D.box;
  const Z = S.z, z1 = S.z1 ?? S.z * 1.04, px = (v, e) => r(v / ((e && e.zz) || Z)); // sizes are screen px at zoom Z; an element shown after a camera move gives its own zoom as zz
  const c0 = cam(S.at[0], S.at[1], Z, S.sx ?? 960, S.sy ?? 436), c1 = cam(S.at[0], S.at[1], z1, S.sx ?? 960, S.sy ?? 436);
  let defs = "", lay = "", top = "", html = "", js = "", n = 0;
  const T = (t) => r(Math.max(a0 + 0.05, Math.min(t, a1 - 0.3)));
  const show = (sel, t, d = 0.4, op = 1) => { js += `      tl.fromTo("${sel}", { opacity: 0 }, { opacity: ${op}, duration: ${d}, ease: "power2.out" }, ${T(t)});\n`; };
  const hide = (sel, t, d = 0.5) => { js += `      tl.to("${sel}", { opacity: 0, duration: ${d}, ease: "power2.inOut" }, ${T(t)});\n`; };

  // base: deep sea everywhere, the shelf (shallower than 200 m) a lighter blue, land on top
  const [bx0, by1] = P(B[0], B[1]), [bx1, by0] = P(B[2], B[3]);
  const deepD = D.deep.map((poly) => dPath(poly)).join("");
  defs += `<path id="${id}-L" d="${dPath(D.land)}"/><path id="${id}-D" d="${deepD}"/>`;
  defs += `<pattern id="${id}-ht" patternUnits="userSpaceOnUse" width="${px(16)}" height="${px(16)}" patternTransform="rotate(38)"><rect width="${px(16)}" height="${px(16)}" fill="rgba(243,212,138,0.13)"/><rect width="${px(5)}" height="${px(16)}" fill="rgba(243,212,138,0.5)"/></pattern>`;
  let grid = ""; const gs = S.view === "south" ? 1 : 10;
  for (let lo = Math.ceil(B[0] / gs) * gs; lo <= B[2]; lo += gs) grid += `M${P(lo, B[1]).join(",")}L${P(lo, B[3]).join(",")}`;
  for (let la = Math.ceil(B[1] / gs) * gs; la <= B[3]; la += gs) grid += `M${P(B[0], la).join(",")}L${P(B[2], la).join(",")}`;
  lay += `<rect x="${bx0 - 400}" y="${by0 - 400}" width="${bx1 - bx0 + 800}" height="${by1 - by0 + 800}" fill="${C.deep}"/><rect x="${bx0}" y="${by0}" width="${bx1 - bx0}" height="${by1 - by0}" fill="${C.shallow}"/><use href="#${id}-D" fill="${C.deep}" fill-rule="evenodd"/><path class="mp-grid" stroke-width="${px(1)}" d="${grid}"/>`;

  // the shelf as land: today's land grown outwards by a stroke and cut off at the 200 m line; the stroke width (base px) is animated
  if (S.shelf) {
    const sh = S.shelf, col = sh.color || C.shelf;
    defs += `<mask id="${id}-sm" maskUnits="userSpaceOnUse" x="${bx0}" y="${by0}" width="${bx1 - bx0}" height="${by1 - by0}"><rect x="${bx0}" y="${by0}" width="${bx1 - bx0}" height="${by1 - by0}" fill="#fff"/><use href="#${id}-D" fill="#000" fill-rule="evenodd"/></mask>`;
    lay += `<g mask="url(#${id}-sm)"><use id="${id}-sh" href="#${id}-L" fill="${col}" stroke="${col}" stroke-width="${sh.from}" stroke-linejoin="round" fill-rule="evenodd"/></g>`;
    // a patch of very shallow shelf that stays land until late (Palk Bay and Adam's Bridge: under about 15 m of water today)
    if (sh.keep) { lay += `<g mask="url(#${id}-sm)"><path id="${id}-kp" d="${dPath([sh.keep.ring])}" fill="${col}"/></g>`; if (sh.keep.out != null) hide(`#${id}-kp`, sh.keep.out, sh.keep.dur ?? 1.5); }
    let w = sh.from;
    for (const st of sh.steps || []) { js += `      tl.fromTo("#${id}-sh", { attr: { "stroke-width": ${w} } }, { attr: { "stroke-width": ${st.to} }, duration: ${r(Math.max(0.2, st.dur))}, ease: "${st.ease || "power1.inOut"}", immediateRender: false }, ${T(st.at)});\n`; w = st.to; }
  }
  lay += `<use href="#${id}-L" fill="${C.land}" fill-rule="evenodd"/>`;

  // tinted areas: land inside a hand-traced polygon
  for (const A of S.areas || []) {
    const k = `${id}-a${++n}`;
    defs += `<clipPath id="${k}-c"><path d="${dPath([A.ring])}"/></clipPath>`;
    lay += `<g id="${k}" clip-path="url(#${k}-c)"${A.at != null ? ' style="opacity:0"' : ""}><use href="#${id}-L" fill="${A.fill}" fill-opacity="${A.op ?? 0.9}" fill-rule="evenodd"/></g>`;
    if (A.at != null) show(`#${k}`, A.at, A.dur ?? 0.7);
    if (A.out != null) hide(`#${k}`, A.out);
  }
  // patches painted as open sea (where a moving piece of land has not arrived yet), with a dashed outline of where it will sit
  for (const H of S.holes || []) {
    const k = `${id}-h${++n}`;
    lay += `<path id="${k}" d="${dPath([H.ring])}" fill="${C.shallow}" stroke="rgba(246,239,220,0.4)" stroke-width="${px(2)}" stroke-dasharray="${px(8)} ${px(8)}"/>`;
    if (H.out != null) hide(`#${k}`, H.out, H.outDur ?? 0.8);
  }
  lay += `<use href="#${id}-L" fill="none" stroke="${C.coast}" stroke-width="${px(1.5)}" stroke-linejoin="round" opacity="0.9"/>`;

  // imagined land: smooth closed shapes, hatched, with a dashed edge
  for (const Bl of S.blobs || []) {
    const k = `${id}-b${++n}`, d = blobPath(Bl.pts), op = Bl.op ?? 1;
    lay += `<g id="${k}" style="opacity:${Bl.at != null ? 0 : op}"><path id="${k}-f" d="${d}" fill="${Bl.fill || `url(#${id}-ht)`}"/><path d="${d}" fill="none" stroke="${Bl.stroke || C.gold}" stroke-width="${px(Bl.w ?? 3.5)}" stroke-dasharray="${px(14)} ${px(10)}" stroke-linejoin="round"/></g>`;
    if (Bl.at != null) show(`#${k}`, Bl.at, Bl.dur ?? 1.0, op);
    if (Bl.unfill != null) hide(`#${k}-f`, Bl.unfill, 1.2);
    if (Bl.dim != null) js += `      tl.to("#${k}", { opacity: ${Bl.dimTo ?? 0.35}, duration: 0.8, ease: "power2.inOut" }, ${T(Bl.dim)});\n`;
    if (Bl.out != null) hide(`#${k}`, Bl.out, 0.8);
  }
  // land that moves: the coast inside a ring, turned and carried along a straight track (schematic plate motion)
  for (const Mv of S.movers || []) {
    const k = `${id}-m${++n}`, [cx, cy] = P(Mv.centre[0], Mv.centre[1]), th = (Mv.rot * Math.PI) / 180;
    const [ax, ay] = P(Mv.anchor[0], Mv.anchor[1]), [tx, ty] = P(Mv.to[0], Mv.to[1]);
    // where the anchor lands after turning about the centre; the start offset puts it on the target
    const rx = cx + (ax - cx) * Math.cos(th) - (ay - cy) * Math.sin(th), ry = cy + (ax - cx) * Math.sin(th) + (ay - cy) * Math.cos(th);
    const dx = tx - rx, dy = ty - ry;
    const tf = (p) => `translate(${r(dx * (1 - p))} ${r(dy * (1 - p))}) rotate(${r(Mv.rot * (1 - p))} ${cx} ${cy})`;
    defs += `<clipPath id="${k}-c"><path d="${dPath([Mv.ring])}"/></clipPath>`;
    top += `<g id="${k}" transform="${tf(0)}"><g clip-path="url(#${k}-c)"><use href="#${id}-L" fill="${Mv.fill || C.shelf}" fill-rule="evenodd"/><use href="#${id}-L" fill="none" stroke="${C.cream}" stroke-width="${px(1.5)}" opacity="0.8"/></g></g>`;
    const t0 = T(Mv.keys[0][0]), t1 = T(Mv.keys.at(-1)[0]), F = Math.max(2, Math.round((t1 - t0) * 30));
    const prog = (t) => { let i = 1; while (i < Mv.keys.length - 1 && T(Mv.keys[i][0]) < t) i++; const [ta, pa] = [T(Mv.keys[i - 1][0]), Mv.keys[i - 1][1]], [tb, pb] = [T(Mv.keys[i][0]), Mv.keys[i][1]]; return pa + (pb - pa) * smooth(Math.max(0, Math.min(1, (t - ta) / (tb - ta || 1)))); };
    js += `      { const Q = ${JSON.stringify(Array.from({ length: F + 1 }, (_, f) => tf(prog(t0 + f / 30))))}; Q.forEach((q, f) => tl.set("#${k}", { attr: { transform: q } }, ${t0} + f / 30)); }\n`;
  }
  // outlines (closed or open), faded in
  for (const O of S.outlines || []) {
    const k = `${id}-o${++n}`, d = O.open ? curve(O.ring) : null, path = O.open ? d.d : dPath([O.ring]);
    top += `<path id="${k}" d="${path}" fill="${O.fill || "none"}" stroke="${O.stroke || C.cream}" stroke-width="${px(O.w ?? 3)}" stroke-linejoin="round" stroke-linecap="round"${O.dash ? ` stroke-dasharray="${O.dash.map(px).join(" ")}"` : ""} style="opacity:${O.at != null ? 0 : (O.op ?? 1)}"/>`;
    if (O.at != null) js += `      tl.fromTo("#${k}", { opacity: 0 }, { opacity: ${O.op ?? 1}, duration: ${O.dur ?? 0.5}, ease: "power2.out" }, ${T(O.at)});\n`;
    if (O.out != null) hide(`#${k}`, O.out, O.outDur ?? 0.8);
  }
  // lines drawn along their length (a wipe: the dashes sit under a mask line that grows)
  for (const Ln of S.lines || []) {
    const k = `${id}-l${++n}`, cv = curve(Ln.pts), L = r(cv.len + 2), dur = Ln.dur ?? 1.2;
    if (Ln.dash) {
      defs += `<mask id="${k}-m" maskUnits="userSpaceOnUse" x="-3000" y="-3000" width="6000" height="6000"><path id="${k}-mp" d="${cv.d}" fill="none" stroke="#fff" stroke-width="${px((Ln.w ?? 4) * 3, Ln)}" stroke-dasharray="${L} ${L}" stroke-dashoffset="${L}"/></mask>`;
      top += `<path d="${cv.d}" mask="url(#${k}-m)" fill="none" stroke="${Ln.stroke || C.cream}" stroke-width="${px(Ln.w ?? 4, Ln)}" stroke-dasharray="${Ln.dash.map((v) => px(v, Ln)).join(" ")}" stroke-linecap="butt" opacity="${Ln.op ?? 1}"/>`;
      js += `      tl.fromTo("#${k}-mp", { attr: { "stroke-dashoffset": ${L} } }, { attr: { "stroke-dashoffset": 0 }, duration: ${dur}, ease: "${Ln.ease || "power2.out"}" }, ${T(Ln.at)});\n`;
    } else {
      top += `<path id="${k}" d="${cv.d}" fill="none" stroke="${Ln.stroke || C.cream}" stroke-width="${px(Ln.w ?? 4)}" stroke-linecap="round" stroke-dasharray="${L} ${L}" stroke-dashoffset="${L}" opacity="${Ln.op ?? 1}"/>`;
      js += `      tl.fromTo("#${k}", { attr: { "stroke-dashoffset": ${L} } }, { attr: { "stroke-dashoffset": 0 }, duration: ${dur}, ease: "${Ln.ease || "power2.out"}" }, ${T(Ln.at)});\n`;
    }
  }
  // a red cross struck over a place: two strokes drawn one after the other
  for (const X of S.cross || []) {
    const [x, y] = P(X.ll[0], X.ll[1]), hw = px(X.w / 2), hh = px(X.h / 2), L = r(2 * Math.hypot(hw, hh) + 1);
    [[-1, -1, 1, 1], [1, -1, -1, 1]].forEach((q, i) => {
      const k = `${id}-x${++n}`;
      top += `<path id="${k}" d="M${r(x + q[0] * hw)},${r(y + q[1] * hh)}L${r(x + q[2] * hw)},${r(y + q[3] * hh)}" fill="none" stroke="${C.red}" stroke-width="${px(X.sw ?? 16)}" stroke-linecap="round" stroke-dasharray="${L} ${L}" stroke-dashoffset="${L}"/>`;
      js += `      tl.fromTo("#${k}", { attr: { "stroke-dashoffset": ${L} } }, { attr: { "stroke-dashoffset": 0 }, duration: 0.35, ease: "power2.out" }, ${T(X.at + i * 0.3)});\n`;
    });
  }
  // dots (places) with an optional pulse
  for (const Dt of S.dots || []) {
    const k = `${id}-d${++n}`, [x, y] = P(Dt.ll[0], Dt.ll[1]), col = Dt.color || C.cream;
    top += `<g id="${k}"${Dt.at != null ? ' style="opacity:0"' : ""}><circle cx="${x}" cy="${y}" r="${px(Dt.r ?? 6, Dt)}" fill="${col}" stroke="${C.halo}" stroke-width="${px(2, Dt)}"/>${Dt.pulse ? `<circle id="${k}-g" cx="${x}" cy="${y}" r="${px((Dt.r ?? 6) * 2.2, Dt)}" fill="none" stroke="${col}" stroke-width="${px(2.5, Dt)}"/>` : ""}</g>`;
    if (Dt.at != null) show(`#${k}`, Dt.at, 0.3);
    if (Dt.pulse) { const t0 = T(Dt.at ?? a0 + 0.3), rep = Math.max(0, Math.floor((a1 - t0 - 0.3) / 1.3) - 1); js += `      tl.fromTo("#${k}-g", { scale: 0.5, opacity: 1, svgOrigin: "${x} ${y}" }, { scale: 3, opacity: 0, duration: 1.3, repeat: ${rep}, ease: "power1.out" }, ${t0});\n`; }
  }
  // labels inside the map (they move with the camera)
  for (const Lb of S.labels || []) {
    const k = `${id}-t${++n}`, [x, y] = P(Lb.ll[0], Lb.ll[1]), size = (Lb.size ?? 30) * 1.28;
    top += `<text id="${k}" x="${r(x + px(Lb.dx ?? 0, Lb))}" y="${r(y + px(Lb.dy ?? 0, Lb))}" font-size="${px(size, Lb)}" text-anchor="${Lb.anchor || "middle"}" class="${Lb.cls || "mp-t"}" stroke-width="${px(Lb.cls === "mp-sea" ? 0 : size * 0.2, Lb)}"${Lb.fill ? ` fill="${Lb.fill}"` : ""}${Lb.at != null ? ' style="opacity:0"' : ""}>${esc(Lb.text)}</text>`;
    if (Lb.at != null) js += `      tl.fromTo("#${k}", { opacity: 0 }, { opacity: ${Lb.op ?? 1}, duration: 0.4, ease: "power2.out" }, ${T(Lb.at)});\n`;
    if (Lb.out != null) hide(`#${k}`, Lb.out, Lb.outDur ?? 0.8);
  }
  // screen-space text: headings at the top left (each replaces the one before) and a legend under them
  const heads = S.heads || (S.head ? [{ html: S.head[0], sub: S.head[1], at: S.headAt ?? a0 + 0.3 }] : []);
  heads.forEach((h, i) => {
    html += `<div id="${id}-hd${i}" class="mp-hd"><div class="mp-h1">${h.html}</div>${h.sub ? `<div class="mp-h2">${esc(h.sub)}</div>` : ""}</div>`;
    js += `      tl.fromTo("#${id}-hd${i}", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }, ${T(h.at)});\n`;
    if (heads[i + 1]) js += `      tl.to("#${id}-hd${i}", { opacity: 0, duration: 0.25, ease: "power2.in" }, ${r(T(heads[i + 1].at) - 0.25)});\n`;
    else if (h.out != null) js += `      tl.to("#${id}-hd${i}", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${T(h.out)});\n`; // a stat card takes this corner
  });
  (S.legend || []).forEach((g, i) => {
    html += `<div id="${id}-lg${i}" class="mp-lg" style="top:${(heads.length ? (heads[0].sub ? 196 : 138) : 34) + i * 52}px${g.bg ? ";left:56px;padding:3px 18px 3px 14px;border-radius:8px;background:rgba(8,22,32,0.86)" : ""}"><span class="mp-sw" style="background:${g.hatch ? "repeating-linear-gradient(128deg, rgba(243,212,138,0.6) 0 4px, rgba(243,212,138,0.14) 4px 11px)" : g.color}"></span>${esc(g.text)}</div>`;
    js += `      tl.fromTo("#${id}-lg${i}", { opacity: 0 }, { opacity: 1, duration: 0.4 }, ${T(g.at ?? a0 + 0.5)});\n`;
    if (g.out != null) js += `      tl.to("#${id}-lg${i}", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${T(g.out)});\n`;
  });
  if (S.note) html += `<div class="mp-note">${esc(S.note)}</div>`;

  const gid = `${id}-gr`, G = Array.from({ length: 24 }, (_, i) => [(i * 97) % 240, (i * 151 + 40) % 240]);
  const css = `
    #${id}-in { position: absolute; left: 0; top: ${BAR}px; width: 1920px; height: ${VH}px; overflow: hidden; opacity: 0; background: ${C.deep}; }
    #${id}-cam { position: absolute; left: 0; top: 0; width: 1920px; height: ${VH}px; transform-origin: 0 0; }
    #${id}-cam svg { position: absolute; left: 0; top: 0; overflow: visible; }
    #${gid} { position: absolute; left: -256px; top: -256px; width: 2432px; height: 1640px; background: url("assets/tex/grain.png"); mix-blend-mode: overlay; opacity: 0.16; pointer-events: none; }`;
  const inner = `      <div id="${id}-in"><div id="${id}-cam"><svg width="1920" height="${VH}" viewBox="0 0 1920 ${VH}"><defs>${defs}</defs>${lay}${top}</svg></div><div class="mp-vig"></div>${html}<div id="${gid}" data-layout-ignore></div></div>`;
  js = `      tl.fromTo("#${id}-in", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, ${r(a0)});
      tl.to("#${id}-in", { opacity: 0, duration: 0.4, ease: "power2.in" }, ${r(a1 - 0.42)});
${S.cams ? `      tl.set("#${id}-cam", { x: ${c0.x}, y: ${c0.y}, scale: ${c0.scale}, transformOrigin: "0 0", force3D: false }, 0);\n` + S.cams.map((m) => { const c = cam(m.at[0], m.at[1], m.z, S.sx ?? 960, S.sy ?? 436); return `      tl.to("#${id}-cam", { x: ${c.x}, y: ${c.y}, scale: ${c.scale}, duration: ${m.dur ?? 1.6}, ease: "power2.inOut" }, ${T(m.t)});`; }).join("\n") : `      tl.fromTo("#${id}-cam", { x: ${c0.x}, y: ${c0.y}, scale: ${c0.scale}, transformOrigin: "0 0", force3D: false }, { x: ${c1.x}, y: ${c1.y}, scale: ${c1.scale}, duration: ${r(a1 - a0)}, ease: "none" }, ${r(a0)});`}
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
    .mp-dk { font-family: "NK Sans Tamil", sans-serif; font-weight: 700; paint-order: stroke; stroke: rgba(246,239,220,0.55); stroke-linejoin: round; }
    .mp-note { position: absolute; right: 60px; top: 26px; font: 500 26px/1.3 "NK Sans Tamil", sans-serif; color: rgba(217,226,220,0.5); }`;

// ── hand-drawn shapes (lon, lat): all schematic ─────────────────────────────────────────────────────────────────────────────
// the continent of the popular 20th-century maps: from the Cape south, west to Madagascar, east to Australia
const CLAIM = [[77.5, 8.0], [82, 5.5], [88, 1], [97, -6], [108, -15], [113, -24], [108, -31], [92, -35], [72, -35.5], [56, -33], [47, -28], [44, -18], [48, -8], [58, -1], [68, 4], [74, 7]];
// Sclater's land bridge of 1864: Madagascar to the tip of India and Sri Lanka
const BRIDGE = [[49.5, -12.5], [53, -8.5], [61, -2.5], [69, 3.5], [75, 8], [78, 9], [81, 6.5], [77, 0.5], [69, -6.5], [60, -14], [52, -20.5], [49, -18]];
// the buried fragment under Mauritius (about a quarter of Madagascar's area, shape unknown)
const MAURITIA = [[56.9, -21.2], [58.3, -20.8], [59.3, -18], [60.0, -15], [59.0, -14.2], [57.8, -16.5], [56.6, -19.5]];
// the Indian plate's land today (India south of the Himalaya, Bangladesh, Sri Lanka)
const INDIA = [[67.2, 23.6], [70.2, 28], [73.3, 31.6], [75.5, 33.6], [78.8, 31.4], [81, 30], [84, 28.3], [88, 27.4], [89.6, 26.4], [92.2, 26.1], [92.6, 22], [91.6, 20.8], [88, 20.4], [84.5, 17], [82.8, 5.4], [79, 5], [76.3, 7.4], [72, 18.4], [69.4, 20.3], [67.2, 22.4]];
const MADA = [[42.5, -11], [51.5, -11], [51.5, -26.5], [42.5, -26.5]];
const HIMALAYA = [[73.8, 34.2], [77, 32.2], [80.2, 30.1], [84, 28.3], [88, 27.5], [92, 27.8], [95.2, 28.6]];
const CAPE = [77.55, 8.08], RAMES = [79.31, 9.29], MANNAR = [79.9, 8.98], MAURITIUS = [57.55, -20.25];
const SOUTH = { view: "south", at: [79.6, 9.6], z: 9.5, z1: 9.8 };
const FULL = 15; // stroke width (base px: 0.75° each side of the coast) that covers the whole shelf
const PALK = [[79.0, 10.45], [79.9, 10.4], [80.45, 9.9], [80.15, 9.3], [79.98, 8.88], [79.6, 8.88], [79.2, 9.12], [78.85, 9.25], [78.85, 9.9]];

const SPEC = {
  // N02 line 0: "You will have seen a map of a great land spread across the whole Indian Ocean."
  claim: ({ a0 }) => ({
    at: [80, -8], z: 1.5,
    note: "திட்ட வடிவம்",
    legend: [{ hatch: true, text: "பிற்கால வரைபடங்கள் காட்டற நிலம்", at: a0 + 1.0 }],
    blobs: [{ pts: CLAIM, at: a0 + 0.5, dur: 1.4 }],
    dots: [{ ll: CAPE, r: 6, color: C.gold, pulse: true }],
    labels: [
      { ll: [78.5, 15.5], text: "இந்தியா", size: 34, cls: "mp-big" },
      { ll: [35, -9], text: "ஆப்பிரிக்கா", size: 32, cls: "mp-big", op: 0.8 },
      { ll: [126, -25], text: "ஆஸ்திரேலியா", size: 30, cls: "mp-big", op: 0.8 },
      { ll: [80, -15], text: "குமரிக்கண்டம்?", size: 58, cls: "mp-big", fill: C.gold, at: a0 + 1.3 },
    ],
  }),
  // N06 lines 2–3: lemurs in Madagascar, lorises in India and Sri Lanka, 4,000 km of sea; Sclater's sunken land between them
  lemur: ({ a0, a1, uu }) => ({
    at: [66, -4], z: 1.6,
    note: "திட்ட வடிவம்",
    heads: [{ html: `1864<span>ஸ்க்லேட்டரின் ஊகம்</span>`, at: uu(1, 1) }],
    areas: [{ ring: MADA, fill: C.gold, at: a0 + 0.4 }, { ring: INDIA, fill: C.gold, at: uu(0, 0) + 1.6 }],
    lines: [{ pts: [[49.6, -12.6], [63, -1.5], [77.2, 8.0]], stroke: C.cream, w: 4, dash: [14, 10], at: uu(0, 2), dur: 1.5 }],
    blobs: [{ pts: BRIDGE, at: uu(1, 2), dur: 1.6, unfill: uu(1, 3) + 0.8 }],
    labels: [
      { ll: [52, -24.5], text: "மடகாஸ்கர் · லெமூர்", size: 30, anchor: "start", at: a0 + 0.4 },
      { ll: [79, 17.2], text: "இந்தியா, இலங்கை · தேவாங்கு", size: 30, at: uu(0, 0) + 1.6 },
      { ll: [61.5, 2.5], text: "4,000 கி.மீ கடல்", size: 34, fill: C.gold, at: uu(0, 2) + 0.6, out: uu(1, 2) - 0.3, outDur: 0.4 },
      { ll: [64, -4], text: "மூழ்கின நிலம்?", size: 40, cls: "mp-big", fill: C.gold, at: uu(1, 2) + 1.0 },
      { ll: [29, -4], text: "ஆப்பிரிக்கா", size: 30, cls: "mp-big", op: 0.7 },
    ],
  }),
  // N13 lines 3–4: India leaves Madagascar about 88 million years ago, runs north, meets Asia about 50 million years ago
  drift: ({ a0, a1, uu }) => ({
    at: [74, 1], z: 1.18, z1: 1.21,
    note: "திட்ட வடிவம்",   // kept short: the longer note ("Africa held fixed") ran under the இமயமலை label
    heads: [{ html: `8.8 கோடி<span>வருஷம் முன்னாடி</span>`, at: uu(0, 1) }, { html: `5 கோடி<span>வருஷம் முன்னாடி</span>`, at: uu(1, 2) }],
    legend: [{ color: C.shelf, text: "இந்தியா", at: a0 + 0.5 }],
    holes: [{ ring: INDIA, out: uu(1, 2) + 1.2 }],
    movers: [{ ring: INDIA, centre: [79, 20], rot: 35, anchor: [75, 14], to: [51.6, -17.5], keys: [[uu(0, 2), 0], [uu(1, 2) + 1.6, 1]] }],
    outlines: [{ ring: HIMALAYA, open: true, stroke: C.cream, w: 7, at: uu(1, 3) + 0.6 }],
    labels: [
      { ll: [42, -27.5], text: "மடகாஸ்கர்", size: 26, anchor: "end" },
      { ll: [28, -3], text: "ஆப்பிரிக்கா", size: 32, cls: "mp-big", op: 0.8 },
      { ll: [108, 24.5], text: "ஆசியா", size: 36, cls: "mp-big", op: 0.8 },
      { ll: [86.5, 31.2], text: "இமயமலை", size: 32, fill: C.gold, anchor: "start", at: uu(1, 3) + 0.9 },
    ],
  }),
  // N14 lines 3–4: the fragment buried under Mauritius; about a quarter of Madagascar
  mauritia: ({ a0, uu }) => ({
    at: [62, -10], z: 2.0,   // centre moved south so Mauritius and its label sit above the captions
    note: "அளவு, வடிவம்: திட்டம்",
    legend: [{ hatch: true, text: "கடல் தரைக்கு அடியில புதைஞ்ச கண்டத் துண்டு", at: uu(0, 1) + 0.6 }],
    blobs: [{ pts: MAURITIA, at: uu(0, 1), dur: 1.2 }],
    areas: [{ ring: MADA, fill: C.gold, op: 0.55, at: uu(1, 1) }],
    dots: [{ ll: MAURITIUS, r: 7, color: C.gold, pulse: true }],
    labels: [
      { ll: MAURITIUS, text: "மொரீஷியஸ்", size: 28, anchor: "start", dx: 16, dy: 34, cls: "mp-c" },
      { ll: [61, -17], text: "மொரீஷியா", size: 40, cls: "mp-big", fill: C.gold, anchor: "start", at: uu(0, 3) },
      { ll: [48.5, -10.4], text: "மடகாஸ்கர்", size: 30 },
      { ll: [78.6, 9.2], text: "இந்தியா", size: 32, cls: "mp-big", op: 0.85 },
      { ll: [35, -6], text: "ஆப்பிரிக்கா", size: 30, cls: "mp-big", op: 0.7 },
    ],
  }),
  // N15 lines 4–6: the map of south India 20,000 years ago; then in to Palk Strait (dry land); then the Gulf of Mannar
  iceage: ({ a0, uu }) => ({
    ...SOUTH,
    cams: [{ at: [79.75, 9.25], z: 30, t: uu(1, 0) + 0.2, dur: 1.8 }, { at: [79.05, 8.75], z: 19, t: uu(2, 0) - 0.3, dur: 1.8 }],
    heads: [{ html: `20,000<span>வருஷம் முன்னாடி</span>`, at: a0 + 0.3, out: uu(2, 0) - 0.5 }],   // the 36,000 sq km stat card takes this corner on line 6
    legend: [{ color: C.shelf, text: "அப்போ வெளிய இருந்த நிலம் (தோராயம்)", at: a0 + 1.4, out: uu(2, 0) - 0.5 }, { color: C.land, text: "இன்னிக்கு இருக்கற நிலம்", at: a0 + 1.6, out: uu(2, 0) - 0.5 }],
    shelf: { from: 0, steps: [{ to: FULL, at: a0 + 0.5, dur: 2.6, ease: "power1.out" }] },
    dots: [{ ll: RAMES, r: 7, zz: 30, at: uu(1, 3) }, { ll: MANNAR, r: 7, zz: 30, at: uu(1, 3) + 0.5 }],
    lines: [{ pts: [RAMES, [79.6, 9.17], MANNAR], stroke: C.halo, w: 5, dash: [12, 9], zz: 30, at: uu(1, 3) + 0.3, dur: 1.4 }],
    labels: [
      { ll: [78.2, 11.1], text: "தமிழ்நாடு", size: 34, cls: "mp-big", op: 0.85, out: uu(1, 0), outDur: 0.5 },
      { ll: [80.75, 7.75], text: "இலங்கை", size: 32, cls: "mp-big", op: 0.85, out: uu(1, 0), outDur: 0.5 },
      { ll: [79.75, 9.75], text: "பாக் நீரிணை: முழுக்க தரை", size: 34, zz: 30, fill: C.halo, cls: "mp-dk", at: uu(1, 1), out: uu(2, 0) - 0.4, outDur: 0.4 },
      { ll: RAMES, text: "ராமேஸ்வரம்", size: 30, zz: 30, anchor: "end", dx: -16, dy: -10, at: uu(1, 3), out: uu(2, 0) - 0.4, outDur: 0.4 },
      { ll: MANNAR, text: "மன்னார்", size: 30, zz: 30, anchor: "start", dx: 16, dy: 30, at: uu(1, 3) + 0.5, out: uu(2, 0) - 0.4, outDur: 0.4 },
      { ll: [80.6, 8.55], text: "இலங்கை", size: 34, zz: 30, cls: "mp-big", op: 0.9, at: uu(1, 0) + 1.6, out: uu(2, 0) - 0.4, outDur: 0.4 },
      { ll: [77.9, 9.2], text: "தமிழ்நாடு", size: 34, zz: 30, cls: "mp-big", op: 0.9, at: uu(1, 0) + 1.6, out: uu(2, 0) - 0.4, outDur: 0.4 },
      { ll: [78.85, 8.55], text: "மன்னார் வளைகுடா", size: 34, zz: 19, at: uu(2, 0) + 1.2 },
      { ll: [80.7, 7.9], text: "இலங்கை", size: 34, zz: 19, cls: "mp-big", op: 0.9, at: uu(2, 0) + 1.2 },
      { ll: [77.5, 8.95], text: "தமிழ்நாடு", size: 34, zz: 19, cls: "mp-big", op: 0.9, at: uu(2, 0) + 1.2 },   // below the stat card
    ],
  }),
  // N16 lines 0–1: the Cape was not a shore; Wadge Bank runs about 80 km south
  cape: ({ a0, uu }) => ({
    view: "south", at: [77.75, 7.72], z: 46, z1: 47.5,
    heads: [{ html: `20,000<span>வருஷம் முன்னாடி</span>`, at: a0 + 0.3 }],
    legend: [{ color: C.shelf, text: "அப்போ வெளிய இருந்த நிலம் (தோராயம்)", at: a0 + 0.6 }],
    shelf: { from: FULL },
    dots: [{ ll: CAPE, r: 8, color: C.cream, pulse: true }],
    lines: [{ pts: [[77.55, 8.05], [77.55, 7.36]], stroke: C.halo, w: 5, dash: [12, 8], at: uu(0, 5), dur: 1.2 }],
    labels: [
      { ll: CAPE, text: "கன்னியாகுமரி", size: 34, dy: -26 },
      { ll: [77.2, 7.66], text: "வாட்ஜ் பேங்க்", size: 36, cls: "mp-dk", fill: C.halo, anchor: "end", at: uu(0, 3) },
      { ll: [77.6, 7.72], text: "80 கி.மீ", size: 32, cls: "mp-dk", fill: C.halo, anchor: "start", at: uu(0, 5) + 0.5 },
      { ll: [78.75, 7.6], text: "இந்தியப் பெருங்கடல்", size: 34, cls: "mp-sea" },   // was at 7.0, behind the captions
    ],
  }),
  // N16 lines 3–4: the ice melts, the sea climbs; about 14,600 years ago, 20 m in under 500 years
  rise: ({ a0, a1, uu }) => ({
    ...SOUTH,
    heads: [{ html: `20,000<span>வருஷம் முன்னாடி</span>`, at: a0 + 0.3, out: uu(1, 1) - 0.5 }],   // the "20 m" stat card (line 4) takes this corner and carries the 14,600 date
    legend: [{ color: C.shelf, text: "கடல் இன்னும் மூடாத நிலம் (தோராயம்)", at: a0 + 0.6, out: uu(1, 1) - 0.5 }],
    shelf: { from: FULL, keep: { ring: PALK }, steps: [{ to: 10, at: uu(0, 1), dur: uu(1, 1) - uu(0, 1) }, { to: 6, at: uu(1, 1) + 0.3, dur: 3.2, ease: "power2.inOut" }, { to: 5, at: uu(1, 1) + 3.6, dur: Math.max(0.5, a1 - uu(1, 1) - 4.2), ease: "none" }] },
    labels: [{ ll: [78.0, 10.1], text: "தமிழ்நாடு", size: 34, cls: "mp-big", op: 0.85 }, { ll: [80.75, 7.75], text: "இலங்கை", size: 32, cls: "mp-big", op: 0.85 }],   // Tamil Nadu label kept below the stat card
  }),
  // N16 line 6: about 7,000 years ago the sea is near today's level; Palk Strait fills; Sri Lanka is an island
  rise2: ({ a0, a1, u }) => ({
    ...SOUTH,
    heads: [{ html: `7,000<span>வருஷம் முன்னாடி</span>`, at: a0 + 0.3 }],
    shelf: { from: 5, keep: { ring: PALK, out: u(1), dur: Math.max(1, u(2) - u(1)) }, steps: [{ to: 1.2, at: a0 + 0.3, dur: Math.max(1, u(1) - a0 - 0.3) }, { to: 0, at: u(1), dur: Math.max(1, u(2) - u(1)) }] },
    labels: [
      { ll: [78.2, 11.1], text: "தமிழ்நாடு", size: 34, cls: "mp-big", op: 0.85 },
      { ll: [80.75, 7.75], text: "இலங்கை", size: 32, cls: "mp-big", op: 0.85 },
      { ll: [79.75, 9.85], text: "பாக் நீரிணை", size: 28, at: u(1) + 0.8 },
    ],
  }),
  // N21 line 1: the continent, struck out
  verdict1: ({ a0, u }) => ({
    at: [80, -8], z: 1.5,
    note: "திட்ட வடிவம்",
    blobs: [{ pts: CLAIM, dim: u(3) + 0.8 }],
    cross: [{ ll: [80, -14], w: 560, h: 420, sw: 22, at: u(3) }],
    labels: [
      { ll: [78.5, 15.5], text: "இந்தியா", size: 34, cls: "mp-big" },
      { ll: [35, -9], text: "ஆப்பிரிக்கா", size: 32, cls: "mp-big", op: 0.8 },
      { ll: [126, -25], text: "ஆஸ்திரேலியா", size: 30, cls: "mp-big", op: 0.8 },
    ],
  }),
  // N21 line 3: the land the sea took, kept
  verdict3: ({ a0, u }) => ({
    ...SOUTH,
    legend: [{ color: C.gold, text: "கடல் கொண்ட நிலம் (தோராயம்)", at: a0 + 0.8, out: u(4) - 0.5, bg: true }],   // bg: a dark plate, the row runs onto the gold land;   // the verdict card takes this corner
    shelf: { from: 0, color: C.gold, steps: [{ to: FULL, at: a0 + 0.4, dur: 2.2, ease: "power2.out" }] },
    dots: [{ ll: CAPE, r: 6, pulse: true }],
    labels: [
      { ll: [78.0, 10.1], text: "தமிழ்நாடு", size: 34, cls: "mp-big", op: 0.85 },   // below the verdict card
      { ll: [80.75, 7.75], text: "இலங்கை", size: 32, cls: "mp-big", op: 0.85 },
      { ll: CAPE, text: "குமரி", size: 26, cls: "mp-c", anchor: "end", dx: -12, dy: -8 },
    ],
  }),
};
