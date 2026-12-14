// AW EP05 N05 — the back face. Two spirals draw themselves: the Metonic above (five turns, 235
// months, nineteen years), the Saros below (four turns, 223 months, eighteen years and eleven days)
// with its eclipse letters and hours. The Olympiad dial sits inside. The month names are Corinthian.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, sfx } from "./base.mjs";
import { backDial } from "./machine.mjs";

const BED = { veil: 0.6, side: "left", seed: 51 , dim: 0.47};
const MONTHS = ["PHOINIKAIOS", "KRATHEIOS", "LANOTROPIOS", "MACHANEUS", "DODEKATEUS", "EUKLEIOS"];

export default function N05({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [4, 8], dur, seed: 51 });
  const bed = imageBed("bed", "N05", dur, BED);
  const cp = caps(L, A, { dark: true });
  const bd = backDial("bd", { x: 820, y: 40, w: 900, h: 900, z: 24, color: P.bronze, sw: 2 });
  const [t0, t1, t2, t3, t4, t5, t6, t7] = A.map((a) => a.a0);
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${bd.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 60% 50%, #161d28 0%, #0a0d12 60%, #06080b 100%); }
    .stat { position: absolute; z-index: 36; opacity: 0; }
    .stat .n { font: 600 92px/1 "AW Oswald", "AW Sans", sans-serif; color: ${P.bone}; letter-spacing: -2px; }
    .stat .n span { font: 500 28px/1 "AW Sans", sans-serif; color: ${P.ash2}; margin-left: 10px; letter-spacing: 0; }
    .stat .c { font: 500 22px/1.35 "AW Sans", sans-serif; color: rgba(241,233,214,0.7); margin-top: 8px; white-space: nowrap; }
    .stat .k { font: 500 20px/1 "AW Sans", sans-serif; letter-spacing: 3px; color: ${P.verdigris}; margin-bottom: 6px; }
    #leg { position: absolute; left: 150px; top: 180px; z-index: 36; opacity: 0; }
    #leg .r { display: flex; align-items: center; gap: 14px; margin-top: 16px; font: 500 26px/1.3 "AW Sans", sans-serif; color: rgba(241,233,214,0.85); }
    #leg .g { font: 500 30px/1 "AW Plex Mono", "AW Sans", sans-serif; color: ${P.verdigris}; width: 34px; text-align: center; }
    #oly { position: absolute; left: 150px; top: 520px; z-index: 36; opacity: 0; }
    #oly .a { font: 500 21px/1 "AW Sans", sans-serif; letter-spacing: 3px; color: ${P.verdigris}; }
    #oly .b { font: 600 40px/1.2 "AW Sans", sans-serif; color: ${P.bone}; margin-top: 8px; }
    #oly .c { font: 500 24px/1.4 "AW Sans", sans-serif; color: rgba(241,233,214,0.7); margin-top: 6px; }
    #mon { position: absolute; left: 150px; top: 180px; z-index: 36; opacity: 0; }
    #mon .h { font: 500 21px/1 "AW Sans", sans-serif; letter-spacing: 3px; color: ${P.verdigris}; }
    #mon .m { font: 500 30px/1.6 "AW Plex Mono", "AW Sans", sans-serif; color: ${P.bone}; letter-spacing: 2px; margin-top: 10px; }
    #city { position: absolute; left: 0; right: 0; top: 390px; z-index: 40; text-align: center; opacity: 0; }
    #city .a { font: 500 24px/1 "AW Sans", sans-serif; letter-spacing: 4px; color: ${P.verdigris}; }
    #city .b { font: 700 84px/1.2 "AW Cormorant", "AW Serif", serif; color: ${P.bone}; margin-top: 16px; letter-spacing: 2px; }
    #city .b em { font-style: italic; color: ${P.bronze}; }
    #city .c { font: 500 28px/1.5 "AW Sans", sans-serif; color: rgba(241,233,214,0.7); margin-top: 12px; }`,
    html: `
    <div id="bg"></div>
    ${bed.html}
    ${bd.html}
    <div class="stat" id="s235" style="left:150px;top:180px"><div class="k">මෙටොනික් චක්‍රය</div><div class="n"><span id="n235">0</span><span>මාස</span></div><div class="c">අවුරුදු 19ක් · අපිරි පාර 5ක්</div></div>
    <div class="stat" id="s223" style="left:150px;top:520px"><div class="k">සැරොස් චක්‍රය</div><div class="n"><span id="n223">0</span><span>මාස</span></div><div class="c">අවුරුදු 18ක් · දවස් 11ක්</div></div>
    <div id="leg"><div class="r"><span class="g">S</span> හඳ ග්‍රහණය</div><div class="r"><span class="g">H</span> ඉර ග්‍රහණය</div><div class="r"><span class="g">h</span> පැය</div></div>
    <div id="oly"><div class="a">ඔලිම්පික් රෝදය</div><div class="b">අවුරුදු 4ක චක්‍රය</div><div class="c">OLY · NAA · PYT · HAL</div></div>
    <div id="mon"><div class="h">මාසවල නම් — කොරින්තියානු</div>${MONTHS.map((m) => `<div class="m">${m}</div>`).join("")}</div>
    <div id="city"><div class="a">කොරින්තියානු නගරයක් — ඒත් මොකක්ද?</div><div class="b"><em>RHODOS</em> &nbsp;·&nbsp; <em>SYRAKOUSAI</em></div><div class="c">රෝඩ්ස්? සිරකියුස්? තවම එකඟතාවක් නෑ.</div></div>
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${bd.js}
    tl.fromTo("#bd circle", { strokeDasharray: 3200, strokeDashoffset: 3200 }, { strokeDashoffset: 0, duration: 1.4, ease: "power1.inOut" }, ${r(t0)});
    tl.fromTo("#bd-metp", { strokeDasharray: 9000, strokeDashoffset: 9000 }, { strokeDashoffset: 0, duration: 2.4, ease: "power1.inOut" }, ${r(t1)});
    tl.fromTo("#bd-met line", { opacity: 0 }, { opacity: 1, duration: 0.2, stagger: 0.012 }, ${r(t1 + 0.8)});
    tl.fromTo("#s235", { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t1 + 0.4)});
    { const o = { v: 0 }; tl.to(o, { v: 235, duration: ${r(Math.max(1, t2 - t1 - 1))}, ease: "power1.inOut", onUpdate: () => { document.querySelector("#n235").textContent = Math.round(o.v); } }, ${r(t1 + 0.8)}); }
    tl.fromTo("#bd-sarp", { strokeDasharray: 7600, strokeDashoffset: 7600 }, { strokeDashoffset: 0, duration: 2.2, ease: "power1.inOut" }, ${r(t3)});
    tl.fromTo("#bd-sar line", { opacity: 0 }, { opacity: 1, duration: 0.2, stagger: 0.012 }, ${r(t3 + 0.6)});
    tl.fromTo("#s223", { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t3 + 0.3)});
    { const o = { v: 0 }; tl.to(o, { v: 223, duration: ${r(Math.max(1, t4 - t3 - 1))}, ease: "power1.inOut", onUpdate: () => { document.querySelector("#n223").textContent = Math.round(o.v); } }, ${r(t3 + 0.6)}); }
    tl.fromTo("#bd-sar text.gl", { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.05 }, ${r(t4 + 0.2)});
    tl.fromTo("#leg", { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t4 + 0.6)});
    tl.to("#leg", { opacity: 0, duration: 0.5 }, ${r(t5 - 0.2)});
    tl.fromTo("#oly", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 }, ${r(t5)});
    tl.to("#oly, #s235, #s223", { opacity: 0, duration: 0.5 }, ${r(t6 - 0.2)});
    tl.fromTo("#mon", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 }, ${r(t6)});
    tl.fromTo("#mon .m", { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.4, stagger: 0.3 }, ${r(t6 + 0.4)});
    tl.to("#mon", { opacity: 0, duration: 0.5 }, ${r(t7 - 0.1)});
    tl.to("#bd", { opacity: 0.22, duration: 1.0 }, ${r(t7)});
    tl.fromTo("#city", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }, ${r(t7 + 0.4)});
    tl.to("#city", { opacity: 0, duration: 0.8 }, ${r(dur - 0.9)});`,
    audio: [
      { id: "vo", src: "assets/vo/N05.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("whoosh-short", t0, 0.16), sfx("ratchet", t1, 0.16), sfx("chime", t1 + 2.4, 0.1),
      sfx("tick", t2 + 0.4, 0.14), sfx("tick", t2 + 0.9, 0.14), sfx("ratchet", t3, 0.16),
      sfx("chime", t4 + 0.4, 0.1), sfx("tick", t4 + 1.2, 0.12), sfx("pop", t5, 0.14),
      sfx("key-press", t6 + 0.4, 0.08), sfx("key-press", t6 + 0.7, 0.08), sfx("impact-bass-1", t7 + 0.4, 0.14),
    ],
  };
}
