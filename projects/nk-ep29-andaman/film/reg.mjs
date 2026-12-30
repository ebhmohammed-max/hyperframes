// EP29 graphics, made for this film only: sea-chart plates drawn in code (no generated picture, no archive image, no map file).
// A script line asks for one with its fx field:   { reg: [kind, ...args], regFrom: sentence, regUntil: sentence | [sentence, line offset], regLines: n }
//   map    mode                         a schematic chart of the Bay of Bengal, drawn from a short list of coast points
//          "where"   the chain, 1,200 km from Chennai, 150 km from Sumatra (N01)
//          "chain"   Andaman, Nicobar, the Ten Degree Channel, Burma, Sumatra, the Malacca gate (N02)
//          "wings"   the two parts of Pakistan and the sea route between them (N08)
//          "route"   the same route, with the islands several hundred km to the east of it (N10)
//          "lak"     where the Laccadives lie (N12)      "coco"  where the Coco Islands lie; 1882, 1937 (N12)
//          "malacca" the strait and the shipping lane past the chain (N13)
//   cards  head, [[title, sub, colour, at, k, boxAt?], …], note     three or four boxes side by side (the claims; who was not asked; the flags)
//   quote  head, [[text, at], …], note                      a quoted text, one line per sentence
//   list   head, [[text, at, k], …], note                   numbered points
//   bars   head, note, [[label, value, frac, colour, at, k], …], [row, at, text]?    rows with a bar; one row can be marked later
//   cal    atFill, atBig                 June and July 1947, 9 June → 18 July filled in ("about six weeks")
//   jail   mode ("build" | "today")                         the wheel plan: a tower and seven wings; today three stand
// Every plate sits between the film bars; the captions run on the dark strip under it.
// T(i, k = 0) = film time at which sentence i of line (this line + k) starts; fractions allowed. Coordinates are px inside the plate (1640 × 668).
import { r, esc } from "../kit/gen/lib.mjs";

export const K = { gold: "#e6c067", sand: "#f2ead6", dim: "rgba(242,234,214,0.62)", turq: "#6fd0d2", red: "#e56a55", brit: "#e2695b", pak: "#4fbf8b", ind: "#f2a444", sea: "#0e3b4c", deep: "#04121a" };
const COL = (c) => K[c] || c;

export const REG_CSS = `
    .rg-w { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 36%, #11485b 0%, #0a2a38 52%, ${K.deep} 86%); opacity: 0; overflow: hidden; }
    .rg-w.rg-dim { background: rgba(3,14,20,0.76); }
    .rg-s { position: absolute; left: 140px; top: 20px; width: 1640px; height: 668px; box-sizing: border-box; }
    .rg-fr { position: absolute; left: 0; top: 0; width: 1640px; height: 668px; box-sizing: border-box; border: 2px solid rgba(230,192,103,0.8); }
    .rg-fr2 { position: absolute; left: 8px; top: 8px; width: 1624px; height: 652px; box-sizing: border-box; border: 1px solid rgba(230,192,103,0.35); }
    .rg-h { position: absolute; left: 44px; top: 18px; width: 900px; font: 700 34px/1.5 "NK Serif Tamil", serif; color: ${K.gold}; white-space: nowrap; }
    .rg-n { position: absolute; right: 44px; top: 28px; width: 700px; text-align: right; font: 500 23px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; }
    .rg-r { position: absolute; left: 44px; top: 80px; width: 1552px; height: 1px; background: ${K.gold}; opacity: 0.55; }
    .rg-t { position: absolute; font: 600 28px/1.45 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; }
    .rg-b { position: absolute; font: 700 38px/1.45 "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; }
    .rg-e { position: absolute; font: 600 76px/1.25 "NK Oswald", "NK Sans Tamil", sans-serif; color: ${K.gold}; white-space: nowrap; }
    .rg-a { position: absolute; }
    .rg-ml { position: absolute; font: 600 24px/1.4 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; text-shadow: 0 0 6px ${K.deep}, 0 0 12px ${K.deep}; }`;

