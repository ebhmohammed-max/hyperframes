// AW EP03 — title card. Paper, one line, the series mark, a figure drawn in code.
import { r } from "./lib.mjs";
import { P, chrome, glyph, draw, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";

export default function TITLE({ dur = 13 }) {
  const C = chrome({ chapter: [0, 8], dur, seed: 3 });
  const g = glyph("tg", GLYPH.hummingbird, { color: P.terra, opacity: 0.9, x: 1180, y: 250, wpx: 620, hpx: 620, z: 20, w: 3 });
  return {
    css: `
    ${C.css}
    #paper { position: absolute; inset: 0; z-index: 2; background: url("assets/plates/paper.jpg") center/cover; }
    #paper:after { content: ""; position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 40%, rgba(255,250,238,0.35), rgba(120,100,70,0.18) 100%); }
    ${g.css}
    #tt { position: absolute; left: 150px; top: 330px; z-index: 30; width: 1000px; }
    #tt .k { font: 500 26px/1 "AW Sans"; letter-spacing: 2px; color: ${P.terra2}; }
    #tt .t { font: 700 104px/1.14 "AW Serif"; color: ${P.ink}; margin-top: 26px; letter-spacing: -1px; }
    #tt .s { font: 500 40px/1.4 "AW Serif"; font-style: italic; color: ${P.ink2}; margin-top: 18px; }
    #tt .r { width: 0; height: 5px; background: ${P.terra}; margin-top: 34px; }
    #tt .m { font: 500 27px/1 "AW Sans"; letter-spacing: 0.5px; color: ${P.ink3}; margin-top: 30px; }
    #tt .m b { color: ${P.ink2}; font-weight: 500; }`,
    html: `
    <div id="paper"></div>
    ${g.html}
    <div id="tt"><div class="k">අනාවරණය · කතාංග 3</div><div class="t">නාස්කා රේඛා</div><div class="s">වැලි මත ලියූ ප්‍රශ්නය</div><div class="r"></div><div class="m">අහසින් පෙනෙනවා — <b>බිම මත තියෙනවා</b></div></div>
    ${C.html}`,
    js: `
    ${C.js}
    tl.fromTo("#paper", { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0);
    tl.fromTo("#tt .k", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5 }, 0.5);
    tl.fromTo("#tt .t", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 0.8);
    tl.fromTo("#tt .s", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, 1.2);
    tl.fromTo("#tt .r", { width: 0 }, { width: 560, duration: 0.8, ease: "power2.inOut" }, 1.5);
    tl.fromTo("#tt .m", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.9);
    ${g.js}
    ${draw("tg", 1.4, 2.6)}
    tl.to("#tt", { opacity: 0, y: -14, duration: 0.6, ease: "power2.in" }, ${dur - 1.1});
    tl.to("#tg", { opacity: 0, duration: 0.6 }, ${dur - 1.0});`,
    audio: [
      { id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(dur - 0.02), vol: 0.3, mstart: 0 },
      sfx("impact-bass-1", 0.9, 0.22), sfx("whoosh-cinematic", 0.2, 0.18), sfx("pop", 1.5, 0.16),
      sfx("riser", 1.2, 0.08), sfx("whoosh-short", dur - 1.0, 0.2),
    ],
  };
}
