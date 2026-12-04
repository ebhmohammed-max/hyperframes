// EP27 graphics, made for this film only: pages of the case file, drawn in code (no generated picture, no archive image).
// A script line asks for one with its fx field:   { case: [kind, ...args], caseFrom: sentence, caseUntil: sentence }
//   wall    mode ("empty" | "other" | "back"), at?   the wall of the Salon Carré: Correggio, the gap with its four pegs, Titian
//   hours                                             Monday morning → Tuesday 11 o'clock: 26 hours
//   clues                                             the three exhibits of 22 August
//   rewards                                           the three rewards
//   suspects                                          Pieret, Apollinaire, Picasso (silhouettes, no faces) and the stamp
//   prints                                            right hand on file, left thumb found
//   months  n, label                                  month boxes from August 1911, n of them crossed out
//   map     mode ("letter" | "tour")                  Paris → Florence; Florence → Rome → Milan (coastlines only: the borders of 1913 are not drawn)
//   crack                                             the crack pattern of the photograph and of the panel, laid over each other
//   size                                              the panel (77 × 53 cm) beside a man of 160 cm, to scale
//   route                                             the way out, as a diagram (not to scale)
//   term                                              sentence, appeal, time already served
// Every page is a sheet of paper on a dark desk between the film bars; the captions run on the dark strip under the sheet.
// T(i) = film time at which sentence i of the line starts (fractions allowed). All coordinates are px inside the sheet (1640 × 668).
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, esc, rng } from "../kit/gen/lib.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const EU = JSON.parse(readFileSync(join(HERE, "europe.json"), "utf8"));
export const K = { paper: "#e8dfc8", card: "#f5efde", ink: "#2b2319", red: "#a6281d", faint: "#8d826b", wood: "#8a6a45", sil: "#b3a88f" };

export const CASE_CSS = `
    .cs-w { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 38%, #2c251b 0%, #0f0c08 82%); opacity: 0; overflow: hidden; }
    .cs-s { position: absolute; left: 140px; top: 20px; width: 1640px; height: 668px; background: linear-gradient(177deg, #efe7d2 0%, #e3d9be 100%); box-shadow: 0 14px 50px rgba(0,0,0,0.65); border-radius: 3px; transform: rotate(-0.3deg); overflow: hidden; }
    .cs-h { position: absolute; left: 44px; top: 18px; width: 900px; font: 700 34px/1.5 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; }
    .cs-n { position: absolute; right: 44px; top: 28px; width: 620px; text-align: right; font: 500 23px/1.5 "NK Sans Tamil", sans-serif; color: ${K.faint}; white-space: nowrap; }
    .cs-r { position: absolute; left: 44px; top: 78px; width: 1552px; height: 2px; background: ${K.ink}; opacity: 0.5; }
    .cs-t { position: absolute; font: 600 28px/1.45 "NK Sans Tamil", sans-serif; color: ${K.ink}; white-space: nowrap; }
    .cs-b { position: absolute; font: 700 36px/1.45 "NK Serif Tamil", serif; color: ${K.ink}; white-space: nowrap; }
    .cs-e { position: absolute; font: 400 76px/1.2 "NK Special Elite", "NK Sans Tamil", sans-serif; color: ${K.ink}; white-space: nowrap; }
    .cs-st { position: absolute; padding: 4px 22px 2px; border: 5px solid ${K.red}; border-radius: 8px; font: 700 40px/1.5 "NK Sans Tamil", sans-serif; color: ${K.red}; white-space: nowrap; opacity: 0; background: rgba(232,223,200,0.55); }
    .cs-c { position: absolute; background: ${K.card}; border: 2px solid ${K.ink}; border-radius: 3px; box-shadow: 3px 4px 0 rgba(43,35,25,0.18); }
    .cs-tag { position: absolute; left: 14px; top: 12px; padding: 0 14px; background: ${K.red}; color: #f6efdc; font: 600 24px/1.6 "NK Sans Tamil", sans-serif; white-space: nowrap; border-radius: 2px; }
    .cs-a { position: absolute; }`;

const q = (s) => JSON.stringify(s);
const show = (sel, t, from = "", to = "", d = 0.4, ease = "power3.out") => `      tl.fromTo(${q(sel)}, { opacity: 0${from ? ", " + from : ""} }, { opacity: 1${to ? ", " + to : ""}, duration: ${d}, ease: "${ease}" }, ${r(t)});\n`;
const stamp = (sel, t, rot = -7) => `      tl.fromTo(${q(sel)}, { opacity: 0, scale: 1.9, rotation: ${rot} }, { opacity: 0.94, scale: 1, rotation: ${rot}, duration: 0.2, ease: "power4.in" }, ${r(t)});\n`;
const tx = (id, x, y, s, cls = "cs-t", st = "") => `<div id="${id}" class="${cls}" style="left:${x}px;top:${y}px;${st}">${esc(s)}</div>`;

