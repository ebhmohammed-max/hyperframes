// AW EP03 N03 — how the lines were made: pebbles moved by hand, a cord and two stakes, one
// continuous line, and a desert that never rains.
import { r } from "./lib.mjs";
import { P, chrome, caps, card, plate, scrim, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";

export default function N03({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [2, 8], dur, seed: 31 });
  const S = scrim("scrim", 0.8);
  const cp = caps(L, A, { dark: true });
  const cd = card("card", { n: "පරිච්ඡේදය 02", stamp: "සෙන්ටිමීටර් 15", title: "ගල් අයින් කළ අය", t: 0.35 });
  const pl1 = plate("p1", "assets/plates/stones.jpg", { z: 4, kb: [1.02, 0, 0, 1.14, -10, -14] });
  const pl2 = plate("p2", "assets/plates/pebbles.jpg", { z: 4, kb: [1.16, 10, 6, 1.04, -6, -4] });
  return {
    css: `
    ${C.css}
    ${pl1.css}${pl2.css}
    #shade { position: absolute; inset: 0; z-index: 6; background: rgba(13,11,9,0.28); }${S.css}${cd.css}
    #meas { position: absolute; left: 600px; top: 270px; width: 660px; z-index: 32; opacity: 0; padding: 30px 34px 26px; background: rgba(13,11,9,0.74); }
    #meas .b { position: relative; height: 2px; background: rgba(246,238,218,0.85); }
    #meas .b:before, #meas .b:after { content: ""; position: absolute; top: -12px; width: 2px; height: 26px; background: rgba(246,238,218,0.85); }
    #meas .b:before { left: 0; } #meas .b:after { right: 0; }
    #meas .t { text-align: center; font: 500 28px/1 "AW Sans"; color: ${P.bone}; margin-top: 16px; }
    #sweep { position: absolute; left: 260px; top: 620px; z-index: 32; opacity: 0; padding: 26px 32px; background: rgba(13,11,9,0.74); }
    #sweep .ar { width: 0; height: 5px; background: #e0895f; box-shadow: 0 0 14px rgba(224,137,95,0.6); }
    #sweep .t { font: 500 28px/1 "AW Sans"; color: ${P.bone}; margin-top: 16px; }
    #sketch { position: absolute; left: 300px; top: 168px; width: 1320px; height: 560px; z-index: 34; opacity: 0;
      background: url("assets/plates/paper.jpg") center/cover; box-shadow: 0 40px 90px rgba(0,0,0,0.6); transform: rotate(-0.8deg); }
    #sketch:after { content: ""; position: absolute; inset: 0; box-shadow: inset 0 0 100px rgba(120,96,60,0.3); }
    #sketch .in { position: absolute; inset: 44px 54px; color: ${P.ink}; }
    #sketch .hd { font: 500 20px/1 "AW Plex Mono"; letter-spacing: 3px; color: ${P.ink3}; }
    #sketch .ti { font: 700 44px/1.2 "AW Serif"; margin-top: 10px; }
    #sketch .d { position: absolute; left: 54px; right: 54px; top: 132px; height: 320px; }
    #sketch .stk { position: absolute; width: 7px; height: 104px; background: ${P.ink}; border-radius: 3px; }
    #sketch .cbl { position: absolute; height: 3px; background: rgba(23,19,16,0.6); transform-origin: 0 50%; }
    #sketch .sm { position: absolute; font: 500 21px/1 "AW Sans"; color: ${P.ink2}; white-space: nowrap; }
    #sketch .fig { position: absolute; left: 0; top: 0; }
    #sketch .arw { position: absolute; font: 500 30px/1 "AW Serif"; color: ${P.terra2}; }
    #sketch .bign { position: absolute; right: 54px; top: 262px; text-align: right; }
    #sketch .bign .n { font: 600 96px/1 "AW Cormorant"; color: ${P.terra2}; }
    #sketch .bign .t { font: 500 24px/1.3 "AW Sans"; color: ${P.ink2}; margin-top: 6px; }
    #sketch .ft { position: absolute; left: 54px; right: 54px; bottom: 34px; font: 500 24px/1.4 "AW Sans"; color: ${P.ink2}; border-top: 1px solid rgba(23,19,16,0.18); padding-top: 16px; }
    #rain { position: absolute; right: 150px; top: 240px; z-index: 32; opacity: 0; text-align: right; }
    #rain .n { font: 600 150px/1 "AW Cormorant"; color: ${P.bone}; }
    #rain .n small { font: 500 40px/1 "AW Sans"; color: ${P.terra}; }
    #rain .l { font: 500 27px/1.5 "AW Sans"; color: rgba(246,238,218,0.8); margin-top: 8px; }
    ${cp.html}`,
    html: `
    ${pl1.html}${pl2.html}
    <div id="shade"></div>
    ${S.html}
    <div id="meas"><div class="b"></div><div class="t">පළල සෙන්ටිමීටර් 30</div></div>
    <div id="sweep"><div class="ar"></div><div class="t">ගල් අයින් කරලා පහළ මැටි පෙන්නලා</div></div>
    <div id="sketch"><div class="in">
      <div class="hd">FIELD METHOD · STAKE AND CORD</div>
      <div class="ti">ලී මුල් දෙකයි. දිග ලණුවකි. ඒ විතරයි.</div>
      <div class="d">
        <div class="stk" id="stk1" style="left: 60px; top: 90px"></div>
        <div class="stk" id="stk2" style="left: 700px; top: 90px"></div>
        <div class="cbl" id="cbl" style="left: 64px; top: 142px; width: 640px"></div>
        <div class="sm" style="left: 60px; top: 210px">ලී මුල්</div>
        <div class="sm" style="left: 640px; top: 210px">ලී මුල්</div>
        <div class="sm" style="left: 300px; top: 96px">දිග ලණු</div>
        <svg class="fig" id="fig1" width="168" height="168" viewBox="0 0 200 200" style="left: 742px; top: 40px"><path d="${GLYPH.hummingbird}" fill="none" stroke="${P.ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <div class="arw" style="left: 930px; top: 104px">→</div>
        <svg class="fig" id="fig2" width="216" height="216" viewBox="0 0 200 200" style="left: 986px; top: 14px"><path d="${GLYPH.hummingbird}" fill="none" stroke="${P.terra2}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      <div class="bign"><div class="n">× 10</div><div class="t">ප්‍රමාණය ලොකු කරලා</div></div>
      <div class="ft">චිත්‍ර ඇඳලා තියෙන්නේ එක දිගටම ගිය රේඛාවකින් · ONE CONTINUOUS LINE</div>
    </div></div>
    <div id="rain"><div class="n"><span id="rn">0</span><small>මිලිමීටර්</small></div><div class="l">වසරකට වර්ෂාව. ඒ නිසා මේ රේඛා අවුරුදු දෙදහසක් රැකිලා තියෙනවා.</div></div>
    ${cd.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${cp.js}
    ${cd.js}
    ${pl1.js}
    tl.set("#p2", { opacity: 0 }, 0);
    tl.fromTo("#meas", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5 }, 9.4);
    tl.fromTo("#meas .b", { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power2.inOut" }, 9.6);
    tl.fromTo("#sweep", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 11.6);
    tl.to("#sweep .ar", { width: 460, duration: 1.0, ease: "power2.inOut" }, 11.8);
    tl.to("#sweep", { opacity: 0, duration: 0.4 }, 14.4);
    tl.to("#meas", { opacity: 0, duration: 0.4 }, 14.4);
    // the pebble macro: a cleared band opens through the stones
    tl.set("#p2", { opacity: 1 }, 15.0);
    tl.to("#p1", { opacity: 0, duration: 0.6 }, 15.0);
    tl.fromTo("#p2 img", { scale: 1.22, x: 16, y: 8 }, { scale: 1.05, x: -4, y: -2, duration: 9.0, ease: "none" }, 15.0);
    // the stake-and-cord method, as a paper field sketch
    tl.fromTo("#sketch", { opacity: 0, y: 40, rotate: 2.4 }, { opacity: 1, y: 0, rotate: -0.8, duration: 0.8, ease: "power3.out" }, 26.4);
    tl.fromTo("#sketch .stk", { scaleY: 0 }, { scaleY: 1, duration: 0.4, stagger: 0.18, ease: "power2.out" }, 26.9);
    tl.fromTo("#sketch .cbl", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power2.inOut" }, 27.3);
    tl.fromTo("#sketch .sm", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.2 }, 27.9);
    tl.set(["#fig1 path", "#fig2 path"], { strokeDasharray: 2400, strokeDashoffset: 2400 }, 0);
    tl.to("#fig1 path", { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, 28.6);
    tl.fromTo("#sketch .arw", { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.4 }, 29.4);
    tl.to("#fig2 path", { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" }, 29.6);
    tl.fromTo("#sketch .bign", { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.6)" }, 30.6);
    tl.fromTo("#sketch .ft", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5 }, 31.4);
    tl.to("#sketch", { opacity: 0, y: -26, duration: 0.6, ease: "power2.in" }, 33.2);

    tl.fromTo("#rain", { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.6 }, 40.0);
    { const o = { v: 0 }; tl.to(o, { v: 3, duration: 1.0, ease: "power2.out", onUpdate: () => { document.querySelector("#rn").textContent = o.v.toFixed(0); } }, 40.4); }
    tl.to("#rain", { opacity: 0, duration: 0.6 }, 47.4);
`,
    audio: [
      { id: "vo", src: "assets/vo/N03.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("impact-bass-1", 0.5, 0.2), sfx("whoosh", 8.0, 0.2), sfx("click-soft", 9.6, 0.14),
      sfx("whoosh-short", 15.0, 0.24), sfx("pop", 26.8, 0.2), sfx("key-press", 27.4, 0.14),
      sfx("riser", 28.0, 0.12), sfx("whoosh-short", 30.4, 0.2), sfx("click-soft", 40.4, 0.14),
    ],
  };
}
