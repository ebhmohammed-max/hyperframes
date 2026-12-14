// AW EP05 — end card: the question the bronze asks, the series mark, the sources.
import { r } from "./lib.mjs";
import { P, chrome, sfx } from "./base.mjs";

export default function END({ dur = 14 }) {
  const C = chrome({ chapter: [8, 8], dark: true, dur, seed: 6 });
  return {
    css: `
    ${C.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 50% 40%, #1a2029 0%, #0b0e13 74%); }
    #q { position: absolute; left: 0; right: 0; top: 226px; z-index: 20; text-align: center; }
    #q .a { font: 700 92px/1.18 "AW Serif"; color: ${P.bone}; }
    #q .b { font: 500 34px/1.6 "AW Serif"; font-style: italic; color: rgba(241,233,214,0.7); margin-top: 20px; }
    #mk { position: absolute; left: 0; right: 0; top: 566px; z-index: 20; text-align: center; }
    #mk .m { font: 500 26px/1 "AW Sans"; letter-spacing: 7px; color: ${P.bronze}; }
    #mk .t { font: 700 56px/1.2 "AW Serif"; color: ${P.bone}; margin-top: 16px; }
    #src { position: absolute; left: 300px; right: 300px; bottom: 84px; z-index: 20; text-align: center; }
    #src .h { font: 500 18px/1 "AW Sans"; letter-spacing: 4px; color: rgba(241,233,214,0.42); }
    #src .s { font: 400 21px/1.7 "AW Sans"; color: rgba(241,233,214,0.6); margin-top: 12px; }
    #fade { position: absolute; inset: 0; z-index: 80; background: #000; opacity: 0; }`,
    html: `
    <div id="bg"></div>
    <div id="q"><div class="a">මේක වගේ තවත් මොනවද නැති වුණේ?</div><div class="b">ඒ ප්‍රශ්නයට උත්තර තියෙන්නේ මුහුදු පතුලේ — තවම හම්බවෙලා නැති දේවල් අතර.</div></div>
    <div id="mk"><div class="m">අනාවරණය</div><div class="t">තවත් කතාංග</div></div>
    <div id="src"><div class="h">මූලාශ්‍ර</div><div class="s">Freeth et al. 2006 Nature · Freeth et al. 2008 Nature · Freeth et al. 2021 Sci. Rep. · Woan &amp; Bayley 2024 · Carman &amp; Evans 2010 · Cicero, De re publica</div></div>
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
      sfx("impact-bass-2", 0.6, 0.18), sfx("whoosh-cinematic", 0.3, 0.14), sfx("riser", 0.9, 0.06),
    ],
  };
}
