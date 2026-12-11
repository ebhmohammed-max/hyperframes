// AW EP03 N04 — the book: 1553, 1927, 1941, one woman, 1994. Documents as images, their
// text typed by code, stamps that land.
import { r } from "./lib.mjs";
import { P, chrome, caps, card, scrim, glyph, draw, stamp, typeText, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";

const DOC = (id, { x, y, w, h, rot = 0, z = 30 }) => `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; height: ${h}px; z-index: ${z}; opacity: 0;
      background: url("assets/plates/paper.jpg") center/cover; box-shadow: 0 30px 70px rgba(0,0,0,0.55); transform: rotate(${rot}deg); }
    #${id}:after { content: ""; position: absolute; inset: 0; box-shadow: inset 0 0 90px rgba(120,96,60,0.28); }
    #${id} .in { position: absolute; inset: 40px 46px; color: ${P.ink}; }
    #${id} .hd { font: 500 19px/1 "AW Plex Mono"; letter-spacing: 3px; color: ${P.ink3}; }
    #${id} .ti { font: 700 40px/1.2 "AW Serif"; margin-top: 14px; }
    #${id} .tx { font: 400 27px/1.72 "AW Sans"; margin-top: 20px; color: #2a221a; }
    #${id} .tx b { font-weight: 600; color: ${P.terra2}; }
    #${id} .ft { position: absolute; left: 46px; right: 46px; bottom: 34px; font: 500 18px/1 "AW Plex Mono"; letter-spacing: 2px; color: ${P.ink3}; }`;

const DOC_HTML = (id, body) => `    <div id="${id}"><div class="in">${body}</div></div>`;

export default function N04({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [3, 8], dur, seed: 41 });
  const S = scrim("scrim", 0.5);
  const cp = caps(L, A, { dark: true });
  const cd = card("card", { n: "පරිච්ඡේදය 03", stamp: "1941", title: "ලෝකේ විශාලතම තාරකා විද්‍යා පොත", t: 0.35 });
  const g = glyph("nb", GLYPH.hummingbird, { color: "#4a3b2c", opacity: 0.75, x: 0, y: 0, wpx: 420, hpx: 420, z: 36, w: 2.4 });
  const st1 = stamp("st1", "NAZCA · 1941", { x: 1020, y: 640, size: 30, rot: -9, t: 0, auto: false });
  const st2 = stamp("st2", "UNESCO · 1994", { x: 1180, y: 700, size: 30, rot: 7, t: 0, auto: false, color: "#2f5d46" });
  return {
    css: `
    ${C.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 40% 30%, #2a2018 0%, #0b0908 72%); }
    ${S.css}
    ${DOC("d1", { x: 170, y: 130, w: 900, h: 760, rot: -1.6 })}
    ${DOC("d2", { x: 940, y: 230, w: 760, h: 560, rot: 1.4 })}
    ${DOC("d3", { x: 300, y: 160, w: 980, h: 700, rot: -0.8 })}
    ${DOC("d4", { x: 340, y: 130, w: 1140, h: 790, rot: 0.6 })}
    ${g.css}${st1.css}${st2.css}${cd.css}
    #big { position: absolute; left: 160px; right: 160px; top: 380px; z-index: 45; text-align: center; opacity: 0; }
    #big .a { font: 700 74px/1.2 "AW Serif"; color: ${P.bone}; text-shadow: 0 8px 50px rgba(0,0,0,0.6); }
    #big .b { font: 500 30px/1 "AW Plex Mono"; letter-spacing: 4px; color: ${P.terra}; margin-top: 22px; }
    #face { position: absolute; right: 150px; top: 180px; width: 460px; z-index: 34; opacity: 0; }
    #face .fr { position: relative; height: 560px; background: url("assets/plates/paper.jpg") center/cover; box-shadow: 0 30px 70px rgba(0,0,0,0.55); }
    #face .fr:after { content: ""; position: absolute; inset: 0; box-shadow: inset 0 0 80px rgba(120,96,60,0.3); }
    #face .nm { position: absolute; left: 0; right: 0; bottom: -70px; text-align: center; }
    #face .nm .a { font: 700 40px/1.2 "AW Serif"; color: ${P.bone}; }
    #face .nm .b { font: 500 21px/1 "AW Plex Mono"; letter-spacing: 3px; color: rgba(246,238,218,0.6); margin-top: 10px; }
    ${cp.html}`,
    html: `
    <div id="bg"></div>
    ${S.html}
    ${DOC_HTML("d1", `<div class="hd">PEDRO CIEZA DE LEÓN · 1553</div><div class="ti">මාවත් සලකුණු</div><div class="tx" id="d1t">මේ ප්‍රදේශයේ පැරණි මාවත් ගැන ලිව්වේ 1553 දී ස්පාඤ්ඤ ලේඛක පෙද්‍රෝ සීයා ද ලියොන්. ඔහු ඒවා හැඳින්වුවේ මාවත් සලකුණු කියලා.</div><div class="ft">CRÓNICA DEL PERÚ · LIBRO I</div>`)}
    ${DOC_HTML("d2", `<div class="hd">TORIBIO MEJÍA XESSPE · 1927</div><div class="ti">පූජනීය මාවත්</div><div class="tx" id="d2t">1927 දී පේරු පුරාවිද්‍යාඥ තොරිබියෝ මෙහියා හෙස්පේ කඳු අඩවියක් ඔස්සේ ඇවිදිද්දී මේවා දැක්කා. ඔහු හිතුවේ මේවා පූජනීය මාවත් කියලා.</div><div class="ft">LIMA · CONFERENCIA · 1939</div>`)}
    ${DOC_HTML("d3", `<div class="hd">PAUL KOSOK · FLIGHT LOG · 1941</div><div class="ti">ලෝකයේ විශාලතම තාරකා විද්‍යා පොත</div><div class="tx" id="d3t">1941 දී ඇමෙරිකානු ඉතිහාසඥ පෝල් කොසොක් මේ ප්‍රදේශය ගුවනින් දැක්කා. ඔහු දැක්කා එක් රේඛාවක් හිරු බැස යන තැනට හරියටම යනවා.</div><div class="ft">NASCA PAMPA · 21 JUNE 1941</div>`)}
    ${st1.html}
    ${DOC_HTML("d4", `<div class="hd">MARÍA REICHE · FIELD NOTEBOOK</div><div class="ti">රේඛාවල කාන්තාව</div><div class="tx" id="d4t">ඇය මේ ප්‍රදේශය සිතියම්ගත කළා. රාත්‍රී ආරක්ෂකයන් ගෙන්වා ගත්තා. මේ රේඛා බේරගන්න රජයට බලපෑම් කළා.</div><div class="ft">MYSTERY ON THE DESERT · 1949</div>`)}
    ${g.html}
    ${st2.html}
    <div id="big"><div class="a">ලෝකයේ විශාලතම තාරකා විද්‍යා පොත</div><div class="b">PAUL KOSOK · 1941</div></div>
    ${cd.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${cp.js}
    ${cd.js}
    // 1553
    tl.fromTo("#d1", { opacity: 0, y: 40, rotate: -4 }, { opacity: 1, y: 0, rotate: -1.6, duration: 0.7, ease: "power3.out" }, 3.4);
    ${typeText("d1t", 4.2, { stagger: 0.006 })}
    tl.to("#d1", { opacity: 0, y: -24, duration: 0.5 }, 12.4);
    // 1927
    tl.fromTo("#d2", { opacity: 0, y: 40, rotate: 3 }, { opacity: 1, y: 0, rotate: 1.4, duration: 0.7, ease: "power3.out" }, 12.9);
    ${typeText("d2t", 13.6, { stagger: 0.008 })}
    tl.to("#d2", { opacity: 0, y: -20, duration: 0.5 }, 21.6);
    // 1941
    tl.fromTo("#d3", { opacity: 0, y: 40, rotate: -3 }, { opacity: 1, y: 0, rotate: -0.8, duration: 0.7, ease: "power3.out" }, 22.1);
    ${typeText("d3t", 22.9, { stagger: 0.007 })}
    tl.fromTo("#st1", { opacity: 0, scale: 1.7 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.in" }, 32.0);
    tl.to("#d3", { opacity: 0, duration: 0.5 }, 33.6);
    tl.to("#st1", { opacity: 0, duration: 0.4 }, 33.8);
    // the big line
    tl.fromTo("#big", { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" }, 34.0);
    tl.to("#big", { opacity: 0, duration: 0.6 }, 40.6);
    // Reiche's notebook
    tl.fromTo("#d4", { opacity: 0, y: 40, rotate: 2 }, { opacity: 1, y: 0, rotate: 0.6, duration: 0.8, ease: "power3.out" }, 41.2);
    ${g.js}
    ${draw("nb", 42.4, 2.0)}
    ${typeText("d4t", 44.6, { stagger: 0.008 })}
    tl.fromTo("#st2", { opacity: 0, scale: 1.7 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.in" }, 52.6);
    tl.to("#d4", { opacity: 0, y: -20, duration: 0.6 }, 57.6);`,
    audio: [
      { id: "vo", src: "assets/vo/N04.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("impact-bass-1", 0.5, 0.2), sfx("whoosh-short", 3.4, 0.2), sfx("key-press", 4.3, 0.1),
      sfx("whoosh-short", 12.9, 0.2), sfx("key-press", 13.7, 0.1), sfx("whoosh-short", 22.1, 0.2),
      sfx("key-press", 23.0, 0.1), sfx("impact-bass-2", 32.0, 0.3), sfx("whoosh-cinematic", 34.0, 0.2),
      sfx("whoosh-short", 41.2, 0.2), sfx("pop", 42.4, 0.18), sfx("key-press", 44.7, 0.1),
      sfx("impact-bass-2", 52.6, 0.26),
    ],
  };
}
