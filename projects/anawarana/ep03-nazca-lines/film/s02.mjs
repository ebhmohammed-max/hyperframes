// AW EP03 N02 — the ledger: 800 lines, 1,300 km, 300 shapes, 70 figures, 370 m long, 15 cm deep.
import { r } from "./lib.mjs";
import { P, chrome, caps, card, scrim, counter, glyph, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";

export default function N02({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [1, 8], dur, seed: 21 });
  const S = scrim("scrim", 0.55);
  const cp = caps(L, A, { dark: true });
  const cd = card("card", { n: "පරිච්ඡේදය 01", stamp: "රේඛා 800 · රූප 300", title: "වැලි මත ලියූ ගණන්", t: 0.35 });
  const g1 = glyph("g-spiral", GLYPH.spiral, { color: P.bone, opacity: 0.5, x: 1400, y: 120, wpx: 300, hpx: 300, z: 12, w: 3 });
  const g2 = glyph("g-trap", GLYPH.trapezoid, { color: P.bone, opacity: 0.35, x: 1490, y: 470, wpx: 260, hpx: 260, z: 12, w: 3 });
  const g3 = glyph("g-condor", GLYPH.condor, { color: P.bone, opacity: 0.34, x: 1190, y: 566, wpx: 320, hpx: 320, z: 12, w: 3 });
  return {
    css: `
    ${C.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 30% 30%, #241a12 0%, #0d0b09 70%); }
    ${S.css}
    #row { position: absolute; left: 150px; top: 196px; z-index: 30; }
    #row .it { margin-bottom: 30px; }
    #row .n { font: 600 126px/0.95 "AW Cormorant"; color: ${P.bone}; letter-spacing: 1px; }
    #row .n small { font: 500 40px/1 "AW Sans"; color: ${P.terra}; margin-left: 14px; letter-spacing: 0; }
    #row .l { font: 500 27px/1.3 "AW Sans"; color: rgba(246,238,218,0.66); margin-top: 6px; }
    #row .rl { width: 0; height: 2px; background: rgba(246,238,218,0.22); margin-top: 14px; }
    ${g1.css}${g2.css}${g3.css}${cd.css}
    #deep { position: absolute; left: 1140px; top: 748px; width: 620px; z-index: 34; opacity: 0; }
    #deep .bar { position: relative; height: 12px; background: rgba(246,238,218,0.16); }
    #deep .bar i { position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: ${P.terra}; }
    #deep .t { display: flex; justify-content: space-between; font: 500 22px/1 "AW Sans"; color: rgba(246,238,218,0.75); margin-bottom: 10px; }
    #deep .t b { color: ${P.bone}; font-weight: 600; }
    ${cp.html}
    #capwrap { width: 1120px; }`,
    html: `
    <div id="bg"></div>
    ${S.html}
    ${g1.html}${g2.html}${g3.html}
    <div id="row">
      <div class="it" id="it1"><div class="n"><span id="c1">0</span><small>රේඛා</small></div><div class="l">සෘජු රේඛා — ඒවායේ මුළු දිග කිලෝමීටර් 1,300ක්</div><div class="rl"></div></div>
      <div class="it" id="it2"><div class="n"><span id="c2">0</span><small>රූප</small></div><div class="l">ජ්‍යාමිතික රූප — ත්‍රිකෝණ, සමචතුරස්‍ර, සර්පිල</div><div class="rl"></div></div>
      <div class="it" id="it3"><div class="n"><span id="c3">0</span><small>සතුන්</small></div><div class="l">කුරුල්ලෝ · මකුළුවා · වඳරාගියා · කොන්ඩෝර්</div><div class="rl"></div></div>
    </div>
    <div id="deep">
      <div class="t"><span>දිග <b>මීටර් 370</b></span><span>ගැඹුර <b>සෙන්ටිමීටර් 15</b></span></div>
      <div class="bar"><i></i></div>
    </div>
    ${cd.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${cp.js}
    ${cd.js}
    ${g1.js}${g2.js}${g3.js}
    tl.fromTo("#g-spiral path", { strokeDasharray: 2400, strokeDashoffset: 2400 }, { strokeDashoffset: 0, duration: 2.4, ease: "power2.inOut" }, 4.0);
    tl.fromTo("#g-trap path", { strokeDasharray: 2400, strokeDashoffset: 2400 }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" }, 9.0);
    tl.fromTo("#g-condor path", { strokeDasharray: 2400, strokeDashoffset: 2400 }, { strokeDashoffset: 0, duration: 2.0, ease: "power2.inOut" }, 14.0);
    tl.fromTo("#it1", { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.6 }, 3.6);
    ${counter("c1", 800, 3.9, 1.2)}
    tl.to("#it1 .rl", { width: 520, duration: 0.8, ease: "power2.inOut" }, 4.2);
    tl.fromTo("#it2", { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.6 }, 7.9);
    ${counter("c2", 300, 8.2, 1.1)}
    tl.to("#it2 .rl", { width: 520, duration: 0.8, ease: "power2.inOut" }, 8.5);
    tl.fromTo("#it3", { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.6 }, 14.5);
    ${counter("c3", 70, 14.8, 1.0)}
    tl.to("#it3 .rl", { width: 520, duration: 0.8, ease: "power2.inOut" }, 15.1);
    tl.fromTo("#deep", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, 24.6);
    tl.to("#deep .bar i", { width: "100%", duration: 1.6, ease: "power2.inOut" }, 25.0);
    tl.to("#deep .bar", { height: 3, duration: 1.2, ease: "power2.inOut" }, 27.4);
    tl.to("#row", { opacity: 0.25, duration: 0.8 }, 24.4);
    tl.to("#deep", { opacity: 0, duration: 0.6 }, 32.0);
    tl.to("#row", { opacity: 1, duration: 0.6 }, 32.4);`,
    audio: [
      { id: "vo", src: "assets/vo/N02.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("impact-bass-1", 0.5, 0.2), sfx("whoosh-short", 3.6, 0.18), sfx("click-soft", 4.0, 0.14),
      sfx("click-soft", 8.2, 0.14), sfx("click-soft", 14.8, 0.14), sfx("pop", 24.8, 0.18), sfx("whoosh-short", 32.2, 0.18),
    ],
  };
}
