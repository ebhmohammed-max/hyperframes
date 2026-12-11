// AW EP03 N07 — the machine: IBM 2018 (142 by hand, 1 by AI), then 2022's high-resolution survey
// and the 303. A terminal mockup: 47,410 boxes → 1,309 → 303.
import { r } from "./lib.mjs";
import { P, chrome, caps, card, scrim, glyph, draw, counter, stamp, typeText, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";

export default function N07({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [6, 8], dur, seed: 71 });
  const S = scrim("scrim", 0.74);
  const cp = caps(L, A, { dark: true });
  const cd = card("card", { n: "පරිච්ඡේදය 06", stamp: "A.I.", title: "යන්ත්‍රය බිමට බසිනවා", t: 0.35 });
  const HU = "M100,30 a14,14 0 1,0 0.1,0 M100,58 L100,120 M100,72 L62,100 M100,72 L138,100 M100,120 L70,176 M100,120 L130,176";
  const g = glyph("hu", HU, { color: P.bone, opacity: 0.22, x: 1230, y: 170, wpx: 560, hpx: 560, z: 12, w: 2.6 });
  return {
    css: `
    ${C.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 36% 44%, #1e1a15 0%, #0b0908 74%); }
    ${S.css}${g.css}${cd.css}
    #term { position: absolute; left: 118px; top: 186px; width: 1080px; height: 600px; z-index: 30; background: rgba(18,15,12,0.92); border: 1px solid rgba(246,238,218,0.16); box-shadow: 0 40px 90px rgba(0,0,0,0.6); opacity: 0; }
    #term .tb { height: 46px; border-bottom: 1px solid rgba(246,238,218,0.12); display: flex; align-items: center; gap: 8px; padding-left: 20px; }
    #term .tb i { width: 11px; height: 11px; border-radius: 50%; background: rgba(246,238,218,0.25); display: inline-block; }
    #term .tb span { font: 500 17px/1 "AW Plex Mono"; letter-spacing: 2px; color: rgba(246,238,218,0.5); margin-left: 14px; }
    #term .body { position: absolute; left: 34px; right: 34px; top: 78px; font: 400 30px/1.7 "AW Plex Mono"; color: #cbbfa8; white-space: pre; }
    #term .body b { color: ${P.terra}; font-weight: 500; }
    #term .body g { color: #9db39a; }
    #term .scan { position: absolute; left: 0; right: 0; top: 0; height: 3px; background: linear-gradient(90deg, rgba(111,179,173,0), #6fb3ad, rgba(111,179,173,0)); opacity: 0.9; }
    #cam { position: absolute; right: 118px; top: 186px; width: 560px; z-index: 30; opacity: 0; }
    #cam .fr { position: relative; height: 420px; background: url("assets/plates/aerial.jpg") center/cover; box-shadow: 0 30px 70px rgba(0,0,0,0.55); overflow: hidden; }
    #cam .fr:after { content: ""; position: absolute; inset: 0; box-shadow: inset 0 0 90px rgba(13,11,9,0.55); }
    #cam .bx { position: absolute; border: 2px solid #6fb3ad; box-shadow: 0 0 0 1px rgba(111,179,173,0.25); }
    #cam .bx i { position: absolute; left: -2px; top: -26px; font: 500 16px/1 "AW Plex Mono"; color: #6fb3ad; letter-spacing: 1px; background: rgba(13,11,9,0.7); padding: 3px 6px; }
    #cam .lb { font: 500 21px/1 "AW Plex Mono"; letter-spacing: 2px; color: rgba(246,238,218,0.6); margin-top: 16px; }
    #funnel { position: absolute; left: 118px; top: 210px; z-index: 32; opacity: 0; }
    #funnel .r { display: flex; align-items: baseline; gap: 26px; margin-bottom: 28px; }
    #funnel .n { font: 600 122px/0.9 "AW Cormorant"; color: ${P.bone}; min-width: 380px; }
    #funnel .n small { font: 500 26px/1 "AW Sans"; color: ${P.sand}; margin-left: 12px; }
    #funnel .d { font: 500 28px/1.35 "AW Sans"; color: rgba(246,238,218,0.8); }
    #funnel .r.arw .n { color: ${P.terra}; }
    #funnel .r.fin .n { color: #9db39a; }
    #big { position: absolute; left: 0; right: 0; top: 250px; z-index: 34; text-align: center; opacity: 0; }
    #big .a, #big .a span { font: 600 300px/1 "AW Cormorant"; color: ${P.bone}; text-shadow: 0 10px 60px rgba(0,0,0,0.6); }
    #big .b { font: 500 30px/1 "AW Plex Mono"; letter-spacing: 5px; color: ${P.terra}; margin-top: 10px; }
    ${cp.html}`,
    html: `
    <div id="bg"></div>
    ${S.html}
    ${g.html}
    <div id="term">
      <div class="tb"><i></i><i></i><i></i><span>NAZCA · IBM WATSON ML · SURVEY 2018–2022</span></div>
      <div class="body" id="tbody"></div>
      <div class="scan" id="scan"></div>
    </div>
    <div id="cam"><div class="fr" id="camfr"></div><div class="lb">HIGH-RESOLUTION AERIAL · 2.5 cm/px</div></div>
    <div id="funnel">
      <div class="r"><div class="n"><span id="f1">0</span><small>යෝජනා</small></div><div class="d">පද්ධතිය යෝජනා කළ ස්ථාන</div></div>
      <div class="r arw"><div class="n"><span id="f2">0</span><small>තෝරාගත්</small></div><div class="d">විද්‍යාඥයන් තෝරාගත් අපේක්ෂකයෝ</div></div>
      <div class="r fin"><div class="n"><span id="f3">0</span><small>තහවුරු වුණා</small></div><div class="d">බිම මත ස්ථීරසාරක් කළා</div></div>
    </div>
    <div id="big"><div class="a"><span id="b303">0</span></div><div class="b">අලුත් රූප · මාස හයක් ඇතුළත</div></div>
    ${cd.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${cp.js}
    ${cd.js}
    // terminal boot
    tl.fromTo("#term", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 1.2);
    { const b = document.querySelector("#tbody");
      const rows = [
        [1.9, "NAZCA PAMPA · FLIGHT 2018 · IBM JAPAN"],
        [3.4, "MODEL: DEEP LEARNING · 11 LAYERS"],
        [5.0, "FIGURES FOUND BY FIELD TEAM ......... <b>142</b>"],
        [7.6, "FIGURES FOUND BY MODEL ............... <g>1</g>"],
        [9.6, "→ HUMANOID · ~5 m · BESIDE A TRAIL"],
      ];
      rows.forEach(([t, s]) => { const d = document.createElement("div"); d.innerHTML = s; d.style.opacity = "0"; b.appendChild(d);
        tl.to(d, { opacity: 1, duration: 0.01 }, t); }); }
    tl.fromTo("#scan", { top: 46, opacity: 0.9 }, { top: 560, duration: 2.6, ease: "none" }, 1.6);
    tl.to("#scan", { opacity: 0, duration: 0.4 }, 4.2);
    ${g.js}
    ${draw("hu", 9.4, 1.4)}
    tl.fromTo("#cam", { opacity: 0, x: 26 }, { opacity: 1, x: 0, duration: 0.6 }, 24.8);
    { const fr = document.querySelector("#camfr");
      const boxes = [[30,40,180,130],[260,70,150,110],[120,210,200,150],[380,230,130,100],[60,320,150,90]];
      boxes.forEach(([x, y, w, h], i) => { const d = document.createElement("div"); d.className = "bx";
        d.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + w + "px;height:" + h + "px;opacity:0";
        d.innerHTML = "<i>GLYPH? " + (i + 1) + "</i>"; fr.appendChild(d);
        tl.to(d, { opacity: 1, duration: 0.25 }, 25.6 + i * 0.5); }); }
    tl.to("#cam", { opacity: 0, duration: 0.5 }, 32.6);
    tl.to("#term", { opacity: 0, duration: 0.5 }, 32.6);
    tl.fromTo("#big", { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" }, 33.4);
    ${counter("b303", 303, 33.6, 1.2)}
    tl.to("#big", { opacity: 0, duration: 0.5 }, 40.2);
    tl.fromTo("#funnel", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 40.6);
    ${counter("f1", 47410, 41.0, 1.4, "km")}
    ${counter("f2", 1309, 46.2, 1.2, "km")}
    ${counter("f3", 303, 49.4, 1.0)}
    tl.to("#funnel", { opacity: 0, duration: 0.5 }, 52.4);`,
    audio: [
      { id: "vo", src: "assets/vo/N07.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("impact-bass-1", 0.5, 0.2), sfx("key-press", 1.9, 0.12), sfx("key-press", 3.4, 0.12), sfx("key-press", 5.0, 0.12),
      sfx("pop", 7.6, 0.16), sfx("whoosh-short", 9.6, 0.18), sfx("whoosh", 24.8, 0.18),
      sfx("click-soft", 25.6, 0.12), sfx("click-soft", 26.6, 0.12), sfx("click-soft", 27.6, 0.12),
      sfx("whoosh-cinematic", 33.2, 0.2), sfx("impact-bass-2", 33.4, 0.3),
    ],
  };
}
