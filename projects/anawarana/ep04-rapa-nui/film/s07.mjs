// AW EP04 N07 — the quarry. One volcano supplied almost every statue; a drone survey in 2025 counted
// what a century of walking around had only guessed at.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, glyph, draw, chip, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";
import { AXES, STORY, chart, curve } from "./reg.mjs";

// island.png is 1600x1348 (lon -109.55..-109.15, lat -27.25..-26.95). Rano Raraku ~27.1217 S 109.2875 W.
const S = 0.475;   // island.png 1600x1348 drawn into 760x640
const IX = (lon) => ((lon + 109.55) / 0.4 * 1600 * S).toFixed(1);
const IY = (lat) => ((-26.95 - lat) / 0.3 * 1348 * S).toFixed(1);

const BED = { side: null, veil: 0.58, seed: 71, dim: 0.42 };

export default function N07({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [6, 11], dur, seed: 71 });
  const bed = imageBed("bed", "N07", dur, BED);
  const cp = caps(L, A, { dark: true });
  const ch = chart("ax", { ...AXES, y: 168, h: 384, xlab: "", t: 0.2 });
  const story = curve(ch, "story", STORY, { color: P.scoria, w: 6, t: 0.6, dur: 2.4, op: 0.26, glow: false });
    const dots = Array.from({ length: 60 }, (_, i) => {
    const a = (i * 2.399963) % (Math.PI * 2), rad = 26 + (i % 9) * 11;
    return `<div class="dt" id="dt${i}" style="left:${(Number(IX(-109.2875)) + Math.cos(a) * rad).toFixed(1)}px;top:${(Number(IY(-27.1217)) + Math.sin(a) * rad * 1.15).toFixed(1)}px"></div>`;
  }).join("");
  const num = (id, n, c, x, y, col) => `
    <div class="nm" id="${id}" style="left:${x}px;top:${y}px"><div class="n" style="color:${col}">${n}</div><div class="c">${c}</div></div>`;
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${ch.css}${story.css}
    #isl { position: absolute; left: 1040px; top: 156px; width: 760px; height: 640px; z-index: 24; opacity: 0;
      border: 1px solid rgba(220,198,156,0.18); background: rgba(20,23,28,0.5); }
    #isl img { position: absolute; inset: 0; width: 760px; height: 640px; object-fit: cover; opacity: 0.85; }
    #isl .dt { position: absolute; width: 5px; height: 5px; margin: -2.5px 0 0 -2.5px; border-radius: 50%; background: ${P.tuff}; opacity: 0; }
    #isl .ring { position: absolute; left: ${IX(-109.2875)}px; top: ${IY(-27.1217)}px; width: 54px; height: 54px;
      margin: -27px 0 0 -27px; border: 2px solid ${P.sea}; border-radius: 50%; opacity: 0; }
    #isl .lb { position: absolute; left: ${(Number(IX(-109.2875)) - 210).toFixed(1)}px; top: ${(Number(IY(-27.1217)) - 30).toFixed(1)}px;
      font: 600 25px/1.2 "AW Sans"; color: ${P.sea}; white-space: nowrap; }
    #isl .lb small { display: block; font: 500 17px/1 "AW Sans"; letter-spacing: 2px; color: rgba(220,198,156,0.6); margin-top: 5px; }
    #isl .ttl { position: absolute; left: 18px; top: 14px; font: 500 17px/1 "AW Sans"; letter-spacing: 3px; color: rgba(220,198,156,0.5); }
    .nm { position: absolute; z-index: 32; opacity: 0; }
    .nm .n { font: 600 92px/1 "AW Sans"; letter-spacing: -2px; }
    .nm .c { font: 500 23px/1.3 "AW Sans"; color: rgba(244,236,220,0.7); margin-top: 6px; white-space: nowrap; }
    #p95 { position: absolute; left: 118px; top: 150px; z-index: 32; opacity: 0; }
    #p95 .a { font: 500 23px/1 "AW Sans"; letter-spacing: 3px; color: rgba(220,198,156,0.6); }
    #p95 .b { font: 600 62px/1.15 "AW Sans"; color: ${P.tuff}; margin-top: 10px; }
    #p95 .c { font: 500 24px/1.4 "AW Sans"; color: rgba(244,236,220,0.66); margin-top: 10px; }
    #ws { position: absolute; left: 118px; top: 606px; z-index: 32; opacity: 0; }
    #ws .n { font: 600 84px/1 "AW Sans"; color: ${P.sea}; letter-spacing: -2px; }
    #ws .c { font: 500 24px/1.3 "AW Sans"; color: rgba(244,236,220,0.7); margin-top: 6px; }`,
    html: `
    ${bed.html}
    ${ch.html}
    ${story.html}
    <div id="isl">
      <img src="assets/look/island.png" alt="">
      <div class="ttl">RAPA NUI · 24 KM ACROSS</div>
      ${dots}
      <div class="ring" id="ring"></div>
      <div class="lb" id="qlab">රනෝ රාරකු<small>RANO RARAKU</small></div>
    </div>
    <div id="p95">
      <div class="a">මෝආයි සියයට 95ක්</div>
      <div class="b">එක කන්දකින්</div>
      <div class="c">රනෝ රාරකු · දියළු බේසෝල්ට්</div>
    </div>
    ${num("n426", "426", "මෝආයි", 118, 606, P.tuff)}
    ${num("n341", "341", "කැණීම් අංශ", 400, 606, P.sea)}
    ${num("n133", "133", "ඉවත් කළ තැන්", 700, 606, P.sea)}
    <div id="ws"><div class="n">30</div><div class="c">වෙන වෙනම කම්කරු ස්ථාන</div></div>
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${ch.js}
    ${story.js}
    tl.to("#ax", { opacity: 0.34, duration: 1.0 }, 0.2);
    tl.fromTo("#p95", { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, ${r(A[0].a0)});
    
    tl.fromTo("#isl", { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, ${r(A[2].a0)});
    tl.fromTo("#isl .dt", { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.012 }, ${r(A[2].a0 + 0.5)});
    tl.fromTo("#ring", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.7, ease: "power2.out" }, ${r(A[2].a0 + 1.6)});
    tl.fromTo("#qlab", { opacity: 0, x: 10 }, { opacity: 1, x: 0, duration: 0.5 }, ${r(A[2].a0 + 2.0)});
    tl.to("#p95", { opacity: 0, duration: 0.5 }, ${r(A[3].a0 - 0.2)});
    ${["n426", "n341", "n133"].map((id, i) => `tl.fromTo("#${id}", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }, ${r(A[3].a0 + 0.3 + i * 0.7)});`).join("\n    ")}
    tl.fromTo("#ws", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, ${r(A[4].a0)});
    tl.to("#ws, #n426, #n341, #n133", { opacity: 0.34, duration: 0.8 }, ${r(A[6].a0)});
    tl.to("#isl", { opacity: 0.4, duration: 0.8 }, ${r(A[6].a0)});`,
    audio: [
      { id: "vo", src: "assets/vo/N07.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("pop", A[0].a0, 0.16), sfx("click-soft", A[1].a0 + 0.3, 0.14),
      sfx("whoosh-short", A[2].a0, 0.16), sfx("pop", A[2].a0 + 1.6, 0.16),
      sfx("pop", A[3].a0 + 0.3, 0.14), sfx("pop", A[3].a0 + 1.0, 0.14), sfx("pop", A[3].a0 + 1.7, 0.14),
      sfx("impact-bass-2", A[4].a0, 0.16),
    ],
  };
}