const q = (s) => JSON.stringify(s);
const show = (sel, t, from = "", to = "", d = 0.4, ease = "power3.out") => `      tl.fromTo(${q(sel)}, { opacity: 0${from ? ", " + from : ""} }, { opacity: 1${to ? ", " + to : ""}, duration: ${d}, ease: "${ease}" }, ${r(t)});\n`;
const grow = (sel, t, ax = "X", d = 0.8) => `      tl.fromTo(${q(sel)}, { scale${ax}: 0 }, { scale${ax}: 1, duration: ${d}, ease: "power2.out" }, ${r(t)});\n`;
const pulse = (sel, t, n = 3) => `      tl.fromTo(${q(sel)}, { opacity: 0 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: ${n * 2 - 2}, ease: "sine.inOut" }, ${r(t)});\n`;
const tx = (id, x, y, s, cls = "rg-t", st = "") => `<div id="${id}" class="${cls}" style="left:${x}px;top:${y}px;${st}">${esc(s)}</div>`;
const box = (id, x, y, w, h, st = "") => `<div id="${id}" class="rg-a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}"></div>`;

// ── the chart. Coast points [longitude, latitude], read off an atlas by eye: a schematic, not a survey.
const MAIN = [[55, 25.3], [61.6, 25.2], [66.6, 25.3], [67.3, 24.6], [68.2, 23.6], [69, 22.3], [70.4, 20.8], [72.2, 21], [72.8, 19], [73.3, 17], [73.8, 15.5], [74.8, 12.9], [75.8, 11.2], [76.3, 9.9], [77, 8.3], [77.55, 8.08], [78.2, 8.9], [79.1, 9.3], [79.85, 10.3], [79.8, 11.9], [80.3, 13.1], [80.1, 15.2], [81.5, 16.4], [82.3, 16.9], [83.3, 17.7], [85.1, 19.5], [86.8, 20.3], [87.2, 21.5], [88.2, 21.7], [89, 21.8], [90.5, 22], [91.3, 22.6], [91.8, 22.3], [92.3, 20.8], [93, 19.9], [94.3, 18], [94.3, 16], [95.3, 15.8], [96.2, 16.6], [97.2, 16.8], [97.6, 15], [98.2, 13], [98.6, 11], [98.5, 8.5], [98.3, 7.9], [99.3, 7], [100.3, 5.4], [100.8, 4], [101.4, 2.9], [102.5, 1.8], [103.5, 1.3], [104.2, 1.4], [104, 2.6], [103.4, 4.2], [102.2, 6.2], [101, 6.9], [100.1, 8.5], [99.3, 10.5], [99.9, 12.5], [100.9, 13.5], [102.3, 12.2], [103.8, 10.6], [105.1, 9.6], [112, 9], [112, 42], [55, 42]];
const LANKA = [[79.9, 9.8], [80.3, 9.5], [81.2, 8.6], [81.9, 7.3], [81.7, 6.5], [80.6, 5.95], [80, 6.2], [79.8, 7.5], [79.8, 8.5]];
const SUMATRA = [[95.2, 5.6], [97.5, 5.2], [98.7, 3.8], [100.3, 2.6], [101.5, 1.7], [103.1, 0.6], [103.8, -1], [104.6, -2.4], [106, -4], [101.6, -4], [100.4, -1], [99.1, 0.2], [98.7, 1.7], [97.2, 3], [96.7, 3.7], [95.4, 4.6]];
const ISLES = [[92.9, 13.25, 0.18, 0.42], [92.8, 12.5, 0.16, 0.36], [92.65, 11.75, 0.16, 0.38], [92.5, 10.65, 0.14, 0.16], [92.8, 9.17, 0.08, 0.08], [93.5, 8.05, 0.12, 0.14], [93.7, 7.35, 0.1, 0.1], [93.85, 7, 0.14, 0.25]];
const WEST = [[55, 25.3], [61.6, 25.2], [66.6, 25.3], [67.3, 24.6], [68.2, 23.7], [71, 24.6], [70, 27.6], [73, 30], [74.6, 31.6], [75.2, 33], [77.5, 35.5], [74, 37], [55, 37]];
const EAST = [[88.1, 26.4], [89.8, 26], [92.2, 25.1], [91.2, 23.6], [92.5, 22.9], [92.3, 20.8], [91.8, 22.3], [91.3, 22.6], [90.5, 22], [89, 21.8], [88.8, 24], [88.1, 25.2]];
const SEAWAY = [[67, 24.5], [68.5, 21], [71.5, 16], [74, 11], [76.5, 7.3], [79, 5.6], [80.8, 5.5], [82.3, 6.5], [85, 11], [88.5, 17], [91.4, 21.8]];
const LANE = [[104, 1.25], [101.6, 2.5], [99.8, 4.4], [97.6, 5.95], [95.2, 6.15], [92.5, 6.05], [88, 5.9], [85, 5.85]];
const WIDE = [62, -1, 106, 31], NEAR = [85.5, 2.5, 104.5, 18.5];
const MX = 44, MY = 96, MH = 554;

