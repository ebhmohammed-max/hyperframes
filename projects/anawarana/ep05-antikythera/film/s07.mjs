// AW EP05 N07 — the missing planets. Ancient texts say the front face carried the five wandering
// stars; the 2016 numbers in the manual (462, 442) point to Venus and Saturn. 2021: a full
// reconstruction with nine outputs — and a dispute about whether it fits what actually survives.
import { r } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, statement, sfx } from "./base.mjs";
import { frontDial } from "./machine.mjs";

const BED = { veil: 0.62, side: "left", seed: 71 , dim: 0.47};

export default function N07({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [6, 8], dur, seed: 71 });
  const bed = imageBed("bed", "N07", dur, BED);
  const cp = caps(L, A, { dark: true });
  const [t0, t1, t2, t3, t4, t5, t6, t7] = A.map((a) => a.a0);
  const fd = frontDial("fd", { x: 800, y: 30, w: 900, h: 900, z: 24, labels: true, planets: true, op: 0 });
  // 2021 card: nine outputs
  const outs = Array.from({ length: 9 }, (_, i) => `<span style="left:${16 + i * 74}px"></span>`).join("");
  const speeds = [4.15, 1.62, 1, 0.53, 0.085, 0.034];
  const T = Math.max(6, dur - t1 - 3), STEP = 0.1;
  const jsSpin = Array.from({ length: Math.ceil(T / STEP) }, (_, q) => q * STEP).map((th) =>
    speeds.map((v, k) => `tl.set("#fd-p${k}", { rotation: ${(v * th * 40).toFixed(2)} }, ${r(t1 + 1.6 + th)});`).join("")).join("\n      ");
  const jsNine = Array.from({ length: 9 }, (_, i) => `
      { const el = document.querySelectorAll("#nine .row span")[${i}];
        tl.fromTo(el, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, ${r(t4 + 0.7 + i * 0.22)});
        tl.add(() => el.classList.add("on"), ${r(t4 + 0.9 + i * 0.22)}); }`).join("");
  const order = [0, 1, 3, 4, 5];
  const jsPlanets = order.map((i, k) => `
      tl.fromTo("#fd-p${i}", { opacity: 0 }, { opacity: 1, duration: 0.5 }, ${r(t1 + 1.6 + k * 0.55)});
      { const lab = document.querySelectorAll("#fd .lab2")[${i}]; if (lab) tl.to(lab, { opacity: 0.85, duration: 0.4 }, ${r(t1 + 1.8 + k * 0.55)}); }`).join("");
  const st = statement("st", "තවමත් විවෘත ප්‍රශ්නයක්.", { t: t7 + 1.2, size: 48, x: 150, y: 380, w: 620, align: "left", color: P.ice, sub: "2021 · UCL · ප්‍රතිදාන නවයයි" });
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${fd.css}${st.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 68% 50%, #141b26 0%, #0a0d12 62%, #06080b 100%); }
    .k { position: absolute; z-index: 34; opacity: 0; }
    .k .a { font: 500 20px/1 "AW Plex Mono", "AW Sans", sans-serif; letter-spacing: 3px; color: ${P.verdigris}; }
    .k .b { font: 600 84px/1 "AW Oswald", "AW Sans", sans-serif; color: ${P.bone}; letter-spacing: -1px; margin-top: 6px; }
    .k .b i { font: 500 30px/1 "AW Sans", sans-serif; font-style: normal; color: ${P.ash2}; margin-left: 8px; letter-spacing: 0; }
    .k .c { font: 500 21px/1.45 "AW Sans", sans-serif; color: rgba(241,233,214,0.72); margin-top: 6px; max-width: 480px; }
    #y462 { left: 150px; top: 150px; }
    #y442 { left: 150px; top: 390px; }
    #nine { left: 150px; top: 150px; width: 660px; }
    #nine .row { position: relative; height: 96px; margin-top: 112px; }
    #nine .row span { position: absolute; top: 0; width: 54px; height: 54px; border-radius: 27px; border: 2px solid ${P.bronze}; }
    #nine .row span::after { content: ""; position: absolute; left: 24px; top: 24px; width: 6px; height: 6px; border-radius: 3px; background: ${P.verdigris}; }
    #nine .row span.on { border-color: ${P.verdigris}; box-shadow: 0 0 14px rgba(111,189,176,0.5); }
    #note { left: 150px; top: 470px; width: 600px; }
    #note .a { color: ${P.copper}; }
    #note .b { font-size: 30px; font-family: "AW Sans", sans-serif; font-weight: 600; line-height: 1.45; color: ${P.bone}; }
    #fd .ghost { opacity: 0.5; }
    #fd .lab2 { opacity: 0; }`,
    html: `
    <div id="bg"></div>
    ${bed.html}
    ${fd.html}
    <div class="k" id="y462"><div class="a">2016 · ලියවිලියේ අංක</div><div class="b">462<i>අවුරුදු</i></div><div class="c">සිකුරුගේ චක්‍රය</div></div>
    <div class="k" id="y442"><div class="a">ඒ වගේම</div><div class="b">442<i>අවුරුදු</i></div><div class="c">සෙනසුරුගේ චක්‍රය</div></div>
    <div class="k" id="nine"><div class="a">2021 · ලන්ඩන් · නැවත හැදූ මුහුණ</div><div class="b">ප්‍රතිදාන 9</div><div class="row">${outs}</div></div>
    <div class="k" id="note"><div class="a">පර්යේෂකයෝ එකඟ නෑ</div><div class="b">ඒ මොඩලය ඉතුරු වුණු කැබලිවලට ගැළපෙන්නේ නෑ කියලා තවත් පිරිසක් කියනවා.</div></div>
    ${st.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${fd.js}${st.js}
    tl.set("#fd .lab2", { opacity: 0 }, 0);
    tl.fromTo("#fd", { opacity: 0 }, { opacity: 1, duration: 0.9 }, ${r(t1)});
    { const g = document.querySelectorAll("#fd-ring circle"); g.forEach((el, i) => { const len = 2 * Math.PI * [470, 392, 300, 30][i]; tl.set(el, { strokeDasharray: len, strokeDashoffset: len }, 0); tl.to(el, { strokeDashoffset: 0, duration: 1.6, ease: "power2.out" }, ${r(t1)}); }); }
    tl.fromTo("#fd-zod, #fd-eg", { opacity: 0 }, { opacity: 1, duration: 0.8 }, ${r(t1 + 0.8)});
    // the five wanderers light up one by one
    ${jsPlanets}
    // they move: Mercury fastest, Saturn slowest
    ${jsSpin}
    tl.fromTo("#y462", { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t2)});
    tl.fromTo("#y442", { opacity: 0, x: -18 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t2 + 2.2)});
    tl.to("#fd-p1 line, #fd-p1 circle", { stroke: "${P.copper}", fill: "${P.copper}", duration: 0.6 }, ${r(t3)});
    tl.to("#fd-p5 line, #fd-p5 circle", { stroke: "${P.copper}", fill: "${P.copper}", duration: 0.6 }, ${r(t3 + 1.6)});
    tl.to("#y462, #y442", { opacity: 0, duration: 0.5 }, ${r(t4 - 0.3)});
    tl.to("#fd", { opacity: 0.45, duration: 0.7 }, ${r(t4)});
    tl.fromTo("#nine", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6 }, ${r(t4)});
    ${jsNine}
    tl.to("#nine", { opacity: 0, duration: 0.5 }, ${r(t5 + 0.4)});
    tl.to("#fd", { opacity: 0.3, duration: 0.8 }, ${r(t5 + 0.4)});
    tl.fromTo("#note", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, ${r(t6 + 0.2)});
    tl.to("#note", { opacity: 0, duration: 0.5 }, ${r(t7 + 0.6)});`,
    audio: [
      { id: "vo", src: "assets/vo/N07.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("chime", t1, 0.1), sfx("tick", t1 + 1.6, 0.1), sfx("tick", t1 + 2.15, 0.1), sfx("tick", t1 + 2.7, 0.1),
      sfx("tick", t1 + 3.25, 0.1), sfx("tick", t1 + 3.8, 0.1),
      sfx("pop", t2, 0.12), sfx("pop", t2 + 2.2, 0.12), sfx("ratchet", t3, 0.16), sfx("ratchet", t3 + 1.6, 0.16),
      sfx("whoosh-short", t4, 0.15), sfx("chime", t4 + 0.7, 0.1), sfx("tick", t4 + 1.6, 0.1),
      sfx("impact-bass-2", t5 + 0.4, 0.14), sfx("pop", t6 + 0.2, 0.12), sfx("chime", t7 + 1.2, 0.12),
    ],
  };
}
