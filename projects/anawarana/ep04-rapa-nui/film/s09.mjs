// AW EP04 N09 — the war that wasn't. No forts, no weapon industry, no bottleneck in the genes — but
// the statues really did come down, and the dates say when: after the Europeans arrived.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, glyph, draw, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";
import { dateline } from "./reg.mjs";

const BED = { side: null, veil: 0.6, seed: 97, dim: 0.42 };

export default function N09({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [8, 11], dur, seed: 97 });
  const bed = imageBed("bed", "N09", dur, BED);
  const cp = caps(L, A, { dark: true });
  const dl = dateline("dl", { x: 118, y: 520, w: 1684, t: A[4].a0, color: P.scoria, items: [
    { d: "1722", t: "රොගෙවෙන් දැක්කා — බොහෝ පිළිමෝ නැංගත්" },
    { d: "1770", t: "ස්පාඤ්ඤ නැවියන් — තවම නැංගත්" },
    { d: "1774", t: "කුක් — ටිකක් පෙරළිලා" },
    { d: "1838", t: "නැංගත් මෝආයි කිහිපයයි" },
  ] });
  const m = glyph("fall", GLYPH.moaiFront, { color: P.tuff, opacity: 0.9, x: 1290, y: 210, wpx: 240, hpx: 480, z: 26, w: 3.4 });
  const no = (id, t) => `<div class="no" id="${id}"><i></i>${t}</div>`;
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${dl.css}${m.css}
    #dl { height: 210px; }
    #dl .it { width: 380px; margin-left: -190px; }
    #dl .it .t { width: 380px; font-size: 22px; }
    #nos { position: absolute; left: 118px; top: 300px; z-index: 32; display: flex; gap: 22px; }
    #nos .no { position: relative; padding: 16px 26px; border: 1px solid rgba(220,198,156,0.3); background: rgba(20,23,28,0.6);
      font: 500 29px/1 "AW Sans"; color: rgba(244,236,220,0.86); white-space: nowrap; opacity: 0; }
    #nos .no i { position: absolute; left: 12px; right: 12px; top: 50%; height: 3px; background: ${P.scoria}; transform-origin: 0 50%; }
    #tl { position: absolute; left: 118px; top: 152px; z-index: 32; opacity: 0; }
    #tl .a { font: 500 23px/1 "AW Sans"; letter-spacing: 3px; color: rgba(220,198,156,0.6); }
    #tl .b { font: 600 54px/1.2 "AW Sans"; color: ${P.bone}; margin-top: 12px; }
    #tl .b em { font-style: normal; color: ${P.sea}; }`,
    html: `
    ${bed.html}
    <div id="tl">
      <div class="a">2024 · ජාන අධ්‍යයනය</div>
      <div class="b">1600 ගණන්වල <em>ජනගහන බිඳවැටීමක් සිදු වී නෑ</em></div>
    </div>
    <div id="nos">
      ${no("no1", "බලකොටු හම්බ වුණේ නෑ")}
      ${no("no2", "ආයුධ කර්මාන්තයක් නෑ")}
    </div>
    ${dl.html}
    ${m.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${dl.js}
    ${m.js}
    tl.fromTo("#tl", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, ${r(A[0].a0 + 0.6)});
    tl.fromTo("#no1", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, ${r(A[1].a0 + 0.2)});
    tl.fromTo("#no1 i", { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power2.in" }, ${r(A[1].a0 + 0.8)});
    tl.fromTo("#no2", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, ${r(A[1].a0 + 1.2)});
    tl.fromTo("#no2 i", { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power2.in" }, ${r(A[1].a0 + 1.8)});
    tl.to("#nos, #tl", { opacity: 0.32, duration: 0.7 }, ${r(A[3].a0)});
    ${draw("fall", A[3].a0 + 0.2, 1.8)}
    tl.to("#fall", { rotation: 84, transformOrigin: "50% 96%", duration: 1.4, ease: "bounce.out" }, ${r(A[3].a0 + 2.2)});
    tl.to("#fall", { opacity: 0.3, duration: 0.8 }, ${r(A[4].a0)});`,
    audio: [
      { id: "vo", src: "assets/vo/N09.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("pop", A[1].a0 + 0.2, 0.16), sfx("click-soft", A[1].a0 + 0.8, 0.14),
      sfx("pop", A[1].a0 + 1.2, 0.16), sfx("click-soft", A[1].a0 + 1.8, 0.14),
      sfx("impact-bass-1", A[3].a0 + 2.2, 0.18), sfx("whoosh-short", A[4].a0, 0.16),
    ],
  };
}
