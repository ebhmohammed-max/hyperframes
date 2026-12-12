// AW EP04 N04 — the trees. The story says people cut them. The evidence is a grid of one hundred
// squares: ninety-five of the island's seeds were eaten by an animal nobody brought on purpose.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, glyph, draw, chip, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";
import { AXES, STORY, chart, curve } from "./reg.mjs";

const N = 100, COLS = 10, CS = 40;

const BED = { side: "left", veil: 0.62, seed: 41 };

export default function N04({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [3, 11], dur, seed: 41 });
  const bed = imageBed("bed", "N04", dur, BED);
  const cp = caps(L, A, { dark: true });
  const ch = chart("ax", { ...AXES, x: 700, w: 1040, y: 168, h: 384, xlab: "", t: 0.2 });
  const story = curve(ch, "story", STORY, { color: P.scoria, w: 6, t: 0.6, dur: 3.0, op: 0.34, glow: false });
  const rat = glyph("rat", GLYPH.rat, { color: P.tuff, opacity: 0.9, x: 1460, y: 610, wpx: 220, hpx: 220, z: 26, w: 4 });
  const nut = glyph("nut", GLYPH.nut, { color: P.tuff, opacity: 0.85, x: 1720, y: 620, wpx: 180, hpx: 180, z: 26, w: 4 });
  const cells = Array.from({ length: N }, (_, i) => {
    const cx = 118 + (i % COLS) * CS, cy = 236 + Math.floor(i / COLS) * CS;
    return `<div class="cl" id="cl${i}" style="left:${cx}px;top:${cy}px"></div>`;
  }).join("\n    ");
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${ch.css}${story.css}${rat.css}${nut.css}
    ${chip("c16", { x: 118, y: 690, w: 470, num: "16,000,000", cap: "පොල් ගස්", sub: "දූපත පුරා — කතාවේ ඉලක්කම", color: P.tuff, size: 66 }).css}
    #grid { position: absolute; left: 0; top: 0; z-index: 24; }
    #grid .cl { position: absolute; width: ${CS - 4}px; height: ${CS - 4}px; background: rgba(220,198,156,0.13); border: 1px solid rgba(220,198,156,0.10); }
    #glab { position: absolute; left: 118px; top: 158px; z-index: 30; opacity: 0; }
    #glab .a { font: 500 24px/1 "AW Sans"; letter-spacing: 3px; color: rgba(220,198,156,0.6); }
    #glab .b { font: 600 40px/1.2 "AW Sans"; color: ${P.bone}; margin-top: 10px; }
    #p95 { position: absolute; left: 118px; top: 682px; z-index: 32; opacity: 0; }
    #p95 .n { font: 600 112px/1 "AW Sans"; color: ${P.scoria}; letter-spacing: -4px; }
    #p95 .c { font: 500 24px/1.35 "AW Sans"; color: rgba(244,236,220,0.8); margin-top: 4px; }
    #p95 .s { font: 500 20px/1.35 "AW Sans"; color: rgba(244,236,220,0.55); margin-top: 4px; }`,
    html: `
    ${bed.html}
    ${ch.html}
    ${story.html}
    <div id="grid">
      ${cells}
    </div>
    <div id="glab"><div class="a">දූපතේ බීජ</div><div class="b">සියයට අනූව පහක්</div></div>
    ${chip("c16", { x: 118, y: 690, w: 470, num: "16,000,000", cap: "පොල් ගස්", sub: "දූපත පුරා — කතාවේ ඉලක්කම", color: P.tuff, size: 66 }).html}
    <div id="p95">
      <div class="n">95%</div>
      <div class="c">බීජ කාලා ඉවරයි</div>
      <div class="s">මිනිසුන් නෙවෙයි — මීයන්</div>
    </div>
    ${rat.html}${nut.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${ch.js}
    ${story.js}
    ${rat.js}${nut.js}
    tl.to("#ax", { opacity: 0.5, duration: 1.0 }, 0.2);
    // the grid: one hundred seeds
    tl.fromTo("#grid .cl", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.25, stagger: { each: 0.006, from: "start" }, ease: "power2.out" }, ${r(A[0].a0 + 1.4)});
    tl.fromTo("#glab", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6 }, ${r(A[1].a0)});
    tl.to("#glab", { opacity: 0, y: -10, duration: 0.5 }, ${r(A[2].a0 - 0.2)});
    // ninety-five of them are eaten
    { const o = { v: 0 }; tl.to(o, { v: 95, duration: 3.4, ease: "power1.inOut", onUpdate: () => {
        const n = Math.round(o.v);
        for (let i = 0; i < ${N}; i++) { const e = document.querySelector("#cl" + i);
          e.style.background = i < n ? "${P.scoria}" : "rgba(220,198,156,0.13)";
          e.style.borderColor = i < n ? "${P.scoria}" : "rgba(220,198,156,0.10)"; }
      } }, ${r(A[4].a0 + 0.2)}); }
    tl.fromTo("#p95", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, ${r(A[4].a0 + 0.6)});
    tl.to("#glab", { opacity: 0, duration: 0.3 }, ${r(A[4].a0)});
    ${draw("rat", A[3].a0 + 0.4, 1.6)}
    tl.fromTo("#nut", { opacity: 0 }, { opacity: 0.85, duration: 0.5 }, ${r(A[4].a0 + 1.2)});
    tl.to("#grid, #p95", { opacity: 0.22, duration: 1.0 }, ${r(A[6].a0)});
    tl.fromTo("#c16", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, ${r(A[0].a0 + 0.3)});
    tl.to("#c16", { opacity: 0, duration: 0.5 }, ${r(A[2].a0 - 0.2)});`,
    audio: [
      { id: "vo", src: "assets/vo/N04.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("pop", A[0].a0 + 0.3, 0.16), sfx("click-soft", A[1].a0, 0.14),
      sfx("riser", A[4].a0, 0.1), sfx("impact-bass-2", A[4].a0 + 3.6, 0.18),
      sfx("whoosh-short", A[6].a0, 0.16),
    ],
  };
}
