// EP28 graphics, made for this film only: plates of the object register, drawn in code (no generated picture, no archive image).
// A script line asks for one with its fx field:   { reg: [kind, ...args], regFrom: sentence, regUntil: sentence, regLines: n }
//   count                    5,398 counted up over the dimmed picture; "4 rooms" on the next line (regLines: 2)
//   nine                     the nine objects of the film and the question each one answers
//   steps                    the sixteen steps down to the sealed door, in section
//   quote   head, [[text, at], …], note     a quoted text, one line per sentence
//   plan    mode ("enter" | "burial" | "m317" | "anubis")   the plan of the tomb with its four chambers
//   section                  the valley floor in section: flood debris, the huts, the tomb underneath
//   names                    Tutankhaten → Tutankhamun, as two name-rings
//   kings                    the king list that jumps from Amenhotep III to Horemheb
//   after                    Tutankhamun → Ay → Horemheb
//   find    head, [[text, at, line], …], [text, at, line], source   findings of a study, one by one (regLines)
//   family                   parents who were brother and sister (JAMA 2010)
//   nickel                   nickel in the dagger and in smelted iron (regLines: 2)
//   nest                     four shrines, one sarcophagus, three coffins
//   curse                    what was written, and what the newspapers added
//   ages                     mean age at death, exposed and not exposed (BMJ 2002)
//   who                      an empty name-ring with a question mark, over the dimmed picture
// Every plate sits between the film bars; the captions run on the dark strip under it.
// T(i, k = 0) = film time at which sentence i of line (this line + k) starts; fractions allowed. Coordinates are px inside the plate (1640 × 668).
import { r, esc } from "../kit/gen/lib.mjs";

export const K = { gold: "#e2b955", sand: "#efe3c2", dim: "rgba(239,227,194,0.6)", turq: "#49c0b6", red: "#e0654c", stone: "#b9a887", lapis: "#14265a", deep: "#060b1c" };

export const REG_CSS = `
    .rg-w { position: absolute; left: 0; top: 104px; width: 1920px; height: 872px; background: radial-gradient(ellipse at 50% 36%, #162a62 0%, #0a1230 52%, ${K.deep} 86%); opacity: 0; overflow: hidden; }
    .rg-w.rg-dim { background: rgba(5,9,24,0.74); }
    .rg-s { position: absolute; left: 140px; top: 20px; width: 1640px; height: 668px; box-sizing: border-box; }
    .rg-fr { position: absolute; left: 0; top: 0; width: 1640px; height: 668px; box-sizing: border-box; border: 2px solid rgba(226,185,85,0.8); }
    .rg-fr2 { position: absolute; left: 8px; top: 8px; width: 1624px; height: 652px; box-sizing: border-box; border: 1px solid rgba(226,185,85,0.35); }
    .rg-h { position: absolute; left: 44px; top: 18px; width: 900px; font: 700 34px/1.5 "NK Serif Tamil", serif; color: ${K.gold}; white-space: nowrap; }
    .rg-n { position: absolute; right: 44px; top: 28px; width: 700px; text-align: right; font: 500 23px/1.5 "NK Sans Tamil", sans-serif; color: ${K.dim}; white-space: nowrap; }
    .rg-r { position: absolute; left: 44px; top: 80px; width: 1552px; height: 1px; background: ${K.gold}; opacity: 0.55; }
    .rg-t { position: absolute; font: 600 28px/1.45 "NK Sans Tamil", sans-serif; color: ${K.sand}; white-space: nowrap; }
    .rg-b { position: absolute; font: 700 38px/1.45 "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; }
    .rg-e { position: absolute; font: 600 76px/1.2 "NK Oswald", "NK Sans Tamil", sans-serif; color: ${K.gold}; white-space: nowrap; }
    .rg-a { position: absolute; }
    .rg-ct { position: absolute; box-sizing: border-box; border: 4px solid ${K.gold}; border-radius: 60px; background: rgba(226,185,85,0.08); display: flex; align-items: center; justify-content: center; font: 700 44px/1.5 "NK Serif Tamil", serif; color: ${K.sand}; white-space: nowrap; }
    .rg-ct i { position: absolute; right: -14px; top: 12%; width: 5px; height: 76%; background: ${K.gold}; display: block; }
    .rg-st { position: absolute; padding: 2px 22px 0; border: 3px solid ${K.turq}; border-radius: 6px; font: 700 36px/1.6 "NK Sans Tamil", sans-serif; color: ${K.turq}; white-space: nowrap; opacity: 0; background: rgba(6,11,28,0.7); }
    .rg-rm { position: absolute; box-sizing: border-box; border: 3px solid ${K.sand}; background: rgba(239,227,194,0.05); }
    .rg-hl { position: absolute; background: rgba(226,185,85,0.3); opacity: 0; }`;

const q = (s) => JSON.stringify(s);
const show = (sel, t, from = "", to = "", d = 0.4, ease = "power3.out") => `      tl.fromTo(${q(sel)}, { opacity: 0${from ? ", " + from : ""} }, { opacity: 1${to ? ", " + to : ""}, duration: ${d}, ease: "${ease}" }, ${r(t)});\n`;
const grow = (sel, t, ax = "X", d = 0.8) => `      tl.fromTo(${q(sel)}, { scale${ax}: 0 }, { scale${ax}: 1, duration: ${d}, ease: "power2.out" }, ${r(t)});\n`;
const pulse = (sel, t, n = 3) => `      tl.fromTo(${q(sel)}, { opacity: 0 }, { opacity: 1, duration: 0.5, yoyo: true, repeat: ${n * 2 - 2}, ease: "sine.inOut" }, ${r(t)});\n`;
const tx = (id, x, y, s, cls = "rg-t", st = "") => `<div id="${id}" class="${cls}" style="left:${x}px;top:${y}px;${st}">${esc(s)}</div>`;
const box = (id, x, y, w, h, st = "") => `<div id="${id}" class="rg-a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}"></div>`;
const ring = (id, x, y, w, h, s, st = "") => `<div id="${id}" class="rg-ct" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}">${s}<i></i></div>`;
/** numbers shown one after another in the same place (a counter that can be seeked) */
function counter(id, vals, t0, t1, x, y, w, st) {
  const html = vals.map((v, i) => `<div id="${id}-${i}" class="rg-e" style="left:${x}px;top:${y}px;width:${w}px;text-align:center;opacity:0;${st}">${v}</div>`).join("");
  let js = "";
  vals.forEach((v, i) => { const t = r(t0 + ((t1 - t0) * i) / Math.max(1, vals.length - 1)); js += `      tl.set("#${id}-${i}", { opacity: 1 }, ${t});\n`; if (i) js += `      tl.set("#${id}-${i - 1}", { opacity: 0 }, ${t});\n`; });
  return { html, js };
}

