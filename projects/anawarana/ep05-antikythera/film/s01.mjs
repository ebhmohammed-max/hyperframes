// AW EP05 N01 — the hook. Deep water: a corroded wheel turns slowly on the right while the left
// fills with the three facts of the discovery — the depth, the two years, the date a gear was seen.
// Then the wheel dims: the film's question is not how it was made but why it was lost.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, statement, sfx } from "./base.mjs";
import { gear, starField } from "./machine.mjs";

const BED = { veil: 0.62, side: "left", seed: 11 , dim: 0.3};

export default function N01({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [0, 8], dur, seed: 11 });
  const bed = imageBed("bed", "N01", dur, BED);
  const cp = caps(L, A, { dark: true });
  const snow = starField("snow", { z: 4, seed: 5, n: 120, color: "#cfd6e2", op: 0.35, figs: false });
  const g = gear("b1", { x: 1130, y: 150, w: 820, h: 820, z: 22, teeth: 223, tooth: 4.5, spokes: 4, rim: 12, hub: 14, color: P.bronze, sw: 1.6, op: 0.92 });
  const g2 = gear("b2", { x: 1010, y: 690, w: 220, h: 220, z: 22, teeth: 40, tooth: 7, color: P.bronze2, sw: 1.8, op: 0.8 });
  const g3 = gear("b3", { x: 1900, y: 60, w: 300, h: 300, z: 22, teeth: 60, tooth: 6, color: P.bronze2, sw: 1.6, op: 0.55 });
  const t0 = A[0].a0, t1 = A[1].a0, t2 = A[2].a0, t3 = A[3].a0, t4 = A[4].a0;
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${snow.css}${g.css}${g2.css}${g3.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 70% 50%, #16202b 0%, #0a0d12 60%, #06080b 100%); }
    #depth { position: absolute; left: 150px; top: 230px; z-index: 34; width: 520px; }
    #depth .k { font: 500 22px/1 "AW Plex Mono", "AW Sans", sans-serif; letter-spacing: 4px; color: rgba(209,164,90,0.7); }
    #depth .n { font: 600 150px/1 "AW Oswald", "AW Sans", sans-serif; color: ${P.bone}; letter-spacing: -2px; margin-top: 10px; }
    #depth .n span { font: 500 40px/1 "AW Sans", sans-serif; color: ${P.ash2}; margin-left: 14px; letter-spacing: 0; }
    #depth .bar { position: absolute; left: -26px; top: 8px; width: 6px; height: 200px; background: rgba(209,164,90,0.18); }
    #depth .bar i { position: absolute; left: 0; top: 0; width: 100%; height: 100%; background: ${P.bronze}; transform-origin: 50% 0; }
    #dates { position: absolute; left: 150px; top: 540px; z-index: 34; width: 560px; opacity: 0; }
    #dates .row { position: relative; margin-top: 26px; padding-left: 30px; }
    #dates .row:before { content: ""; position: absolute; left: 0; top: 14px; width: 12px; height: 12px; border: 2px solid ${P.bronze}; border-radius: 50%; }
    #dates .y { font: 500 34px/1 "AW Oswald", "AW Sans", sans-serif; color: ${P.bronze}; letter-spacing: 2px; }
    #dates .t { font: 500 27px/1.4 "AW Sans", sans-serif; color: rgba(241,233,214,0.8); margin-top: 6px; }
    #dates .ln { position: absolute; left: 5px; top: 58px; width: 2px; height: 0; background: rgba(209,164,90,0.5); }
    #name { position: absolute; left: 1090px; top: 1000px; z-index: 36; opacity: 0; }
    #name .a { font: 500 24px/1 "AW Sans", sans-serif; letter-spacing: 2px; color: ${P.copper}; }
    #name .b { font: 700 52px/1.2 "AW Serif", "Noto Serif Sinhala", serif; color: ${P.bone}; margin-top: 10px; }
    #q { position: absolute; left: 0; right: 0; top: 440px; z-index: 40; text-align: center; opacity: 0; }
    #q .a { font: 700 76px/1.2 "AW Serif", "Noto Serif Sinhala", serif; color: ${P.bone}; }
    #q .b { font: 500 30px/1.5 "AW Sans", sans-serif; color: rgba(241,233,214,0.7); margin-top: 16px; }`,
    html: `
    <div id="bg"></div>
    ${bed.html}
    ${snow.html}
    ${g.html}${g2.html}${g3.html}
    <div id="depth">
      <div class="bar"><i id="dbar"></i></div>
      <div class="k">මුහුදු පතුල</div>
      <div class="n"><span id="dn">0</span><span>මීටර්</span></div>
    </div>
    <div id="dates">
      <div class="ln" id="dln"></div>
      <div class="row" id="d1901"><div class="y">1901</div><div class="t">ලෝකඩ් කැබලිය ගොඩට ගත්තා</div></div>
      <div class="row" id="d1902"><div class="y">1902 · 05 · 17</div><div class="t">ඇතුළේ දත් රෝදයක් දැක්කා</div></div>
    </div>
    <div id="name"><div class="a">මාධ්‍ය එයට දුන් නම</div><div class="b">ලෝකේ පැරණිම පරිගණකය</div></div>
    <div id="q"><div class="a">මේක නැති වුණේ ඇයි?</div><div class="b">මේ චිත්‍රපටේ ප්‍රශ්නය මේකයි</div></div>
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${g.js}${g2.js}${g3.js}
    tl.to("#b1-g", { rotation: 300, duration: ${r(dur)}, ease: "none" }, 0);
    tl.to("#b2-g", { rotation: -900, duration: ${r(dur)}, ease: "none" }, 0);
    tl.to("#b3-g", { rotation: 420, duration: ${r(dur)}, ease: "none" }, 0);
    tl.fromTo("#snow", { y: 0 }, { y: 90, duration: ${r(dur)}, ease: "none" }, 0);
    tl.fromTo("#b1", { opacity: 0, scale: 0.9, transformOrigin: "50% 50%" }, { opacity: 0.92, scale: 1, duration: 1.6, ease: "power2.out" }, 0.2);
    tl.fromTo("#depth .k", { opacity: 0 }, { opacity: 1, duration: 0.6 }, ${r(t0)});
    { const o = { v: 0 }; tl.to(o, { v: 45, duration: 6.5, ease: "power1.inOut", onUpdate: () => { document.querySelector("#dn").textContent = Math.round(o.v); } }, ${r(t0 + 0.3)}); }
    tl.fromTo("#dbar", { scaleY: 0 }, { scaleY: 1, duration: 6.5, ease: "power1.inOut" }, ${r(t0 + 0.3)});
    tl.fromTo("#dates", { opacity: 0 }, { opacity: 1, duration: 0.6 }, ${r(t1 - 0.2)});
    tl.fromTo("#d1901", { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, ${r(t1)});
    tl.fromTo("#dln", { height: 0 }, { height: 92, duration: ${r(Math.max(0.6, t2 - t1 - 0.4))}, ease: "power1.inOut" }, ${r(t1 + 0.6)});
    tl.fromTo("#d1902", { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, ${r(t2)});
    tl.to("#b1", { opacity: 1, duration: 0.8 }, ${r(t2 + 0.8)});
    tl.fromTo("#name", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, ${r(t3)});
    tl.to("#name", { opacity: 0, duration: 0.5 }, ${r(t4 - 0.1)});
    tl.to("#depth, #dates", { opacity: 0, duration: 0.8 }, ${r(t4 - 0.1)});
    tl.to("#b1, #b2, #b3", { opacity: 0.22, duration: 1.4, ease: "power2.inOut" }, ${r(t4 + 0.2)});
    tl.fromTo("#q", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.0, ease: "power2.out" }, ${r(t4 + 0.9)});
    tl.to("#q", { opacity: 0, duration: 0.8 }, ${r(dur - 1.0)});`,
    audio: [
      { id: "vo", src: "assets/vo/N01.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("whoosh-cinematic", 0.1, 0.14), sfx("riser", t0 + 0.2, 0.08),
      sfx("click-soft", t1, 0.14), sfx("click-soft", t2, 0.16), sfx("impact-bass-1", t2 + 0.8, 0.14),
      sfx("pop", t3, 0.14), sfx("impact-bass-2", t4 + 0.9, 0.16),
    ],
  };
}
