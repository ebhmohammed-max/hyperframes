// AW EP03 N06 — water: the driest place, Reinhard's 1985 question, and the evidence from the
// desert floor — shells, pots, llama bones at the trapezoids. Then the walk.
import { r } from "./lib.mjs";
import { P, chrome, caps, card, scrim, plate, glyph, draw, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";

export default function N06({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [5, 8], dur, seed: 61 });
  const S = scrim("scrim", 0.78);
  const cp = caps(L, A, { dark: true });
  const cd = card("card", { n: "පරිච්ඡේදය 05", stamp: "ජලය", title: "ජලය ඉල්ලන මිනිසුන්", t: 0.35 });
  const pl = plate("p1", "assets/plates/hills.jpg", { z: 4, kb: [1.06, 0, 0, 1.16, -6, -14] });
  const g = glyph("tr", GLYPH.trapezoid, { color: P.bone, opacity: 0.26, x: 1100, y: 150, wpx: 640, hpx: 640, z: 12, w: 2.4 });
  return {
    css: `
    ${C.css}
    #shade { position: absolute; inset: 0; z-index: 6; background: linear-gradient(100deg, rgba(13,11,9,0.72) 0%, rgba(13,11,9,0.28) 46%, rgba(13,11,9,0.1) 100%); }
    ${pl.css}${S.css}${g.css}${cd.css}
    #dry { position: absolute; left: 118px; top: 170px; z-index: 30; opacity: 0; }
    #dry .h { color: ${P.bone}; display: flex; align-items: baseline; gap: 24px; }
    #dry .h .u { font: 500 62px/1 "AW Sans"; color: ${P.terra}; }
    #dry .h .big { font: 600 190px/0.95 "AW Cormorant"; line-height: 0.9; }
    #dry .k { font: 500 34px/1.3 "AW Sans"; color: rgba(246,238,218,0.9); margin-top: 6px; }
    #dry .s { font: 500 32px/1.4 "AW Sans"; color: rgba(246,238,218,0.8); margin-top: 10px; max-width: 980px; }
    #q { position: absolute; left: 118px; top: 210px; z-index: 32; opacity: 0; max-width: 1100px; }
    #q .a { font: 600 62px/1.3 "AW Serif"; color: ${P.bone}; }
    #q .a em { color: ${P.terra}; font-style: normal; }
    #q .b { font: 500 25px/1 "AW Plex Mono"; letter-spacing: 3px; color: rgba(246,238,218,0.6); margin-top: 22px; }
    #ev { position: absolute; left: 118px; top: 230px; z-index: 32; display: flex; gap: 34px; opacity: 0; }
    #ev .it { width: 360px; padding: 26px 26px 22px; background: rgba(240,230,210,0.94); color: ${P.ink}; box-shadow: 0 20px 50px rgba(0,0,0,0.45); transform: rotate(-1.2deg); }
    #ev .it:nth-child(2) { transform: rotate(0.8deg); }
    #ev .it:nth-child(3) { transform: rotate(-0.5deg); }
    #ev .it .k { font: 500 18px/1 "AW Plex Mono"; letter-spacing: 3px; color: ${P.ink3}; }
    #ev .it .t { font: 600 34px/1.25 "AW Serif"; margin-top: 12px; }
    #ev .it .d { font: 400 23px/1.5 "AW Sans"; color: ${P.ink2}; margin-top: 8px; }
    #walk { position: absolute; left: 0; right: 0; top: 190px; z-index: 34; text-align: center; opacity: 0; }
    #walk .a { font: 600 96px/1.2 "AW Serif"; color: ${P.bone}; text-shadow: 0 6px 40px rgba(0,0,0,0.7); }
    #walk .a em { color: ${P.terra}; font-style: normal; }
    #walk .b { font: 500 28px/1.4 "AW Sans"; color: rgba(246,238,218,0.85); margin-top: 18px; }
    ${cp.html}`,
    html: `
    ${pl.html}
    <div id="shade"></div>
    ${S.html}
    ${g.html}
    <div id="dry"><div class="h"><span class="big">3</span><span class="u">මිලිමීටර්</span></div><div class="k">වසරකට වර්ෂාව · ලෝකයේ වියළිම තැන් වලින් එකක්</div><div class="s">මිනිසුන්ට ජීවයි කියන්නේ ජලයයි.</div></div>
    <div id="q"><div class="a">මේ රේඛා යන්නේ <em>ජලයට</em> අදාළ දේවතාවියන් වන්දනා කළ හැකි තැන් වලට.</div><div class="b">JOHAN REINHARD · 1985</div></div>
    <div id="ev">
      <div class="it"><div class="k">EVIDENCE · 01</div><div class="t">සාගර කටු</div><div class="d">විශාල සමචතුරස්‍ර අවට කැණීම් වලින්</div></div>
      <div class="it"><div class="k">EVIDENCE · 02</div><div class="t">චාරිතික මැටි බඳුන්</div><div class="d">පූජනීය භාණ්ඩ · රේඛා අසල</div></div>
      <div class="it"><div class="k">EVIDENCE · 03</div><div class="t">ලාමා උණ්ඩ</div><div class="d">පූජා භාණ්ඩ ලෙස</div></div>
    </div>
    <div id="walk"><div class="a">ඒ අය මේ රේඛා <em>මත</em> ඇවිද්දා.</div><div class="b">ඇවිදිමින් ඉල්ලා සිටියේ ජලයයි.</div></div>
    ${cd.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${cp.js}
    ${cd.js}
    ${pl.js}
    tl.fromTo("#dry", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 2.2);
    tl.to("#dry", { opacity: 0, y: -14, duration: 0.5 }, 6.2);
    tl.fromTo("#q", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6 }, 16.2);
    tl.to("#q", { opacity: 0, y: -12, duration: 0.5 }, 24.2);
    tl.fromTo("#ev", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 24.8);
    tl.fromTo("#ev .it", { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.9, ease: "power3.out" }, 25.2);
    tl.to("#ev", { opacity: 0, y: -12, duration: 0.5 }, 34.2);
    tl.fromTo("#walk", { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" }, 35.2);
    tl.to("#walk", { opacity: 0, duration: 0.6 }, 39.2);
    ${g.js}
    ${draw("tr", 39.8, 2.2)}
    tl.to("#tr", { opacity: 0.14, duration: 1.0 }, 45.4);`,
    audio: [
      { id: "vo", src: "assets/vo/N06.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("impact-bass-1", 0.5, 0.2), sfx("whoosh", 2.2, 0.16), sfx("whoosh-short", 16.2, 0.18),
      sfx("pop", 25.2, 0.18), sfx("pop", 26.1, 0.18), sfx("pop", 27.0, 0.18), sfx("impact-bass-2", 35.2, 0.26),
      sfx("riser", 39.6, 0.1),
    ],
  };
}
