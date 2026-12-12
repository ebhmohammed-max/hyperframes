// AW EP04 — title card. Basalt, one line, the series mark, a moai drawn in code.
import { r } from "./lib.mjs";
import { P, chrome, glyph, draw, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";

export default function TITLE({ dur = 13 }) {
  const C = chrome({ chapter: [0, 11], dur, seed: 3 });
  const g = glyph("tg", GLYPH.moaiFront, { color: P.tuff, opacity: 0.9, x: 1250, y: 130, wpx: 420, hpx: 840, z: 20, w: 3.2 });
  return {
    css: `
    ${C.css}
    ${g.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 38% 44%, #232830 0%, #101318 58%, #08090b 100%); }
    #tt { position: absolute; left: 150px; top: 322px; z-index: 30; width: 1000px; }
    #tt .k { font: 500 26px/1 "AW Sans"; letter-spacing: 4px; color: rgba(220,198,156,0.62); }
    #tt .t { font: 700 108px/1.14 "AW Serif"; color: ${P.bone}; margin-top: 26px; letter-spacing: -1px; }
    #tt .s { font: 500 40px/1.4 "AW Serif"; font-style: italic; color: rgba(220,198,156,0.8); margin-top: 18px; }
    #tt .r { width: 0; height: 5px; background: ${P.scoria}; margin-top: 34px; }
    #tt .m { font: 500 27px/1 "AW Sans"; letter-spacing: 0.5px; color: rgba(244,236,220,0.55); margin-top: 30px; }
    #tt .m b { color: ${P.tuff}; font-weight: 500; }`,
    html: `
    <div id="bg"></div>
    ${g.html}
    <div id="tt"><div class="k">අනාවරණය · කතාංග 4</div><div class="t">රප නුයි</div><div class="s">ගල් වල තියෙන නැති කතාව</div><div class="r"></div><div class="m">ගණන් දෙකක් — <b>කියන ලද කතාව</b>, සහ <b>මනින ලද ඉලක්කම්</b></div></div>
    ${C.html}`,
    js: `
    ${C.js}
    tl.fromTo("#bg", { opacity: 0 }, { opacity: 1, duration: 0.9 }, 0);
    tl.fromTo("#tt .k", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5 }, 0.5);
    tl.fromTo("#tt .t", { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0.8);
    tl.fromTo("#tt .s", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 1.2);
    tl.fromTo("#tt .r", { width: 0 }, { width: 620, duration: 0.9, ease: "power2.inOut" }, 1.5);
    tl.fromTo("#tt .m", { opacity: 0 }, { opacity: 1, duration: 0.7 }, 1.9);
    ${g.js}
    ${draw("tg", 1.2, 3.0)}
    tl.to("#tt", { opacity: 0, y: -16, duration: 0.7, ease: "power2.in" }, ${dur - 1.1});
    tl.to("#tg", { opacity: 0, duration: 0.7 }, ${dur - 1.0});`,
    audio: [
      sfx("impact-bass-1", 0.9, 0.22), sfx("whoosh-cinematic", 0.2, 0.18), sfx("pop", 1.5, 0.16),
      sfx("riser", 1.2, 0.08), sfx("whoosh-short", dur - 1.0, 0.2),
    ],
  };
}
