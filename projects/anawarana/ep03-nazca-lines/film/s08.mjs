// AW EP03 N08 — two kinds of figure: the big line-type animals made by a whole society, and the
// small relief-type humans, severed heads and llamas set beside the trails — messages to walkers.
import { r } from "./lib.mjs";
import { P, chrome, caps, card, scrim, plate, glyph, draw, counter, typeText, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";

export default function N08({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [7, 8], dur, seed: 81 });
  const S = scrim("scrim", 0.8);
  const cp = caps(L, A, { dark: true });
  const cd = card("card", { n: "පරිච්ඡේදය 07", stamp: "මීටර් 90 · මීටර් 9", title: "චිත්‍ර දෙකක්", t: 0.35 });
  const pl = plate("p1", "assets/plates/aerial.jpg", { z: 4, kb: [1.12, 0, 0, 1.2, 8, -10] });
  const g1 = glyph("mo", GLYPH.monkey, { color: P.bone, opacity: 0.85, x: 180, y: 150, wpx: 620, hpx: 620, z: 26, w: 2.6 });
  const g2 = glyph("cd", GLYPH.condor, { color: P.bone, opacity: 0.85, x: 760, y: 90, wpx: 700, hpx: 700, z: 26, w: 2.6 });
  return {
    css: `
    ${C.css}
    #shade { position: absolute; inset: 0; z-index: 6; background: rgba(13,11,9,0.3); }
    ${pl.css}${S.css}${g1.css}${g2.css}${cd.css}
    #pair { position: absolute; left: 0; right: 0; top: 150px; z-index: 30; display: flex; justify-content: center; gap: 60px; opacity: 0; }
    #pair .c { width: 700px; padding: 34px 38px; background: rgba(13,11,9,0.72); border-top: 2px solid ${P.terra}; }
    #pair .c.two { border-top-color: #6fb3ad; }
    #pair .k { font: 500 21px/1 "AW Plex Mono"; letter-spacing: 3px; color: ${P.terra}; display: flex; align-items: baseline; gap: 14px; }
    #pair .k em { font: 500 24px/1 "AW Sans"; font-style: normal; letter-spacing: 0.5px; }
    #pair .c.two .k { color: #6fb3ad; }
    #pair .n { font: 600 128px/1 "AW Cormorant"; color: ${P.bone}; margin-top: 14px; }
    #pair .n small { font: 500 28px/1 "AW Sans"; color: ${P.sand}; margin-left: 10px; }
    #pair .t { font: 500 31px/1.45 "AW Sans"; color: rgba(246,238,218,0.86); margin-top: 12px; }
    #pair .m { font: 400 26px/1.5 "AW Sans"; color: rgba(246,238,218,0.62); margin-top: 10px; }
    #msg { position: absolute; left: 0; right: 0; top: 300px; z-index: 34; text-align: center; opacity: 0; }
    #msg .a { font: 600 100px/1.2 "AW Serif"; color: ${P.bone}; text-shadow: 0 8px 46px rgba(0,0,0,0.75); }
    #msg .a em { color: ${P.terra}; font-style: normal; }
    #msg .b { font: 500 30px/1.4 "AW Sans"; color: rgba(246,238,218,0.85); margin-top: 16px; }
    #gnd { position: absolute; left: 0; right: 0; top: 330px; z-index: 34; text-align: center; opacity: 0; }
    #gnd .a { font: 600 120px/1.15 "AW Serif"; color: ${P.bone}; text-shadow: 0 8px 46px rgba(0,0,0,0.75); }
    #gnd .a em { color: ${P.terra}; font-style: normal; }
    ${cp.html}`,
    html: `
    ${pl.html}
    <div id="shade"></div>
    ${S.html}
    ${g1.html}${g2.html}
    <div id="pair">
      <div class="c"><div class="k"><span>LINE TYPE</span><em>සමාජය මට්ටමින්</em></div><div class="n"><span id="m90">0</span><small>මීටර්</small></div><div class="t">වන සතුන්. කුරුල්ලෝ. වඳරුන්. බල්ලන්.</div><div class="m">පොදු චාරිත සඳහා වෙන් වුණු ඉඩම් වල</div></div>
      <div class="c two"><div class="k"><span>RELIEF TYPE</span><em>පාර අයිනේ</em></div><div class="n"><span id="m9">0</span><small>මීටර්</small></div><div class="t">මනුෂ්‍යයෝ. කැපූ ඔලු. ලාමා සතුන්.</div><div class="m">පේන ලෙස තබා ඇඳි පණිවිඩ</div></div>
    </div>
    <div id="msg"><div class="a">ඒවා <em>පණිවිඩයි.</em></div><div class="b">ඇවිදින්නන්ට කියවෙන ලෙස තබා ඇඳි</div></div>
    <div id="gnd"><div class="a">ප්‍රහේලිකාව <em>බිම මත</em> තියෙනවා.</div></div>
    ${cd.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${cp.js}
    ${cd.js}
    ${pl.js}
    ${g1.js}${g2.js}
    tl.fromTo("#pair", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 5.4);
    ${counter("m90", 90, 6.2, 1.0)}
    ${draw("mo", 7.0, 2.2)}
    ${counter("m9", 9, 22.8, 0.9)}
    ${draw("cd", 23.6, 2.0)}
    tl.to("#pair", { opacity: 0, y: -16, duration: 0.5 }, 30.2);
    tl.to("#mo", { opacity: 0.22, duration: 0.8 }, 30.4);
    tl.to("#cd", { opacity: 0.22, duration: 0.8 }, 30.4);
    tl.fromTo("#msg", { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" }, 30.8);
    tl.to("#msg", { opacity: 0, duration: 0.5 }, 36.4);
    tl.fromTo("#gnd", { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" }, 37.0);
`,
    audio: [
      { id: "vo", src: "assets/vo/N08.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("impact-bass-1", 0.5, 0.2), sfx("whoosh", 5.4, 0.18), sfx("pop", 6.2, 0.16),
      sfx("whoosh-short", 22.8, 0.18), sfx("pop", 22.9, 0.16), sfx("impact-bass-2", 30.8, 0.28),
      sfx("riser", 36.8, 0.12),
    ],
  };
}
