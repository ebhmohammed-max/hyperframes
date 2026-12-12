// AW EP04 N01 — the hook: the loneliest island in the world, 900 statues, no wheel, no metal, and a
// story the whole world has told for thirty years. Ends on the film's promise: two counts.
import { r } from "./lib.mjs";
import { P, chrome, caps, plate, scrim, glyph, draw, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";

// pacific.png is 1600x1361 (lon -130..-60, lat -50..5) drawn into 1920x1080 with object-fit: cover:
// scale 1.2, so image (x,y) lands at (1.2x, 1.2y - 276.6).
const MX = (x) => (x * 1.2).toFixed(1);
const MY = (y) => (y * 1.2 - 276.6).toFixed(1);
const PIN = [MX(472.0), MY(794.9)];   // 27.11 S 109.35 W
const CHI = [MX(1356.1), MY(951.5)];  // Santiago

export default function N01({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [0, 11], dur, seed: 11 });
  const S = scrim("scrim", 0.22);
  const cp = caps(L, A, { dark: true });
  const g = glyph("moai", GLYPH.moaiFront, { color: P.tuff, opacity: 0.92, x: 1148, y: 118, wpx: 420, hpx: 840, z: 22, w: 3 });
  return {
    css: `
    ${C.css}
    ${S.css}
    ${g.css}
    ${plate("bg", "assets/look/pacific.png", { z: 4, kb: [1, 0, 0, 1, 0, 0] }).css}
    #pin { position: absolute; left: ${PIN[0]}px; top: ${PIN[1]}px; z-index: 26; }
    #pin .d { position: absolute; left: -9px; top: -9px; width: 18px; height: 18px; border-radius: 50%; background: ${P.scoria};
      box-shadow: 0 0 0 7px rgba(200,68,46,0.20), 0 0 30px rgba(200,68,46,0.85); }
    #pin .r { position: absolute; left: -9px; top: -9px; width: 18px; height: 18px; border-radius: 50%;
      border: 2px solid ${P.scoria}; opacity: 0; }
    #plab { position: absolute; left: ${(Number(PIN[0]) + 26).toFixed(1)}px; top: ${(Number(PIN[1]) - 6).toFixed(1)}px; z-index: 27; opacity: 0; }
    #plab .a { font: 600 32px/1 "AW Sans"; color: ${P.tuff}; letter-spacing: 1px; white-space: nowrap; }
    #plab .b { font: 500 19px/1 "AW Sans"; letter-spacing: 3px; color: rgba(220,198,156,0.6); margin-top: 7px; white-space: nowrap; }
    #km { position: absolute; left: ${(Number(PIN[0]) + 26).toFixed(1)}px; top: ${(Number(PIN[1]) - 62).toFixed(1)}px; z-index: 27; opacity: 0;
      font: 500 25px/1 "AW Sans"; letter-spacing: 1px; color: rgba(244,236,220,0.8); white-space: nowrap; }
    #km b { color: ${P.tuff}; font-weight: 600; }
    #chi { position: absolute; left: ${CHI[0]}px; top: ${CHI[1]}px; z-index: 26; opacity: 0; }
    #chi .d { position: absolute; left: -4px; top: -4px; width: 8px; height: 8px; border-radius: 50%; background: rgba(220,198,156,0.85); }
    #chi .t { position: absolute; left: 16px; top: -14px; font: 500 24px/1 "AW Sans"; color: rgba(220,198,156,0.75); white-space: nowrap; }
    #n1 { position: absolute; left: 118px; top: 236px; z-index: 34; opacity: 0; }
    #n1 .a { font: 600 124px/1 "AW Sans"; color: ${P.tuff}; letter-spacing: -3px; }
    #n1 .b { font: 500 28px/1.4 "AW Sans"; color: rgba(244,236,220,0.78); margin-top: 12px; }
    #imp { position: absolute; left: 118px; top: 796px; z-index: 34; display: flex; gap: 18px; opacity: 0; }
    #imp .it { position: relative; padding: 14px 24px; border: 1px solid rgba(220,198,156,0.32); background: rgba(20,23,28,0.55);
      font: 500 27px/1 "AW Sans"; color: rgba(244,236,220,0.86); white-space: nowrap; }
    #imp .it i { position: absolute; left: 8px; right: 8px; top: 50%; height: 3px; background: ${P.scoria}; transform-origin: 0 50%; }
    #q { position: absolute; left: 0; right: 0; top: 396px; z-index: 45; text-align: center; opacity: 0; }
    #q .a { font: 700 132px/1.1 "AW Serif"; color: ${P.bone}; text-shadow: 0 8px 54px rgba(0,0,0,0.75); }
    #book { position: absolute; left: 118px; top: 244px; z-index: 34; padding: 28px 36px; background: rgba(20,23,28,0.86);
      border-left: 5px solid ${P.scoria}; opacity: 0; }
    #book .k { font: 500 22px/1 "AW Sans"; letter-spacing: 3px; color: rgba(220,198,156,0.6); }
    #book .t { font: 700 58px/1.1 "AW Serif"; color: ${P.bone}; margin-top: 12px; }
    #book .s { font: 500 25px/1.45 "AW Sans"; color: rgba(244,236,220,0.72); margin-top: 12px; }
    #two { position: absolute; left: 118px; top: 236px; width: 1100px; z-index: 40; opacity: 0; }
    #two .h { font: 500 26px/1 "AW Sans"; letter-spacing: 4px; color: rgba(220,198,156,0.65); }
    #two svg { position: absolute; left: 0; top: 56px; width: 1100px; height: 400px; overflow: visible; }
    #two .lg { position: absolute; left: 0; top: 486px; display: flex; gap: 76px; }
    #two .lg .it { display: flex; align-items: center; gap: 18px; font: 500 32px/1 "AW Sans"; color: rgba(244,236,220,0.9); }
    #two .lg .sw { width: 68px; height: 6px; }`,
    html: `
    ${plate("bg", "assets/look/pacific.png").html}
    ${S.html}
    <div id="pin"><div class="r" id="pinr"></div><div class="d"></div></div>
    <div id="plab"><div class="a">රප නුයි</div><div class="b">R A P A &nbsp; N U I</div></div>
    <div id="km">චිලී සිට <b>කිලෝමීටර් 3,500</b></div>
    <div id="chi"><div class="d"></div><div class="t">චිලී</div></div>
    <div id="n1"><div class="a" id="n900">0</div><div class="b">ගල් පිළිමෝ — එකම කන්දකින් කැපූ</div></div>
    <div id="imp">
      <div class="it">රෝදයක් නෑ<i id="sx1"></i></div>
      <div class="it">ලෝහ නෑ<i id="sx2"></i></div>
      <div class="it">අශ්වයෙක් නෑ<i id="sx3"></i></div>
    </div>
    <div id="q"><div class="a">මොකද වුණේ?</div></div>
    <div id="book"><div class="k">2005</div><div class="t">Collapse</div><div class="s">ජෙරඩ් ඩයමන්ඩ්ගේ පොත — ලෝකයට කියැවුණු කතාව</div></div>
    <div id="two">
      <div class="h">ගණන් දෙකක්</div>
      <svg viewBox="0 0 1100 400">
        <path id="tw-red" d="M20,326 C170,306 290,238 410,170 C530,102 650,54 770,46 C870,40 960,54 1060,90" fill="none" stroke="${P.scoria}" stroke-width="7" stroke-linecap="round"/>
        <path id="tw-sea" d="M20,326 C170,312 290,272 410,222 C530,172 650,126 770,110 C870,96 960,106 1060,136" fill="none" stroke="${P.sea}" stroke-width="7" stroke-linecap="round"/>
      </svg>
      <div class="lg">
        <div class="it"><span class="sw" style="background:${P.scoria}"></span>කියන ලද කතාව</div>
        <div class="it"><span class="sw" style="background:${P.sea}"></span>මනින ලද ඉලක්කම්</div>
      </div>
    </div>
    ${g.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${plate("bg", "assets/look/pacific.png", { z: 4, kb: [1, 0, 0, 1, 0, 0] }).js}
    ${cp.js}
    ${g.js}
    tl.fromTo("#bg", { opacity: 0 }, { opacity: 1, duration: 1.4 }, 0);
    tl.fromTo("#pin .d", { scale: 0 }, { scale: 1, duration: 0.6, ease: "back.out(2.6)" }, 2.0);
    tl.fromTo("#pinr", { scale: 0.4, opacity: 0.9 }, { scale: 3.2, opacity: 0, duration: 2.0, ease: "power1.out" }, 2.1);
    tl.fromTo("#pinr", { scale: 0.4, opacity: 0.9 }, { scale: 3.2, opacity: 0, duration: 2.0, ease: "power1.out", immediateRender: false }, 4.4);
    tl.fromTo("#plab", { opacity: 0, x: 12 }, { opacity: 1, x: 0, duration: 0.6 }, 2.4);
    tl.fromTo("#km", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6 }, 3.6);
    tl.fromTo("#chi", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 4.4);
    // 900 statues
    tl.fromTo("#n1", { opacity: 0, x: -22 }, { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }, ${r(A[1].a0 + 1.1)});
    { const o = { v: 0 }; tl.to(o, { v: 900, duration: 1.9, ease: "power2.out", onUpdate: () => { document.querySelector("#n900").textContent = Math.round(o.v).toLocaleString("en-US"); } }, ${r(A[1].a0 + 1.2)}); }
    tl.to("#bg, #pin, #plab, #km, #chi", { opacity: 0.3, duration: 1.0 }, ${r(A[2].a0 - 0.2)});
    ${draw("moai", A[2].a0, 2.8)}
    tl.to("#n1", { opacity: 0.3, duration: 0.7 }, ${r(A[3].a0)});
    tl.fromTo("#imp", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, ${r(A[3].a0)});
    tl.fromTo("#imp .it", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.34 }, ${r(A[3].a0 + 0.15)});
    tl.fromTo("#sx1", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.in" }, ${r(A[3].a0 + 0.55)});
    tl.fromTo("#sx2", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.in" }, ${r(A[3].a0 + 0.92)});
    tl.fromTo("#sx3", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.in" }, ${r(A[3].a0 + 1.29)});
    // the question
    tl.fromTo("#q", { opacity: 0 }, { opacity: 1, duration: 0.7 }, ${r(A[4].a0 - 0.2)});
    tl.fromTo("#q .a", { scale: 0.94, y: 18 }, { scale: 1, y: 0, duration: 0.9, ease: "power3.out" }, ${r(A[4].a0 - 0.2)});
    tl.to("#q", { opacity: 0, duration: 0.5 }, ${r(A[5].a0 - 0.25)});
    tl.to("#imp", { opacity: 0, y: -14, duration: 0.5 }, ${r(A[5].a0 - 0.3)});
    tl.to("#n1", { opacity: 0, duration: 0.5 }, ${r(A[5].a0 - 0.3)});
    // the book
    tl.fromTo("#book", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, ${r(A[6].a0)});
    tl.to("#book", { opacity: 0, y: -18, duration: 0.5 }, ${r(A[7].a0 - 0.2)});
    tl.to("#moai", { opacity: 0.2, duration: 1.2 }, ${r(A[7].a0)});
    tl.to("#bg, #pin, #plab, #km, #chi", { opacity: 0.16, duration: 1.2 }, ${r(A[7].a0)});
    // the promise: two counts
    tl.fromTo("#two", { opacity: 0 }, { opacity: 1, duration: 0.6 }, ${r(A[8].a0)});
    tl.fromTo("#two .h", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, ${r(A[8].a0)});
    { const p1 = document.querySelector("#tw-red"), p2 = document.querySelector("#tw-sea");
      const l1 = p1.getTotalLength(), l2 = p2.getTotalLength();
      tl.set(p1, { strokeDasharray: l1, strokeDashoffset: l1 }, 0);
      tl.set(p2, { strokeDasharray: l2, strokeDashoffset: l2 }, 0);
      tl.to(p1, { strokeDashoffset: 0, duration: 1.6, ease: "power1.inOut" }, ${r(A[8].a0 + 0.35)});
      tl.to(p2, { strokeDashoffset: 0, duration: 1.6, ease: "power1.inOut" }, ${r(A[8].a0 + 1.0)}); }
    tl.fromTo("#two .lg .it", { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.45 }, ${r(A[8].a0 + 1.8)});
    tl.to("#two", { opacity: 0, y: -16, duration: 0.8 }, ${r(dur - 1.3)});`,
    audio: [
      { id: "vo", src: "assets/vo/N01.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("whoosh-cinematic", 0.4, 0.2), sfx("impact-bass-2", 2.0, 0.18), sfx("pop", 2.1, 0.14),
      sfx("whoosh-short", A[1].a0 + 1.1, 0.18), sfx("impact-bass-1", A[2].a0, 0.16),
      sfx("click-soft", A[3].a0 + 0.55, 0.16), sfx("click-soft", A[3].a0 + 0.92, 0.16), sfx("click-soft", A[3].a0 + 1.29, 0.16),
      sfx("impact-bass-2", A[4].a0, 0.2), sfx("whoosh-short", A[6].a0, 0.16),
      sfx("riser", A[8].a0 - 0.7, 0.09), sfx("pop", A[8].a0 + 0.35, 0.16), sfx("pop", A[8].a0 + 1.0, 0.16),
    ],
  };
}
