// AW EP05 N03 — the object. Eighty-two fragments on the left; the wooden case on the right with its
// three dimensions; then the great wheel with its 223 teeth, one tooth enlarged and filed, the
// 2005 CT pass, and the two kinds of writing on the case — the manual and the star calendar.
import { r, rng } from "./lib.mjs";
import { imageBed } from "./imgbed.mjs";
import { P, chrome, caps, glyph, draw, statement, sfx } from "./base.mjs";
import { GLYPH } from "./glyphs.mjs";
import { gear } from "./machine.mjs";

const BED = { veil: 0.6, side: "right", seed: 31 , dim: 0.34};

export default function N03({ A, L, dur }) {
  const C = chrome({ dark: true, chapter: [2, 8], dur, seed: 31 });
  const bed = imageBed("bed", "N03", dur, BED);
  const cp = caps(L, A, { dark: true });
  const rand = rng(31);
  // 82 fragments: a 9 × 10 grid with jitter, irregular five-to-seven-sided outlines, 4 with a gear
  let frags = "";
  for (let i = 0; i < 82; i++) {
    const cx = 150 + (i % 10) * 70 + (rand() - 0.5) * 26, cy = 190 + Math.floor(i / 10) * 58 + (rand() - 0.5) * 20;
    const n = 5 + Math.floor(rand() * 3), rr = 16 + rand() * 12;
    let d = "";
    for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + rand() * 0.4, rk = rr * (0.7 + rand() * 0.5); d += (k ? "L" : "M") + (cx + rk * Math.cos(a)).toFixed(1) + " " + (cy + rk * Math.sin(a)).toFixed(1) + " "; }
    const gearOne = [11, 29, 47, 66].includes(i);
    frags += `<g class="fr${gearOne ? " g" : ""}" id="fr${i}"><path d="${d}Z" />${gearOne ? `<circle cx="${cx}" cy="${cy}" r="${rr * 0.55}" class="gc" /><circle cx="${cx}" cy="${cy}" r="${rr * 0.2}" class="gc" />` : ""}</g>`;
  }
  const big = gear("big", { x: 1000, y: 230, w: 760, h: 760, z: 24, teeth: 223, tooth: 5, spokes: 4, rim: 14, hub: 16, color: P.bronze, sw: 1.7, op: 0 });
  const small = gear("small", { x: 1600, y: 800, w: 70, h: 70, z: 26, teeth: 15, tooth: 5, color: P.bronze, sw: 2, op: 0 });
  const tablet = glyph("tab", GLYPH.tablet, { color: P.bone, opacity: 0, x: 150, y: 640, wpx: 420, hpx: 210, z: 30, w: 3 });
  const st = statement("st", "මේක පුදුමයක් නෙවෙයි. මේක යන්ත්‍රයක්.", { t: A[7].a0 + 0.3, size: 70, y: 330 });
  const dimAll = `
      tl.to("#frags", { opacity: 0.28, duration: 1.0 }, ${r(A[7].a0 + 0.2)});
      tl.to("#bg", { opacity: 0.55, duration: 1.0 }, ${r(A[7].a0 + 0.2)});`;
  const [t0, t1, t2, t3, t4, t5, t6, t7] = A.map((a) => a.a0);
  return {
    css: `
    ${C.css}
    ${bed.css}
    ${big.css}${small.css}${tablet.css}
    #bg { position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse at 70% 40%, #1a2230 0%, #0a0d12 62%, #06080b 100%); }
    #frags { position: absolute; left: 0; top: 0; z-index: 22; }
    #frags svg { width: 1920px; height: 1080px; }
    #frags path { fill: rgba(209,164,90,0.10); stroke: ${P.bronze2}; stroke-width: 1.6; }
    #frags .gc { fill: none; stroke: ${P.bronze2}; stroke-width: 1.4; }
    #frags .g path { stroke: ${P.bronze}; stroke-width: 2.2; fill: rgba(209,164,90,0.22); }
    #frags .g .gc { stroke: ${P.bronze}; stroke-width: 2; }
    .lab { position: absolute; z-index: 36; opacity: 0; }
    .lab .a { font: 500 21px/1 "AW Sans", sans-serif; letter-spacing: 3px; color: ${P.verdigris}; }
    .lab .b { font: 600 32px/1.3 "AW Sans", sans-serif; color: ${P.bone}; margin-top: 6px; white-space: nowrap; }
    .lab .c { font: 500 22px/1.4 "AW Sans", sans-serif; color: rgba(241,233,214,0.65); margin-top: 4px; white-space: nowrap; }
    #case { position: absolute; left: 980px; top: 300px; z-index: 24; opacity: 0; }
    #case svg { width: 820px; height: 560px; overflow: visible; }
    #case .f { fill: rgba(209,164,90,0.08); stroke: ${P.bronze}; stroke-width: 2.4; stroke-linejoin: round; }
    #case .t { fill: rgba(209,164,90,0.16); stroke: ${P.bronze}; stroke-width: 2.4; stroke-linejoin: round; }
    #case .s { fill: rgba(209,164,90,0.04); stroke: ${P.bronze}; stroke-width: 2.4; stroke-linejoin: round; }
    #case .d { fill: none; stroke: ${P.verdigris}; stroke-width: 1.6; }
    #case .dl { font: 500 24px "AW Oswald", "AW Sans", sans-serif; fill: ${P.verdigris}; letter-spacing: 1px; }
    #case .dial { fill: none; stroke: ${P.bronze}; stroke-width: 1.8; opacity: 0.7; }
    #ct { position: absolute; left: 980px; top: 210px; width: 800px; height: 800px; z-index: 23; opacity: 0; background: radial-gradient(ellipse at 50% 50%, #e9e2d2 0%, #cfc6b2 70%, #b9ae98 100%); border-radius: 400px; }
    #scan { position: absolute; left: 980px; top: 210px; width: 800px; height: 6px; z-index: 27; background: ${P.verdigris}; opacity: 0; box-shadow: 0 0 24px ${P.verdigris}; }
    #tooth { position: absolute; left: 1240px; top: 400px; z-index: 30; opacity: 0; }
    #tooth svg { width: 540px; height: 360px; overflow: visible; }
    #tooth path { fill: rgba(209,164,90,0.18); stroke: ${P.bronze}; stroke-width: 4; stroke-linejoin: round; }
    #tooth .file { fill: none; stroke: ${P.verdigris}; stroke-width: 5; stroke-linecap: round; }
    #stars { position: absolute; left: 1010px; top: 300px; z-index: 30; opacity: 0; }
    #stars svg { width: 740px; height: 500px; overflow: visible; }
    #stars .arc { fill: none; stroke: ${P.bronze}; stroke-width: 2; }
    #stars .st { fill: ${P.bone}; }
    #stars .ln { fill: none; stroke: ${P.bronze}; stroke-width: 1.5; opacity: 0.6; }
    #stars text { font: 500 17px "AW Plex Mono", "AW Sans", sans-serif; fill: ${P.bronze}; letter-spacing: 1px; }
    #tabs { position: absolute; left: 150px; top: 640px; z-index: 31; opacity: 0; }
    #tabs .i { font: 500 22px/1.5 "AW Plex Mono", "AW Sans", sans-serif; color: rgba(241,233,214,0.75); letter-spacing: 1px; }
    ${st.css}`,
    html: `
    <div id="bg"></div>
    ${bed.html}
    <div id="frags"><svg viewBox="0 0 1920 1080">${frags}</svg></div>
    <div id="ct"></div>
    ${big.html}${small.html}
    <div id="scan"></div>
    <div id="case"><svg viewBox="0 0 820 560">
      <polygon class="s" points="470,120 790,40 790,420 470,500" />
      <polygon class="t" points="150,40 470,120 470,500 150,420" transform="translate(0,0)" />
      <polygon class="f" points="150,40 470,120 470,500 150,420" />
      <ellipse class="dial" cx="310" cy="310" rx="110" ry="110" />
      <ellipse class="dial" cx="310" cy="310" rx="70" ry="70" />
      <line class="d" x1="150" y1="470" x2="470" y2="470" /><line class="d" x1="150" y1="462" x2="150" y2="478" /><line class="d" x1="470" y1="462" x2="470" y2="478" />
      <text class="dl" x="290" y="515">34 cm</text>
      <line class="d" x1="120" y1="40" x2="120" y2="420" /><line class="d" x1="112" y1="40" x2="128" y2="40" /><line class="d" x1="112" y1="420" x2="128" y2="420" />
      <text class="dl" x="40" y="240">18</text>
      <line class="d" x1="640" y1="80" x2="640" y2="200" /><line class="d" x1="632" y1="80" x2="648" y2="80" /><line class="d" x1="632" y1="200" x2="648" y2="200" />
      <text class="dl" x="655" y="150">9</text>
    </svg></div>
    <div id="tooth"><svg viewBox="0 0 540 360"><path d="M60,300 L230,40 L250,40 L420,300 Z" /><path class="file" id="file" d="M190,150 L330,230 M200,120 L340,200 M210,90 L350,170" /></svg></div>
    <div id="stars"><svg viewBox="0 0 740 500">
      <path class="arc" d="M60,420 A340 340 0 0 1 680,420" />
      ${Array.from({ length: 36 }, (_, i) => { const a = Math.PI * (1 + i / 35); const x = 370 + 340 * Math.cos(a), y = 460 + 340 * Math.sin(a) * -1; return `<line class="ln" x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(370 + 310 * Math.cos(a)).toFixed(0)}" y2="${(460 + 310 * Math.sin(a) * -1).toFixed(0)}" />`; }).join("")}
      ${[[150, 150, "HYADES"], [330, 70, "PLEIADES"], [520, 140, "SIRIUS"], [610, 260, "ARCTURUS"], [120, 290, "ORION"]].map(([x, y, n]) => `<circle class="st" cx="${x}" cy="${y}" r="6" /><text x="${x + 14}" y="${y + 6}">${n}</text>`).join("")}
    </svg></div>
    <div class="lab" id="l82" style="left:150px;top:118px"><div class="a">කැබලි</div><div class="b">82</div><div class="c">ඒවායින් 4ක ගියර් තියෙනවා</div></div>
    <div class="lab" id="l13" style="left:1560px;top:240px"><div class="a">ලොකුම ගියරය</div><div class="b">13 cm · දත් 223</div></div>
    <div class="lab" id="l1" style="left:1560px;top:820px"><div class="a">පොඩිම ගියරය</div><div class="b">&lt; 1 cm</div></div>
    <div class="lab" id="lct" style="left:1560px;top:520px"><div class="a">2005 · එක්ස්රේ පරීක්ෂණය</div><div class="b">ඇතුළේ තියෙන ගියර්</div></div>
    ${tablet.html}
    <div id="tabs"><div class="i">…ΤΟΥ ΜΗΝΟΣ · ΗΜΕΡΑΙ Λ · ΤΟΥ ΕΤΟΥΣ…</div><div class="i">…ΓΝΩΜΗ · ΤΟΠΟΣ · ΩΡΑ…</div></div>
    ${st.html}
    ${C.html}
    ${cp.html}`,
    js: `
    ${C.js}
    ${bed.js}
    ${cp.js}
    ${big.js}${small.js}${tablet.js}
    tl.fromTo("#frags", { opacity: 0 }, { opacity: 1, duration: 1.2 }, 0.3);
    tl.fromTo("#frags .g", { opacity: 0.3 }, { opacity: 1, duration: 0.6, stagger: 0.2 }, ${r(t0 + 4.2)});
    tl.fromTo("#l82", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6 }, ${r(t0 + 0.3)});
    tl.to("#l82", { opacity: 0, duration: 0.5 }, ${r(t1 - 0.2)});
    tl.fromTo("#case", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" }, ${r(t1 + 0.2)});
    tl.fromTo("#case .dl", { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 1.6 }, ${r(t1 + 1.4)});
    tl.to("#case", { opacity: 0.18, duration: 0.8 }, ${r(t2 - 0.1)});
    tl.fromTo("#big", { opacity: 0, scale: 0.92, transformOrigin: "50% 50%" }, { opacity: 0.95, scale: 1, duration: 1.2, ease: "power2.out" }, ${r(t2)});
    tl.to("#big-g", { rotation: 90, duration: ${r(dur - t2)}, ease: "none" }, ${r(t2)});
    tl.fromTo("#l13", { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t2 + 1.6)});
    tl.fromTo("#small", { opacity: 0, scale: 0.5, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, ${r(t2 + 6.6)});
    tl.fromTo("#l1", { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t2 + 6.8)});
    tl.to("#l13, #l1", { opacity: 0, duration: 0.5 }, ${r(t3 - 0.2)});
    tl.to("#big", { opacity: 0.3, duration: 0.6 }, ${r(t3)});
    tl.fromTo("#tooth", { opacity: 0, scale: 0.8, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" }, ${r(t3)});
    tl.fromTo("#file", { strokeDasharray: 300, strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 1.2, ease: "power1.inOut" }, ${r(t3 + 1.2)});
    tl.to("#tooth", { opacity: 0, duration: 0.5 }, ${r(t4 - 0.2)});
    tl.to("#big", { opacity: 0.9, duration: 0.4 }, ${r(t4)});
    tl.fromTo("#ct", { opacity: 0 }, { opacity: 0.9, duration: 0.8 }, ${r(t4 + 0.2)});
    tl.to("#big path, #big circle, #big line", { stroke: "#1a2230", duration: 0.6 }, ${r(t4 + 0.3)});
    tl.fromTo("#scan", { opacity: 0.9, y: 0 }, { opacity: 0.9, y: 790, duration: 2.6, ease: "power1.inOut" }, ${r(t4 + 0.5)});
    tl.to("#scan", { opacity: 0, duration: 0.4 }, ${r(t4 + 3.1)});
    tl.fromTo("#lct", { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: 0.6 }, ${r(t4 + 0.6)});
    tl.to("#lct, #ct", { opacity: 0, duration: 0.6 }, ${r(t5 - 0.2)});
    tl.to("#big path, #big circle, #big line", { stroke: "${P.bronze}", duration: 0.5 }, ${r(t5 - 0.2)});
    tl.to("#big, #small", { opacity: 0.25, duration: 0.8 }, ${r(t5)});
    tl.to("#big", { opacity: 0.14, duration: 0.6 }, ${r(t6)});
    tl.to("#tab", { opacity: 1, duration: 0.3 }, ${r(t5 + 0.3)});
    ${draw("tab", t5 + 0.4, 1.6)}
    tl.fromTo("#tabs", { opacity: 0 }, { opacity: 1, duration: 0.6 }, ${r(t5 + 1.4)});
    tl.to("#tabs", { opacity: 0, duration: 0.5 }, ${r(t6 - 0.2)});
    tl.fromTo("#stars", { opacity: 0 }, { opacity: 1, duration: 0.8 }, ${r(t6)});
    tl.fromTo("#stars .arc", { strokeDasharray: 1100, strokeDashoffset: 1100 }, { strokeDashoffset: 0, duration: 1.6, ease: "power1.inOut" }, ${r(t6)});
    tl.to("#tab, #stars", { opacity: 0, duration: 0.7 }, ${r(t7 - 0.2)});
    tl.to("#frags", { opacity: 0.3, duration: 0.7 }, ${r(t7 - 0.2)});
    ${st.js}
    ${dimAll}
    tl.to("#st", { opacity: 0, duration: 0.8 }, ${r(dur - 0.9)});`,
    audio: [
      { id: "vo", src: "assets/vo/N03.mp3", start: 0, dur: r(dur), vol: 1 },
      sfx("tick", t0 + 4.2, 0.2), sfx("tick", t0 + 4.4, 0.2), sfx("tick", t0 + 4.6, 0.2), sfx("tick", t0 + 4.8, 0.2),
      sfx("creak", t1 + 0.3, 0.2), sfx("pop", t1 + 1.4, 0.12), sfx("pop", t1 + 3.0, 0.12), sfx("pop", t1 + 4.6, 0.12),
      sfx("ratchet", t2 + 0.1, 0.22), sfx("chime", t2 + 1.6, 0.1), sfx("pop", t2 + 6.6, 0.12),
      sfx("tick", t3 + 1.2, 0.2), sfx("tick", t3 + 1.7, 0.2), sfx("tick", t3 + 2.2, 0.2),
      sfx("whoosh-short", t4 + 0.3, 0.16), sfx("wash", t4 + 0.5, 0.12),
      sfx("key-press", t5 + 1.4, 0.1), sfx("chime", t6 + 0.2, 0.1), sfx("impact-bass-1", t7 + 0.3, 0.14),
    ],
  };
}
