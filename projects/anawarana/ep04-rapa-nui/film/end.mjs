// AW EP04 — end card: the question the island asks, the mark, the sources.
import { r } from "./lib.mjs";
import { P, chrome, sfx } from "./base.mjs";

export default function END({ dur = 14 }) {
  const C = chrome({ chapter: [11, 11], dark: true, dur, seed: 5 });
  return {
    css: `
    ${C.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 50% 40%, #20242b 0%, #0b0d10 74%); }
    #q { position: absolute; left: 0; right: 0; top: 236px; z-index: 20; text-align: center; }
    #q .a { font: 700 96px/1.18 "AW Serif"; color: ${P.bone}; }
    #q .b { font: 500 36px/1.6 "AW Serif"; font-style: italic; color: rgba(244,236,220,0.7); margin-top: 22px; }
    #mk { position: absolute; left: 0; right: 0; top: 566px; z-index: 20; text-align: center; }
    #mk .m { font: 500 27px/1 "AW Sans"; letter-spacing: 6px; color: ${P.tuff}; }
    #mk .t { font: 700 58px/1.2 "AW Serif"; color: ${P.bone}; margin-top: 16px; }
    #src { position: absolute; left: 300px; right: 300px; bottom: 88px; z-index: 20; text-align: center; }
    #src .h { font: 500 19px/1 "AW Sans"; letter-spacing: 4px; color: rgba(244,236,220,0.45); }
    #src .s { font: 400 21px/1.7 "AW Sans"; color: rgba(244,236,220,0.6); margin-top: 12px; }
    #fade { position: absolute; inset: 0; z-index: 80; background: #000; opacity: 0; }`,
    html: `
    <div id="bg"></div>
    <div id="q"><div class="a">මේ දූපත අපිට කියන්නේ මොකක්ද?</div><div class="b">ඒ කතාව තියෙන්නේ අපේ පොත්වල — ගල් වල නෙවෙයි.</div></div>
    <div id="mk"><div class="m">අනාවරණය</div><div class="t">තවත් කතාංග</div></div>
    <div id="src"><div class="h">මූලාශ්‍ර</div><div class="s">Van Tilburg EISP · Lipo &amp; Hunt · Davis et al. 2024 · Moreno-Mayar et al. 2024 Nature · UNESCO 1995 / 2023</div></div>
    <div id="fade"></div>
    ${C.html}`,
    js: `
    ${C.js}
    tl.fromTo("#q .a", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0.5);
    tl.fromTo("#q .b", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 1.1);
    tl.fromTo("#mk .m", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 2.2);
    tl.fromTo("#mk .t", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6 }, 2.5);
    tl.fromTo("#src", { opacity: 0 }, { opacity: 1, duration: 0.9 }, 3.2);
    tl.to("#fade", { opacity: 1, duration: 1.8, ease: "power1.in" }, ${dur - 2.2});`,
    audio: [
      sfx("impact-bass-2", 0.6, 0.2), sfx("whoosh-cinematic", 0.3, 0.16), sfx("riser", 0.9, 0.07),
    ],
  };
}
