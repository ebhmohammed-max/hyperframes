// AW EP05 N09 — the lost 1,500 years. Cicero's Archimedes; Syracuse 212 BC; bronze melted for
// other things; the missing book; then nothing this complex in Europe until the astronomical
// clocks of the 14th century. A timeline with a very long empty middle.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, statement, sfx, glyph } from "./base.mjs";

const BED = { veil: 0.66, side: "left", seed: 91 , dim: 0.42};
const AX = 520, X0 = 330, X1 = 1520;

export default function N09({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [8, 8], dur, seed: 91 });
  const bed = imageBed("bed", "N09", dur, BED);
  const cp = caps(L, A, { dark: true });
  const [t0, t1, t2, t3, t4, t5, t6, t7] = A.map((a) => a.a0);
  const gl = glyph("gl", "tablet", { x: 150, y: 560, w: 150, h: 110, z: 30, op: 0, color: P.bronze });
  const st = statement("st", "මේක වගේ තවත් මොනවද නැති වුණේ?", { t: t7 + 0.8, size: 50, x: 150, y: 150, w: 900, align: "left", color: P.ice });
  const cards = [
    { id: "c1", t: t1, a: "CICERO · ක්‍රි.ව. 1 වන සියවස", b: "ආකිමීඩීස් ග්‍රහලෝක පහ සහ හඳෙයි ගමන එක ගෝලයකින් පෙන්නුවා.", c: "ඒ ගැන ලියලා තියෙන්නේ රෝමානු ලේඛකයෙක්." },
    { id: "c2", t: t2, a: "ක්‍රි.ව. 212 · සිරකියුස්", b: "ඒ යන්ත්‍රය රෝමයට ගියේ නගරය අල්ලන අවුරුද්දේ.", c: "" },
    { id: "c3", t: t3, a: "ඊට පස්සේ", b: "මේ වගේ යන්ත්‍ර හම්බවෙන්නේ නෑ. ලෝඩ් ලාභයි — කැබලි උණු කරලා අනෙක් දේවල් හැදුවා.", c: "" },
    { id: "c4", t: t4, a: "ලියලා තිබුණේ නෑ", b: "හදපු හැටියා කවුරුවත් ලියලා තිබුණේ නෑ. ආකිමීඩීස්ගේ ගෝල හදන පොත නැති වුණා.", c: "" },
  ];
  const cardHtml = cards.map((k) => `
    <div class="k" id="${k.id}"><div class="a">${k.a}</div><div class="b">${k.b}</div>${k.c ? `<div class="c">${k.c}</div>` : ""}</div>`).join("");
  const cardJs = cards.map((k, i) => {
    const out = i < cards.length - 1 ? cards[i + 1].t - 0.35 : t5 - 0.3;
    return `
      tl.fromTo("#${k.id}", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55 }, ${r(k.t)});
      tl.to("#${k.id}", { opacity: 0, duration: 0.45 }, ${r(out)});`;
  }).join("");
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${gl.css}${st.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 40% 42%, #141a24 0%, #0a0d12 60%, #06080b 100%); }
    #tl { position: absolute; left: 0; top: 0; z-index: 26; }
    #tl svg { width: 1920px; height: 1080px; }
    #tl .ax { stroke: ${P.ash}; stroke-width: 1.4; opacity: 0.55; }
    #tl .mk { stroke: ${P.bronze}; stroke-width: 2.4; }
    #tl .mkd { stroke: ${P.ash}; stroke-width: 1.6; stroke-dasharray: 5 7; opacity: 0.6; }
    #tl .lost { fill: url(#hatch); opacity: 0; }
    #tl text { font: 500 19px "AW Plex Mono", "AW Sans", sans-serif; fill: ${P.ash2}; letter-spacing: 2px; }
    #tl text.yr { fill: ${P.bone}; font-size: 26px; letter-spacing: 1px; }
    #tl text.big { fill: ${P.copper}; font: 600 54px "AW Oswald", "AW Sans", sans-serif; letter-spacing: 0; }
    .k { position: absolute; left: 150px; top: 130px; width: 760px; z-index: 34; opacity: 0; }
    .k .a { font: 500 20px/1 "AW Plex Mono", "AW Sans", sans-serif; letter-spacing: 3px; color: ${P.verdigris}; }
    .k .b { font: 600 40px/1.35 "AW Sans", sans-serif; color: ${P.bone}; margin-top: 14px; }
    .k .c { font: 500 23px/1.5 "AW Sans", sans-serif; color: rgba(241,233,214,0.7); margin-top: 12px; }`,
    html: `
    <div id="bg"></div>
    ${bed.html}
    <div id="tl"><svg viewBox="0 0 1920 1080">
      <defs><pattern id="hatch" width="14" height="14" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="14" stroke="${P.copper}" stroke-width="2" opacity="0.55" /></pattern></defs>
      <line class="ax" id="axl" x1="${X0 - 90}" y1="${AX}" x2="${X1 + 150}" y2="${AX}" />
      <rect class="lost" id="lost" x="${X0}" y="${AX - 26}" width="${X1 - X0}" height="52" />
      <line class="mk" id="mk1" x1="${X0}" y1="${AX - 40}" x2="${X0}" y2="${AX + 40}" />
      <text class="yr" id="yr1" x="${X0}" y="${AX + 78}" text-anchor="middle">ක්‍රි.ව. 212</text>
      <text id="lb1" x="${X0}" y="${AX - 54}" text-anchor="middle">සිරකියුස්</text>
      <line class="mkd" id="mk2" x1="${X1}" y1="${AX - 40}" x2="${X1}" y2="${AX + 40}" />
      <text class="yr" id="yr2" x="${X1}" y="${AX + 78}" text-anchor="middle">ක්‍රි.ව. 1364</text>
      <text id="lb2" x="${X1}" y="${AX - 54}" text-anchor="middle">de' Dondi · තාරකා ඝටිකාව</text>
      <text class="big" id="gap" x="${(X0 + X1) / 2}" y="${AX - 92}" text-anchor="middle">අවුරුදු 1,500</text>
      <text id="gap2" x="${(X0 + X1) / 2}" y="${AX + 92}" text-anchor="middle">මේ වගේ සංකීර්ණ ගියර් නෑ</text>
    </svg></div>
    ${gl.html}
    ${cardHtml}
    ${st.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${gl.js}${st.js}
    { const a = document.querySelector("#axl"), len = ${X1 + 150 - (X0 - 90)};
      tl.set(a, { strokeDasharray: len, strokeDashoffset: len }, 0);
      tl.to(a, { strokeDashoffset: 0, duration: 1.4, ease: "power2.out" }, ${r(t0 + 0.4)}); }
    tl.set("#mk1, #mk2, #yr1, #yr2, #lb1, #lb2, #gap, #gap2", { opacity: 0 }, 0);
    tl.fromTo("#mk1", { opacity: 0, scaleY: 0.2, transformOrigin: "50% 50%" }, { opacity: 1, scaleY: 1, duration: 0.5 }, ${r(t2)});
    tl.to("#yr1", { opacity: 1, duration: 0.4 }, ${r(t2 + 0.2)});
    tl.to("#lb1", { opacity: 1, duration: 0.4 }, ${r(t2 + 0.4)});
    tl.fromTo("#mk2", { opacity: 0, scaleY: 0.2, transformOrigin: "50% 50%" }, { opacity: 1, scaleY: 1, duration: 0.5 }, ${r(t5 + 0.6)});
    tl.to("#yr2", { opacity: 1, duration: 0.4 }, ${r(t5 + 0.8)});
    tl.to("#lb2", { opacity: 1, duration: 0.4 }, ${r(t5 + 1.0)});
    tl.fromTo("#lost", { opacity: 0 }, { opacity: 0.55, duration: 1.2 }, ${r(t5 + 0.2)});
    tl.fromTo("#gap", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7 }, ${r(t5 + 1.4)});
    tl.to("#gap2", { opacity: 1, duration: 0.5 }, ${r(t5 + 2.0)});
    ${cardJs}
    tl.to("#tl", { opacity: 0.32, duration: 0.9 }, ${r(t7 + 0.5)});
    tl.to("#gl", { opacity: 0.5, duration: 0.8 }, ${r(t7 + 0.5)});`,
    audio: [
      { id: "vo", src: "assets/vo/N09.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("chime", t0 + 0.4, 0.1), sfx("tick", t1, 0.12), sfx("boom", t2, 0.14),
      sfx("creak", t3, 0.14), sfx("wash", t4, 0.12), sfx("ratchet", t5 + 0.2, 0.16),
      sfx("chime", t5 + 1.4, 0.14), sfx("impact-bass-1", t6, 0.14), sfx("chime", t7 + 0.8, 0.12),
    ],
  };
}