// the plan of the tomb, north up, schematic. [x, y, w, h]
const PL = { burial: [520, 130, 256, 162], treas: [776, 118, 152, 186], ante: [560, 292, 142, 314], annex: [456, 430, 104, 176], corr: [702, 414, 320, 68], stair: [1022, 414, 208, 68] };
const NAME = { burial: "அரசர் அறை", treas: "கருவூல அறை", ante: "முன் அறை", annex: "பக்க அறை" };

const B = {
  count(id, _a, T) {
    const N = 5398, vals = Array.from({ length: 14 }, (_, i) => Math.round(N * (1 - Math.pow(1 - i / 13, 2.2))).toLocaleString("en-US"));
    const c = counter(id + "-c", vals, T(0) + 0.05, T(0) + 1.5, 0, 96, 1640, "font-size:300px;line-height:1.1;text-shadow:0 8px 40px rgba(0,0,0,0.8)");
    const html = c.html + tx(id + "-l1", 0, 446, "ஒரே கல்லறையில் இருந்து எடுத்த பொருள்கள்", "rg-b", "width:1640px;text-align:center;font-size:50px;opacity:0;text-shadow:0 4px 20px rgba(0,0,0,0.9)") +
      tx(id + "-l2", 0, 540, "4 அறை · கல்லறை எண் KV62", "rg-t", `width:1640px;text-align:center;font-size:36px;color:${K.gold};opacity:0;text-shadow:0 4px 20px rgba(0,0,0,0.9)`);
    return { bare: 1, dim: 1, html, js: c.js + show(`#${id}-l1`, T(0, 1) + 0.2, "y: 12", "y: 0") + show(`#${id}-l2`, T(0, 1) + 1.6, "y: 12", "y: 0"), snd: [["impact-bass-1", T(0) + 1.5, 0.2]] };
  },

  nine(id, _a, T) {
    const O = [["முத்திரை", "எப்படி கிடைச்சுது?"], ["கோப்பை", "முதல்ல என்ன பாத்தாங்க?"], ["மோதிரங்கள்", "ஏன் தப்பிச்சுது?"], ["சிம்மாசனம்", "யாரு இவர்?"], ["கைத்தடிகள்", "எப்படி இறந்தார்?"], ["இரும்பு கத்தி", "இரும்பு எங்க இருந்து?"], ["முகமூடி", "உள்ள என்ன இருந்துச்சு?"], ["மர பெட்டி", "குடும்பம் என்ன ஆச்சு?"], ["அனுபிஸ்", "சாபம் உண்மையா?"]];
    const t0 = T(1) - 0.1, t1 = Math.max(t0 + 2.4, T(3) - 0.3), tq = T(3.55);
    let html = "", js = "";
    O.forEach(([a, b], i) => {
      const x = 44 + (i % 3) * 522, y = 106 + Math.floor(i / 3) * 180;
      html += `<div id="${id}-t${i}" class="rg-a" style="left:${x}px;top:${y}px;width:500px;height:158px;box-sizing:border-box;border:2px solid rgba(226,185,85,0.55);background:rgba(226,185,85,0.07);opacity:0">` +
        `<div class="rg-e" style="left:22px;top:22px;width:80px;font-size:92px;line-height:1.1">${i + 1}</div>${tx(`${id}-a${i}`, 112, 20, a, "rg-b", "font-size:44px")}${tx(`${id}-b${i}`, 114, 94, b, "rg-t", `font-size:25px;color:${K.dim}`)}</div>`;
      js += show(`#${id}-t${i}`, t0 + ((t1 - t0) * i) / 8, "y: 16", "y: 0", 0.35);
    });
    js += `      tl.to("#${id}-t8", { borderColor: "${K.red}", backgroundColor: "rgba(224,101,76,0.22)", duration: 0.4 }, ${r(tq)});\n      tl.to("#${id}-b8", { color: "#ffd9cf", duration: 0.4 }, ${r(tq)});\n`;
    return { head: "9 பொருள் · 9 கேள்வி", note: "இந்த படத்தின் வரிசை", html, js, snd: [["click-soft", tq, 0.3]] };
  },

  steps(id, _a, T) {
    const X0 = 330, Y0 = 150, SW = 44, SH = 24, N = 16, XE = X0 + N * SW, YE = Y0 + N * SH;
    let d = `M60 ${Y0} L${X0} ${Y0}`; for (let i = 0; i < N; i++) d += ` L${X0 + i * SW} ${Y0 + (i + 1) * SH} L${X0 + (i + 1) * SW} ${Y0 + (i + 1) * SH}`;
    d += ` L${XE + 20} ${YE} L${XE + 20} ${YE - 150} L1580 ${YE - 150} L1580 640 L60 640 Z`;
    const c = counter(id + "-c", Array.from({ length: N }, (_, i) => i + 1), T(0) + 0.15, T(1) + 0.5, 90, 300, 300, "font-size:190px;line-height:1.1");
    const html = `<svg class="rg-a" style="left:0;top:0" width="1640" height="668" viewBox="0 0 1640 668"><path d="${d}" fill="rgba(185,168,135,0.16)" stroke="${K.sand}" stroke-width="3" stroke-linejoin="round"/></svg>` +
      c.html + tx(id + "-l", 90, 520, "படிகள்", "rg-b", "width:300px;text-align:center") +
      box(id + "-dot", X0 - 12, Y0 - 30, 24, 24, `border-radius:50%;background:${K.gold};box-shadow:0 0 18px ${K.gold}`) +
      box(id + "-door", XE, YE - 150, 20, 150, `background:${K.gold};opacity:0;transform-origin:50% 100%`) +
      tx(id + "-dl", XE + 50, YE - 132, "அடைத்த கதவு", "rg-b", "opacity:0") + tx(id + "-dq", XE + 50, YE - 70, "உள்ளே என்ன? தெரியாது", "rg-t", `opacity:0;color:${K.dim}`) + tx(id + "-g", 70, Y0 - 52, "பள்ளத்தாக்கு தரை", "rg-t", `color:${K.dim}`);
    const js = c.js + `      tl.to("#${id}-dot", { x: ${N * SW - 20}, y: ${N * SH}, duration: ${r(T(1) + 0.5 - T(0) - 0.15)}, ease: "none" }, ${r(T(0) + 0.15)});\n` +
      show(`#${id}-door`, T(2), "scaleY: 0", "scaleY: 1", 0.4) + show(`#${id}-dl`, T(2) + 0.25, "x: -12", "x: 0") + show(`#${id}-dq`, T(2) + 0.9);
    return { head: "படிக்கட்டு · 4–5 நவம்பர் 1922", note: "குறியீட்டு வரைபடம் · அளவுப்படி இல்லை", html, js, snd: [["click-soft", T(2), 0.3]] };
  },

  quote(id, [head, L, note = "தமிழாக்கம்"], T) {
    const fs = L.length > 3 ? 44 : 52, gap = Math.min(150, 520 / L.length), y0 = 110 + (540 - gap * L.length) / 2;
    let html = box(id + "-bar", 90, y0 + 6, 8, gap * L.length - 30, `background:${K.gold};transform-origin:50% 0%`), js = grow(`#${id}-bar`, T(L[0][1]) - 0.2, "Y", 0.5);
    L.forEach(([s, at], i) => { html += tx(`${id}-q${i}`, 136, r(y0 + i * gap), s, "rg-b", `font-size:${fs}px;opacity:0`); js += show(`#${id}-q${i}`, T(at) - 0.05, "x: -16", "x: 0", 0.45); });
    return { head, note, html, js, snd: [["key-press", T(L[0][1]), 0.2]] };
  },

  plan(id, [mode = "enter"], T, a0) {
    const known = mode !== "enter";
    const INFO = { enter: ["26 நவம்பர் 1922", "2-வது கதவு: இதிலும் முத்திரை"], burial: ["நவம்பர் 1922 → அக்டோபர் 1925", "அரசரை அடைய 3 வருஷம்"], m317: ["கருவூல அறை", "மர பெட்டி · கார்ட்டர் எண் 317"], anubis: ["கருவூல அறையின் வாசல்", "அனுபிஸ் · கார்ட்டர் எண் 261"] }[mode];
    const [qx, qy, qw, qh] = PL.treas;
    const MK = mode === "m317" ? [qx + qw / 2 + 10, qy + qh / 2 + 40, "317"] : mode === "anubis" ? [qx + 4, qy + qh / 2 + 10, "261"] : null;
    const rm = (k) => { const [x, y, w, h] = PL[k]; return `<div id="${id}-${k}" class="rg-rm" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${known ? "" : "border-style:dashed;border-color:rgba(239,227,194,0.4)"}"></div><div id="${id}-h-${k}" class="rg-hl" style="left:${x + 3}px;top:${y + 3}px;width:${w - 6}px;height:${h - 6}px"></div>`; };
    const lab = (k, dx, dy, al = "left", w = 300) => { const [x, y] = PL[k]; return tx(`${id}-n-${k}`, x + dx, y + dy, known ? NAME[k] : "?", "rg-t", `width:${w}px;text-align:${al};${known ? "" : "color:" + K.dim}`); };
    const [cx, cy, cw, ch] = PL.corr, [sx, sy, sw, sh] = PL.stair;
    let ticks = ""; for (let i = 1; i < 16; i++) ticks += box(`${id}-k${i}`, r(sx + (sw * i) / 16), sy + 3, 2, sh - 6, `background:rgba(239,227,194,0.55)`);
    const html = rm("burial") + rm("treas") + rm("ante") + rm("annex") +
      `<div id="${id}-corr" class="rg-rm" style="left:${cx}px;top:${cy}px;width:${cw}px;height:${ch}px"></div><div id="${id}-h-corr" class="rg-hl" style="left:${cx + 3}px;top:${cy + 3}px;width:${cw - 6}px;height:${ch - 6}px;transform-origin:100% 50%"></div>` +
      `<div class="rg-rm" style="left:${sx}px;top:${sy}px;width:${sw}px;height:${sh}px"></div>${ticks}` +
      box(id + "-d1", sx - 5, sy, 10, sh, `background:${K.gold}`) + box(id + "-d2", cx - 5, cy, 10, ch, `background:${K.gold};opacity:${known ? 1 : 0}`) +
      lab("burial", -330, 60, "right", 310) + lab("treas", 172, MK ? 6 : 70) + lab("annex", -330, 70, "right", 310) +
      tx(id + "-n-ante", PL.ante[0] + 20, PL.ante[1] + 120, known ? "முன்" : "?", "rg-t", known ? "" : "color:" + K.dim) + (known ? tx(id + "-n-ante2", PL.ante[0] + 20, PL.ante[1] + 158, "அறை", "rg-t") : "") +
      tx(id + "-n-corr", cx + 110, cy + ch + 12, "பாதை", "rg-t") + tx(id + "-n-st", sx + 20, sy + sh + 12, "16 படிகள்", "rg-t") +
      tx(id + "-in", sx + sw + 24, sy + 10, "← வாசல்", "rg-t", `color:${K.gold};font-size:32px`) +
      tx(id + "-nn", 1496, 104, "வ", "rg-b", `color:${K.dim}`) + box(id + "-na", 1512, 190, 3, 80, `background:${K.dim}`) + `<div class="rg-a" style="left:1502px;top:172px;width:0;height:0;border-left:11px solid transparent;border-right:11px solid transparent;border-bottom:20px solid ${K.dim}"></div>` +
      tx(id + "-info", 800, 536, INFO[0], "rg-b", "opacity:0") + tx(id + "-info2", 800, 594, INFO[1], "rg-t", `opacity:0;color:${K.gold};font-size:32px`) +
      (MK ? box(id + "-mk", MK[0] - 15, MK[1] - 15, 30, 30, `border-radius:50%;background:${K.red};box-shadow:0 0 0 6px rgba(224,101,76,0.35), 0 0 26px ${K.red};opacity:0`) + tx(id + "-mkt", qx + qw + 26, qy + 56, MK[2], "rg-e", `font-size:84px;color:#ffd9cf;opacity:0`) : "");
    let js = show(`#${id}-info`, a0 + 0.4), snd = [];
    if (mode === "enter") {
      js += `      tl.fromTo("#${id}-h-corr", { opacity: 1, scaleX: 0 }, { opacity: 1, scaleX: 1, duration: 1.1, ease: "power1.inOut" }, ${r(T(1))});\n` + show(`#${id}-d2`, T(2), "scaleY: 0", "scaleY: 1", 0.35) + show(`#${id}-info2`, T(2) + 0.2) +
        `      tl.to("#${id}-d2", { boxShadow: "0 0 26px 6px ${K.gold}", duration: 0.5, yoyo: true, repeat: 3, ease: "sine.inOut" }, ${r(T(2) + 0.35)});\n`;
      snd = [["click-soft", T(2), 0.3]];
    } else if (mode === "burial") {
      js += pulse(`#${id}-h-burial`, a0 + 0.5, 3) + show(`#${id}-info2`, a0 + 1.3);
    } else {
      if (mode === "m317") js += pulse(`#${id}-h-treas`, a0 + 0.4, 2);
      js += show(`#${id}-mk`, a0 + 0.9, "scale: 2.6", "scale: 1", 0.3, "back.out(2)") + show(`#${id}-mkt`, a0 + 1.1, "x: -12", "x: 0") + show(`#${id}-info2`, a0 + 1.3);
      snd = [["click-soft", a0 + 0.9, 0.3]];
    }
    return { head: "கல்லறை வரைபடம் · KV62", note: "குறியீட்டு வரைபடம் · அளவுப்படி இல்லை", html, js, snd };
  },

  section(id, _a, T, a0) {
    const G = 330; // ground line
    let st = `M520 ${G}`; for (let i = 0; i < 8; i++) st += ` L${520 + i * 26} ${G + (i + 1) * 22} L${520 + (i + 1) * 26} ${G + (i + 1) * 22}`;
    const huts = [380, 470, 560, 650, 740].map((x, i) => `<div id="${id}-u${i}" class="rg-a" style="left:${x}px;top:${G - 30 - 46}px;width:72px;height:46px;box-sizing:border-box;border:3px solid ${K.sand};background:rgba(239,227,194,0.14);opacity:0"></div>`).join("");
    const html = `<svg class="rg-a" style="left:0;top:0" width="1640" height="668" viewBox="0 0 1640 668">
<path d="M60 ${G} L1580 ${G} L1580 640 L60 640 Z" fill="rgba(185,168,135,0.14)"/><path d="M60 ${G} L1580 ${G}" stroke="${K.sand}" stroke-width="3"/>
<path d="${st} L900 ${G + 176} L900 ${G + 250} L740 ${G + 250} L740 ${G + 176} L728 ${G + 176}" fill="rgba(6,11,28,0.85)" stroke="${K.gold}" stroke-width="3" stroke-linejoin="round"/>
<path d="M1180 ${G} L1560 ${G + 120} L1560 ${G + 200} L1130 ${G + 60} L1130 ${G} Z" fill="rgba(6,11,28,0.85)" stroke="${K.sand}" stroke-width="3" stroke-linejoin="round"/>
</svg>` +
      box(id + "-fl", 300, G - 30, 640, 30, `background:repeating-linear-gradient(115deg, #7b5a37 0 14px, #94703f 14px 22px);opacity:0.95`) + tx(id + "-fll", 300, G - 30 - 108, "வெள்ளம் கொண்டு வந்த மண், கல்", "rg-t", `color:${K.dim}`) +
      huts + tx(id + "-ul", 380, 110, "வேலையாட்கள் குடிசைகள்", "rg-b", "opacity:0") + tx(id + "-ul2", 380, 166, "≈ 200 வருஷம் கழிச்சு", "rg-t", `opacity:0;color:${K.gold}`) +
      tx(id + "-tl", 150, G + 196, "டுட்டன்காமன் கல்லறை", "rg-b", `color:${K.gold}`) + box(id + "-tla", 590, G + 224, 140, 3, `background:${K.gold}`) + tx(id + "-rl", 1130, G - 58, "இன்னொரு அரசர் கல்லறை", "rg-t", "opacity:0") + tx(id + "-rl2", 1130, G - 118, "ராம்செஸ் VI", "rg-b", "opacity:0") +
      `<div id="${id}-st" class="rg-st" style="left:1010px;top:520px">யாருக்கும் தெரியாது</div>`;
    let js = `      tl.set("#${id}-fll", { opacity: 0 }, ${r(T(2) - 0.1)});\n`;
    [0, 1, 2, 3, 4].forEach((i) => (js += show(`#${id}-u${i}`, T(2) + 0.9 + i * 0.18, "y: -20", "y: 0", 0.3)));
    js += show(`#${id}-ul`, T(2) + 0.6) + show(`#${id}-ul2`, T(2) + 0.2) + show(`#${id}-rl`, T(2) + 2.3) + show(`#${id}-rl2`, T(2) + 2.3) + show(`#${id}-st`, T(3) + 0.8, "scale: 1.5", "scale: 1", 0.3, "power3.in");
    return { head: "பள்ளத்தாக்கு தரை · குறுக்கு வெட்டு", note: "குறியீட்டு வரைபடம் · அளவுப்படி இல்லை", html, js, snd: [["click-soft", T(3) + 0.8, 0.3]] };
  },

  names(id, _a, T) {
    const nm = (tail, col) => `டுட்டன்கா<span style="color:${col}">${tail}</span>`;
    const html = tx(id + "-a0", 110, 150, "பிறந்தப்போ வச்ச பேரு", "rg-t", `width:640px;text-align:center;color:${K.dim};opacity:0`) + ring(id + "-r0", 110, 206, 640, 150, nm("ட்டன்", K.turq), "font-size:64px;opacity:0") + tx(id + "-m0", 110, 380, "'ஏட்டனோட உயிருள்ள உருவம்'", "rg-t", `width:640px;text-align:center;font-size:32px;color:${K.turq};opacity:0`) +
      tx(id + "-ar", 778, 226, "→", "rg-e", "width:90px;text-align:center;opacity:0") +
      tx(id + "-a1", 890, 150, "மாத்தின பேரு", "rg-t", `width:640px;text-align:center;color:${K.dim};opacity:0`) + ring(id + "-r1", 890, 206, 640, 150, nm("மன்", K.gold), "font-size:64px;opacity:0") + tx(id + "-m1", 890, 380, "'ஆமுனோட உயிருள்ள உருவம்'", "rg-t", `width:640px;text-align:center;font-size:32px;color:${K.gold};opacity:0`) +
      tx(id + "-f", 0, 520, "ரெண்டு பேரும் ஒரே சிம்மாசனத்தில்", "rg-b", "width:1640px;text-align:center;font-size:46px;opacity:0");
    const js = show(`#${id}-a0`, T(1) - 0.1) + show(`#${id}-r0`, T(1), "scale: 0.9", "scale: 1") + show(`#${id}-m0`, T(1) + 0.7) + show(`#${id}-ar`, T(2) - 0.15) + show(`#${id}-a1`, T(2) - 0.1) + show(`#${id}-r1`, T(2), "scale: 0.9", "scale: 1") + show(`#${id}-m1`, T(2) + 0.7) + show(`#${id}-f`, T(3) + 0.4, "y: 12", "y: 0");
    return { head: "தங்க சிம்மாசனம் · கார்ட்டர் எண் 91", note: "பேர் வளையங்கள்: குறியீட்டு வரைபடம்", html, js, snd: [["click-soft", T(2), 0.25]] };
  },

  kings(id, _a, T, a0) {
    const N = ["அமென்ஹோடெப் III", "அகெனாட்டன்", "டுட்டன்காமன்", "ஐ", "ஹோரெம்ஹெப்"], W = 292, X0 = 50, Y = 290;
    let html = "", js = "";
    N.forEach((s, i) => { html += ring(`${id}-k${i}`, X0 + i * (W + 20), Y, W, 104, esc(s), `font-size:${i === 0 ? 22 : 27}px;border-radius:52px;opacity:0` + (i === 2 ? `;color:${K.gold}` : "")); js += show(`#${id}-k${i}`, a0 + 0.35 + i * 0.14, "y: 14", "y: 0", 0.3); });
    const xa = X0 + W + 20, xb = X0 + 4 * (W + 20) - 20;
    html += box(id + "-x", xa, Y + 50, xb - xa, 5, `background:${K.red};transform-origin:0% 50%;opacity:0`) + tx(id + "-xl", xa, Y + 130, "பட்டியலில் இல்லை", "rg-b", `width:${xb - xa}px;text-align:center;color:${K.red};opacity:0`) +
      `<div id="${id}-br" class="rg-a" style="left:${X0 + W / 2}px;top:${Y - 90}px;width:${4 * (W + 20)}px;height:70px;box-sizing:border-box;border:4px solid ${K.gold};border-bottom:none;border-radius:40px 40px 0 0;opacity:0"></div>` +
      tx(id + "-bl", 0, Y - 168, "கோயில் சுவர் பட்டியல்: இங்க இருந்து நேரா இங்க", "rg-b", `width:1640px;text-align:center;color:${K.gold};opacity:0`);
    const t1 = Math.max(a0 + 1.6, T(2) + 1.9);
    js += show(`#${id}-x`, t1, "scaleX: 0", "scaleX: 1", 0.6, "power2.out") + [1, 2, 3].map((i) => `      tl.to("#${id}-k${i}", { opacity: 0.38, duration: 0.5 }, ${r(t1 + 0.2)});\n`).join("") + show(`#${id}-xl`, t1 + 0.5) + show(`#${id}-br`, T(3) + 0.2) + show(`#${id}-bl`, T(3) + 0.5, "y: 10", "y: 0");
    return { head: "அரசர்கள் பட்டியல்", note: "அபிடோஸ் கோயில் பட்டியலின்படி · சுருக்கமான வரிசை", html, js, snd: [["click-soft", t1, 0.3]] };
  },

  after(id, _a, T, a0) {
    const R = [["டுட்டன்காமன்", "≈ கி.மு. 1323 · மரணம்", a0 + 0.3, K.gold], ["ஐ", "வயசான அதிகாரி", T(1) + 1.2, K.sand], ["ஹோரெம்ஹெப்", "படை தளபதி", T(3) - 0.1, K.sand]];
    let html = "", js = "";
    R.forEach(([s, b, t, col], i) => {
      const x = 80 + i * 520;
      html += ring(`${id}-r${i}`, x, 230, 420, 130, esc(s), `font-size:40px;opacity:0;color:${col}`) + tx(`${id}-b${i}`, x, 384, b, "rg-t", `width:420px;text-align:center;font-size:32px;color:${K.dim};opacity:0`) + (i ? tx(`${id}-ar${i}`, x - 96, 238, "→", "rg-e", "width:90px;text-align:center;opacity:0") : "");
      js += show(`#${id}-r${i}`, t, "scale: 0.9", "scale: 1") + show(`#${id}-b${i}`, t + 0.3) + (i ? show(`#${id}-ar${i}`, t - 0.15) : "");
    });
    html += `<div id="${id}-st" class="rg-st" style="left:860px;top:480px;border-color:${K.red};color:${K.red}">பேர்களை அழிக்க ஆரம்பிச்சவர்</div>`;
    js += show(`#${id}-st`, T(4) + 0.3, "scale: 1.5", "scale: 1", 0.3, "power3.in");
    return { head: "அவருக்கு அப்புறம்", note: "18-ஆம் அரச வம்சத்தின் கடைசி அரசர்கள்", html, js, snd: [["click-soft", T(4) + 0.3, 0.3]] };
  },

  find(id, [head, items, concl, src], T) {
    let html = "", js = "";
    items.forEach(([s, at, k], i) => {
      const y = 118 + i * 112, t = T(at, k || 0);
      html += `<div id="${id}-d${i}" class="rg-a" style="left:90px;top:${y + 6}px;width:76px;height:76px;border-radius:50%;box-sizing:border-box;border:3px solid ${K.gold};opacity:0"><div class="rg-e" style="left:0;top:4px;width:70px;text-align:center;font-size:48px">${i + 1}</div></div>` + tx(`${id}-i${i}`, 200, y + 6, s, "rg-b", "font-size:46px;opacity:0");
      js += show(`#${id}-d${i}`, t, "scale: 0.5", "scale: 1", 0.3, "back.out(2)") + show(`#${id}-i${i}`, t + 0.1, "x: -14", "x: 0");
    });
    const tc = T(concl[1], concl[2] || 0);
    html += `<div id="${id}-c" class="rg-a" style="left:90px;top:478px;width:1460px;height:100px;box-sizing:border-box;border:3px solid ${K.gold};background:rgba(226,185,85,0.12);opacity:0">${tx(id + "-ct", 0, 16, concl[0], "rg-b", `width:1454px;text-align:center;font-size:44px;color:${K.gold}`)}</div>` + tx(id + "-s", 90, 596, src, "rg-t", `font-size:25px;color:${K.dim}`);
    js += show(`#${id}-c`, tc, "y: 14", "y: 0");
    return { head, note: "ஆய்வு சொன்னது · எல்லாரும் ஏற்கவில்லை", html, js, snd: [["click-soft", tc, 0.25]] };
  },

  family(id, _a, T, a0) {
    const bx = (k, x, y, a, b, col = K.sand) => `<div id="${id}-${k}" class="rg-a" style="left:${x}px;top:${y}px;width:400px;height:110px;box-sizing:border-box;border:3px solid ${col};background:rgba(239,227,194,0.06);opacity:0">${tx(`${id}-${k}a`, 0, 8, a, "rg-b", `width:394px;text-align:center;font-size:${[...a].length > 12 ? 30 : 38}px;line-height:55px;color:${col}`)}${tx(`${id}-${k}b`, 0, 64, b, "rg-t", `width:394px;text-align:center;font-size:25px;color:${K.dim}`)}</div>`;
    const ln = (k, x, y, w, h) => box(`${id}-${k}`, x, y, w, h, `background:${K.sand};opacity:0`);
    const html = bx("g1", 390, 100, "அமென்ஹோடெப் III", "தாத்தா") + bx("g2", 850, 100, "டியே", "பாட்டி") + ln("l0", 790, 154, 60, 3) + ln("l1", 819, 154, 3, 86) + ln("l2", 400, 240, 840, 3) + ln("l3", 400, 240, 3, 50) + ln("l4", 1237, 240, 3, 50) +
      bx("f", 200, 290, "அப்பா", "KV55 கல்லறை உடல்") + bx("m", 1040, 290, "அம்மா", "KV35 கல்லறை உடல்") + `<div id="${id}-st" class="rg-st" style="left:648px;top:318px;font-size:29px;background:#0b1638;z-index:3">உடன்பிறந்தவங்க</div>` +
      ln("l5", 600, 344, 440, 3) + ln("l6", 819, 346, 3, 144) + bx("t", 620, 490, "டுட்டன்காமன்", "மகன்", K.gold) + tx(id + "-s", 60, 610, "Hawass மற்றும் குழு · JAMA 2010 · டி.என்.ஏ. ஆய்வு", "rg-t", `font-size:25px;color:${K.dim}`);
    const ta = a0 + 0.4, tb = T(1) + 0.1;
    let js = show(`#${id}-t`, ta, "y: 12", "y: 0") + show(`#${id}-f`, ta + 0.5) + show(`#${id}-m`, ta + 0.7) + show(`#${id}-l5`, ta + 0.9) + show(`#${id}-l6`, ta + 0.9);
    js += ["g1", "g2", "l0", "l1", "l2", "l3", "l4"].map((k, i) => show(`#${id}-${k}`, tb + 0.4 + i * 0.07)).join("") + show(`#${id}-st`, tb + 1.2, "scale: 1.5", "scale: 1", 0.3, "power3.in");
    return { head: "குடும்பம்", note: "ஆய்வின் முடிவு · எல்லாரும் ஏற்கவில்லை", html, js, snd: [["click-soft", tb + 1.2, 0.3]] };
  },

  nickel(id, _a, T, a0) {
    const X0 = 220, PX = 100, bar = (k, y, pct, col) => box(`${id}-${k}`, X0, y, r(pct * PX), 72, `background:${col};transform-origin:0% 50%;opacity:0`);
    let ax = ""; for (const v of [0, 4, 8, 12]) ax += box(`${id}-ax${v}`, X0 + v * PX - 1, 500, 2, 16, `background:${K.dim}`) + tx(`${id}-at${v}`, X0 + v * PX - 60, 520, v + "%", "rg-t", `width:120px;text-align:center;color:${K.dim}`);
    const html = tx(id + "-l1", X0, 122, "இந்த கத்தியின் இரும்பில் நிக்கல்", "rg-t", "font-size:32px;opacity:0") + bar("b1", 172, 10.8, K.gold) + tx(id + "-v1", X0 + 1080 + 24, 168, "10.8%", "rg-e", "font-size:64px;opacity:0") +
      tx(id + "-co", X0 + 660, 252, "கோபால்ட் 0.58%", "rg-t", `opacity:0;color:${K.dim}`) +
      tx(id + "-l2", X0, 312, "தாதுவை உருக்கி எடுத்த பழைய இரும்பில் நிக்கல்", "rg-t", "font-size:32px;opacity:0") + bar("b2", 362, 4, K.stone) + tx(id + "-v2", X0 + 400 + 24, 358, "4%-க்கு கீழ்", "rg-e", `font-size:56px;color:${K.sand};opacity:0`) +
      box(id + "-dl", X0 + 400 - 1, 150, 0, 350, `border-left:3px dashed ${K.dim};opacity:0`) + box(id + "-axl", X0, 498, 1200, 2, `background:${K.dim}`) + ax +
      `<div id="${id}-st" class="rg-st" style="left:${X0 + 934}px;top:258px;font-size:38px;background:rgba(6,11,28,0.88)">விண்கல் இரும்பு</div>` + tx(id + "-s", 60, 596, "Comelli மற்றும் குழு · Meteoritics & Planetary Science, 2016 · எக்ஸ்ரே அளவீடு", "rg-t", `font-size:25px;color:${K.dim}`);
    const js = show(`#${id}-l1`, a0 + 0.3) + show(`#${id}-b1`, T(1) + 0.2, "scaleX: 0", "scaleX: 1", 1.2, "power2.out") + show(`#${id}-v1`, T(1) + 1.2) + show(`#${id}-co`, T(2)) +
      show(`#${id}-l2`, T(0, 1) + 0.2) + show(`#${id}-b2`, T(0, 1) + 1.6, "scaleX: 0", "scaleX: 1", 0.8, "power2.out") + show(`#${id}-v2`, T(0, 1) + 2.4) + show(`#${id}-dl`, T(0, 1) + 2.4) + show(`#${id}-st`, T(2, 1) - 0.05, "scale: 1.6", "scale: 1", 0.25, "power3.in");
    return { head: "இரும்பு கத்தி · கார்ட்டர் எண் 256K", note: "நிக்கல் அளவு, சதவீதத்தில்", html, js, snd: [["impact-bass-2", T(2, 1), 0.2]] };
  },

  nest(id, _a, T, a0) {
    const CX = 820, CY = 344, R = [[1340, 460], [1240, 400], [1140, 340], [1040, 280]];
    let html = "", js = "";
    R.forEach(([w, h], i) => { html += box(`${id}-s${i}`, CX - w / 2, CY - h / 2, w, h, `box-sizing:border-box;border:5px solid ${K.gold};background:rgba(226,185,85,0.05);opacity:0`); js += show(`#${id}-s${i}`, a0 + 0.9 + i * 0.55, "scale: 1.06", "scale: 1", 0.35); });
    html += box(id + "-q", CX - 460, CY - 110, 920, 220, `box-sizing:border-box;border:10px solid ${K.stone};background:rgba(185,168,135,0.12);opacity:0`);
    js += show(`#${id}-q`, T(2) + 0.1, "scale: 1.06", "scale: 1", 0.4);
    [[780, 150], [720, 118], [660, 86]].forEach(([w, h], i) => { html += box(`${id}-c${i}`, CX - w / 2, CY - h / 2, w, h, `box-sizing:border-box;border:5px solid ${K.gold};border-radius:${h / 2}px ${h * 0.34}px ${h * 0.34}px ${h / 2}px;background:${i === 2 ? K.gold : "rgba(226,185,85,0.1)"};opacity:0`); js += show(`#${id}-c${i}`, T(3) + 0.3 + i * 0.45, "scale: 1.08", "scale: 1", 0.35); });
    html += tx(id + "-l0", 60, 590, "4 தங்கம் பூசிய கூடம்", "rg-b", `width:500px;text-align:center;color:${K.gold};opacity:0`) + tx(id + "-l1", 570, 590, "1 கல் பெட்டி", "rg-b", `width:500px;text-align:center;color:${K.stone};opacity:0`) + tx(id + "-l2", 1080, 590, "3 சவப்பெட்டி", "rg-b", `width:500px;text-align:center;color:${K.gold};opacity:0`);
    js += show(`#${id}-l0`, a0 + 2.6) + show(`#${id}-l1`, T(2) + 0.2) + show(`#${id}-l2`, T(3) + 0.4);
    return { head: "அரசர் அறை · மேலிருந்து பார்த்தால்", note: "குறியீட்டு வரைபடம் · அளவுப்படி இல்லை", html, js, snd: [["click-soft", T(2) + 0.1, 0.25], ["click-soft", T(3) + 0.3, 0.25]] };
  },

  curse(id, _a, T) {
    const tg = (k, x, y, s, col) => `<div id="${id}-${k}" class="rg-a" style="left:${x}px;top:${y}px;padding:0 18px;background:${col};color:#08102a;font:700 28px/1.7 'NK Sans Tamil',sans-serif;white-space:nowrap;opacity:0">${esc(s)}</div>`;
    const html = tg("g0", 90, 118, "அங்கே எழுதியிருந்தது", K.turq) + tx(id + "-q0", 90, 180, "'ரகசிய அறையை மணல் மூடாம", "rg-b", "font-size:54px;opacity:0") + tx(id + "-q1", 90, 258, "தடுக்கறவன் நான்.'", "rg-b", "font-size:54px;opacity:0") +
      tg("g1", 90, 372, "பத்திரிகைகள் சேர்த்தது", K.red) + tx(id + "-p0", 90, 430, "+ ஒரு மரண மிரட்டல்", "rg-b", `font-size:54px;color:${K.red};opacity:0`) +
      `<div id="${id}-st" class="rg-st" style="left:860px;top:432px;font-size:40px;border-color:${K.gold};color:${K.gold}">கல்லறையில் இல்லை</div>` +
      tx(id + "-f", 0, 556, "கல்லறையில் எங்கும் சாபம் எழுதப்படவில்லை", "rg-b", `width:1640px;text-align:center;font-size:46px;color:${K.gold};opacity:0`);
    const js = show(`#${id}-g0`, T(0) + 0.2) + show(`#${id}-q0`, T(0.36), "x: -14", "x: 0") + show(`#${id}-q1`, T(0.36) + 0.9, "x: -14", "x: 0") + show(`#${id}-g1`, T(0.66)) + show(`#${id}-p0`, T(0.66) + 0.4, "x: -14", "x: 0") +
      show(`#${id}-st`, T(0.9), "scale: 1.6", "scale: 1", 0.25, "power3.in") + show(`#${id}-f`, T(1) + 0.2, "y: 12", "y: 0");
    return { head: "அனுபிஸ் சிலை பக்கத்தில் இருந்த எழுத்து", note: "தமிழாக்கம்", html, js, snd: [["click-soft", T(0.9), 0.3]] };
  },

  ages(id, _a, T, a0) {
    const X0 = 120, PX = 15, bar = (k, y, v, col) => box(`${id}-${k}`, X0, y, v * PX, 76, `background:${col};transform-origin:0% 50%;opacity:0`);
    const html = tx(id + "-l1", X0, 118, "திறக்கும்போது அங்கே இருந்த 25 மேற்கத்தியர்கள்", "rg-t", "font-size:32px;opacity:0") + bar("b1", 170, 70, K.gold) + tx(id + "-v1", X0 + 70 * PX + 24, 166, "70", "rg-e", "opacity:0") + tx(id + "-u1", X0 + 70 * PX + 130, 196, "வயசு", "rg-t", "font-size:34px;opacity:0") +
      tx(id + "-l2", X0, 296, "அங்கே இல்லாத மற்றவர்கள்", "rg-t", "font-size:32px;opacity:0") + bar("b2", 348, 75, K.stone) + tx(id + "-v2", X0 + 75 * PX + 24, 344, "75", "rg-e", `color:${K.sand};opacity:0`) + tx(id + "-u2", X0 + 75 * PX + 130, 374, "வயசு", "rg-t", "font-size:34px;opacity:0") +
      `<div id="${id}-st" class="rg-st" style="left:${X0}px;top:476px;font-size:40px">புள்ளிவிவரப்படி வித்தியாசம் இல்லை</div>` + tx(id + "-s", 60, 596, "Nelson · BMJ 2002 · சராசரி இறப்பு வயசு", "rg-t", `font-size:25px;color:${K.dim}`);
    const js = show(`#${id}-l1`, T(1) - 0.1) + show(`#${id}-b1`, T(2), "scaleX: 0", "scaleX: 1", 1.0, "power2.out") + show(`#${id}-v1`, T(2) + 0.9) + show(`#${id}-u1`, T(2) + 0.9) +
      show(`#${id}-l2`, T(3) - 0.1) + show(`#${id}-b2`, T(3) + 0.2, "scaleX: 0", "scaleX: 1", 1.0, "power2.out") + show(`#${id}-v2`, T(3) + 1.1) + show(`#${id}-u2`, T(3) + 1.1) + show(`#${id}-st`, T(3) + 2.0, "scale: 1.5", "scale: 1", 0.3, "power3.in");
    return { head: "சாபம் இருந்திருந்தால்?", note: "ஒரு ஆய்வாளரின் கணக்கு", html, js, snd: [["click-soft", T(3) + 2.0, 0.3]] };
  },

  who(id, _a, T, a0) {
    const html = tx(id + "-a", 0, 150, "பேரை அழிக்க ஆரம்பிச்ச அரசர்", "rg-b", "width:1640px;text-align:center;font-size:50px;opacity:0;text-shadow:0 4px 20px rgba(0,0,0,0.9)") +
      ring(id + "-r", 400, 250, 840, 190, `<span id="${id}-q" style="font:600 130px/1 'NK Oswald',sans-serif;color:${K.gold}">?</span>`, "border-radius:95px;background:rgba(6,11,28,0.7);opacity:0") +
      tx(id + "-b", 0, 480, "இந்த படத்தில் 2 தடவை வந்த பேர்", "rg-t", `width:1640px;text-align:center;font-size:38px;color:${K.gold};opacity:0;text-shadow:0 4px 20px rgba(0,0,0,0.9)`);
    const js = show(`#${id}-a`, a0 + 0.3) + show(`#${id}-r`, a0 + 0.5, "scale: 0.9", "scale: 1") + show(`#${id}-b`, T(3)) + `      tl.to("#${id}-q", { scale: 1.18, duration: 0.6, yoyo: true, repeat: 7, ease: "sine.inOut" }, ${r(a0 + 1.0)});\n`;
    return { bare: 1, dim: 1, html, js, snd: [["impact-bass-1", a0 + 0.5, 0.18]] };
  },
};

