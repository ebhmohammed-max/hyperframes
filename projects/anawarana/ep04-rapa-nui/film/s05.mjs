// AW EP04 N05 — how the stones moved. A drawn moai rocks on its base and takes a step; the numbers
// that matter are eighteen people, three ropes, a hundred metres in forty minutes.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, glyph, draw, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";
import { AXES, STORY, chart, curve } from "./reg.mjs";

const BED = { side: "left", veil: 0.6, seed: 53 };

export default function N05({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [4, 11], dur, seed: 53 });
  const bed = imageBed("bed", "N05", dur, BED);
  const cp = caps(L, A, { dark: true });
  const ch = chart("ax", { ...AXES, y: 168, h: 384, xlab: "", t: 0.2 });
  const story = curve(ch, "story", STORY, { color: P.scoria, w: 6, t: 0.6, dur: 2.6, op: 0.3, glow: false });
  const m = glyph("walk", GLYPH.moaiFront, { color: P.tuff, opacity: 0.95, x: 250, y: 250, wpx: 300, hpx: 600, z: 26, w: 3.4 });
  const ropes = [0, 1, 2].map((i) => `<div class="rp" id="rp${i}" style="top:${120 + i * 90}px"></div>`).join("");
  const stat = (id, n, c, x, y, col = P.sea) => `
    <div class="st" id="${id}" style="left:${x}px;top:${y}px"><div class="n" style="color:${col}">${n}</div><div class="c">${c}</div></div>`;
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${ch.css}${story.css}${m.css}
    #ropes { position: absolute; left: 520px; top: 300px; width: 500px; height: 340px; z-index: 24; }
    #ropes .rp { position: absolute; left: 0; width: 500px; height: 3px; background: rgba(220,198,156,0.5); transform-origin: 0 50%; }
    #ropes .rp:after { content: ""; position: absolute; right: -7px; top: -5px; width: 13px; height: 13px; border-radius: 50%; background: rgba(220,198,156,0.7); }
    .st { position: absolute; z-index: 32; opacity: 0; }
    .st .n { font: 600 84px/1 "AW Sans"; letter-spacing: -2px; }
    .st .c { font: 500 24px/1.3 "AW Sans"; color: rgba(244,236,220,0.72); margin-top: 8px; white-space: nowrap; }
    #q { position: absolute; left: 118px; top: 150px; z-index: 34; opacity: 0; }
    #q .a { font: 500 23px/1 "AW Sans"; letter-spacing: 3px; color: rgba(220,198,156,0.6); }
    #q .b { font: 600 46px/1.2 "AW Sans"; color: ${P.bone}; margin-top: 10px; }
    #q .b em { font-style: normal; color: ${P.tuff}; }
    #vs { position: absolute; left: 118px; top: 700px; z-index: 34; opacity: 0; }
    #vs .a { font: 500 24px/1 "AW Sans"; color: rgba(244,236,220,0.6); }
    #vs .b { font: 600 44px/1.2 "AW Sans"; color: ${P.bone}; margin-top: 8px; }
    #vs .b s { color: ${P.scoria}; text-decoration-color: ${P.scoria}; }
    #vs .b em { font-style: normal; color: ${P.sea}; }`,
    html: `
    ${bed.html}
    ${ch.html}
    ${story.html}
    <div id="q">
      <div class="a">ටොන් 80ක් බර ගලක්</div>
      <div class="b">කිලෝමීටර් ගණනක් — <em>කොහොමද?</em></div>
    </div>
    <div id="ropes">${ropes}</div>
    ${m.html}
    ${stat("s18", "18", "මිනිසුන්", 1120, 250)}
    ${stat("s3", "3", "ලණු", 1420, 250)}
    ${stat("s100", "100", "මීටර්", 1120, 440)}
    ${stat("s40", "40", "විනාඩි", 1420, 440)}
    <div id="vs">
      <div class="a">ලී රෝද වලට ඕන වෙන මිනිසුන්</div>
      <div class="b"><s>1,500</s> &nbsp;→&nbsp; <em>18</em></div>
    </div>
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${ch.js}
    ${story.js}
    ${m.js}
    tl.to("#ax", { opacity: 0.42, duration: 1.0 }, 0.2);
    tl.fromTo("#q", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, ${r(A[0].a0)});
    tl.to("#q", { opacity: 0, y: -12, duration: 0.5 }, ${r(A[2].a0 - 0.2)});
    // the statue draws, then stands and takes a step
    ${draw("walk", A[2].a0 + 0.3, 2.2)}
    tl.fromTo("#ropes .rp", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.5, stagger: 0.12 }, ${r(A[3].a0)});
    { const rock = (t, amp) => { tl.to("#walk", { rotation: amp, transformOrigin: "50% 96%", duration: 0.55, ease: "sine.inOut" }, t);
        tl.to("#walk", { rotation: -amp, transformOrigin: "50% 96%", duration: 1.1, ease: "sine.inOut" }, t + 0.55);
        tl.to("#walk", { rotation: 0, transformOrigin: "50% 96%", duration: 0.55, ease: "sine.inOut" }, t + 1.65); };
      rock(${r(A[3].a0 + 0.4)}, 5); rock(${r(A[3].a0 + 2.6)}, 6); }
    tl.fromTo("#walk", { x: 0 }, { x: 46, duration: 0.9, ease: "power2.inOut" }, ${r(A[3].a0 + 1.5)});
    tl.to("#ropes", { opacity: 0.35, duration: 0.6 }, ${r(A[4].a0)});
    tl.to("#walk", { rotation: 0, duration: 0.4 }, ${r(A[4].a0)});
    // the 2013 numbers
    ${["s18", "s3", "s100", "s40"].map((id, i) => `tl.fromTo("#${id}", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }, ${r(A[6].a0 + i * 0.45)});`).join("\n    ")}
    tl.fromTo("#vs", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, ${r(A[7].a0)});
    tl.to("#vs", { opacity: 0, duration: 0.5 }, ${r(dur - 1.6)});`,
    audio: [
      { id: "vo", src: "assets/vo/N05.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("whoosh-short", A[2].a0 + 0.3, 0.16), sfx("pop", A[3].a0, 0.16),
      sfx("click-soft", A[3].a0 + 0.4, 0.12), sfx("click-soft", A[3].a0 + 2.6, 0.12),
      sfx("impact-bass-1", A[4].a0, 0.14),
      sfx("pop", A[6].a0, 0.14), sfx("pop", A[6].a0 + 0.45, 0.14), sfx("pop", A[6].a0 + 0.9, 0.14), sfx("pop", A[6].a0 + 1.35, 0.14),
      sfx("impact-bass-2", A[7].a0, 0.16),
    ],
  };
}