function chart(id, bb, isleCol) {
  const s = MH / (bb[3] - bb[1]), MW = Math.round((bb[2] - bb[0]) * s);
  const p = ([lo, la]) => [r((lo - bb[0]) * s), r((bb[3] - la) * s)];
  const P = (lo, la) => { const [x, y] = p([lo, la]); return [Math.round(MX + x), Math.round(MY + y)]; };
  const poly = (pts, st) => `<polygon points="${pts.map((a) => p(a).join(",")).join(" ")}" ${st}/>`;
  let svg = `<rect x="0" y="0" width="${MW}" height="${MH}" fill="rgba(111,208,210,0.08)"/>`;
  for (let lo = Math.ceil(bb[0] / 5) * 5; lo < bb[2]; lo += 5) svg += `<line x1="${p([lo, 0])[0]}" y1="0" x2="${p([lo, 0])[0]}" y2="${MH}" stroke="rgba(111,208,210,0.14)" stroke-width="1"/>`;
  for (let la = Math.ceil(bb[1] / 5) * 5; la < bb[3]; la += 5) svg += `<line x1="0" y1="${p([0, la])[1]}" x2="${MW}" y2="${p([0, la])[1]}" stroke="rgba(111,208,210,0.14)" stroke-width="1"/>`;
  const land = `fill="rgba(242,234,214,0.17)" stroke="${K.sand}" stroke-width="1.6" stroke-linejoin="round"`;
  svg += poly(MAIN, land) + poly(LANKA, land) + poly(SUMATRA, land);
  const isles = `<g id="${id}-isl">` + ISLES.map(([lo, la, rx, ry]) => { const [x, y] = p([lo, la]); return `<ellipse cx="${x}" cy="${y}" rx="${r(Math.max(3.2, rx * s))}" ry="${r(Math.max(3.4, ry * s))}" fill="${isleCol}"/>`; }).join("") + `</g>`;
  return { s, MW, p, P, poly, svg, isles, RX: MX + MW + 46 };
}

