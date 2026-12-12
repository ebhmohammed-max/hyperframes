// AW EP04 N06 — the roads. Sixty-two statues lie along them, leaning five to fifteen degrees, and
// the roads are too narrow for a roller and exactly right for a walk. The film's own counter-argument
// is kept: possible is not the same as done.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, glyph, draw, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";
import { AXES, STORY, chart, curve } from "./reg.mjs";

const BED = { side: "left", veil: 0.6, seed: 67 };

export default function N06({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [5, 11], dur, seed: 67 });
  const bed = imageBed("bed", "N06", dur, BED);
  const cp = caps(L, A, { dark: true });
  const ch = chart("ax", { ...AXES, y: 168, h: 384, xlab: "", t: 0.2 });
  const story = curve(ch, "story", STORY, { color: P.scoria, w: 6, t: 0.6, dur: 2.4, op: 0.28, glow: false });
  const road = `<div id="road"><div class="bed"></div><div class="kerb l"></div><div class="kerb r"></div>
      <div class="dim"><span>මීටර් 4.5</span></div></div>`;
  const m = glyph("m62", GLYPH.moaiFront, { color: P.tuff, opacity: 0.95, x: 700, y: 336, wpx: 176, hpx: 352, z: 26, w: 3.4 });
  const roller = glyph("roll", GLYPH.toki, { color: P.scoria, opacity: 0.9, x: 980, y: 620, wpx: 260, hpx: 160, z: 26, w: 4 });
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${ch.css}${story.css}${m.css}${roller.css}
    #road { position: absolute; left: 118px; top: 716px; width: 1180px; height: 120px; z-index: 26; opacity: 0; }
    #road .bed { position: absolute; left: 0; right: 0; top: 34px; height: 54px; background: rgba(220,198,156,0.16); }
    #road .kerb { position: absolute; top: 34px; height: 54px; width: 4px; background: rgba(220,198,156,0.75); }
    #road .kerb.l { left: 0; } #road .kerb.r { right: 0; }
    #road .dim { position: absolute; left: 0; right: 0; top: 0; text-align: center; font: 500 22px/1 "AW Sans"; color: rgba(244,236,220,0.6); }
    #n62 { position: absolute; left: 118px; top: 210px; z-index: 32; opacity: 0; }
    #n62 .n { font: 600 108px/1 "AW Sans"; color: ${P.tuff}; letter-spacing: -3px; }
    #n62 .c { width: 168px; font: 500 23px/1.35 "AW Sans"; color: rgba(244,236,220,0.78); margin-top: 10px; }
    #ang { position: absolute; left: 620px; top: 170px; z-index: 32; opacity: 0; }
    #ang .a { font: 500 23px/1 "AW Sans"; letter-spacing: 2px; color: rgba(220,198,156,0.6); }
    #ang .b { font: 600 52px/1.1 "AW Sans"; color: ${P.sea}; margin-top: 10px; }
    #ang .c { font: 500 23px/1.4 "AW Sans"; color: rgba(244,236,220,0.65); margin-top: 10px; }
    #spec { position: absolute; left: 118px; top: 470px; z-index: 32; display: flex; gap: 54px; opacity: 0; }
    #spec .it .n { font: 600 62px/1 "AW Sans"; color: ${P.sea}; letter-spacing: -1px; }
    #spec .it .c { font: 500 23px/1.3 "AW Sans"; color: rgba(244,236,220,0.68); margin-top: 8px; white-space: nowrap; }
    #crit { position: absolute; left: 118px; top: 820px; z-index: 34; padding: 14px 24px; background: rgba(20,23,28,0.8);
      border-left: 4px solid ${P.scoria}; font: 500 26px/1.4 "AW Sans"; color: rgba(244,236,220,0.85); opacity: 0; }
    #crit b { color: ${P.scoria}; font-weight: 600; }`,
    html: `
    ${bed.html}
    ${ch.html}
    ${story.html}
    ${road}
    <div id="n62"><div class="n">62</div><div class="c">මාර්ග අසබඩ තියෙන අත්හැර දැමූ මෝආයි</div></div>
    <div id="ang">
      <div class="a">ඉදිරිපසු වැටීම</div>
      <div class="b">අංශක 5 – 15</div>
      <div class="c">උඩ නැංගත් පිළිමයකට විතරක් ඕන වෙන හැඩය</div>
    </div>
    <div id="spec">
      <div class="it"><div class="n">24</div><div class="c">කිලෝමීටර් මාර්ග</div></div>
      <div class="it"><div class="n">4.5</div><div class="c">මීටර් පළල</div></div>
      <div class="it"><div class="n">310</div><div class="c">මීටර් / පැයට</div></div>
      <div class="it"><div class="n">90</div><div class="c">සෙන්ටිමීටර් පියවරක්</div></div>
    </div>
    ${m.html}${roller.html}
    <div id="crit">විචාරකයෝ කියනවා — <b>කළ හැකි බව නිතර කළා යැයි සාක්ෂියක් නොවේ.</b></div>
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${ch.js}
    ${story.js}
    ${m.js}${roller.js}
    tl.to("#ax", { opacity: 0.4, duration: 1.0 }, 0.2);
    tl.fromTo("#n62", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, ${r(A[0].a0)});
    ${draw("m62", A[1].a0 + 0.4, 2.0)}
    tl.to("#m62", { rotation: 11, transformOrigin: "50% 96%", duration: 1.0, ease: "sine.inOut" }, ${r(A[1].a0 + 2.4)});
    tl.fromTo("#ang", { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(A[1].a0 + 2.6)});
    tl.fromTo("#road", { opacity: 0 }, { opacity: 1, duration: 0.7 }, ${r(A[5].a0)});
    tl.fromTo("#road .kerb", { scaleY: 0 }, { scaleY: 1, duration: 0.6, stagger: 0.15 }, ${r(A[5].a0 + 0.2)});
    ${draw("roll", A[5].a0 + 1.0, 1.0)}
    tl.to("#roll", { x: 40, rotation: 90, duration: 1.2, ease: "power1.inOut" }, ${r(A[5].a0 + 2.0)});
    tl.to("#roll", { opacity: 0, duration: 0.5 }, ${r(A[5].a0 + 3.2)});
    tl.fromTo("#spec .it", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.22 }, ${r(A[5].a0 + 0.6)});
    tl.fromTo("#crit", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, ${r(A[7].a0)});
    tl.to("#n62, #ang, #spec, #road", { opacity: 0.3, duration: 0.8 }, ${r(A[7].a0)});
    tl.to("#crit", { opacity: 0, duration: 0.5 }, ${r(dur - 1.4)});`,
    audio: [
      { id: "vo", src: "assets/vo/N06.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("pop", A[0].a0, 0.16), sfx("whoosh-short", A[1].a0 + 2.4, 0.16),
      sfx("whoosh-short", A[5].a0, 0.16), sfx("click-soft", A[5].a0 + 1.0, 0.14),
      sfx("impact-bass-2", A[7].a0, 0.18),
    ],
  };
}