// a fingerprint: broken ovals around a centre
function print(cx, cy, k, col, seed) {
  const R = rng(seed); let o = "";
  for (let i = 1; i <= k; i++) { const a = 30 + Math.floor(R() * 50), g = 6 + Math.floor(R() * 10); o += `<ellipse cx="${cx + (R() - 0.5) * 3}" cy="${cy + i * 1.2}" rx="${r(i * 8.2)}" ry="${r(i * 10.4)}" fill="none" stroke="${col}" stroke-width="3.4" stroke-dasharray="${a} ${g} ${a + 22} ${g + 3}" stroke-dashoffset="${Math.floor(R() * 90)}" stroke-linecap="round"/>`; }
  return o;
}
const bust = (cx, top, col) => `<circle cx="${cx}" cy="${top + 72}" r="62" fill="${col}"/><path d="M${cx - 150} ${top + 290} C${cx - 150} ${top + 190} ${cx - 90} ${top + 150} ${cx} ${top + 150} C${cx + 90} ${top + 150} ${cx + 150} ${top + 190} ${cx + 150} ${top + 290} Z" fill="${col}"/>`;

const B = {
  wall(id, [mode = "empty", at], T, a0, a1) {
    const fr = (x) => `<div class="cs-a" style="left:${x}px;top:52px;width:470px;height:372px;box-sizing:border-box;border:20px solid #b08a3a;box-shadow:inset 0 0 0 4px #77591d, 0 8px 20px rgba(0,0,0,0.5);background:linear-gradient(140deg,#3a2f25 0%,#1c1611 70%)"></div>`;
    const MX = 673, MY = 78, MW = 206, MH = 300, pegs = [[30, 22], [MW - 44, 22], [30, MH - 36], [MW - 44, MH - 36]];
    const lab = mode === "other" ? "ரஃபேல் · டிசம்பர் 1912" : mode === "back" ? "4 ஜனவரி 1914" : "4 இரும்பு கொக்கி";
    const html = `<div class="cs-a" style="left:44px;top:100px;width:1552px;height:540px;background:linear-gradient(180deg,#6f2b27 0%,#541e1c 100%);overflow:hidden">
${fr(90)}${fr(992)}
<div id="${id}-gap" class="cs-a" style="left:${MX}px;top:${MY}px;width:${MW}px;height:${MH}px;box-sizing:border-box;border:2px dashed rgba(255,236,205,0.6);background:rgba(255,232,200,0.08)"></div>
${pegs.map(([x, y], i) => `<div id="${id}-p${i}" class="cs-a" style="left:${MX + x}px;top:${MY + y}px;width:14px;height:14px;background:#17120e;border-radius:3px;box-shadow:2px 3px 0 rgba(0,0,0,0.35);opacity:0"></div>`).join("")}
<div id="${id}-new" class="cs-a" style="left:${MX - 12}px;top:${MY - 12}px;width:${MW + 24}px;height:${MH + 24}px;box-sizing:border-box;border:16px solid ${mode === "back" ? "#c9a24a" : "#8f7a52"};box-shadow:inset 0 0 0 3px #6b5220, 0 8px 20px rgba(0,0,0,0.5);background:linear-gradient(150deg,#3d342a 0%,#211a14 75%);opacity:0"></div>
${tx(id + "-l1", 90, 446, "கொரெஜ்ஜோ", "cs-t", "width:470px;text-align:center;color:rgba(255,240,215,0.82)")}${tx(id + "-l3", 992, 446, "டிஷியன்", "cs-t", "width:470px;text-align:center;color:rgba(255,240,215,0.82)")}
${tx(id + "-l2", 576, 446, lab, "cs-t", "width:400px;text-align:center;color:#ffe9b8;opacity:0;font-weight:700;font-size:30px")}
</div>`;
    let js = "";
    const t1 = at != null ? T(at) : a0 + (mode === "empty" ? 0.5 : 1.3);
    if (mode === "empty") { pegs.forEach((_, i) => (js += show(`#${id}-p${i}`, t1 + i * 0.22, "scale: 2.4", "scale: 1", 0.25, "back.out(2)"))); js += show(`#${id}-l2`, t1 + 1.0, "y: 10", "y: 0"); js += `      tl.to("#${id}-gap", { backgroundColor: "rgba(255,232,200,0.2)", duration: 0.6, yoyo: true, repeat: 3, ease: "sine.inOut" }, ${r(t1 + 1.0)});\n`; }
    else { pegs.forEach((_, i) => (js += `      tl.set("#${id}-p${i}", { opacity: 1 }, ${r(a0)});\n`)); js += show(`#${id}-new`, t1, "y: -26", "y: 0", 0.7, "power2.out") + show(`#${id}-l2`, t1 + 0.5, "y: 10", "y: 0"); }
    return { head: "சலோன் காரே · லூவ்ர்", note: "குறியீட்டு வரைபடம்", html, js, snd: [["click-soft", t1, 0.25]] };
  },

  hours(id, _a, T, a0, a1) {
    const X0 = 150, X1 = 1490, Y = 400, N = 26, t0 = T(0) + 0.5, t1 = Math.max(t0 + 1.2, T(1) - 0.1);
    let ticks = ""; for (let i = 0; i <= N; i++) ticks += `<div id="${id}-k${i}" class="cs-a" style="left:${r(X0 + ((X1 - X0) * i) / N) - 1}px;top:${Y - (i % 6 === 0 ? 26 : 14)}px;width:3px;height:${i % 6 === 0 ? 52 : 28}px;background:${K.ink};opacity:0"></div>`;
    const html = `<div class="cs-a" style="left:${X0}px;top:${Y - 2}px;width:${X1 - X0}px;height:4px;background:${K.faint}"></div>
<div id="${id}-bar" class="cs-a" style="left:${X0}px;top:${Y - 7}px;width:${X1 - X0}px;height:14px;background:${K.red};transform-origin:0% 50%"></div>${ticks}
${tx(id + "-a", X0 - 60, Y + 50, "திங்கள் காலை", "cs-b")}${tx(id + "-a2", X0 - 60, Y + 104, "காணாமல் போனது")}
${tx(id + "-b", X1 - 440, Y + 50, "செவ்வாய் 11 மணி", "cs-b", "width:500px;text-align:right")}${tx(id + "-b2", X1 - 440, Y + 104, "தெரிய வந்தது", "cs-t", "width:500px;text-align:right")}
<div id="${id}-n" class="cs-e" style="left:0;top:138px;width:1640px;text-align:center;font-size:150px;color:${K.red};opacity:0">26 <span style="font:700 64px/1 'NK Serif Tamil',serif">மணி நேரம்</span></div>`;
    let js = `      tl.fromTo("#${id}-bar", { scaleX: 0 }, { scaleX: 1, duration: ${r(t1 - t0)}, ease: "none" }, ${r(t0)});\n`;
    for (let i = 0; i <= N; i++) js += `      tl.set("#${id}-k${i}", { opacity: 1 }, ${r(t0 + ((t1 - t0) * i) / N)});\n`;
    js += show(`#${id}-a`, a0 + 0.3) + show(`#${id}-a2`, a0 + 0.45) + show(`#${id}-b`, t1 - 0.1) + show(`#${id}-b2`, t1 + 0.05) + show(`#${id}-n`, T(1), "scale: 0.6", "scale: 1", 0.45, "back.out(1.8)");
    return { head: "22 ஆகஸ்ட் 1911", note: "", html, js, snd: [["impact-bass-2", T(1), 0.16]] };
  },

  clues(id, _a, T, a0, a1) {
    const X = [36, 558, 1080], cap = [["காலி ஃப்ரேம், கண்ணாடி", "ஊழியர் படிக்கட்டில்"], ["கட்டைவிரல் ரேகை", "யாருடையது? தெரியாது"], ["கதவு கைப்பிடி", "வெளியே, தெரு ஓரத்தில்"]];
    const icon = [
      `<rect x="150" y="34" width="180" height="226" fill="none" stroke="#a8842f" stroke-width="22"/><rect x="176" y="60" width="128" height="174" fill="rgba(110,140,150,0.25)" stroke="${K.ink}" stroke-width="3"/><path d="M190 200 L280 80" stroke="rgba(255,255,255,0.7)" stroke-width="5"/>`,
      print(240, 136, 10, K.ink, 7),
      `<rect x="206" y="40" width="68" height="216" rx="10" fill="#b79a57" stroke="${K.ink}" stroke-width="3"/><circle cx="240" cy="128" r="50" fill="none" stroke="${K.red}" stroke-width="4" stroke-dasharray="10 9"/><circle cx="240" cy="128" r="9" fill="${K.ink}"/><rect x="234" y="196" width="12" height="30" rx="6" fill="${K.ink}"/><circle cx="390" cy="230" r="42" fill="#c9a85a" stroke="${K.ink}" stroke-width="3"/><circle cx="390" cy="230" r="14" fill="#8a6f33"/>`,
    ];
    const html = X.map((x, i) => `<div id="${id}-c${i}" class="cs-c" style="left:${x}px;top:104px;width:504px;height:536px;opacity:0"><div class="cs-tag">தடயம் ${i + 1}</div><svg class="cs-a" style="left:12px;top:70px" width="480" height="290" viewBox="0 0 480 290">${icon[i]}</svg>${tx(`${id}-c${i}a`, 0, 376, cap[i][0], "cs-b", "width:504px;text-align:center")}${tx(`${id}-c${i}b`, 0, 440, cap[i][1], "cs-t", "width:504px;text-align:center;color:" + K.faint)}</div>`).join("\n");
    const t = [a0 + 0.3, T(0) + 0.5, T(1) + 0.1];
    return { head: "22 ஆகஸ்ட் 1911 · கிடைத்தவை", note: "குறியீட்டு வரைபடம்", html, js: t.map((tt, i) => show(`#${id}-c${i}`, tt, "y: 30, rotation: " + (i - 1) * 2, "y: 0, rotation: " + (i - 1) * 0.6, 0.45)).join(""), snd: t.slice(1).map((tt) => ["click-soft", tt, 0.3]) };
  },

  rewards(id, _a, T, a0, a1) {
    const R = [["25,000", "லூவ்ர் நண்பர்கள் சங்கம்"], ["40,000", "L'Illustration · பத்திரிகை"], ["50,000", "Paris-Journal · பத்திரிகை"]];
    const html = R.map(([n, who], i) => `<div id="${id}-r${i}" class="cs-a" style="left:70px;top:${112 + i * 178}px;width:1500px;height:150px;border-bottom:2px dashed ${K.faint};opacity:0"><div class="cs-e" style="left:0;top:22px;font-size:104px;${i === 2 ? "color:" + K.red : ""}">${n}</div>${tx(`${id}-r${i}u`, 420, 58, "ஃபிராங்க்", "cs-b")}${tx(`${id}-r${i}w`, 700, 62, who, "cs-t", "font-size:32px")}</div>`).join("\n");
    return { head: "பரிசு அறிவிப்புகள் · 1911", note: "", html, js: R.map((_, i) => show(`#${id}-r${i}`, T(i + 1) - 0.05, "x: -50", "x: 0")).join(""), snd: R.map((_, i) => ["pop", T(i + 1), 0.1]) };
  },

  suspects(id, _a, T, a0, a1) {
    const X = [36, 558, 1080], P = [["ஜெரி பியெரே", "சிலைகளை எடுத்தவர்"], ["கியோம் அப்போலினேர்", "கவிஞர் · கைது: 7 செப். 1911"], ["பாப்லோ பிக்காசோ", "ஓவியர் · நீதிபதி விசாரணை"]];
    const html = X.map((x, i) => `<div id="${id}-c${i}" class="cs-c" style="left:${x}px;top:104px;width:504px;height:536px"><svg class="cs-a" style="left:12px;top:26px" width="480" height="300" viewBox="0 0 480 300">${bust(240, 0, K.sil)}</svg>${tx(`${id}-c${i}a`, 0, 346, P[i][0], "cs-b", "width:504px;text-align:center")}${tx(`${id}-c${i}b`, 0, 408, P[i][1], "cs-t", "width:504px;text-align:center;color:" + K.faint)}${i ? `<div id="${id}-f${i}" class="cs-st" style="left:150px;top:456px;font-size:32px">விடுவிப்பு</div>` : ""}</div>`).join("\n") +
      `\n<div id="${id}-st" class="cs-st" style="left:300px;top:226px;font-size:58px">மோனா லிசா: சம்பந்தம் இல்லை</div>`;
    const ts = T(0.62);
    return { head: "விசாரிக்கப்பட்டவர்கள் · செப்டம்பர் 1911", note: "முகங்கள் காட்டப்படவில்லை", html, js: stamp(`#${id}-st`, ts) + stamp(`#${id}-f1`, T(2) + 0.2, -4) + stamp(`#${id}-f2`, T(2) + 0.5, -4), snd: [["impact-bass-1", ts, 0.2]] };
  },

  prints(id, _a, T, a0, a1) {
    const bx = (i) => 420 + i * 232, row = (y, k) => Array.from({ length: 5 }, (_, i) => `<div id="${id}-${k}${i}" class="cs-a" style="left:${bx(i)}px;top:${y}px;width:196px;height:196px;box-sizing:border-box;border:2px ${k === "r" ? "solid" : "dashed"} ${K.ink};background:${k === "r" ? K.card : "transparent"};opacity:${k === "r" ? 0 : 1}">${k === "r" ? `<svg width="192" height="192" viewBox="0 0 192 192">${print(96, 90, 8, K.ink, 20 + i)}</svg>` : ""}</div>`).join("");
    const html = `${tx(id + "-th", bx(0), 92, "கட்டைவிரல்", "cs-t", "width:196px;text-align:center;font-size:23px;color:" + K.faint)}
${tx(id + "-rl", 50, 150, "வலது கை", "cs-b")}${tx(id + "-rs", 50, 210, "கோப்புகள் அடுக்கப்பட்டது", "cs-t", "font-size:25px;opacity:0")}${tx(id + "-rs2", 50, 246, "இந்த கையை வைத்து", "cs-t", "font-size:25px;opacity:0")}${row(128, "r")}
${tx(id + "-ll", 50, 400, "இடது கை", "cs-b")}${row(372, "l")}
<div id="${id}-hit" class="cs-a" style="left:${bx(0) - 6}px;top:366px;width:208px;height:208px;box-sizing:border-box;border:6px solid ${K.red};opacity:0"><svg width="196" height="196" viewBox="0 0 192 192">${print(96, 90, 8, K.red, 5)}</svg></div>
${tx(id + "-hl", bx(0) + 232, 426, "லூவ்ரில் கிடைத்த ரேகை", "cs-b", "color:" + K.red + ";opacity:0;background:" + K.paper + ";padding:0 14px")}${tx(id + "-hl2", bx(0) + 232, 486, "இடது கட்டைவிரல்", "cs-t", "font-size:30px;opacity:0;background:" + K.paper + ";padding:0 14px")}`;
    let js = ""; for (let i = 0; i < 5; i++) js += show(`#${id}-r${i}`, a0 + 0.4 + i * 0.12, "scale: 0.85", "scale: 1", 0.3);
    js += show(`#${id}-rs`, T(2) + 0.3) + show(`#${id}-rs2`, T(2) + 0.45) + show(`#${id}-hit`, T(3) + 0.25, "scale: 1.6", "scale: 1", 0.25, "power4.in") + show(`#${id}-hl`, T(3) + 0.6) + show(`#${id}-hl2`, T(3) + 0.8);
    return { head: "கைரேகை அட்டை", note: "குறியீட்டு வரைபடம்", html, js, snd: [["impact-bass-1", T(3) + 0.3, 0.18]] };
  },

  months(id, [n = 17, label = ""], T, a0, a1) {
    const cells = []; for (let m = 7; m < 12; m++) cells.push([0, m]); for (let y = 1; y < 3; y++) for (let m = 0; m < 12; m++) cells.push([y, m]);
    const html = [0, 1, 2].map((y) => `<div class="cs-e" style="left:50px;top:${130 + y * 172}px;font-size:54px">${1911 + y}</div>`).join("") +
      cells.map(([y, m], i) => `<div class="cs-a" style="left:${250 + m * 110}px;top:${112 + y * 172}px;width:90px;height:112px;box-sizing:border-box;border:2px solid ${K.ink};background:${K.card}"><div class="cs-e" style="left:0;top:34px;width:86px;text-align:center;font-size:36px;color:${K.faint}">${m + 1}</div><svg id="${id}-x${i}" class="cs-a" style="left:0;top:0;opacity:0" width="86" height="108" viewBox="0 0 86 108"><path d="M10 12 L76 96 M76 12 L10 96" stroke="${K.red}" stroke-width="7" stroke-linecap="round"/></svg></div>`).join("") +
      (label ? `<div id="${id}-st" class="cs-st" style="left:270px;top:118px;font-size:46px">${esc(label)}</div>` : "");
    const t0 = a0 + 0.45, span = Math.max(1.2, Math.min(a1 - a0 - 2.2, n * 0.16));
    let js = ""; for (let i = 0; i < n; i++) js += `      tl.set("#${id}-x${i}", { opacity: 1 }, ${r(t0 + (span * i) / n)});\n`;
    if (label) js += stamp(`#${id}-st`, t0 + span + 0.25, -5);
    return { head: "ஆகஸ்ட் 1911 முதல்", note: "ஒரு கட்டம் = ஒரு மாதம்", html, js, snd: label ? [["click-soft", t0 + span + 0.25, 0.3]] : [] };
  },

  map(id, [mode = "letter"], T, a0, a1) {
    const W = 1040, H = 560, L0 = -8, L1 = 24, LA1 = 50.8, kx = W / (L1 - L0), ky = kx / Math.cos((44.6 * Math.PI) / 180);
    const P = ([lo, la]) => [r((lo - L0) * kx), r((LA1 - la) * ky)];
    const land = Object.values(EU.countries).flat().map((g) => "M" + g.map((p) => P(p).join(",")).join("L") + "Z").join("");
    const C = { paris: [2.35, 48.86, "பாரிஸ்"], flo: [11.25, 43.77, "ஃப்ளோரன்ஸ்"], rome: [12.5, 41.9, "ரோம்"], milan: [9.19, 45.46, "மிலான்"] };
    const arc = (a, b, bend) => { const [x0, y0] = P(C[a]), [x1, y1] = P(C[b]), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy); return { d: `M${x0} ${y0} Q${r(mx - (dy / l) * bend)} ${r(my + (dx / l) * bend)} ${x1} ${y1}`, len: Math.ceil(l * 1.15) }; };
    const segs = mode === "letter" ? [["paris", "flo", -70, T(2) + 0.2, 1.5]] : [["flo", "rome", 22, T(3) - 0.2, 0.7], ["rome", "milan", 60, T(4) - 0.2, 0.8]];
    const use = mode === "letter" ? ["paris", "flo"] : ["paris", "flo", "rome", "milan"];
    const when = mode === "letter" ? { paris: a0 + 0.4, flo: T(2) + 1.5 } : { paris: a0 + 0.4, flo: T(2) - 0.1, rome: T(3) + 0.3, milan: T(4) + 0.4 };
    const lab = (k) => { const [x, y] = P(C[k]), left = k === "milan" || k === "paris"; return `<div id="${id}-d${k}" class="cs-a" style="left:${x - 11}px;top:${y - 11}px;width:22px;height:22px;border-radius:50%;background:${K.red};border:3px solid ${K.card};box-sizing:border-box;opacity:0"></div>` + tx(`${id}-l${k}`, left ? x - 316 : x + 20, y - 24, C[k][2], "cs-b", `width:300px;text-align:${left ? "right" : "left"};font-size:32px;opacity:0;text-shadow:0 0 6px ${K.card},0 0 6px ${K.card}`); };
    const side = mode === "letter"
      ? tx(id + "-s1", 1110, 150, "29 நவம்பர் 1913", "cs-e", "font-size:50px;opacity:0") + tx(id + "-s2", 1110, 250, "பாரிஸிலிருந்து", "cs-b", "font-size:32px;opacity:0") + tx(id + "-s3", 1110, 304, "ஒரு கடிதம்", "cs-b", "font-size:32px;opacity:0") + tx(id + "-s4", 1110, 400, "நேர் கோட்டில் சுமார் 900 கி.மீ.", "cs-t", "font-size:25px;color:" + K.faint + ";opacity:0")
      : tx(id + "-s1", 1110, 130, "டிசம்பர் 1913", "cs-e", "font-size:50px;opacity:0") + tx(id + "-s2", 1110, 220, "இத்தாலியில் சுற்றுப்பயணம்", "cs-b", "font-size:30px;opacity:0") + `<div id="${id}-s3" class="cs-e" style="left:1110px;top:330px;font-size:112px;color:${K.red};opacity:0">30,000</div>` + tx(id + "-s4", 1110, 480, "ஃப்ளோரன்ஸ் · முதல் நாள்", "cs-b", "font-size:30px;opacity:0");
    const html = `<div class="cs-a" style="left:30px;top:92px;width:${W}px;height:${H}px;background:#c3cdc8;overflow:hidden;border:2px solid ${K.ink};box-sizing:border-box"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path d="${land}" fill="#efe8d4" stroke="#efe8d4" stroke-width="1.2" stroke-linejoin="round"/>${segs.map(([a, b, bend], i) => { const A = arc(a, b, bend); return `<path id="${id}-g${i}" d="${A.d}" fill="none" stroke="${K.red}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${A.len}" stroke-dashoffset="${A.len}"/>`; }).join("")}</svg>${use.map(lab).join("")}</div>${side}`;
    let js = ""; segs.forEach(([a, b, bend, t, d], i) => { const A = arc(a, b, bend); js += `      tl.fromTo("#${id}-g${i}", { strokeDashoffset: ${A.len} }, { strokeDashoffset: 0, duration: ${d}, ease: "power1.inOut" }, ${r(t)});\n`; });
    for (const k of use) js += show(`#${id}-d${k}`, when[k], "scale: 2.2", "scale: 1", 0.3, "back.out(2)") + show(`#${id}-l${k}`, when[k] + 0.1);
    js += mode === "letter" ? show(`#${id}-s1`, a0 + 0.5) + show(`#${id}-s2`, T(2) + 0.2) + show(`#${id}-s3`, T(2) + 0.9) + show(`#${id}-s4`, T(2) + 1.7)
      : show(`#${id}-s1`, a0 + 0.5) + show(`#${id}-s2`, T(1) + 0.3) + show(`#${id}-s3`, T(5) + 1.2, "scale: 0.7", "scale: 1", 0.4, "back.out(1.8)") + show(`#${id}-s4`, T(5) + 0.4);
    return { head: mode === "letter" ? "பாரிஸ் → ஃப்ளோரன்ஸ்" : "ஃப்ளோரன்ஸ் · ரோம் · மிலான்", note: "கடற்கரை கோடுகள் மட்டும் · Natural Earth", html, js, snd: [["whoosh-short", segs[0][3], 0.12]] };
  },

  crack(id, _a, T, a0, a1) {
    const R = rng(1911); let d = "";
    for (let k = 0; k < 26; k++) { let x = 20 + R() * 340, y = 20 + R() * 340, a = R() * 6.28; d += `M${r(x)} ${r(y)}`; for (let s = 0; s < 7; s++) { a += (R() - 0.5) * 1.5; x += Math.cos(a) * (16 + R() * 26); y += Math.sin(a) * (16 + R() * 26); d += `L${r(x)} ${r(y)}`; } }
    const disc = (k, x, col, bg) => `<div id="${id}-${k}" class="cs-a" style="left:${x}px;top:176px;width:380px;height:380px;border-radius:50%;overflow:hidden;border:5px solid ${K.ink};box-sizing:border-box;background:${bg};opacity:0"><svg width="380" height="380" viewBox="0 0 380 380"><path d="${d}" fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round"/></svg></div>`;
    const html = `${tx(id + "-la", 170, 108, "லூவ்ர் எடுத்த போட்டோ", "cs-b", "width:500px;text-align:center;opacity:0")}${tx(id + "-lb", 970, 108, "ஹோட்டலில் கிடைத்த பலகை", "cs-b", "width:500px;text-align:center;opacity:0")}
${disc("a", 230, K.ink, "#d9cfb4")}${disc("b", 1030, K.red, "rgba(217,207,180,0.25)")}
<div id="${id}-st" class="cs-st" style="left:640px;top:570px;font-size:46px">அப்படியே பொருந்தியது</div>`;
    const tm = T(5) + 0.2;
    const js = show(`#${id}-a`, a0 + 0.4, "scale: 0.8", "scale: 1") + show(`#${id}-la`, a0 + 0.5) + show(`#${id}-b`, T(4), "scale: 0.8", "scale: 1") + show(`#${id}-lb`, T(4) + 0.1) +
      `      tl.to(["#${id}-la", "#${id}-lb"], { opacity: 0, duration: 0.3 }, ${r(tm - 0.1)});\n      tl.to("#${id}-a", { x: 400, duration: 1.0, ease: "power2.inOut" }, ${r(tm)});\n      tl.to("#${id}-b", { x: -400, duration: 1.0, ease: "power2.inOut" }, ${r(tm)});\n` + stamp(`#${id}-st`, T(6) + 0.15, -3);
    return { head: "வண்ணத்தின் வெடிப்பு கோடுகள்", note: "குறியீட்டு வரைபடம் · உண்மையான கோடுகள் அல்ல", html, js, snd: [["click-soft", T(6) + 0.15, 0.3]] };
  },

  size(id, _a, T, a0, a1) {
    const S = 3.3, G = 644, top = G - 160 * S, cx = 520, PW = r(53 * S), PH = r(77 * S), px = 1060, py = 250;
    const man = `<circle cx="${cx}" cy="${top + 38}" r="38" fill="${K.sil}"/><path d="M${cx - 76} ${top + 100} Q${cx} ${top + 66} ${cx + 76} ${top + 100} L${cx + 96} ${top + 372} L${cx + 40} ${top + 372} L${cx + 44} ${G} L${cx + 6} ${G} L${cx} ${top + 380} L${cx - 6} ${G} L${cx - 44} ${G} L${cx - 40} ${top + 372} L${cx - 96} ${top + 372} Z" fill="${K.sil}"/>`;
    const html = `<div class="cs-a" style="left:44px;top:${G}px;width:1552px;height:3px;background:${K.ink}"></div>
<svg id="${id}-man" class="cs-a" style="left:0;top:0;opacity:0" width="900" height="668" viewBox="0 0 900 668">${man}<path d="M340 ${top} L340 ${G} M326 ${top} L354 ${top} M326 ${G} L354 ${G}" stroke="${K.ink}" stroke-width="3"/></svg>
${tx(id + "-mh", 56, top + 230, "160 செ.மீ.", "cs-e", "font-size:44px;opacity:0")}
<div id="${id}-pan" class="cs-a" style="left:${px}px;top:${py}px;width:${PW}px;height:${PH}px;background:linear-gradient(100deg,#8f6f49 0%,#7b5d3b 50%,#8a6a45 100%);border:3px solid ${K.ink};box-sizing:border-box;box-shadow:4px 5px 0 rgba(43,35,25,0.25);opacity:0"></div>
<div id="${id}-dh" class="cs-a" style="left:${px + PW + 26}px;top:${py}px;width:3px;height:${PH}px;background:${K.ink};opacity:0"></div>${tx(id + "-lh", px + PW + 46, py + PH / 2 - 34, "77 செ.மீ.", "cs-e", "font-size:50px;opacity:0")}
<div id="${id}-dw" class="cs-a" style="left:${px}px;top:${py + PH + 22}px;width:${PW}px;height:3px;background:${K.ink};opacity:0"></div>${tx(id + "-lw", px - 30, py + PH + 34, "53 செ.மீ.", "cs-e", "font-size:50px;opacity:0")}
${tx(id + "-wd", px - 30, 150, "மரப்பலகை", "cs-b", "opacity:0")}
<div id="${id}-st" class="cs-st" style="left:760px;top:170px;font-size:44px">அங்கிக்குள் மறையாது</div>`;
    const dx = cx - PW / 2 - px, dy = top + 96 - py;
    const js = show(`#${id}-pan`, a0 + 0.3, "y: 20", "y: 0") + show(`#${id}-wd`, a0 + 0.5) + show(`#${id}-dh`, T(3) + 0.2) + show(`#${id}-lh`, T(3) + 0.3) + show(`#${id}-dw`, T(4) + 0.1) + show(`#${id}-lw`, T(4) + 0.2) +
      show(`#${id}-man`, T(5), "y: 16", "y: 0") + show(`#${id}-mh`, T(5) + 0.5) +
      `      tl.to(["#${id}-dh", "#${id}-dw", "#${id}-lh", "#${id}-lw", "#${id}-wd"], { opacity: 0, duration: 0.25 }, ${r(T(6) - 0.3)});\n      tl.to("#${id}-pan", { x: ${r(dx)}, y: ${r(dy)}, duration: 0.8, ease: "power2.inOut" }, ${r(T(6) - 0.2)});\n` + stamp(`#${id}-st`, T(6) + 0.8, -5);
    return { head: "பலகையும் மனிதனும்", note: "ஒரே அளவுகோலில் வரைந்தது", html, js, snd: [["click-soft", T(6) + 0.8, 0.3]] };
  },

  route(id, _a, T, a0, a1) {
    const N = [[230, 230, "சலோன் காரே", "ஓவியம் இருந்த அறை"], [760, 230, "ஊழியர் படிக்கட்டு", "ஃப்ரேம், கண்ணாடி இங்கே"], [760, 500, "கீழே: பூட்டிய கதவு", "கைப்பிடியை கழட்டினார்"], [1180, 500, "முற்றம்", ""], [1500, 500, "தெரு", ""]];
    const W = [360, 400, 400, 220, 180];
    const html = `<svg class="cs-a" style="left:0;top:0" width="1640" height="668" viewBox="0 0 1640 668"><path d="M${N.map(([x, y]) => `${x} ${y}`).join(" L")}" fill="none" stroke="${K.faint}" stroke-width="5" stroke-dasharray="14 12"/></svg>
${N.map(([x, y, a, b], i) => `<div id="${id}-n${i}" class="cs-c" style="left:${x - W[i] / 2}px;top:${y - 62}px;width:${W[i]}px;height:124px">${tx(`${id}-n${i}a`, 0, b ? 10 : 34, a, "cs-b", `width:${W[i]}px;text-align:center;font-size:32px`)}${b ? tx(`${id}-n${i}b`, 0, 66, b, "cs-t", `width:${W[i]}px;text-align:center;font-size:25px;color:${K.faint}`) : ""}</div>`).join("\n")}
<div id="${id}-dot" class="cs-a" style="left:${N[0][0] - 17}px;top:${N[0][1] - 100}px;width:34px;height:34px;border-radius:50%;background:${K.red};border:4px solid ${K.card};box-sizing:border-box;box-shadow:0 3px 8px rgba(0,0,0,0.4)"></div>
<div id="${id}-st" class="cs-st" style="left:520px;top:584px;font-size:30px">திறந்தவர்: பிளம்பர் சோவே</div>`;
    const mv = (i, t, d) => `      tl.to("#${id}-dot", { x: ${N[i][0] - N[0][0]}, y: ${N[i][1] - N[0][1]}, duration: ${d}, ease: "power1.inOut" }, ${r(t)});\n`;
    const js = mv(1, a0 + 0.5, 0.7) + mv(2, a0 + 1.25, 0.6) + `      tl.to("#${id}-n2", { backgroundColor: "#ecd2c8", duration: 0.3 }, ${r(T(1))});\n` + stamp(`#${id}-st`, T(3) + 0.6, -3) + mv(3, T(4) - 0.1, 0.7) + mv(4, T(4) + 0.65, 0.6);
    return { head: "வெளியே போன வழி", note: "குறியீட்டு வரைபடம் · அளவுப்படி இல்லை", html, js, snd: [["click-soft", T(3) + 0.6, 0.3]] };
  },

  term(id, _a, T, a0, a1) {
    const S = 2.3, R = [["தீர்ப்பு", "1 வருஷம் 15 நாள்", 380, K.ink, T(0) + 0.3], ["மேல்முறையீடு", "7 மாசம்", 220, K.ink, T(1) + 0.3], ["அதுவரை சிறையில்", "7½ மாசம்", 229, K.red, T(2) + 0.3]];
    const html = R.map(([a, b, days, col], i) => `${tx(`${id}-a${i}`, 60, 132 + i * 168, a, "cs-b", "opacity:0")}<div id="${id}-b${i}" class="cs-a" style="left:560px;top:${128 + i * 168}px;width:${r(days * S)}px;height:64px;background:${col};transform-origin:0% 50%"></div>${tx(`${id}-v${i}`, 560, 200 + i * 168, b, "cs-t", "font-size:32px;font-weight:700;opacity:0;color:" + col)}`).join("\n") +
      `\n<div class="cs-a" style="left:${560 + r(220 * S)}px;top:110px;width:0;height:500px;border-left:3px dashed ${K.faint}"></div><div id="${id}-st" class="cs-st" style="left:1140px;top:380px;font-size:44px">அன்றே விடுதலை</div>`;
    const js = R.map(([, , , , t], i) => show(`#${id}-a${i}`, t - 0.1) + `      tl.fromTo("#${id}-b${i}", { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power2.out" }, ${r(t)});\n` + show(`#${id}-v${i}`, t + 0.5)).join("") + stamp(`#${id}-st`, T(3) + 0.3, -5);
    return { head: "ஃப்ளோரன்ஸ் நீதிமன்றம் · 1914", note: "", html, js, snd: [["click-soft", T(3) + 0.3, 0.3]] };
  },
};

/** One case page for a line. Returns { a0, a1, css, html, js, snd } for film/fx.mjs. */
export function buildCase(fx, { id, t0, tE, T }) {
  const [kind, ...args] = fx.case;
  if (!B[kind]) throw new Error("no case graphic named " + kind);
  const a0 = fx.caseFrom != null ? r(Math.max(t0, T(fx.caseFrom) - 0.3)) : t0, a1 = fx.caseUntil != null ? r(T(fx.caseUntil) - 0.1) : tE;
  const g = B[kind](id, args, T, a0, a1);
  const html = `      <div id="${id}-w" class="cs-w"><div class="cs-s"><div class="cs-h">${esc(g.head)}</div><div class="cs-n">${esc(g.note || "")}</div><div class="cs-r"></div>\n${g.html}\n      </div></div>`;
  const js = `      tl.fromTo("#${id}-w", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, ${a0});\n${g.js}      tl.to("#${id}-w", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`;
  return { a0, a1, html, js, snd: g.snd || [] };
}
