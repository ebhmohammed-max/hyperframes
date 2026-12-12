// AW EP04 N08 — the gardens. The chart's fifteen-thousand point is the story's; satellite mapping
// says the island could feed 3,900. The point is struck out and drops to what the ground allows.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, glyph, draw, chip, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";
import { AXES, STORY, chart, curve, pin, strike } from "./reg.mjs";

const BED = { side: "left", veil: 0.6, seed: 83, dim: 0.52 };

export default function N08({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [7, 11], dur, seed: 83 });
  const bed = imageBed("bed", "N08", dur, BED);
  const cp = caps(L, A, { dark: true });
  const ch = chart("ax", { ...AXES, y: 168, h: 384, xlab: "", t: 0.2 });
  const story = curve(ch, "story", STORY, { color: P.scoria, w: 6, t: 0.6, dur: 2.4, op: 0.3, glow: false });
  const p15 = pin(ch, "p15", { x: 1600, y: 14800, label: "15,000", sub: "කතාවේ ඉලක්කම", color: P.scoria, t: A[0].a0 + 0.4 });
  const st = strike(ch, "st15", { x1: 1560, x2: 1640, y: 14800, color: P.scoria, t: A[6].a0 + 0.3, w: 6 });
  const p39 = pin(ch, "p39", { x: 1600, y: 3900, label: "3,900", sub: "ගල් වගාවෙන් යැපිය හැකි", color: P.sea, t: A[6].a0 + 1.6 });
  const nut = glyph("nut", GLYPH.nut, { color: P.tuff, opacity: 0.85, x: 1300, y: 700, wpx: 200, hpx: 200, z: 26, w: 4 });
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${ch.css}${story.css}${p15.css}${st.css}${p39.css}${nut.css}
    ${chip("c16", { x: 1560, y: 620, w: 300, num: "16,000", cap: "කලින් කිව්වේ", sub: "මේ වගාවෙන් කියලා", color: P.tuff, size: 52 }).css}
    ${chip("c076", { x: 118, y: 620, w: 460, num: "0.76", cap: "වර්ග කිලෝමීටර්", sub: "ගල් වගාව — දූපතෙන් 1%කටත් අඩුයි", color: P.sea, size: 76 }).css}
    ${chip("c5", { x: 620, y: 620, w: 420, num: "5 – 21", cap: "වර්ග කිලෝමීටර්", sub: "කලින් හිතාගෙන හිටිය ගණන", color: P.tuff, size: 60 }).css}
    #c16x { position: absolute; left: 1584px; top: 672px; width: 252px; height: 4px; z-index: 33; background: ${P.scoria}; transform-origin: left center; }
    #fish { position: absolute; left: 1180px; top: 592px; z-index: 32; opacity: 0; }
    #fish .n { font: 600 66px/1 "AW Sans"; color: ${P.sea}; letter-spacing: -1px; }
    #fish .c { font: 500 23px/1.3 "AW Sans"; color: rgba(244,236,220,0.7); margin-top: 8px; white-space: nowrap; }
    #st2 { position: absolute; left: 118px; top: 150px; z-index: 32; opacity: 0; }
    #st2 .a { font: 500 23px/1 "AW Sans"; letter-spacing: 3px; color: rgba(220,198,156,0.6); }
    #st2 .b { font: 600 48px/1.2 "AW Sans"; color: ${P.bone}; margin-top: 10px; }
    #st2 .b em { font-style: normal; color: ${P.scoria}; }`,
    html: `
    ${bed.html}
    ${ch.html}
    ${story.html}${p15.html}${st.html}${p39.html}
    <div id="st2">
      <div class="a">2024 · චන්ද්‍රිකා රූප + යන්ත්‍ර ඉගෙනුම</div>
      <div class="b">මුළු දූපතේම ගල් වගාව මනිනා ලදවා</div>
    </div>
    ${chip("c5", { x: 620, y: 620, w: 420, num: "5 – 21", cap: "වර්ග කිලෝමීටර්", sub: "කලින් හිතාගෙන හිටිය ගණන", color: P.tuff, size: 60 }).html}
    ${chip("c076", { x: 118, y: 620, w: 460, num: "0.76", cap: "වර්ග කිලෝමීටර්", sub: "ගල් වගාව — දූපතෙන් 1%කටත් අඩුයි", color: P.sea, size: 76 }).html}
    ${chip("c16", { x: 1560, y: 620, w: 300, num: "16,000", cap: "කලින් කිව්වේ", sub: "මේ වගාවෙන් කියලා", color: P.tuff, size: 52 }).html}
    <div id="c16x"></div>
    <div id="fish"><div class="n">35 – 45%</div><div class="c">ආහාරය මුහුදෙන්</div></div>
    ${nut.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${ch.js}
    ${story.js}${p15.js}${st.js}${p39.js}${nut.js}
    tl.to("#ax", { opacity: 0.5, duration: 1.0 }, 0.2);
    tl.fromTo("#st2", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, ${r(A[3].a0)});
    tl.to("#st2", { opacity: 0, y: -12, duration: 0.5 }, ${r(A[4].a0 - 0.2)});
    tl.fromTo("#c5", { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${r(A[4].a0)});
    tl.to("#c5", { opacity: 0.32, duration: 0.6 }, ${r(A[5].a0)});
    tl.fromTo("#c076", { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${r(A[5].a0)});
    ${draw("nut", A[1].a0 + 0.4, 1.4)}
    tl.fromTo("#fish", { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(A[7].a0)});
    tl.fromTo("#c16x", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power2.inOut" }, ${r(A[6].a0 + 3.2)});
    tl.to("#c5, #c076, #c16, #fish", { opacity: 0.3, duration: 0.8 }, ${r(A[9].a0)});
    tl.to("#ax-story", { opacity: 0.22, duration: 0.8 }, ${r(A[6].a0)});`,
    audio: [
      { id: "vo", src: "assets/vo/N08.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("pop", A[0].a0 + 0.4, 0.16), sfx("whoosh-short", A[3].a0, 0.16),
      sfx("pop", A[4].a0, 0.14), sfx("pop", A[5].a0, 0.16),
      sfx("impact-bass-1", A[6].a0 + 0.3, 0.18), sfx("pop", A[6].a0 + 1.6, 0.16),
      sfx("impact-bass-2", A[9].a0, 0.16),
    ],
  };
}
