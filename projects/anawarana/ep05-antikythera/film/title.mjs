// AW EP05 — title card. Bronze on abyss, two meshing wheels, the series mark.
import { r } from "./lib.mjs";
import { P, chrome, sfx } from "./base.mjs";
import { gear } from "./machine.mjs";
import { TITLE } from "../script/script.mjs";

export default function TITLE_CARD({ dur = 13 }) {
  const C = chrome({ chapter: [0, 8], dur, seed: 5 });
  const g1 = gear("tg", { x: 1150, y: 210, w: 520, h: 520, z: 20, teeth: 64, tooth: 12, rim: 16, hub: 22, color: P.bronze, sw: 2.2, op: 0.9, vb: 200 });
  const g2 = gear("tg2", { x: 1655, y: 545, w: 265, h: 265, z: 21, teeth: 32, tooth: 11, rim: 12, hub: 16, color: P.bronze2, sw: 1.8, op: 0.75, vb: 200 });
  return {
    css: `
    ${C.css}
    ${g1.css}${g2.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 68% 46%, #1b2129 0%, #0d1117 52%, #07090c 100%); }
    #tt { position: absolute; left: 150px; top: 286px; z-index: 30; width: 980px; }
    #tt .k { font: 500 25px/1 "AW Sans"; letter-spacing: 5px; color: rgba(209,164,90,0.66); }
    #tt .t { font: 700 92px/1.12 "AW Serif"; color: ${P.bone}; margin-top: 24px; letter-spacing: -1px; }
    #tt .s { font: 500 40px/1.4 "AW Serif"; font-style: italic; color: rgba(209,164,90,0.86); margin-top: 16px; }
    #tt .r { width: 0; height: 3px; background: ${P.verdigris}; margin-top: 30px; }
    #tt .m { font: 500 27px/1.5 "AW Sans"; letter-spacing: 0.4px; color: rgba(241,233,214,0.6); margin-top: 26px; }
    #tt .m b { color: ${P.bronze}; font-weight: 500; }
    #tg .glow, #tg2 .glow { filter: drop-shadow(0 0 18px rgba(209,164,90,0.35)); }`,
    html: `
    <div id="bg"></div>
    ${g1.html}${g2.html}
    <div id="tt"><div class="k">අනාවරණය · කතාංග 5</div><div class="t">ඇන්ටිකිතෙරා</div><div class="s">අහස ගණන් කළ යන්ත්‍රය</div><div class="r"></div><div class="m">${TITLE[1]} · ග්‍රීක ලෝකඩ් කැබලි <b>82</b>ක්</div></div>
    ${C.html}`,
    js: `
    ${C.js}
    ${g1.js}${g2.js}
    tl.fromTo("#bg", { opacity: 0 }, { opacity: 1, duration: 0.9 }, 0);
    tl.fromTo("#tg", { opacity: 0, scale: 0.92, transformOrigin: "50% 50%" }, { opacity: 0.9, scale: 1, duration: 1.4, ease: "power2.out" }, 0.3);
    tl.fromTo("#tg2", { opacity: 0, scale: 0.92, transformOrigin: "50% 50%" }, { opacity: 0.75, scale: 1, duration: 1.2, ease: "power2.out" }, 0.7);
    tl.to("#tg-g", { rotation: 74, duration: ${r(dur - 0.5)}, ease: "none" }, 0.4);
    tl.to("#tg2-g", { rotation: -148, duration: ${r(dur - 0.5)}, ease: "none" }, 0.4);
    tl.fromTo("#tt .k", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5 }, 0.5);
    tl.fromTo("#tt .t", { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0.8);
    tl.fromTo("#tt .s", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 1.2);
    tl.fromTo("#tt .r", { width: 0 }, { width: 560, duration: 0.9, ease: "power2.inOut" }, 1.5);
    tl.fromTo("#tt .m", { opacity: 0 }, { opacity: 1, duration: 0.7 }, 1.9);
    tl.to("#tt", { opacity: 0, y: -16, duration: 0.7, ease: "power2.in" }, ${dur - 1.1});
    tl.to("#tg, #tg2", { opacity: 0, duration: 0.7 }, ${dur - 1.0});`,
    audio: [
      sfx("impact-bass-1", 0.9, 0.2), sfx("whoosh-cinematic", 0.2, 0.16), sfx("ratchet", 0.5, 0.1),
      sfx("pop", 1.5, 0.14), sfx("riser", 1.2, 0.07), sfx("whoosh-short", dur - 1.0, 0.18),
    ],
  };
}
