// AW EP04 N12 — now. Seven thousand seven hundred and fifty people, a World Heritage Site, a fire,
// and the sea eating the coast. Then the question the film has been building to.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, glyph, draw, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";
import { AXES, STORY, chart, curve } from "./reg.mjs";

const NOW = [[800, 150], [1200, 1200], [1600, 3000], [1722, 3000], [1877, 111], [2026, 7750]];

const BED = { side: null, veil: 0.6, seed: 127, dim: 0.52 };

export default function N12({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [11, 11], dur, seed: 127 });
  const bed = imageBed("bed", "N12", dur, BED);
  const cp = caps(L, A, { dark: true });
  const ch = chart("ax", { ...AXES, x0: 1700, x1: 2060, xt: [1700, 1800, 1900, 2000], y0: 0, y1: 8000,
    yt: [0, 2000, 4000, 6000, 8000], xlab: "", y: 168, h: 384, t: 0.3 });
  const now = curve(ch, "now", NOW, { color: P.sea, w: 6, t: 0.6, dur: 3.0 });
  const m = glyph("m", GLYPH.moaiFront, { color: P.tuff, opacity: 0.2, x: 1450, y: 130, wpx: 320, hpx: 640, z: 20, w: 3 });
  const facts = [
    ["7,750", "මිනිසුන්", P.sea],
    ["3,512", "තමන්ව රප නුයි ලෙස හඳුන්වන", P.tuff],
    ["1995", "යුනෙස්කෝ ලෝක උරුමය", P.tuff],
    ["40%", "උරුමය දූපතෙන්", P.tuff],
    ["100", "හෙක්ටයාර් 2022 ගින්නෙන්", P.scoria],
    ["358", "2023 පරීක්ෂා කළ පුරාවස්තු", P.scoria],
    ["22", "ඉක්මනට ප්‍රතිකාර ඕන", P.scoria],
    ["90%", "මුහුද අයිනේ ඉන්න නැංගත් මෝආයි", P.sea],
  ];
  const cells = facts.map(([v, c, col], i) => `
    <div class="fc" id="fc${i}" style="left:${118 + (i % 4) * 440}px;top:${588 + Math.floor(i / 4) * 126}px">
      <div class="v" style="color:${col}">${v}</div><div class="c">${c}</div></div>`).join("");
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${ch.css}${now.css}${m.css}
    #facts { position: absolute; inset: 0; z-index: 32; }
    #facts .fc { position: absolute; width: 400px; opacity: 0; }
    #facts .fc .v { font: 600 56px/1 "AW Sans"; letter-spacing: -1px; }
    #facts .fc .c { font: 500 21px/1.3 "AW Sans"; color: rgba(244,236,220,0.7); margin-top: 6px; }
    #q { position: absolute; left: 0; right: 0; top: 380px; z-index: 45; text-align: center; opacity: 0; }
    #q .a { font: 700 116px/1.2 "AW Serif"; color: ${P.bone}; text-shadow: 0 8px 54px rgba(0,0,0,0.8); }
    #q .b { font: 500 34px/1.5 "AW Serif"; font-style: italic; color: rgba(244,236,220,0.7); margin-top: 24px; }
    #ans { position: absolute; left: 0; right: 0; top: 300px; z-index: 40; text-align: center; opacity: 0; }
    #ans .a { font: 500 27px/1.6 "AW Sans"; color: rgba(244,236,220,0.72); }
    #ans .a b { color: ${P.scoria}; font-weight: 600; }`,
    html: `
    ${bed.html}
    ${ch.html}
    ${now.html}
    <div id="facts">${cells}</div>
    ${m.html}
    <div id="ans"><div class="a">ඒ කතාව අපිට ඕන වෙනවා.<br>ඒ නිසා අපි ඒක <b>මේ දූපතට</b> ප෧වලා තියෙනවා.</div></div>
    <div id="q">
      <div class="a">ඒ කතාව තියෙන්නේ අපේ පොත්වල.</div>
      <div class="b">මේ දූපත අපිට කියන්නේ මොකක්ද?</div>
    </div>
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${ch.js}
    ${now.js}
    ${m.js}
    tl.to("#ax", { opacity: 0.55, duration: 1.0 }, 0.3);
    tl.fromTo("#facts .fc", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.16 }, ${r(A[0].a0 + 0.4)});
    tl.to("#facts", { opacity: 0.3, duration: 0.8 }, ${r(A[6].a0)});
    tl.fromTo("#ans", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, ${r(A[6].a0)});
    tl.to("#ans", { opacity: 0, duration: 0.6 }, ${r(A[8].a0 - 0.2)});
    tl.fromTo("#q .a", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.0, ease: "power3.out" }, ${r(A[8].a0 + 0.2)});
    tl.fromTo("#q .b", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, ${r(A[9].a0)});
    tl.to("#ax, #facts", { opacity: 0.16, duration: 1.4 }, ${r(A[8].a0)});`,
    audio: [
      { id: "vo", src: "assets/vo/N12.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("pop", A[0].a0 + 0.4, 0.14), sfx("pop", A[0].a0 + 0.56, 0.14),
      sfx("impact-bass-2", A[2].a0, 0.16), sfx("impact-bass-1", A[4].a0, 0.14),
      sfx("whoosh-short", A[6].a0, 0.16), sfx("impact-bass-2", A[8].a0 + 0.2, 0.2),
      sfx("riser", A[9].a0 - 0.5, 0.08),
    ],
  };
}
