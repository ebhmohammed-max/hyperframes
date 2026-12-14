// AW EP05 N04 — the front face. Two rings draw themselves: the zodiac inside (360 Greek-named
// degrees), the Egyptian year outside (365 days, turned by one day every four years). Then the
// crank: the date pointer, the sun, the moon with its little half-black ball turning.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, statement, sfx } from "./base.mjs";
import { frontDial, gear } from "./machine.mjs";

const BED = { veil: 0.62, side: "left", seed: 41 , dim: 0.47};

export default function N04({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [3, 8], dur, seed: 41 });
  const bed = imageBed("bed", "N04", dur, BED);
  const cp = caps(L, A, { dark: true });
  const fd = frontDial("fd", { x: 760, y: 40, w: 980, h: 980, z: 24, color: P.bronze, sw: 2.2 });
  const crank = gear("ck", { x: 1700, y: 470, w: 160, h: 160, z: 26, teeth: 24, tooth: 8, color: P.bronze2, sw: 2, op: 0 });
  const [t0, t1, t2, t3, t4, t5, t6, t7] = A.map((a) => a.a0);
  const st = statement("st", "අහස ගණන් කරන යන්ත්‍රයක් — කරකවන එකෙන්.", { t: t7 + 0.6, size: 62, y: 380 });
  const stat = (id, n, u, c, x, y) => `<div class="stat" id="${id}" style="left:${x}px;top:${y}px"><div class="n">${n}<span>${u}</span></div><div class="c">${c}</div></div>`;
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${fd.css}${crank.css}${st.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 58% 50%, #182130 0%, #0a0d12 60%, #06080b 100%); }
    .stat { position: absolute; z-index: 36; opacity: 0; }
    .stat .n { font: 600 92px/1 "AW Oswald", "AW Sans", sans-serif; color: ${P.bone}; letter-spacing: -2px; }
    .stat .n span { font: 500 28px/1 "AW Sans", sans-serif; color: ${P.ash2}; margin-left: 10px; letter-spacing: 0; }
    .stat .c { font: 500 22px/1.35 "AW Sans", sans-serif; color: rgba(241,233,214,0.7); margin-top: 8px; white-space: nowrap; }
    .stat .k { font: 500 20px/1 "AW Sans", sans-serif; letter-spacing: 3px; color: ${P.verdigris}; margin-bottom: 6px; }
    #ball { position: absolute; left: 150px; top: 300px; z-index: 34; opacity: 0; }
    #ball svg { width: 180px; height: 180px; overflow: visible; }
    #ball circle { fill: #0d1015; stroke: ${P.bronze}; stroke-width: 2; }
    #ball .w { fill: ${P.bone}; }
    #ball .k { font: 500 22px/1 "AW Sans", sans-serif; fill: ${P.verdigris}; letter-spacing: 2px; }
    #turn { position: absolute; left: 760px; top: 1000px; z-index: 36; opacity: 0; font: 500 26px/1.4 "AW Sans", sans-serif; color: ${P.verdigris}; }`,
    html: `
    <div id="bg"></div>
    ${bed.html}
    ${fd.html}
    ${crank.html}
    ${stat("s360", "360", "°", "රාශි චක්‍රය · අංශක", 150, 180)}
    ${stat("s365", "365", "දවස්", "ඊජිප්තු අවුරුද්ද · මාස 12 × 30 + 5", 150, 560)}
    <div id="ball"><svg viewBox="0 0 180 180"><circle cx="90" cy="90" r="56" /><g id="mb"><path class="w" d="M90,34 A56 56 0 0 1 90,146 Z" /><path d="M90,146 A56 56 0 0 1 90,34 Z" fill="#10141a" /></g><text class="k" x="90" y="178" text-anchor="middle">හඳෙයි කලාපය</text></svg></div>
    <div id="turn">අවුරුදු 4කට වරක් වළල්ල දවසකින් ඉදිරියට</div>
    ${st.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${fd.js}${crank.js}${st.js}
    tl.fromTo("#fd-ring circle", { strokeDasharray: 3000, strokeDashoffset: 3000 }, { strokeDashoffset: 0, duration: 1.6, ease: "power1.inOut", stagger: 0.15 }, ${r(t0)});
    tl.fromTo("#fd-zod line", { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.004 }, ${r(t1)});
    tl.fromTo("#fd-zod text", { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.25 }, ${r(t1 + 1.4)});
    tl.fromTo("#s360", { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t1 + 0.4)});
    tl.fromTo("#fd-eg line", { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.004 }, ${r(t2)});
    tl.fromTo("#fd-eg text", { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.25 }, ${r(t2 + 1.2)});
    tl.fromTo("#s365", { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t2 + 0.4)});
    tl.to("#fd-eg", { rotation: 0.986, duration: 1.6, ease: "power2.inOut" }, ${r(t3 + 1.2)});
    tl.fromTo("#turn", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 }, ${r(t3 + 0.6)});
    tl.to("#s360, #s365, #turn", { opacity: 0, duration: 0.5 }, ${r(t4 - 0.2)});
    tl.fromTo("#ck", { opacity: 0 }, { opacity: 1, duration: 0.5 }, ${r(t4)});
    tl.to("#ck-g", { rotation: 1440, duration: ${r(dur - t4 - 0.5)}, ease: "none" }, ${r(t4)});
    tl.fromTo("#fd-date", { opacity: 0 }, { opacity: 1, duration: 0.4 }, ${r(t4 + 0.4)});
    tl.fromTo("#fd-sun", { opacity: 0 }, { opacity: 1, duration: 0.4 }, ${r(t4 + 0.8)});
    tl.fromTo("#fd-moon", { opacity: 0 }, { opacity: 1, duration: 0.4 }, ${r(t4 + 2.2)});
    { const D = ${r(Math.max(2, t6 - t4 - 0.4))}; tl.to("#fd-date", { rotation: 360, duration: D, ease: "none" }, ${r(t4 + 0.4)});
      tl.to("#fd-sun", { rotation: 360, duration: D, ease: "none" }, ${r(t4 + 0.8)});
      tl.to("#fd-moon", { rotation: 360 * 12.4, duration: ${r(dur - t4 - 2.2)}, ease: "none" }, ${r(t4 + 2.2)});
      tl.to("#fd-mball", { rotation: 360 * 12.4, duration: ${r(dur - t4 - 2.2)}, ease: "none" }, ${r(t4 + 2.2)}); }
    tl.fromTo("#ball", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t5 + 0.2)});
    tl.to("#mb", { rotation: 540, duration: ${r(Math.max(2, t6 - t5 - 0.3))}, transformOrigin: "50% 50%", ease: "none" }, ${r(t5 + 0.2)});
    tl.to("#ball", { opacity: 0, duration: 0.5 }, ${r(t6 - 0.2)});
    tl.to("#fd-sun circle", { scale: 1.6, transformOrigin: "50% 50%", duration: 0.5, ease: "power2.out" }, ${r(t6 + 0.3)});
    tl.to("#fd-sun circle", { scale: 1, duration: 0.6 }, ${r(t6 + 1.4)});
    tl.to("#fd", { opacity: 0.25, duration: 1.0 }, ${r(t7)});
    tl.to("#ck", { opacity: 0, duration: 0.6 }, ${r(t7)});
    tl.to("#st", { opacity: 0, duration: 0.8 }, ${r(dur - 0.9)});`,
    audio: [
      { id: "vo", src: "assets/vo/N04.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("whoosh-short", t0, 0.16), sfx("ratchet", t1, 0.14), sfx("chime", t1 + 1.4, 0.08),
      sfx("ratchet", t2, 0.14), sfx("chime", t2 + 1.2, 0.08), sfx("creak", t3 + 1.2, 0.2),
      sfx("tick", t4 + 0.4, 0.18), sfx("ratchet", t4 + 0.8, 0.2), sfx("pop", t5 + 0.2, 0.14),
      sfx("chime", t6 + 0.3, 0.12), sfx("impact-bass-2", t7 + 0.6, 0.14),
    ],
  };
}