/** One register plate for a line. Returns { a0, a1, html, js, snd } for film/fx.mjs. */
export function buildReg(fx, { id, t0, tE, T }) {
  const [kind, ...args] = fx.reg;
  if (!B[kind]) throw new Error("no register graphic named " + kind);
  const a0 = fx.regFrom != null ? r(Math.max(t0, T(fx.regFrom) - 0.3)) : t0, a1 = fx.regUntil != null ? r(T(fx.regUntil) - 0.1) : r(tE + (fx.regHold || 0));
  const g = B[kind](id, args, T, a0, a1);
  const frame = g.bare ? "" : `<div class="rg-fr"></div><div class="rg-fr2"></div><div class="rg-h">${esc(g.head)}</div><div class="rg-n">${esc(g.note || "")}</div><div class="rg-r"></div>`;
  const html = `      <div id="${id}-w" class="rg-w${g.dim ? " rg-dim" : ""}"><div class="rg-s">${frame}\n${g.html}\n      </div></div>`;
  const js = `      tl.fromTo("#${id}-w", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, ${a0});\n${g.js}      tl.to("#${id}-w", { opacity: 0, duration: 0.3, ease: "power2.in" }, ${r(a1 - 0.32)});\n`;
  return { a0, a1, html, js, snd: g.snd || [] };
}
