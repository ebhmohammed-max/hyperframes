// AW EP04 N11 — the crash that is real. 1862: Peruvian ships take a third of the island, the world
// objects, fifteen survivors come home with smallpox, and in 1877 there are 111 people left.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, glyph, draw, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";
import { AXES, chart, curve, pin } from "./reg.mjs";

const REAL = [[1722, 3000], [1800, 3000], [1860, 3000], [1862, 1500], [1863, 200], [1877, 111]];

const BED = { side: "left", veil: 0.58, seed: 109 };

export default function N11({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [10, 11], dur, seed: 109 });
  const bed = imageBed("bed", "N11", dur, BED);
  const cp = caps(L, A, { dark: true });
  const ch = chart("ax", { ...AXES, x0: 1700, x1: 1900, xt: [1700, 1750, 1800, 1850, 1900], y0: 0, y1: 4000,
    yt: [0, 1000, 2000, 3000, 4000], xlab: "", y: 168, h: 384, t: A[0].a0 + 0.4 });
  const real = curve(ch, "real", REAL, { color: P.sea, w: 6, t: A[1].a0 + 0.4, dur: 4.6 });
  const ship = glyph("ship", GLYPH.ship, { color: P.scoria, opacity: 0.92, x: 1240, y: 640, wpx: 420, hpx: 210, z: 26, w: 4 });
  const p = pin(ch, "p111", { x: 1877, y: 111, label: "111", sub: "1877 · ඉතුරු වූවන්", color: P.scoria, t: A[5].a0 + 0.2 });
  const n = (id, v, c, x, y, col) => `<div class="nm" id="${id}" style="left:${x}px;top:${y}px"><div class="n" style="color:${col}">${v}</div><div class="c">${c}</div></div>`;
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${ch.css}${real.css}${p.css}${ship.css}
    .nm { position: absolute; z-index: 32; opacity: 0; }
    .nm .n { font: 600 88px/1 "AW Sans"; letter-spacing: -2px; }
    .nm .c { font: 500 23px/1.3 "AW Sans"; color: rgba(244,236,220,0.72); margin-top: 6px; white-space: nowrap; }
    #st { position: absolute; left: 118px; top: 148px; z-index: 32; opacity: 0; }
    #st .a { font: 500 23px/1 "AW Sans"; letter-spacing: 3px; color: rgba(220,198,156,0.6); }
    #st .b { font: 600 50px/1.2 "AW Sans"; color: ${P.bone}; margin-top: 10px; }
    #st .b em { font-style: normal; color: ${P.scoria}; }`,
    html: `
    ${bed.html}
    ${ch.html}
    ${real.html}${p.html}
    <div id="st">
      <div class="a">1862 · පේරු</div>
      <div class="b">ඇත්ත බිඳවැටීම <em>පිටින් ආවා</em></div>
    </div>
    ${n("n1500", "1,500", "රැගෙන ගිය මිනිසුන්", 118, 470, P.scoria)}
    ${n("n15", "15", "ආපසු එව්වා", 480, 470, P.tuff)}
    ${n("n111", "111", "1877 දී ඉතුරු", 760, 470, P.scoria)}
    ${ship.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${ch.js}
    ${real.js}${p.js}${ship.js}
    tl.fromTo("#st", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, ${r(A[0].a0)});
    tl.to("#st", { opacity: 0, y: -12, duration: 0.5 }, ${r(A[2].a0 - 0.2)});
    ${draw("ship", A[1].a0 + 0.4, 1.8)}
    tl.fromTo("#n1500", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, ${r(A[1].a0 + 1.2)});
    tl.to("#ship", { opacity: 0, duration: 0.6 }, ${r(A[3].a0)});
    tl.fromTo("#n15", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, ${r(A[4].a0)});
    tl.fromTo("#n111", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, ${r(A[5].a0)});
    tl.to("#n1500, #n15", { opacity: 0.34, duration: 0.8 }, ${r(A[6].a0)});
    tl.to("#ax-real", { opacity: 0.6, duration: 0.8 }, ${r(dur - 2.0)});`,
    audio: [
      { id: "vo", src: "assets/vo/N11.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("impact-bass-2", A[1].a0 + 0.4, 0.2), sfx("whoosh-short", A[3].a0, 0.16),
      sfx("impact-bass-1", A[5].a0, 0.18), sfx("pop", A[5].a0 + 0.4, 0.16),
      sfx("riser", A[6].a0 - 0.4, 0.08),
    ],
  };
}