const B = {
  map(id, [mode], T, a0) {
    const near = ["chain", "coco", "malacca"].includes(mode), M = chart(id, near ? NEAR : WIDE, ["wings", "lak"].includes(mode) ? "rgba(242,234,214,0.75)" : K.gold);
    let svg = M.svg, top = "", html = "", js = "", head = "", note = "குறியீட்டு வரைபடம் · அளவுப்படி இல்லை";
    const snd = [];
    const RX = M.RX;
    const lab = (k, lo, la, s, dx = 10, dy = -18, st = "") => { const [x, y] = M.P(lo, la); html += tx(`${id}-${k}`, x + dx, y + dy, s, "rg-ml", st); return `#${id}-${k}`; };
    const dot = (k, lo, la, col = K.sand, rad = 5) => { const [x, y] = M.p([lo, la]); top += `<circle id="${id}-${k}" cx="${x}" cy="${y}" r="${rad}" fill="${col}"/>`; return `#${id}-${k}`; };
    const seg = (k, a, b, col = K.gold) => { const [x1, y1] = M.p(a), [x2, y2] = M.p(b); top += `<line id="${id}-${k}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="3.5" stroke-dasharray="9 7" opacity="0"/>`; return `#${id}-${k}`; };
    const way = (k, pts, col, w = 4.5, dash = "1") => { top += `<path id="${id}-${k}" d="M${pts.map((a) => M.p(a).join(" ")).join(" L")}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="${dash}" stroke-dashoffset="1"/>`; return `#${id}-${k}`; };
    const draw = (sel, t, d) => `      tl.fromTo(${q(sel)}, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: ${r(d)}, ease: "power1.inOut" }, ${r(t)});\n`;
    const ring = (k, lo, la, rx, ry) => { const [x, y] = M.p([lo, la]); top += `<ellipse id="${id}-${k}" cx="${x}" cy="${y}" rx="${r(rx * M.s)}" ry="${r(ry * M.s)}" fill="rgba(230,192,103,0.12)" stroke="${K.gold}" stroke-width="3" opacity="0"/>`; return `#${id}-${k}`; };
    const big = (k, y, s, st = "") => { html += tx(`${id}-${k}`, RX, y, s, "rg-e", `opacity:0;${st}`); return `#${id}-${k}`; };
    const txt = (k, y, s, st = "") => { html += tx(`${id}-${k}`, RX, y, s, "rg-b", `opacity:0;${st}`); return `#${id}-${k}`; };
    const sm = (k, y, s, st = "") => { html += tx(`${id}-${k}`, RX, y, s, "rg-t", `opacity:0;color:${K.dim};${st}`); return `#${id}-${k}`; };
    const up = "y: 12", z = "y: 0";

    if (mode === "where") {
      head = "வங்காள விரிகுடா";
      lab("in", 75.2, 23, "இந்தியா", 0, 0); lab("bu", 94.6, 22.6, "பர்மா", 0, 0); lab("su", 98.6, 0.9, "சுமத்ரா", 0, 0, "font-size:21px");
      const rg = ring("rg", 93.1, 10.2, 2.3, 4.7), c1 = dot("ch", 80.27, 13.08), l1 = seg("l1", [80.27, 13.08], [92.6, 11.7]), l2 = seg("l2", [95.3, 5.6], [93.9, 6.8], K.red);
      const lc = lab("lc", 80.27, 13.08, "சென்னை", -108, -16);
      js += show(rg, T(1) + 1.6, "scale: 1.6, transformOrigin: \"50% 50%\"", "scale: 1", 0.6) + show(txt("nm", 112, "அந்தமான் நிக்கோபார் தீவுகள்", `color:${K.gold}`), T(2), up, z);
      js += show(c1, T(0, 1), "", "", 0.3) + show(lc, T(0, 1), "", "", 0.3) + show(l1, T(0, 1) + 0.5, "", "", 0.5) + show(big("b1", 196, "1,200 கி.மீ."), T(0, 1) + 1.6, up, z) + show(sm("s1", 296, "சென்னையிலிருந்து · சுமார்"), T(0, 1) + 1.8);
      js += show(l2, T(1, 1) + 0.4, "", "", 0.4) + show(big("b2", 356, "150 கி.மீ.", `color:${K.red}`), T(1, 1) + 2.4, up, z) + show(sm("s2", 456, "சுமத்ரா முனையிலிருந்து · சுமார்"), T(1, 1) + 2.6);
      js += show(txt("qq", 540, "எப்படி இந்தியாவின் பகுதி ஆனது?", "font-size:34px"), T(0, 2) + 1.2, up, z);
      js += `      tl.set(["${c1}", "${lc}"], { opacity: 0 }, ${r(a0)});\n`;
      snd.push(["click-soft", T(0, 1) + 1.6, 0.25], ["click-soft", T(1, 1) + 2.4, 0.25]);
    }
    if (mode === "chain") {
      head = "அந்தமான் நிக்கோபார் · தீவுச் சங்கிலி";
      lab("bu", 95.4, 17.9, "பர்மா", 0, 0); lab("su", 97.4, 3.2, "சுமத்ரா", 0, 0, "font-size:21px"); lab("ml", 101.2, 5.4, "மலாயா", 0, 0, "font-size:21px");
      lab("an", 92.3, 12.4, "அந்தமான்", -150, -18, `color:${K.gold}`); lab("ni", 93.1, 8, "நிக்கோபார்", -168, -18, `color:${K.gold}`);
      const ch = seg("ch", [90.6, 10], [95, 10], K.turq), cl = lab("cl", 95.1, 10, "10° கால்வாய்", 6, -18, `color:${K.turq};opacity:0`);
      js += show(ch, a0 + 0.5, "", "", 0.4) + show(cl, a0 + 0.6);
      const l1 = seg("l1", [93, 13.67], [94.3, 16]), l2 = seg("l2", [93.9, 6.8], [95.3, 5.6], K.red);
      js += show(l1, T(0) + 0.4, "", "", 0.4) + show(big("b1", 104, "190 கி.மீ."), T(0) + 1.6, up, z) + show(sm("s1", 200, "வடக்கு முனை → பர்மா · சுமார்"), T(0) + 1.8);
      js += show(l2, T(1) + 0.3, "", "", 0.4) + show(big("b2", 250, "150 கி.மீ.", `color:${K.red}`), T(1) + 1.0, up, z) + show(sm("s2", 346, "தெற்கு முனை → சுமத்ரா · சுமார்"), T(1) + 1.2);
      const w = way("w", LANE, K.sand, 4);
      js += show(txt("t3", 430, "மலாக்கா நீரிணையின் வாசல்", `color:${K.gold}`), T(2) + 1.6, up, z) + draw(w, T(3), 2.6) + show(sm("s3", 496, "கிழக்கு ↔ மேற்கு கப்பல் பாதை"), T(3) + 0.6);
      snd.push(["click-soft", T(0) + 1.6, 0.25], ["click-soft", T(1) + 1.0, 0.25], ["whoosh-short", T(3), 0.1]);
    }
    if (mode === "wings" || mode === "route") {
      const R = mode === "route";
      head = R ? "கராச்சி → சிட்டகாங் · கடல் பாதை" : "பாகிஸ்தான், 1947 · இரண்டு பகுதி";
      note = R ? "குறியீட்டு வரைபடம் · எல்லைகளும் பாதையும் தோராயம்" : "3 ஜூன் 1947 திட்டம் · எல்லைகள் தோராயம்";
      const st = `fill="rgba(79,191,139,${R ? 0.3 : 0.5})" stroke="${K.pak}" stroke-width="1.5" opacity="${R ? 1 : 0}"`;
      svg += M.poly(WEST, `id="${id}-wp" ` + st) + M.poly(EAST, `id="${id}-ep" ` + st);
      lab("in", 76, 21.6, "இந்தியா", 0, 0);
      const w = way("w", SEAWAY, R ? K.sand : K.pak, 5), k1 = dot("k1", 67, 24.7, K.sand), k2 = dot("k2", 91.6, 22.2, K.sand);
      const n1 = lab("n1", 67, 24.7, "கராச்சி", 10, 4, R ? "" : "opacity:0"), n2 = lab("n2", 91.6, 22.2, "சிட்டகாங்", 12, -8, R ? "" : "opacity:0");
      if (!R) {
        const wl = lab("wl", 63, 29.6, "மேற்கு", 0, 0, "opacity:0"), el = lab("el", 93, 25.6, "கிழக்கு", 0, -6, `color:${K.pak};opacity:0`), gp = seg("gp", [71.2, 26.6], [88.2, 25], K.gold);
        js += show(`#${id}-wp`, T(2)) + show(wl, T(2) + 0.2) + show(`#${id}-ep`, T(3)) + show(el, T(3) + 0.2) + show(gp, T(4), "", "", 0.5) + show(big("b1", 110, "1,500+ கி.மீ."), T(4) + 1.2, up, z) + show(sm("s1", 208, "இரண்டு பகுதிக்கும் நடுவே இந்தியா"), T(4) + 1.4);
        js += show(txt("t1", 290, "ஒரே வழி: கடல்", `color:${K.pak}`), T(1, 1), up, z) + show(n1, T(2, 1), "", "", 0.3) + draw(w, T(2, 1) + 0.2, 4.6) + show(n2, T(2, 1) + 4.6, "", "", 0.3) + show(sm("s2", 356, "கராச்சி → இந்தியாவின் தென் முனை → சிட்டகாங்"), T(2, 1) + 1.0);
        js += `      tl.set(["${k1}", "${k2}"], { opacity: 0 }, ${r(a0)});\n` + show(k1, T(2, 1), "", "", 0.3) + show(k2, T(2, 1) + 4.6, "", "", 0.3);
        snd.push(["click-soft", T(4) + 1.2, 0.25], ["whoosh-short", T(2, 1) + 0.2, 0.1]);
      } else {
        const rg = ring("rg", 93.1, 10.2, 2.3, 4.7), gp = seg("gp", [85.7, 11.7], [90.7, 11.7], K.red);
        js += draw(w, T(1) + 0.3, 3.4) + show(txt("t1", 120, "நேர் பாதையில் தீவுகள் இல்லை"), T(1) + 3.2, up, z) + show(sm("s1", 182, "நேருவின் பதில் · 4 ஜூலை 1947"), T(1) + 3.4);
        js += show(rg, T(1, 1) + 2.6, "scale: 1.6, transformOrigin: \"50% 50%\"", "scale: 1", 0.6) + show(gp, T(1, 1) + 3.6, "", "", 0.4) + show(txt("t2", 290, "பாதைக்கு கிழக்கே, பல நூறு கி.மீ.", `color:${K.red}`), T(1, 1) + 3.8, up, z) + show(sm("s2", 352, "அந்தமான் நிக்கோபார்"), T(1, 1) + 4.0);
        snd.push(["whoosh-short", T(1) + 0.3, 0.1], ["click-soft", T(1, 1) + 3.6, 0.25]);
      }
    }
    if (mode === "lak") {
      head = "லட்சத்தீவு"; note = "குறியீட்டு வரைபடம் · அளவுப்படி இல்லை";
      lab("in", 76, 21.6, "இந்தியா", 0, 0);
      const d1 = dot("d1", 72.7, 10.9, K.gold, 5), d2 = dot("d2", 73, 10.1, K.gold, 4), d3 = dot("d3", 72.3, 11.6, K.gold, 4), rg = ring("rg", 72.7, 10.8, 1.5, 1.9), ll = lab("ll", 72.7, 10.8, "லட்சத்தீவு", -40, 40, `color:${K.gold};opacity:0`);
      void d1; void d2; void d3;
      js += show(rg, T(0) + 0.5, "scale: 1.8, transformOrigin: \"50% 50%\"", "scale: 1", 0.6) + show(ll, T(0) + 0.8) + show(txt("t1", 120, "அரபிக்கடலில், கேரளாவுக்கு மேற்கே", "font-size:32px"), T(1), up, z) + show(sm("s1", 186, "மக்களில் பெரும்பான்மை முஸ்லிம்கள்"), T(2));
    }
    if (mode === "coco") {
      head = "கோகோ தீவுகள்";
      lab("bu", 95.4, 17.9, "பர்மா", 0, 0); lab("su", 97.4, 3.2, "சுமத்ரா", 0, 0, "font-size:21px");
      const d1 = dot("d1", 93.37, 14.1, K.red, 5), rg = ring("rg", 93.37, 14.15, 0.9, 0.9), cl = lab("cl", 93.37, 14.1, "கோகோ தீவுகள்", -214, -30, `color:${K.red};opacity:0`), an = lab("an", 92.3, 11.4, "அந்தமான்", -150, -18, `color:${K.gold}`);
      void d1; void an;
      js += show(rg, a0 + 0.5, "scale: 1.8, transformOrigin: \"50% 50%\"", "scale: 1", 0.6) + show(cl, a0 + 0.7) + show(sm("s0", 120, "பதிவு சொல்வது"), a0 + 0.4);
      js += show(big("b1", 166, "1882"), T(1) + 1.2, up, z) + show(sm("s1", 264, "முதல் ரங்கூன் நிர்வாகத்தின் கீழ்"), T(1) + 1.5) + show(big("b2", 312, "1937"), T(2) + 0.2, up, z) + show(sm("s2", 410, "பர்மா பிரிந்தபோது அதனுடன் சென்றது"), T(2) + 0.6);
      js += show(txt("t3", 500, "1947 பேச்சில் கோகோ இல்லை", `color:${K.gold}`), T(1, 1), up, z);
      snd.push(["click-soft", T(1) + 1.2, 0.25], ["click-soft", T(2) + 0.2, 0.25]);
    }
    if (mode === "malacca") {
      head = "மலாக்கா நீரிணை";
      lab("bu", 95.4, 17.9, "பர்மா", 0, 0); lab("su", 97.4, 3.2, "சுமத்ரா", 0, 0, "font-size:21px"); lab("ml", 101.2, 5.4, "மலாயா", 0, 0, "font-size:21px");
      const w = way("w", LANE, "rgba(242,234,214,0.35)", 4), sh = way("sh", LANE, K.sand, 7, "0.015 0.085"), rg = ring("rg", 93.1, 10.2, 1.6, 4.4);
      js += `      tl.set(${q(w)}, { strokeDashoffset: 0 }, ${r(a0)});\n      tl.fromTo(${q(sh)}, { strokeDashoffset: 0 }, { strokeDashoffset: 2, duration: 30, ease: "none" }, ${r(a0)});\n`;
      js += show(txt("t1", 120, "உலக கடல் வர்த்தகத்தின் பெரிய பங்கு"), T(2), up, z) + show(sm("s1", 186, "எவ்வளவு என்பதில் கணக்குகள் மாறுபடுகின்றன"), T(3)) + show(rg, T(4) + 2.0, "scale: 1.5, transformOrigin: \"50% 50%\"", "scale: 1", 0.6) + show(txt("t2", 300, "வாசலில்: அந்தமான் நிக்கோபார்", `color:${K.gold}`), T(4) + 2.4, up, z);
    }
    html = `<svg class="rg-a" style="left:${MX}px;top:${MY}px" width="${M.MW}" height="${MH}" viewBox="0 0 ${M.MW} ${MH}">${svg}${M.isles}${top}<rect x="1" y="1" width="${M.MW - 2}" height="${MH - 2}" fill="none" stroke="rgba(230,192,103,0.55)" stroke-width="2"/></svg>` + html;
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
    const step = Math.min(120, 480 / rows.length), y0 = 112 + (500 - step * rows.length) / 2, BX = 660, BW = 640;
    rows.forEach(([lab, val, frac, col, at, k = 0], i) => {
      const y = r(y0 + i * step), w = Math.max(6, Math.round(BW * frac)), c = COL(col), t = T(at, k);
      html += tx(`${id}-l${i}`, 60, y + 14, lab, "rg-b", "width:580px;text-align:right;font-size:32px;opacity:0") + box(`${id}-b${i}`, BX, y + 14, w, 54, `background:${c};transform-origin:0% 50%;opacity:0`) + tx(`${id}-v${i}`, BX + w + 20, y - 2, val, "rg-e", `font-size:60px;color:${c};opacity:0`);
      js += show(`#${id}-l${i}`, t, "x: -12", "x: 0", 0.3) + show(`#${id}-b${i}`, t + 0.05, "scaleX: 0", "scaleX: 1", 0.7, "power2.out") + show(`#${id}-v${i}`, t + 0.5, "", "", 0.3);
    });
    const snd = [];
    if (mark) {
      const [row, at, text, k = 0] = mark, y = r(y0 + row * step), w = Math.max(6, Math.round(BW * rows[row][2]));
      html += box(`${id}-m`, 44, y, 1552, step - 8, `box-sizing:border-box;border:3px solid ${K.gold};background:rgba(230,192,103,0.1);opacity:0`) + tx(`${id}-mt`, BX + w + 240, y + 14, text, "rg-b", `font-size:36px;color:${K.gold};opacity:0`);
      js += show(`#${id}-m`, T(at, k), "", "", 0.3) + show(`#${id}-mt`, T(at, k) + 0.2, "x: -10", "x: 0");
      snd.push(["click-soft", T(at, k), 0.25]);
    }
    return { head, note, html, js, snd };
  },

  cal(id, [atFill, atBig], T, a0) {
    const CW = 66, CH = 60, X = [60, 580], Y0 = 190, mon = [["ஜூன் 1947", 30, 0], ["ஜூலை 1947", 31, 2]];
    let html = "", js = "", n = 0;
    const t0 = atFill != null ? T(atFill) : a0 + 0.5, tB = atBig != null ? T(atBig) : t0 + 1.5, span = Math.max(1.4, tB - t0 - 0.2), days = 40;
    mon.forEach(([name, len, first], m) => {
      html += tx(`${id}-m${m}`, X[m], 106, name, "rg-b", `font-size:40px;color:${K.gold}`);
      for (let d = 1; d <= len; d++) {
        const c = (first + d - 1) % 7, rw = Math.floor((first + d - 1) / 7), on = (m === 0 && d >= 9) || (m === 1 && d <= 18), x = X[m] + c * CW, y = Y0 + rw * CH;
        html += `<div class="rg-a" style="left:${x}px;top:${y}px;width:${CW - 6}px;height:${CH - 6}px;box-sizing:border-box;border:1px solid rgba(242,234,214,0.3)">${on ? `<div id="${id}-f${n}" class="rg-a" style="left:0;top:0;width:${CW - 8}px;height:${CH - 8}px;background:${K.gold};opacity:0"></div>` : ""}<div class="rg-e" style="left:0;top:8px;width:${CW - 8}px;text-align:center;font-size:27px;color:${K.sand}">${d}</div></div>`;
        if (on) { js += `      tl.to("#${id}-f${n}", { opacity: 0.5, duration: 0.12 }, ${r(t0 + (span * n) / days)});\n`; n++; }
      }
    });
    html += tx(`${id}-b`, 1100, 210, "6 வாரம்", "rg-e", "font-size:112px;opacity:0") + tx(`${id}-s1`, 1104, 370, "9 ஜூன் → 18 ஜூலை", "rg-b", "opacity:0") + tx(`${id}-s2`, 1104, 436, "செய்தி கசிவு → சட்டம் · சுமார்", "rg-t", `font-size:25px;color:${K.dim};opacity:0`);
    js += show(`#${id}-b`, tB, "scale: 0.8, transformOrigin: \"0% 60%\"", "scale: 1", 0.45, "back.out(2)") + show(`#${id}-s1`, tB + 0.4) + show(`#${id}-s2`, tB + 0.7);
    return { head: "1947 கோடை", note: "இந்த படத்தின் கணக்கு", html, js, snd: [["impact-bass-1", tB, 0.16]] };
  },

  jail(id, [mode], T, a0) {
    const CX = 360, CY = 372, LEN = 216, today = mode === "today", gone = [1, 2, 3, 4];
    let html = "", js = "";
    for (let i = 0; i < 7; i++) {
      const ang = -90 + (i * 360) / 7;
      html += `<div id="${id}-w${i}" class="rg-a" style="left:${CX + 30}px;top:${CY - 17}px;width:${LEN}px;height:34px;box-sizing:border-box;border:3px solid ${K.sand};background:rgba(242,234,214,0.3);transform-origin:-30px 50%;transform:rotate(${r(ang)}deg);opacity:${today ? 1 : 0}"></div>`;
      if (!today) js += `      tl.to("#${id}-w${i}", { opacity: 1, duration: 0.3, ease: "power2.out" }, ${r(T(3) + 0.3 + i * 0.28)});\n`;
      else if (gone.includes(i)) js += `      tl.to("#${id}-w${i}", { opacity: 0.16, duration: 0.6, ease: "power2.inOut" }, ${r(T(2) + 0.5)});\n`;
    }
    html += box(`${id}-tw`, CX - 30, CY - 30, 60, 60, `border-radius:50%;box-sizing:border-box;border:4px solid ${K.gold};background:${K.gold}`);
    const X = 760;
    if (!today) {
      html += tx(`${id}-y`, X, 130, "1896 → 1906", "rg-e", "") + tx(`${id}-y2`, X, 232, "கட்டி முடிக்க 10 வருடம்", "rg-t", `color:${K.dim}`) + tx(`${id}-c`, X, 318, "நடுவில் ஒரு கோபுரம்", "rg-b", "") + tx(`${id}-s`, X, 392, "சக்கரத்தின் ஆரங்கள் போல 7 கட்டிடம்", "rg-b", `color:${K.gold};opacity:0`) + tx(`${id}-s2`, X, 464, "ஒவ்வொன்றிலும் 3 மாடி · தனித்தனி அறைகள்", "rg-t", `color:${K.dim};opacity:0`);
      js += show(`#${id}-s`, T(3) + 0.3, "y: 12", "y: 0") + show(`#${id}-s2`, T(3) + 2.2);
    } else {
      html += tx(`${id}-y`, X, 150, "7-ல் 3", "rg-e", "font-size:130px;opacity:0") + tx(`${id}-c`, X, 330, "இன்று நிற்பது மூன்று கட்டிடம்", "rg-b", "opacity:0") + tx(`${id}-s`, X, 404, "1979 முதல் தேசிய நினைவுச் சின்னம்", "rg-t", `color:${K.gold};font-size:32px;opacity:0`);
      js += show(`#${id}-y`, T(2) + 0.5, "scale: 0.8, transformOrigin: \"0% 60%\"", "scale: 1", 0.45, "back.out(2)") + show(`#${id}-c`, T(2) + 0.9) + show(`#${id}-s`, T(3) + 0.3);
    }
    return { head: "செல்லுலார் ஜெயில் · மேலிருந்து பார்த்தால்", note: "குறியீட்டு வரைபடம் · அளவுப்படி இல்லை", html, js, snd: [["click-soft", today ? T(2) + 0.5 : T(3) + 0.3, 0.25]] };
  },
};

/** One plate for a line. Returns { a0, a1, html, js, snd } for film/fx.mjs. */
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
