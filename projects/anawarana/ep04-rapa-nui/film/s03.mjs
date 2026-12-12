// AW EP04 N03 — the axes arrive and the story is plotted on them. Then the first point is picked up
// and moved: 800 becomes 1200, and half the time the story allowed simply is not there.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, sfx } from "./base.mjs";
import { AXES, STORY, chart, curve, pin, band } from "./reg.mjs";

const BED = { side: null, veil: 0.55, seed: 31, dim: 0.42 };

export default function N03({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [2, 11], dur, seed: 31 });
  const bed = imageBed("bed", "N03", dur, BED);
  const cp = caps(L, A, { dark: true });
  const ch = chart("ax", { ...AXES, y: 168, h: 384, xlab: "", t: A[0].a0 + 0.5 });
  const story = curve(ch, "story", STORY, { color: P.scoria, w: 6, t: A[0].a0 + 1.5, dur: 4.0 });
  const b = band(ch, "nb", { x1: 1250, x2: 1430, color: P.sea, op: 0.20, t: A[6].a0 });
  const p = pin(ch, "p", { x: 800, y: 200, label: "ක්‍රි.ව. 800", sub: "කතාවේ ලක්ෂ්‍යය", color: P.scoria, t: A[1].a0 + 0.2 });
  const bw = (a, z) => ((z - a) / (AXES.x1 - AXES.x0) * AXES.w).toFixed(1);
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${ch.css}${story.css}${b.css}${p.css}
    #tb { position: absolute; left: ${AXES.x}px; top: 620px; width: ${AXES.w}px; height: 150px; z-index: 34; }
    #tb .rw { position: absolute; height: 16px; transform-origin: 0 50%; }
    #tb .r1 { left: ${bw(800, 800)}px; top: 44px; width: ${bw(800, 1680)}px; background: ${P.scoria}; }
    #tb .r2 { left: ${bw(1200, 1200)}px; top: 84px; width: ${bw(1200, 1680)}px; background: ${P.sea}; }
    #tb .l { position: absolute; font: 500 24px/1 "AW Sans"; white-space: nowrap; }
    #tb .l em { font-style: normal; font-weight: 600; }
    #tb .c { position: absolute; left: 0; top: 0; font: 500 25px/1.4 "AW Sans"; color: rgba(244,236,220,0.62); }
    #g { position: absolute; left: ${AXES.x}px; top: 604px; width: 560px; z-index: 34; opacity: 0; padding: 22px 26px;
      background: rgba(20,23,28,0.82); border-left: 4px solid ${P.sea}; }
    #g .n { font: 600 72px/1 "AW Sans"; color: ${P.sea}; letter-spacing: -1px; }
    #g .c { font: 500 25px/1.35 "AW Sans"; color: rgba(244,236,220,0.86); margin-top: 10px; }
    #g .s { font: 500 21px/1.35 "AW Sans"; color: rgba(244,236,220,0.55); margin-top: 8px; }
    #g2 { position: absolute; right: 118px; top: 620px; width: 470px; z-index: 34; opacity: 0; padding: 22px 26px;
      background: rgba(20,23,28,0.82); border-left: 4px solid ${P.sea}; }
    #g2 .n { font: 600 60px/1 "AW Sans"; color: ${P.sea}; letter-spacing: -1px; }
    #g2 .c { font: 500 24px/1.35 "AW Sans"; color: rgba(244,236,220,0.86); margin-top: 10px; }
    #g2 .s { font: 500 20px/1.35 "AW Sans"; color: rgba(244,236,220,0.55); margin-top: 8px; }`,
    html: `
    ${bed.html}
    ${ch.html}
    ${story.html}${b.html}${p.html}
    <div id="tb">
      <div class="rw r1" id="tb-r1"></div>
      <div class="rw r2" id="tb-r2"></div>
      <div class="l" id="tb-l1" style="left:${(+bw(800, 1680) + 16).toFixed(1)}px;top:36px;color:${P.scoria}">කතාව · <em>වසර 880</em></div>
      <div class="l" id="tb-l2" style="left:${(+bw(1200, 1680) + 16).toFixed(1)}px;top:76px;color:${P.sea}">මනින ලද · <em>වසර 480</em></div>
      <div class="c" id="tb-c">දූපත විනාශ කරන්න තිබුණු කාලය</div>
    </div>
    <div id="g">
      <div class="n">සියයට 10</div>
      <div class="c">ආදිවාසී ඇමරිකානු ජාන</div>
      <div class="s">1250 සහ 1430 අතර · කොලොම්බස්ට කලින්</div>
    </div>
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${ch.js}
    ${story.js}${b.js}${p.js}
    // the point moves: 800 → 1200
    tl.to("#ax-p", { x: ${(ch.X(1200) - ch.X(800)).toFixed(1)}, duration: 1.8, ease: "power3.inOut" }, ${r(A[3].a0 + 0.2)});
    tl.to("#ax-p .lb", { opacity: 0, duration: 0.3 }, ${r(A[3].a0 + 0.2)});
    { const lb = document.querySelector("#ax-p .lb");
      tl.call(() => { lb.querySelector(".a").textContent = "ක්‍රි.ව. 1200"; lb.querySelector(".b").textContent = "මනින ලද දින"; }, null, ${r(A[3].a0 + 1.6)});
      tl.to(lb, { opacity: 1, duration: 0.4 }, ${r(A[3].a0 + 1.65)}); }
    tl.to("#ax-p .dot", { backgroundColor: "${P.sea}", boxShadow: "0 0 16px ${P.sea}99", duration: 0.5 }, ${r(A[3].a0 + 1.6)});
    tl.to("#ax-p .stem", { backgroundColor: "${P.sea}", duration: 0.5 }, ${r(A[3].a0 + 1.6)});
    tl.to("#ax-p .lb .a", { color: "${P.sea}", duration: 0.4 }, ${r(A[3].a0 + 1.6)});
    // how much time is left to destroy an island
    tl.fromTo("#tb-c", { opacity: 0 }, { opacity: 1, duration: 0.5 }, ${r(A[4].a0)});
    tl.set("#tb-r1, #tb-r2", { scaleX: 0 }, 0);
    tl.fromTo("#tb-r1", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power2.out" }, ${r(A[4].a0 + 0.15)});
    tl.fromTo("#tb-r2", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power2.out" }, ${r(A[4].a0 + 1.25)});
    tl.fromTo("#tb-l1", { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.5 }, ${r(A[4].a0 + 1.1)});
    tl.fromTo("#tb-l2", { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.5 }, ${r(A[4].a0 + 2.2)});
    tl.to("#tb", { opacity: 0, duration: 0.6 }, ${r(A[5].a0 - 0.15)});
    // the genomes
    tl.fromTo("#g", { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, ${r(A[5].a0 + 0.9)});
    tl.to("#ax-story", { opacity: 0.4, duration: 1.2 }, ${r(A[5].a0 + 0.9)});
    tl.to("#g", { opacity: 0, duration: 0.6 }, ${r(dur - 1.8)});`,
    audio: [
      { id: "vo", src: "assets/vo/N03.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("whoosh-short", A[0].a0 + 0.5, 0.16), sfx("riser", A[0].a0 + 1.5, 0.08),
      sfx("pop", A[1].a0 + 0.35, 0.16), sfx("whoosh-short", A[2].a0, 0.14),
      sfx("riser", A[3].a0 + 0.2, 0.1), sfx("pop", A[3].a0 + 1.7, 0.18),
      sfx("pop", A[4].a0 + 0.15, 0.14), sfx("pop", A[4].a0 + 1.25, 0.14),
      sfx("impact-bass-2", A[6].a0, 0.16),
    ],
  };
}
