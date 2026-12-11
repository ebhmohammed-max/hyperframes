// AW EP03 N05 — the astronomy theory and its fall: 186 lines, 39 matches, half by chance;
// then Aveni and Urton count 62 ray-centres on the hilltops where the water runs down.
import { r } from "./lib.mjs";
import { P, chrome, caps, card, scrim, counter, glyph, draw, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";

export default function N05({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [4, 8], dur, seed: 51 });
  const S = scrim("scrim", 0.72);
  const cp = caps(L, A, { dark: true });
  const cd = card("card", { n: "පරිච්ඡේදය 04", stamp: "ක්‍රි.ව. 1990", title: "තාරකා විද්‍යාවේ අවසානය", t: 0.35 });
  const g1 = glyph("sp", GLYPH.spiral, { color: P.bone, opacity: 0.22, x: 1180, y: 120, wpx: 620, hpx: 620, z: 10, w: 2 });
  const g2 = glyph("cd", GLYPH.condor, { color: P.bone, opacity: 0.2, x: 1120, y: 240, wpx: 700, hpx: 700, z: 10, w: 2 });
  return {
    css: `
    ${C.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 62% 40%, #221a13 0%, #0b0908 74%); }
    ${S.css}${g1.css}${g2.css}${cd.css}
    #sun { position: absolute; left: 1032px; top: 108px; z-index: 26; opacity: 0; }
    #sun .o { width: 190px; height: 190px; border-radius: 50%; background: radial-gradient(circle at 38% 36%, #f2d9a6, #c9822f 58%, #7a3f16 100%); box-shadow: 0 0 120px 30px rgba(201,130,47,0.3); }
    #sun .h { font: 500 23px/1 "AW Sans"; letter-spacing: 1px; color: #e0895f; margin-top: 16px; text-align: center; }
    #grid { position: absolute; left: 118px; top: 196px; width: 840px; z-index: 28; opacity: 0; }
    #grid .rw { display: flex; align-items: baseline; gap: 26px; margin-bottom: 34px; }
    #grid .n { font: 600 116px/0.9 "AW Cormorant"; color: ${P.bone}; min-width: 300px; }
    #grid .n small { font: 500 26px/1 "AW Sans"; color: ${P.sand}; margin-left: 10px; }
    #grid .d { font: 500 29px/1.35 "AW Sans"; color: rgba(246,238,218,0.8); padding-bottom: 10px; }
    #grid .rw.dim .n { color: rgba(246,238,218,0.42); }
    #grid .rw.hit .n { color: ${P.terra}; }
    #bar186 { position: relative; height: 54px; margin-top: 8px; }
    #bar186 i { position: absolute; top: 0; width: 3px; height: 54px; background: rgba(246,238,218,0.14); }
    #bar186 i.hit { background: ${P.terra}; }
    #bar186 i.ch { background: ${P.sand}; opacity: 0.7; }
    #ray { position: absolute; left: 0; right: 0; top: 170px; z-index: 30; opacity: 0; }
    #ray .h { text-align: center; font: 600 150px/1 "AW Cormorant"; color: ${P.bone}; }
    #ray .h small { font: 500 34px/1 "AW Sans"; color: ${P.terra}; margin-left: 16px; }
    #ray .s { text-align: center; font: 500 30px/1.4 "AW Sans"; color: rgba(246,238,218,0.82); margin-top: 12px; }
    #hill { position: absolute; left: 300px; top: 500px; width: 1320px; height: 440px; z-index: 26; }
    #hill .ln { position: absolute; inset: 0; }
    #hill .c { position: absolute; width: 13px; height: 13px; margin: -6.5px 0 0 -6.5px; border-radius: 50%; background: ${P.sand}; box-shadow: 0 0 14px 3px rgba(205,184,148,0.55); }
    #hill .c:after { content: ""; position: absolute; left: 50%; top: 13px; width: 1.5px; height: 46px; background: linear-gradient(rgba(111,179,173,0), #6fb3ad); transform: translateX(-50%); }
    ${cp.html}`,
    html: `
    <div id="bg"></div>
    ${S.html}
    ${g1.html}${g2.html}
    <div id="sun"><div class="o"></div><div class="h">හිරු · 21 ජූනි</div></div>
    <div id="grid">
      <div class="rw"><div class="n"><span id="n186">0</span><small>රේඛා</small></div><div class="d">1968 · ජෙරල්ඩ් හෝකින්ස් පරිගණකයකින් පරීක්ෂා කළා</div></div>
      <div id="bar186"></div>
      <div class="rw hit"><div class="n"><span id="n39">0</span><small>ගැළපුණා</small></div><div class="d">හිරු සහ සඳුගේ ප්‍රධාන දිශාවන්ට</div></div>
    </div>
    <div id="ray"><div class="h"><span id="n62">0</span><small>කිරණ මධ්‍යස්ථාන</small></div><div class="s">කඳු මුදුන් වල · ජලය ඉහළ සිට පහළට ගලා බසින තැන්වල</div></div>
    <div id="hill"><svg class="ln" viewBox="0 0 1320 440" preserveAspectRatio="none">
      <path id="ridge" d="M0,420 L140,380 L260,330 L380,300 L500,268 L620,240 L760,214 L900,188 L1040,160 L1180,138 L1320,118" fill="none" stroke="rgba(246,238,218,0.5)" stroke-width="2"/>
    </svg></div>
    ${cd.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${cp.js}
    ${cd.js}
    // the 186 tick bar: 39 hit, 20 of those "by chance"
    { const bar = document.querySelector("#bar186"); let h = "";
      for (let i = 0; i < 186; i++) { const hit = i % 4.78 < 1; const ch = hit && i % 9.56 < 1; h += '<i style="left:' + (i * 4.5) + 'px"' + (ch ? ' class="ch"' : hit ? ' class="hit"' : '') + '></i>'; }
      bar.innerHTML = h; }
    ${counter("n186", 186, 7.0, 1.0)}
    tl.fromTo("#grid", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, 6.6);
    tl.fromTo("#bar186 i", { scaleY: 0 }, { scaleY: 1, duration: 0.3, stagger: 0.004 }, 7.4);
    ${counter("n39", 39, 15.0, 1.0)}
    tl.to("#bar186 i.hit", { backgroundColor: "#b4522b", duration: 0.5 }, 15.2);
    tl.fromTo("#sun", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6 }, 16.6);
    // half of them chance: dim the "ch" ticks and stamp the verdict
    tl.to("#bar186 i.ch", { opacity: 0.25, duration: 0.6 }, 19.4);
    tl.fromTo("#grid", { opacity: 1 }, { opacity: 0, y: -16, duration: 0.6 }, 22.6);
    tl.to("#sun", { opacity: 0, duration: 0.5 }, 22.6);
    ${g1.js}
    ${draw("sp", 23.6, 2.0)}
    tl.to("#sp", { opacity: 0.4, duration: 0.6 }, 25.8);
    tl.to("#sp", { opacity: 0.12, duration: 0.8 }, 32.2);
    ${counter("n62", 62, 34.4, 1.4)}
    tl.fromTo("#ray", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6 }, 33.4);
    tl.to("#ray", { opacity: 0, duration: 0.5 }, 40.4);
    tl.fromTo("#hill", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 40.6);
    tl.set("#ridge", { strokeDasharray: 1600, strokeDashoffset: 1600 }, 0);
    tl.to("#ridge", { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" }, 40.8);
    { const hill = document.querySelector("#hill"); const pts = [[180,372],[420,296],[700,228],[980,172],[1180,138]];
      const dots = pts.map(([x, y]) => { const d = document.createElement("div"); d.className = "c"; d.style.left = x + "px"; d.style.top = y + "px"; hill.appendChild(d); return d; });
      tl.fromTo(dots, { scale: 0 }, { scale: 1, duration: 0.35, ease: "back.out(2)", stagger: 0.16 }, 42.4); }
    ${g2.js}
    ${draw("cd", 44.2, 1.8)}
    tl.to("#hill", { opacity: 0.35, duration: 1.0 }, 45.6);`,
    audio: [
      { id: "vo", src: "assets/vo/N05.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("impact-bass-1", 0.5, 0.2), sfx("whoosh", 6.6, 0.18), sfx("click-soft", 7.4, 0.12),
      sfx("pop", 15.0, 0.16), sfx("whoosh-short", 16.6, 0.18), sfx("impact-bass-2", 23.4, 0.26),
      sfx("whoosh-cinematic", 33.4, 0.18), sfx("click-soft", 42.4, 0.12),
    ],
  };
}
