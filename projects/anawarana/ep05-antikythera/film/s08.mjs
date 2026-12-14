// AW EP05 N08 — the ring with holes in it. 2024: two Glasgow physicists counted them with
// statistics built for gravitational waves — 354 or 355, a lunar year. 2025: did the triangular
// teeth jam? A conditional answer, and the caveat that the errors are today's, not the maker's.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, statement, sfx } from "./base.mjs";
import { calendarRing, gear } from "./machine.mjs";

const BED = { veil: 0.6, side: "left", seed: 81 , dim: 0.34};

export default function N08({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [7, 8], dur, seed: 81 });
  const bed = imageBed("bed", "N08", dur, BED);
  const cp = caps(L, A, { dark: true });
  const [t0, t1, t2, t3, t4, t5, t6, t7] = A.map((a) => a.a0);
  const cr = calendarRing("cr", { x: 700, y: 40, w: 900, h: 900, z: 22, holes: 354, holeR: 5.6, keep: 0.4, op: 0 });
  const gt = gear("gt", { x: 1010, y: 330, w: 300, h: 300, z: 26, teeth: 48, tooth: 13, rim: 12, hub: 16, color: P.bronze, sw: 2, op: 0, vb: 200 });
  const st = statement("st", "ඒ වැරදි අද දත්වල තියෙන ඒවා.", { t: t7 + 1.6, size: 46, x: 150, y: 330, w: 620, align: "left", color: P.ice, sub: "මුල් දත් ඊට වඩා නිවැරදි වෙන්න ඇත" });
  // the count-up
  const cnt = Array.from({ length: 41 }, (_, i) => i).map((i) => `
      tl.set("#n354", { textContent: "${Math.round((i / 40) * 354)}" }, ${r(t2 + (i / 40) * Math.max(2, t3 - t2 - 0.8))});`).join("");
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${cr.css}${gt.css}${st.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 66% 48%, #151c27 0%, #0a0d12 62%, #06080b 100%); }
    .k { position: absolute; z-index: 34; opacity: 0; }
    .k .a { font: 500 20px/1 "AW Plex Mono", "AW Sans", sans-serif; letter-spacing: 3px; color: ${P.verdigris}; }
    .k .b { font: 600 96px/1 "AW Oswald", "AW Sans", sans-serif; color: ${P.bone}; letter-spacing: -1px; margin-top: 6px; }
    .k .b i { font: 500 30px/1 "AW Sans", sans-serif; font-style: normal; color: ${P.ash2}; margin-left: 8px; }
    .k .c { font: 500 21px/1.5 "AW Sans", sans-serif; color: rgba(241,233,214,0.72); margin-top: 20px; max-width: 460px; }
    #g24 { left: 150px; top: 150px; }
    #cnt { left: 150px; top: 340px; }
    #cnt .b { font-size: 140px; }
    #lun { left: 150px; top: 470px; }
    #jam { left: 150px; top: 150px; }
    #jam .b { color: ${P.copper}; font-size: 62px; }
    #cav { left: 150px; top: 470px; width: 560px; }
    #cav .a { color: ${P.ice}; }
    #cav .b { font: 600 29px/1.5 "AW Sans", sans-serif; color: ${P.bone}; margin-top: 16px; }
    #cr .h { fill: #d9c69c; opacity: 0.22; }
    #cr .h.k { opacity: 0.95; }
    #cr circle.ring { stroke: #6f7887; opacity: 0.3; }`,
    html: `
    <div id="bg"></div>
    ${bed.html}
    ${cr.html}${gt.html}
    <div class="k" id="g24"><div class="a">2024 · ග්ලාස්ගෝ</div><div class="b">සිදුරු ගණන</div><div class="c">භෞතික විද්‍යාඥයෝ දෙදෙනෙක් ඉතුරු වුණු කොටසෙන් මුළු වළල්ල නැවත ගණන් කළා</div></div>
    <div class="k" id="cnt"><div class="a">ගණන් කළ ප්‍රතිඵලය</div><div class="b"><span id="n354">0</span><i>සිදුරු</i></div></div>
    <div class="k" id="lun"><div class="a">ඒ කියන්නේ</div><div class="b">චන්ද්‍ර අවුරුද්දක්</div><div class="c">දවස් 354–355 · මාස 12 · එබැවින් මේ වළල්ල මාස ගණන් කරන එකක් වෙන්න පුළුවන්</div></div>
    <div class="k" id="jam"><div class="a">2025 · තවත් ප්‍රශ්නයක්</div><div class="b">මිනිත්තු 1<span style="font-size:44px"> තත්පර 20</span></div><div class="c">දත්වල ඇති වැරදි නිසා යන්ත්‍රය ගැලපී නැති වෙන කාලය — ඔවුන්ගේ ගණනය</div></div>
    <div class="k" id="cav"><div class="a">ඒත් මතක තියාගන්න</div><div class="b">මේ දත් අවුරුදු දහසක් මුහුදු පතුලේ තිබ්බ දත්. මුල් ඒවා ඊට වඩා නිවැරදි වෙන්න ඇත.</div></div>
    ${st.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${cr.js}${gt.js}${st.js}
    tl.fromTo("#cr", { opacity: 0, scale: 0.94, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 1.0, ease: "power2.out" }, ${r(t0 + 0.3)});
    tl.fromTo("#g24", { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t0 + 0.6)});
    tl.to("#g24", { opacity: 0, duration: 0.5 }, ${r(t2 - 0.4)});
    // count the holes: the kept arc lights up dot by dot
    { const hs = document.querySelectorAll("#cr .h"); const n = hs.length; const step = Math.max(2, ${Math.max(2, t3 - t2 - 0.6).toFixed(3)}) / n;
      hs.forEach((el, i) => { tl.to(el, { opacity: 1, duration: 0.12 }, ${r(t2)} + i * step); }); }
    tl.fromTo("#cnt", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, ${r(t2)});
    ${cnt}
    tl.to("#cnt .b", { color: "${P.verdigris}", duration: 0.5 }, ${r(t3)});
    tl.to("#cnt", { opacity: 0, duration: 0.5 }, ${r(t4 - 0.3)});
    tl.fromTo("#lun", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, ${r(t4)});
    tl.to("#lun", { opacity: 0, duration: 0.5 }, ${r(t5 - 0.3)});
    tl.to("#cr", { opacity: 0.3, duration: 0.8 }, ${r(t5)});
    tl.fromTo("#gt", { opacity: 0, scale: 0.9, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.8 }, ${r(t5 + 0.2)});
    { const g = document.querySelector("#gt-g"); if (g) { tl.to(g, { rotation: 40, duration: 1.6, ease: "power1.out" }, ${r(t5 + 0.6)}); tl.to(g, { rotation: 62, duration: 1.2, ease: "power2.in" }, ${r(t5 + 2.4)}); } }
    tl.fromTo("#jam", { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t6 + 0.4)});
    tl.to("#jam", { opacity: 0, duration: 0.5 }, ${r(t7 + 0.2)});
    tl.fromTo("#cav", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, ${r(t7 + 0.4)});
    tl.to("#gt", { opacity: 0.35, duration: 0.8 }, ${r(t7 + 0.4)});`,
    audio: [
      { id: "vo", src: "assets/vo/N08.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("chime", t0 + 0.3, 0.1), sfx("tick", t0 + 0.8, 0.1),
      sfx("ratchet", t2, 0.18), sfx("tick", t3, 0.12), sfx("chime", t4, 0.12),
      sfx("whoosh-short", t5, 0.15), sfx("creak", t5 + 1.2, 0.16), sfx("impact-bass-2", t5 + 2.6, 0.16),
      sfx("pop", t6 + 0.4, 0.12), sfx("chime", t7 + 1.6, 0.12),
    ],
  };
}
