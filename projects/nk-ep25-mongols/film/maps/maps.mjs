// EP25 animated maps (the Mongols and India). Drawn from real map data, not generated:
//   coasts, the big lakes and the rivers are Natural Earth (film/maps/geo.json, built by build_geo.mjs).
//   Everything estimated is hand-drawn and says so on screen: the extent of a state is a hatched shape with "திட்ட வடிவம்" (schematic),
//   and a line of march is a smooth curve through a few known places with "பாதை தோராயம்" (route approximate).
//   The place of the battle on the Indus in 1221 is not known exactly and is marked "தோராய இடம்".
// A script line asks for a map with its fx field:  map: "<kind>"   (kinds: see SPEC at the end of this file)
//   optional  mapFrom: n (appear at sentence n),  mapUntil: n (leave at sentence n),  mapLines: k (stay up through k lines; uu(j, i) = sentence i of the j-th of them)
// The map covers the picture area between the black bars (y 104 … 976); tag, captions and number cards stay on top of it.
import { readFileSync } from "node:fs";
import { P, dPath, cam, K } from "./proj.mjs";

const GEO = JSON.parse(readFileSync(new URL("./geo.json", import.meta.url), "utf8"));
const r = (v) => Math.round(v * 1000) / 1000;
const BAR = 104, VH = 1080 - 2 * BAR;
const C = { deep: "#0b1a24", shallow: "#143746", land: "#463f33", coast: "#b3a98e", river: "#4f8ea6", shelf: "#b3975c", cream: "#f6efdc", gold: "#f3d48a", red: "#e0503f", halo: "rgba(12,10,8,0.92)", navy: "rgba(8,22,32,0.86)" };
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
  // lakes (the Caspian and Aral seas are lakes in this data) and rivers: a faint net of the large rivers, then the ones this map lights up
  if (D.lakes && D.lakes.length) lay += `<path d="${dPath(D.lakes)}" fill="${C.shallow}" stroke="${C.coast}" stroke-width="${px(1.2)}" stroke-opacity="0.7"/>`;
  if (GEO.rivers && S.net !== false) lay += `<path d="${[...GEO.rivers.net, ...Object.values(GEO.rivers.named).flat()].map((l) => dPath([l], false)).join("")}" fill="none" stroke="${C.river}" stroke-width="${px(S.netW ?? 1.6)}" stroke-linejoin="round" stroke-linecap="round" opacity="${S.netOp ?? 0.55}"/>`;
  for (const Rv of S.rivers || []) {
    const k = `${id}-r${++n}`;
    top += `<path id="${k}" d="${GEO.rivers.named[Rv.name].map((l) => dPath([l], false)).join("")}" fill="none" stroke="${Rv.color || "#7cc4dc"}" stroke-width="${px(Rv.w ?? 4)}" stroke-linejoin="round" stroke-linecap="round" style="opacity:${Rv.at != null ? 0 : 1}"/>`;
    if (Rv.at != null) show(`#${k}`, Rv.at, 0.6);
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

// ── places (lon, lat) ───────────────────────────────────────────────────────────────────────────────────────────────────────
const DELHI = [77.21, 28.61], LAHORE = [74.34, 31.55], MULTAN = [71.47, 30.2], KABUL = [69.17, 34.53], GHAZNI = [68.42, 33.55], KANDAHAR = [65.71, 31.61];
const PARWAN = [69.2, 35.0], INDUS1221 = [72.25, 33.8]; // the 1221 battle: near Nilab or near Kalabagh, not settled; drawn between and marked approximate
const SAMARKAND = [66.97, 39.65], BUKHARA = [64.42, 39.77], KIEV = [30.52, 50.45], BAGHDAD = [44.4, 33.33], HANGZHOU = [120.15, 30.27], BEIJING = [116.4, 39.9];
const CHITTOR = [74.65, 24.88], WARANGAL = [79.59, 17.97], DEVAGIRI = [75.21, 19.94], DWARA = [76.0, 13.21], MADURAI = [78.12, 9.92];
const AMROHA = [78.47, 28.9], KILI = [77.2, 28.82], PANIPAT = [76.97, 29.39], DIPALPUR = [73.52, 30.67], PESHAWAR = [71.58, 34.01], SAMANA = [76.19, 30.15], BHATINDA = [74.95, 30.21], SUNAM = [75.8, 30.13];
// ── hand-drawn shapes (lon, lat): all schematic ─────────────────────────────────────────────────────────────────────────────
const KHWAREZM = [[50, 37], [53, 42], [58, 44.5], [64, 44], [69, 42], [72, 38], [70.5, 33.5], [66, 29.5], [61, 26.5], [55, 27], [50, 30], [47, 34]];
const YUAN = [[92, 48], [105, 53], [120, 53], [128, 46], [122, 38], [121, 30], [115, 23], [108, 22], [100, 24], [98, 30], [92, 36], [88, 44]];
const ILKHAN = [[38, 38], [45, 41], [52, 40], [58, 38], [62, 36.5], [63, 31], [61, 26], [55, 26.5], [49, 29.5], [44, 31], [40, 34]];
const HORDE = [[28, 48], [32, 54], [45, 57], [60, 56], [72, 53], [70, 47], [60, 45], [52, 44.5], [47, 44], [40, 45.5], [33, 45.5]];
const CHAGATAI = [[62, 42], [68, 45], [78, 46.5], [86, 45], [87, 40], [80, 37], [73, 36.5], [70.5, 34], [67, 33], [64, 36.5]];
const WEST_PUNJAB = [[70.2, 34.2], [73.2, 33.9], [74.9, 32.6], [75.1, 31.6], [74.2, 30.6], [72.6, 30.9], [71.6, 31.6], [70.4, 32.6]];
const F1 = "rgba(224,80,63,0.30)", F2 = "rgba(243,212,138,0.26)", F3 = "rgba(124,196,220,0.24)", F4 = "rgba(170,200,130,0.24)";
const PUNJAB = { at: [73.6, 30.5], z: 13.5 };   // 65–82°E, 27.3–33.7°N; Delhi clear of the captions
const WIDE = { at: [78, 37], z: 2.25, netOp: 0.4 }; // 27–129°E, 17.6–56.4°N

const four = (t) => ({
  ...WIDE, note: "திட்ட வடிவம்",
  blobs: [
    { pts: YUAN, fill: F2, stroke: C.gold, at: t.china, dim: t.dim },
    { pts: ILKHAN, fill: F3, stroke: "#7cc4dc", at: t.iran, dim: t.dim },
    { pts: HORDE, fill: F4, stroke: "#aac882", at: t.russia, dim: t.dim },
    { pts: CHAGATAI, fill: F1, stroke: C.red, at: t.mid },
  ],
  dots: [{ ll: DELHI, r: 8, color: C.gold, pulse: true }],
  labels: [
    { ll: [108, 37], text: "சீனா", size: 40, cls: "mp-big", at: t.china, out: t.dim },
    { ll: [51.5, 33.5], text: "ஈரான்", size: 36, cls: "mp-big", at: t.iran, out: t.dim },
    { ll: [50, 51], text: "ரஷ்யா", size: 38, cls: "mp-big", at: t.russia, out: t.dim },
    { ll: [75, 41.5], text: "மத்திய ஆசியா", size: 36, cls: "mp-big", at: t.mid },
    { ll: DELHI, text: "டெல்லி", size: 32, dx: 16, dy: 12, anchor: "start", fill: C.gold },
  ],
});

const SPEC = {
  // N02 line 2: "See what happened elsewhere in these years. Kiev fell. Baghdad fell. China fell."
  falls: ({ a0, a1, u }) => ({
    ...WIDE,
    dots: [{ ll: KIEV, r: 8, color: C.red, at: u(1) }, { ll: BAGHDAD, r: 8, color: C.red, at: u(2) }, { ll: HANGZHOU, r: 8, color: C.red, at: u(3) }, { ll: DELHI, r: 8, color: C.gold, pulse: true }],
    labels: [
      { ll: KIEV, text: "கீவ் · 1240", size: 40, dx: 16, dy: 14, anchor: "start", cls: "mp-big", at: u(1) },
      { ll: BAGHDAD, text: "பாக்தாத் · 1258", size: 40, dy: 52, cls: "mp-big", at: u(2) },
      { ll: HANGZHOU, text: "தென் சீனா · 1279", size: 40, dx: -20, dy: 52, cls: "mp-big", anchor: "end", at: u(3) },
      { ll: [103, 47], text: "மங்கோலியா", size: 34, cls: "mp-big", op: 0.75 },
      { ll: DELHI, text: "டெல்லி", size: 34, dx: 18, dy: 12, anchor: "start", fill: C.gold },
    ],
  }),
  // N03 line 1, first sentence: "Khwarezm is today's Iran, Uzbekistan and Afghanistan."
  khwarezm: ({ a0 }) => ({
    at: [61, 36], z: 4.4, note: "திட்ட வடிவம்",
    blobs: [{ pts: KHWAREZM, at: a0 + 0.3, dur: 0.8 }],
    dots: [{ ll: SAMARKAND, r: 6 }, { ll: BUKHARA, r: 6 }],
    labels: [
      { ll: [58.5, 37.6], text: "குவாரெஸ்ம் பேரரசு", size: 46, cls: "mp-big", fill: C.gold, at: a0 + 0.5 },
      { ll: [54.5, 32.3], text: "ஈரான்", size: 30, op: 0.8 }, { ll: [62.5, 42.2], text: "உஸ்பெகிஸ்தான்", size: 28, op: 0.8 }, { ll: [65.5, 33.2], text: "ஆப்கானிஸ்தான்", size: 28, op: 0.8 },
      { ll: SAMARKAND, text: "சமர்கண்ட்", size: 26, dx: 12, dy: 9, anchor: "start", cls: "mp-c" }, { ll: BUKHARA, text: "புகாரா", size: 26, dx: -12, dy: -10, anchor: "end", cls: "mp-c" },
      { ll: [77.5, 29.5], text: "இந்தியா", size: 32, cls: "mp-big", op: 0.75 },
    ],
  }),
  // N03 line 5, from sentence 2: Jalal al-Din goes south towards the Indus; the khan follows
  chase: ({ a0, a1 }) => ({
    at: [70.6, 33.2], z: 13, note: "பாதை தோராயம்",
    heads: [{ html: `1221<span>பர்வான் → சிந்து நதி</span>`, at: a0 + 0.3 }],
    rivers: [{ name: "indus", w: 5 }],
    lines: [
      { pts: [PARWAN, [68.9, 34.3], GHAZNI, [70.3, 33.5], INDUS1221], stroke: C.cream, w: 5, dash: [14, 10], at: a0 + 0.5, dur: 2.2 },
      { pts: [[67.6, 35.9], [68.7, 34.9], [68.9, 33.9], [70.4, 33.75], INDUS1221], stroke: C.red, w: 6, at: a0 + 2.6, dur: 2.4 },
    ],
    dots: [{ ll: PARWAN, r: 7 }, { ll: GHAZNI, r: 5 }, { ll: INDUS1221, r: 9, color: C.gold, pulse: true, at: a0 + 2.6 }],
    labels: [
      { ll: PARWAN, text: "பர்வான்", size: 30, dx: 14, dy: -12, anchor: "start" }, { ll: GHAZNI, text: "கஜினி", size: 26, dx: -12, dy: 22, anchor: "end", cls: "mp-c" },
      { ll: [72.9, 32.3], text: "சிந்து நதி", size: 28, fill: "#9fd6ea", anchor: "start" },
      { ll: INDUS1221, text: "தோராய இடம்", size: 24, dx: 16, dy: -14, anchor: "start", cls: "mp-c", at: a0 + 2.8 },
      { ll: [76.4, 31.7], text: "இந்தியா", size: 36, cls: "mp-big", op: 0.8 }, { ll: [70.4, 35.9], text: "இந்துகுஷ் மலை", size: 24, cls: "mp-c", op: 0.7 },
    ],
    legend: [{ color: C.cream, text: "ஜலாலுதீன்", at: a0 + 0.5, bg: true }, { color: C.red, text: "செங்கிஸ் கான்", at: a0 + 2.6, bg: true }],
  }),
  // N04 line 3 (second sentence) to line 4 sentence 2: about 20,000 horsemen cross; Multan besieged
  multan: ({ a0, a1, uu }) => ({
    at: [73.2, 31.2], z: 12, sy: 380, note: "பாதை தோராயம்",
    rivers: [{ name: "indus", w: 5 }],
    lines: [{ pts: [INDUS1221, [72.4, 32.6], [71.9, 31.3], MULTAN], stroke: C.red, w: 6, at: a0 + 0.4, dur: 2.4 }],
    dots: [{ ll: INDUS1221, r: 6 }, { ll: MULTAN, r: 9, color: C.red, pulse: true, at: uu(1, 0) }, { ll: LAHORE, r: 5 }, { ll: DELHI, r: 8, color: C.gold }],
    labels: [
      { ll: [72.9, 32.9], text: "சுமார் 20,000 குதிரை வீரர்கள்", size: 28, anchor: "start", fill: C.red, at: a0 + 1.0 },
      { ll: MULTAN, text: "முல்தான்", size: 36, dx: 18, dy: 12, anchor: "start", cls: "mp-big", at: a0 + 2.2 },
      { ll: LAHORE, text: "லாகூர்", size: 26, dx: 12, dy: -10, anchor: "start", cls: "mp-c" },
      { ll: DELHI, text: "டெல்லி", size: 34, dx: -16, dy: -14, anchor: "end", fill: C.gold },
      { ll: [69.6, 30.9], text: "சிந்து நதி", size: 26, fill: "#9fd6ea", anchor: "end" },
    ],
  }),
  // N08 line 3, from sentence 1: the western half of the Punjab under Mongol control; the frontier on the Beas
  frontier: ({ a0, a1, u }) => ({
    ...PUNJAB, note: "திட்ட வடிவம்",
    rivers: [{ name: "indus", w: 4, color: "#5f9fb6" }, { name: "beas", w: 7, color: C.gold, at: u(2) }],
    blobs: [{ pts: WEST_PUNJAB, fill: F1, stroke: C.red, at: a0 + 0.3, dur: 0.8 }],
    dots: [{ ll: LAHORE, r: 7, color: "#9a9288" }, { ll: MULTAN, r: 6 }, { ll: DELHI, r: 9, color: C.gold, pulse: true }],
    labels: [
      { ll: [72.4, 32.4], text: "மங்கோலியர் பிடி", size: 36, cls: "mp-big", fill: "#f0a79c", at: a0 + 0.5 },
      { ll: LAHORE, text: "லாகூர்", size: 28, dx: -12, dy: -12, anchor: "end" }, { ll: MULTAN, text: "முல்தான்", size: 26, dx: -12, dy: 24, anchor: "end", cls: "mp-c" },
      { ll: DELHI, text: "டெல்லி", size: 38, dx: 16, dy: 14, anchor: "start", cls: "mp-big", fill: C.gold },
      { ll: [76.4, 32.25], text: "பியாஸ் நதி", size: 30, anchor: "start", fill: C.gold, at: u(2) },
    ],
  }),
  // N10 line 2, from sentence 1: Balban's line of forts; the wall of Lahore rebuilt
  forts: ({ a0, a1, u }) => ({
    ...PUNJAB, note: "திட்ட வடிவம்",
    heads: [{ html: `பால்பன்<span>கோட்டை வரிசை</span>`, at: a0 + 0.3 }],
    rivers: [{ name: "indus", w: 4, color: "#5f9fb6" }, { name: "beas", w: 5, color: "#7cc4dc" }],
    blobs: [{ pts: WEST_PUNJAB, fill: F1, stroke: C.red, op: 0.7 }],
    lines: [{ pts: [MULTAN, DIPALPUR, BHATINDA, SUNAM, SAMANA], stroke: C.gold, w: 5, dash: [12, 9], at: a0 + 0.4, dur: 2.0 }],
    dots: [
      ...[MULTAN, DIPALPUR, BHATINDA, SUNAM, SAMANA].map((ll, i) => ({ ll, r: 8, color: C.gold, at: u(2) + i * 0.3 })),
      { ll: LAHORE, r: 9, color: C.gold, pulse: true, at: u(4) }, { ll: DELHI, r: 9, color: C.cream },
    ],
    labels: [
      { ll: MULTAN, text: "முல்தான்", size: 26, dx: -12, dy: 26, anchor: "end", cls: "mp-c", at: u(2) }, { ll: DIPALPUR, text: "திபால்பூர்", size: 26, dy: 58, cls: "mp-c", at: u(2) + 0.3 },
      { ll: SAMANA, text: "சமானா", size: 26, dx: 12, dy: -12, anchor: "start", cls: "mp-c", at: u(2) + 1.2 },
      { ll: LAHORE, text: "லாகூர்", size: 34, dx: -14, dy: -14, anchor: "end", cls: "mp-big", fill: C.gold, at: u(4) },
      { ll: DELHI, text: "டெல்லி", size: 38, dx: 16, dy: 14, anchor: "start", cls: "mp-big" },
    ],
  }),
  // N10 line 5: the empire breaks into four: China, Iran, Russia, Central Asia; only one piece faces India
  four: ({ u }) => four({ china: u(2), iran: u(3), russia: u(4), mid: u(5), dim: u(6) + 0.6 }),
  // N21 line 3, from sentence 2: the third reason
  four2: ({ a0, u }) => four({ china: a0 + 0.3, iran: a0 + 0.3, russia: a0 + 0.3, mid: a0 + 0.3, dim: u(3) + 0.4 }),
  // N12 lines 4–5: 1299, Qutlugh Khwaja marches straight for Delhi and touches nothing on the way
  march: ({ a0, a1, u, uu }) => ({
    at: [72.6, 31.4], z: 10.5, sy: 400, note: "பாதை தோராயம்",
    heads: [{ html: `1299<span>குத்லுக் குவாஜா</span>`, at: a0 + 0.3 }],
    rivers: [{ name: "indus", w: 4, color: "#5f9fb6" }],
    lines: [{ pts: [[66.6, 36.4], [68.2, 35.4], KABUL, PESHAWAR, [73.2, 32.9], [75.2, 31.0], [76.5, 29.7], KILI], stroke: C.red, w: 7, at: u(1), dur: Math.max(3, uu(1, 0) - u(1) - 0.4), ease: "power1.inOut" }],
    dots: [{ ll: LAHORE, r: 5 }, { ll: MULTAN, r: 5 }, { ll: SAMANA, r: 5 }, { ll: DIPALPUR, r: 5 }, { ll: DELHI, r: 10, color: C.gold, pulse: true }],
    labels: [
      { ll: LAHORE, text: "லாகூர்", size: 24, dx: -10, dy: 24, anchor: "end", cls: "mp-c" }, { ll: MULTAN, text: "முல்தான்", size: 24, dx: -10, dy: 24, anchor: "end", cls: "mp-c" },
      { ll: DELHI, text: "டெல்லி", size: 42, dx: 18, dy: 16, anchor: "start", cls: "mp-big", fill: C.gold },
    ],
  }),
  // N15 lines 0–1: 1303, the sultan at Chittor, a second army gone to Warangal; Delhi empty; Targhi sets out
  empty: ({ a0, a1, u, uu }) => ({
    at: [76.5, 24.6], z: 4.2, sy: 400, note: "பாதை தோராயம்",
    heads: [{ html: `1303`, at: a0 + 0.3 }],
    lines: [
      { pts: [DELHI, [75.6, 26.9], CHITTOR], stroke: C.cream, w: 5, dash: [12, 9], at: u(2), dur: 1.4 },
      { pts: [DELHI, [79.2, 24.5], [79.9, 21], WARANGAL], stroke: C.cream, w: 5, dash: [12, 9], at: u(3), dur: 1.8 },
      { pts: [[66.8, 36.2], KABUL, PESHAWAR, [74.4, 31.8], DELHI], stroke: C.red, w: 7, at: uu(1, 1), dur: 2.6 },
    ],
    dots: [{ ll: DELHI, r: 10, color: C.gold, pulse: true }, { ll: CHITTOR, r: 7, at: u(2) }, { ll: WARANGAL, r: 7, at: u(3) }],
    labels: [
      { ll: DELHI, text: "டெல்லி", size: 40, dx: 18, dy: -14, anchor: "start", cls: "mp-big", fill: C.gold },
      { ll: CHITTOR, text: "சித்தோர் · சுல்தான்", size: 30, dx: -14, dy: 12, anchor: "end", at: u(2) + 0.8 },
      { ll: WARANGAL, text: "வாரங்கல் · ரெண்டாவது படை", size: 30, dx: 14, dy: 12, anchor: "start", at: u(3) + 1.0 },
      { ll: [71.6, 31.6], text: "தரகாய்", size: 32, anchor: "end", fill: "#f0a79c", at: uu(1, 1) + 0.6 },
    ],
  }),
  // N18 line 0 (from sentence 3) and line 1: 1305, along the foot of the Himalaya into the Ganga plain
  foothills: ({ a0, a1, uu }) => ({
    at: [75.6, 29.7], z: 13, note: "பாதை தோராயம்",
    heads: [{ html: `1305<span>மலை அடிவாரம் வழியா</span>`, at: a0 + 0.3 }],
    rivers: [{ name: "ganga", w: 5 }, { name: "yamuna", w: 4, color: "#5f9fb6" }],
    lines: [{ pts: [[70.6, 33.9], [72.8, 33.3], [74.9, 32.3], [76.5, 31.0], [77.6, 30.2], [78.2, 29.6], AMROHA], stroke: C.red, w: 7, at: a0 + 0.6, dur: Math.max(3, uu(1, 1) - a0), ease: "power1.inOut" }],
    dots: [{ ll: DELHI, r: 10, color: C.gold }, { ll: AMROHA, r: 9, color: C.red, pulse: true, at: uu(1, 2) }, { ll: LAHORE, r: 5 }],
    labels: [
      { ll: DELHI, text: "டெல்லி", size: 40, dx: -18, dy: 16, anchor: "end", cls: "mp-big", fill: C.gold },
      { ll: AMROHA, text: "அம்ரோஹா", size: 32, dx: 16, dy: 14, anchor: "start", at: uu(1, 2) },
      { ll: [79.6, 31.2], text: "இமயமலை", size: 32, cls: "mp-big", op: 0.7 }, { ll: [81.0, 28.3], text: "கங்கை சமவெளி", size: 28, cls: "mp-c", fill: "#9fd6ea" },
      { ll: LAHORE, text: "லாகூர்", size: 24, dx: -10, dy: 24, anchor: "end", cls: "mp-c" },
    ],
  }),
  // N19 line 5, from sentence 1: Ghazi Malik raids across the frontier year after year: Kabul, Ghazni, Kandahar
  raids: ({ a0, a1, u }) => ({
    at: [71, 31.8], z: 9.3, sy: 345, note: "பாதை தோராயம்",
    rivers: [{ name: "indus", w: 4, color: "#5f9fb6" }],
    lines: [
      { pts: [DIPALPUR, [71.8, 32.6], PESHAWAR, KABUL], stroke: C.gold, w: 6, at: u(2), dur: 1.0 },
      { pts: [DIPALPUR, [71.2, 31.9], [69.6, 32.9], GHAZNI], stroke: C.gold, w: 6, at: u(3), dur: 1.0 },
      { pts: [DIPALPUR, [70.4, 30.4], [68, 30.6], KANDAHAR], stroke: C.gold, w: 6, at: u(4), dur: 1.0 },
    ],
    dots: [{ ll: DIPALPUR, r: 9, color: C.gold }, { ll: KABUL, r: 8, color: C.red, at: u(2) + 0.6 }, { ll: GHAZNI, r: 8, color: C.red, at: u(3) + 0.6 }, { ll: KANDAHAR, r: 8, color: C.red, at: u(4) + 0.6 }, { ll: DELHI, r: 8, color: C.cream }],
    labels: [
      { ll: DIPALPUR, text: "திபால்பூர் · காஸி மாலிக்", size: 28, dx: 14, dy: 30, anchor: "start", fill: C.gold },
      { ll: KABUL, text: "காபூல்", size: 34, dx: -14, dy: -12, anchor: "end", cls: "mp-big", at: u(2) + 0.6 }, { ll: GHAZNI, text: "கஜினி", size: 34, dx: -14, dy: 14, anchor: "end", cls: "mp-big", at: u(3) + 0.6 },
      { ll: KANDAHAR, text: "காந்தஹார்", size: 34, dx: 4, dy: -20, cls: "mp-big", at: u(4) + 0.6 },
      { ll: DELHI, text: "டெல்லி", size: 32, dx: 14, dy: 12, anchor: "start" },
    ],
  }),
  // N20 line 0: Devagiri, Warangal, Dwarasamudra; in 1311 Malik Kafur reaches Madurai
  south: ({ a0, a1, u }) => ({
    at: [78, 18.5], z: 3.1, sy: 373, note: "பாதை தோராயம்",
    heads: [{ html: `1308–1311<span>மாலிக் கஃபூர்</span>`, at: a0 + 0.3 }],
    lines: [
      { pts: [DELHI, [76.2, 24.5], DEVAGIRI], stroke: C.gold, w: 6, at: a0 + 0.3, dur: 1.2 },
      { pts: [DEVAGIRI, [77.6, 19.2], WARANGAL], stroke: C.gold, w: 6, at: u(1), dur: 0.9 },
      { pts: [DEVAGIRI, [75.4, 16.5], DWARA], stroke: C.gold, w: 6, at: u(2), dur: 0.9 },
      { pts: [DWARA, [77.4, 11.6], MADURAI], stroke: C.gold, w: 6, at: u(3) + 0.4, dur: 1.4 },
    ],
    dots: [{ ll: DELHI, r: 9, color: C.gold }, { ll: DEVAGIRI, r: 7, at: a0 + 1.2 }, { ll: WARANGAL, r: 7, at: u(1) + 0.7 }, { ll: DWARA, r: 7, at: u(2) + 0.7 }, { ll: MADURAI, r: 10, color: C.red, pulse: true, at: u(3) + 1.6 }],
    labels: [
      { ll: DELHI, text: "டெல்லி", size: 34, dx: 16, dy: 12, anchor: "start", fill: C.gold },
      { ll: DEVAGIRI, text: "தேவகிரி", size: 30, dx: -14, dy: 10, anchor: "end", at: a0 + 1.2 }, { ll: WARANGAL, text: "வாரங்கல்", size: 30, dx: 14, dy: 10, anchor: "start", at: u(1) + 0.7 },
      { ll: DWARA, text: "துவாரசமுத்திரம்", size: 30, dx: -14, dy: 10, anchor: "end", at: u(2) + 0.7 },
      { ll: MADURAI, text: "மதுரை · 1311", size: 40, dx: 18, dy: 14, anchor: "start", cls: "mp-big", fill: "#f0a79c", at: u(3) + 1.6 },
    ],
  }),
  // N22 line 0: 1398, Timur comes from Central Asia; Delhi falls
  timur: ({ a0, a1, u }) => ({
    at: [73.5, 34.6], z: 4.75, sy: 325, note: "பாதை தோராயம்",
    rivers: [{ name: "indus", w: 4, color: "#5f9fb6" }],
    lines: [{ pts: [SAMARKAND, [67.6, 37.2], KABUL, [70.9, 33], MULTAN, [74.6, 29.6], DELHI], stroke: C.red, w: 7, at: u(1), dur: Math.max(3, u(5) - u(1)), ease: "power1.inOut" }],
    cross: [{ ll: DELHI, w: 70, h: 70, at: u(6) + 0.2 }],
    dots: [{ ll: SAMARKAND, r: 8, color: C.red }, { ll: DELHI, r: 10, color: C.gold }],
    labels: [
      { ll: SAMARKAND, text: "சமர்கண்ட்", size: 32, dx: 16, dy: 12, anchor: "start" },
      { ll: [70.2, 36.6], text: "தைமூர் · 1398", size: 46, cls: "mp-big", fill: "#f0a79c", anchor: "start", dx: 30, at: u(2) },
      { ll: DELHI, text: "டெல்லி", size: 40, dx: 44, dy: 14, anchor: "start", cls: "mp-big", fill: C.gold },
    ],
  }),
  // N22 line 2, from sentence 3: Babur, 1526, Panipat; this time he stays
  babur: ({ a0, a1, u }) => ({
    at: [73.3, 31.7], z: 8.2, sy: 365, note: "பாதை தோராயம்",
    rivers: [{ name: "indus", w: 4, color: "#5f9fb6" }],
    lines: [{ pts: [KABUL, PESHAWAR, [73.2, 32.8], LAHORE, [75.9, 30.4], PANIPAT, DELHI], stroke: C.gold, w: 7, at: a0 + 0.5, dur: Math.max(2.5, u(5) - a0 - 0.3), ease: "power1.inOut" }],
    dots: [{ ll: KABUL, r: 8, color: C.gold }, { ll: LAHORE, r: 5 }, { ll: PANIPAT, r: 9, color: C.red, pulse: true, at: u(5) }, { ll: DELHI, r: 10, color: C.gold }],
    labels: [
      { ll: KABUL, text: "காபூல் · பாபர்", size: 34, dx: 14, dy: -14, anchor: "start", cls: "mp-big" },
      { ll: LAHORE, text: "லாகூர்", size: 24, dx: -10, dy: 24, anchor: "end", cls: "mp-c" },
      { ll: PANIPAT, text: "பானிபட் · 1526", size: 38, dx: -18, dy: -14, anchor: "end", cls: "mp-big", fill: "#f0a79c", at: u(5) },
      { ll: DELHI, text: "டெல்லி", size: 38, dx: 18, dy: 16, anchor: "start", cls: "mp-big", fill: C.gold },
    ],
  }),
};
export const MAP_LINES = { falls: 1, khwarezm: 1, chase: 1, multan: 2, frontier: 1, forts: 1, four: 1, four2: 1, march: 2, empty: 2, foothills: 2, raids: 1, south: 1, timur: 1, babur: 1 };
