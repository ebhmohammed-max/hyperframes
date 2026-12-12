// AW EP04 N02 — the story, told properly first, as a line drawn on the dark: up for eight hundred
// years, then down. No axes yet — the numbers arrive in the next chapter. Palms, a canoe, two dates.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, glyph, draw, stamp, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";

const BED = { side: "left", veil: 0.55, seed: 23 };

export default function N02({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [1, 11], dur, seed: 23 });
  const bed = imageBed("bed", "N02", dur, BED);
  const cp = caps(L, A, { dark: true });
  const g = glyph("moai", GLYPH.moaiFront, { color: P.tuff, opacity: 0.14, x: 1240, y: 120, wpx: 620, hpx: 760, z: 18, w: 3 });
  const palms = [0, 1, 2].map((i) => glyph(`pl${i}`, GLYPH.palm, { color: P.tuff, opacity: 0.8, x: 186 + i * 104, y: 742 + (i % 2) * 16, wpx: 108, hpx: 168, z: 24, w: 5 }));
  const boat = glyph("bg2", GLYPH.canoe, { color: P.tuff, x: 690, y: 782, wpx: 250, hpx: 100, z: 26, w: 4 });
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${g.css}${palms.map((p) => p.css).join("")}${boat.css}
    #cv { position: absolute; inset: 0; z-index: 20; }
    #cv svg { position: absolute; inset: 0; width: 1920px; height: 1080px; }
    #cv .p { fill: none; stroke: ${P.scoria}; stroke-width: 9; stroke-linecap: round; filter: drop-shadow(0 0 16px ${P.scoria}66); }
    #ttl { position: absolute; left: 118px; top: 150px; z-index: 34; }
    #ttl .k { font: 500 24px/1 "AW Plex Mono"; letter-spacing: 3px; color: rgba(220,198,156,0.55); }
    #ttl .t { font: 700 66px/1.1 "AW Serif"; color: ${P.bone}; margin-top: 14px; }
    #ttl .s { font: 500 27px/1.5 "AW Sans"; color: rgba(244,236,220,0.66); margin-top: 12px; }
    #boat-w { position: absolute; left: 690px; top: 782px; z-index: 26; opacity: 0; }
    #boat-w .x { position: absolute; left: -14px; right: -14px; top: 50%; height: 4px; background: ${P.scoria}; transform-origin: 0 50%; }
    #end { position: absolute; left: 0; right: 0; top: 846px; z-index: 34; text-align: center; opacity: 0; }
    #end .a { font: 600 40px/1.3 "AW Sans"; color: rgba(244,236,220,0.86); }
    #end .a b { color: ${P.scoria}; font-weight: 600; }`,
    html: `
    ${bed.html}
    ${g.html}
    <div id="cv"><svg viewBox="0 0 1920 1080">
      <path class="p" id="cvp" d="M250,706 C470,700 610,612 750,478 C890,344 1030,296 1170,296 C1320,296 1430,424 1512,600 C1556,684 1600,706 1668,706"/>
    </svg></div>
    ${palms.map((p) => p.html).join("")}
    <div id="boat-w">${boat.html}<div class="x" id="bx"></div></div>
    <div id="ttl">
      <div class="k">කතාව</div>
      <div class="t">අවුරුදු තිස් ගණනක් පැවත එන කතාව</div>
      <div class="s">මුලින්ම ඒක අහමු — ඒක කියන ලද කතාව.</div>
    </div>
    <div id="end"><div class="a">ඉතුරු වුණේ <b>තුන්දහසක්</b> විතරයි</div></div>
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${g.js}
    ${palms.map((p) => p.js).join("")}
    tl.fromTo("#ttl .k", { opacity: 0 }, { opacity: 1, duration: 0.5 }, ${r(A[0].a0)});
    tl.fromTo("#ttl .t", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, ${r(A[0].a0 + 0.1)});
    tl.fromTo("#ttl .s", { opacity: 0 }, { opacity: 1, duration: 0.6 }, ${r(A[0].a0 + 0.6)});
    // the line: up
    { const p = document.querySelector("#cvp"), l = p.getTotalLength();
      tl.set(p, { strokeDasharray: l, strokeDashoffset: l }, 0);
      tl.to(p, { strokeDashoffset: 0, duration: 9.2, ease: "power1.inOut" }, ${r(A[1].a0 + 0.2)}); }
    ${draw("bg2", A[1].a0 + 1.6, 1.4)}
    tl.fromTo("#boat-w", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6 }, ${r(A[1].a0 + 1.5)});
    tl.to("#boat-w", { opacity: 0, duration: 0.5 }, ${r(A[2].a0 - 0.2)});
    ${draw("pl0", A[3].a0, 1.2)}
    ${draw("pl1", A[3].a0 + 0.16, 1.2)}
    ${draw("pl2", A[3].a0 + 0.32, 1.2)}
    tl.to("#pl0", { rotation: -76, transformOrigin: "50% 100%", duration: 0.9, ease: "bounce.out" }, ${r(A[3].a0 + 1.5)});
    tl.to("#pl1", { rotation: -84, transformOrigin: "50% 100%", duration: 0.9, ease: "bounce.out" }, ${r(A[3].a0 + 1.66)});
    tl.to("#pl2", { rotation: -68, transformOrigin: "50% 100%", duration: 0.9, ease: "bounce.out" }, ${r(A[3].a0 + 1.82)});
    tl.to("#ttl", { opacity: 0, y: -12, duration: 0.6 }, ${r(A[3].a0 - 0.1)});
    tl.fromTo("#boat-w", { opacity: 0 }, { opacity: 1, duration: 0.4, immediateRender: false }, ${r(A[5].a0)});
    tl.fromTo("#bx", { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power2.in" }, ${r(A[5].a0 + 0.6)});
    tl.to("#boat-w", { opacity: 0, duration: 0.45 }, ${r(A[5].a0 + 1.7)});
    tl.fromTo("#end", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, ${r(A[7].a0 + 0.8)});
    tl.to("#end", { opacity: 0, duration: 0.6 }, ${r(dur - 1.4)});`,
    audio: [
      { id: "vo", src: "assets/vo/N02.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("whoosh-short", 0.4, 0.16), sfx("riser", A[1].a0 + 0.2, 0.09),
      sfx("impact-bass-1", A[2].a0 + 2.4, 0.14), sfx("click-soft", A[3].a0 + 0.5, 0.14),
      sfx("impact-bass-2", A[3].a0 + 1.5, 0.16), sfx("impact-bass-2", A[3].a0 + 1.82, 0.14),
      sfx("whoosh-short", A[5].a0, 0.16), sfx("pop", A[7].a0 + 0.8, 0.18),
    ],
  };
}
