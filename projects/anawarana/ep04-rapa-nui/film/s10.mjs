// AW EP04 N10 — the genes. A population that crashes leaves a scar in its DNA; these bones have
// none. The crash the story put at 1600 comes off the chart and the line is drawn again, gently.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, sfx } from "./base.mjs";
import { AXES, STORY, chart, curve, strike } from "./reg.mjs";

const GENTLE = [[800, 150], [1000, 900], [1200, 2200], [1400, 3400], [1600, 4200], [1722, 3600], [1862, 3200], [1877, 111]];

const BED = { side: "left", veil: 0.58, seed: 103 };

export default function N10({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [9, 11], dur, seed: 103 });
  const bed = imageBed("bed", "N10", dur, BED);
  const cp = caps(L, A, { dark: true });
  const ch = chart("ax", { ...AXES, y: 168, h: 384, xlab: "", t: 0.2 });
  const story = curve(ch, "story", STORY, { color: P.scoria, w: 6, t: 0.6, dur: 2.4, op: 0.3, glow: false });
  const st = strike(ch, "st1600", { x1: 1570, x2: 1630, y: 14800, color: P.scoria, t: A[6].a0 + 0.2, w: 6 });
  const gentle = curve(ch, "gentle", GENTLE, { color: P.sea, w: 6, t: A[6].a0 + 0.8, dur: 3.2 });
  const band = `<div id="bb"><div class="t"></div><div class="b"><span>1600</span><span>1700</span><span>1800</span><span>1900</span></div></div>`;
  const scars = [0, 1, 2].map((i) => `<div class="sc" id="sc${i}"><div class="k">ජනගහන බිඳවැටීමක් නම්</div><div class="v">විවිධත්වය අඩු වෙනවා</div></div>`).join("");
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${ch.css}${story.css}${st.css}${gentle.css}
    #bb { position: absolute; left: 118px; top: 150px; width: 1684px; height: 90px; z-index: 30; opacity: 0; }
    #bb .t { position: absolute; left: 0; right: 0; top: 46px; height: 3px; background: rgba(220,198,156,0.35); transform-origin: 0 50%; }
    #bb .b { position: absolute; left: 0; right: 0; top: 56px; display: flex; justify-content: space-between;
      font: 500 20px/1 "AW Sans"; letter-spacing: 2px; color: rgba(220,198,156,0.45); }
    #bb .mk { position: absolute; top: 34px; width: 2px; height: 26px; background: ${P.sea}; opacity: 0; }
    #bb .ml { position: absolute; top: 0; font: 600 24px/1 "AW Sans"; color: ${P.sea}; white-space: nowrap; opacity: 0; }
    #sc { position: absolute; left: 118px; top: 300px; z-index: 32; }
    #sc .sc { position: absolute; left: 0; top: 0; width: 760px; padding: 18px 24px; background: rgba(20,23,28,0.8);
      border-left: 4px solid ${P.scoria}; opacity: 0; }
    #sc .k { font: 500 21px/1 "AW Sans"; letter-spacing: 2px; color: rgba(220,198,156,0.6); }
    #sc .v { font: 600 40px/1.2 "AW Sans"; color: ${P.bone}; margin-top: 8px; }
    #no { position: absolute; left: 118px; top: 470px; z-index: 32; opacity: 0; }
    #no .n { font: 600 96px/1 "AW Sans"; color: ${P.sea}; letter-spacing: -2px; }
    #no .c { font: 500 25px/1.35 "AW Sans"; color: rgba(244,236,220,0.75); margin-top: 8px; }`,
    html: `
    ${bed.html}
    ${ch.html}
    ${story.html}${st.html}${gentle.html}
    ${band}
    <div id="sc">
      <div class="sc" id="sc0"><div class="k">ජනගහනයක් එක වරෙක කැඩී ගියා නම්</div><div class="v">ජාන වලින් පේනවා</div></div>
      <div class="sc" id="sc1" style="top:96px"><div class="k">විවිධත්වය අඩු වෙනවා</div><div class="v">ඒ හැඩය මේ අයගේ නෑ</div></div>
    </div>
    <div id="no"><div class="n">1670 – 1950</div><div class="c">මිනිස් අස්ථි පන්දහක් · ජාන වලින් කියවූ කාලය</div></div>
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${ch.js}
    ${story.js}${st.js}${gentle.js}
    tl.to("#ax", { opacity: 0.5, duration: 1.0 }, 0.2);
    tl.fromTo("#bb", { opacity: 0 }, { opacity: 1, duration: 0.6 }, ${r(A[0].a0)});
    tl.fromTo("#bb .t", { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: "power2.out" }, ${r(A[0].a0 + 0.2)});
    tl.fromTo("#sc0", { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${r(A[2].a0)});
    tl.fromTo("#sc1", { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, ${r(A[3].a0)});
    tl.to("#sc", { opacity: 0, duration: 0.6 }, ${r(A[4].a0 - 0.2)});
    tl.fromTo("#no", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, ${r(A[4].a0)});
    tl.to("#no", { opacity: 0.3, duration: 0.8 }, ${r(A[6].a0)});
    tl.to("#ax-story", { opacity: 0.2, duration: 0.8 }, ${r(A[6].a0)});
    tl.to("#bb", { opacity: 0.35, duration: 0.8 }, ${r(A[6].a0)});
    tl.to("#ax-gentle", { opacity: 0.55, duration: 1.0 }, ${r(dur - 2.0)});`,
    audio: [
      { id: "vo", src: "assets/vo/N10.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("whoosh-short", A[0].a0, 0.16), sfx("pop", A[2].a0, 0.14), sfx("pop", A[3].a0, 0.14),
      sfx("impact-bass-2", A[6].a0, 0.18), sfx("riser", A[6].a0 + 0.8, 0.07),
    ],
  };
}
