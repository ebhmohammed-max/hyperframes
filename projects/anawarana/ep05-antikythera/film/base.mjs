// AW EP05 — the film's editorial system (LOOK v5): abyss, bronze, verdigris, one display serif, one mono.
// The Antikythera mechanism is a corroded bronze machine pulled out of deep water, so the film is built
// from three materials: abyss (the sea it lay in — the ground), bronze (the machine itself — the
// drawing, the numbers) and verdigris (the green bronze turns — reserved for *measured* data, the
// experiments and counts). Bone is the type; copper is a researcher's reading; ice is our verdict.
import { FONTS, grain, r, sfx, rng } from "./lib.mjs";
export { sfx };

export const P = {
  abyss: "#0a0d12", abyss2: "#10151d", abyss3: "#1a2230", ash: "#7d8794", ash2: "#a6afbb",
  bronze: "#d1a45a", bronze2: "#a97d3b", bronze3: "#6e4f24", gold: "#e8c77a", bone: "#f1e9d6",
  verdigris: "#6fbdb0", verdigris2: "#2f7f79", copper: "#cf7a52", stone: "#b3a894", ice: "#9fc6e8",
  black: "#07080a",
};

const FF = (fam, file, w, style = "normal") => `@font-face{font-family:"${fam}";src:url("assets/fonts/${file}");font-weight:${w};font-style:${style};font-display:block;}`;
export const FONT_CSS = [
  FONTS.sans, FONTS.serif, FONTS.oswald,
  ...[500, 600, 700].flatMap((w) => [FF("AW Cormorant", `cormorant-garamond-latin-${w}-normal.woff2`, w), FF("AW Cormorant", `cormorant-garamond-latin-${w}-italic.woff2`, w, "italic")]),
  ...[400, 500, 600].flatMap((w) => [FF("AW Plex Mono", `ibm-plex-mono-latin-${w}-normal.woff2`, w), FF("AW Plex Mono", `ibm-plex-mono-latin-${w}-italic.woff2`, w, "italic")]),
].join("\n    ");

export const TAG = {
  F: ["සටහන් වූ කරුණ", "#e0b866", "#a8863a"],
  C: ["විද්වතාගේ අදහස", "#d88a5c", "#a85a36"],
  T: ["පරීක්ෂණයෙන්", "#7fc9bd", "#3f8f85"],
  R: ["කතාව හෝ විශ්වාසය", "#b3a894", "#8a7f6c"],
  O: ["අපේ තක්සේරුව", "#9fc6e8", "#5f8fb8"],
};

/** The chrome every clip wears. `chapter` = [n, total]. */
export function chrome({ chapter, dark = true, dur = 60, seed = 7, mark = "ඇන්ටිකිතේරා" }) {
  const fg = dark ? "rgba(244,236,220,0.92)" : "rgba(20,23,28,0.92)";
  const fg2 = dark ? "rgba(244,236,220,0.55)" : "rgba(111,122,135,0.9)";
  const g = grain("grain", dur, rng(seed), { opacity: dark ? 0.13 : 0.1, z: 90 });
  return {
    css: `
    ${FONT_CSS}
    #bar { position: absolute; left: 118px; right: 118px; top: 62px; height: 30px; z-index: 40; }
    #bar .l { position: absolute; left: 0; top: 0; font: 500 22px/1 "AW Sans"; letter-spacing: 1.5px; color: ${fg2}; }
    #bar .l b { color: ${fg}; font-weight: 500; }
    #bar .r { position: absolute; right: 0; top: 0; font: 500 21px/1 "AW Plex Mono"; letter-spacing: 3px; color: ${fg2}; }
    #bar .r b { color: ${fg}; font-weight: 500; }
    #bar .rule { position: absolute; left: 0; right: 0; top: 40px; height: 1px; background: ${dark ? "rgba(244,236,220,0.18)" : "rgba(20,23,28,0.16)"}; }
    #bar .dot { position: absolute; left: -34px; top: 4px; width: 12px; height: 12px; border: 1.5px solid ${fg}; border-radius: 50%; }
    #capwrap { position: absolute; left: 118px; bottom: 96px; width: 1460px; z-index: 50; }
    #capwrap .cb { position: absolute; left: 0; bottom: 0; opacity: 0; }
    #capwrap .ct { font: 500 23px/1 "AW Sans"; letter-spacing: 2px; margin-bottom: 12px; display: flex; align-items: center; gap: 10px; }
    #capwrap .ct i { width: 10px; height: 10px; display: inline-block; }
    #capwrap .cc { font: 500 47px/1.42 "AW Sans"; color: ${dark ? P.bone : P.abyss}; text-shadow: ${dark ? "0 2px 18px rgba(0,0,0,0.55)" : "0 2px 18px rgba(220,198,156,0.65)"}; letter-spacing: 0.2px; }
    #capwrap .cc b { font-weight: 600; color: ${dark ? P.bronze : P.verdigris2}; }
    #vig { position: absolute; inset: 0; z-index: 35; pointer-events: none;
      background: radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 42%, ${dark ? "rgba(0,0,0,0.50)" : "rgba(10,11,13,0.10)"} 100%); }
    ${g.css}`,
    html: `    <div id="vig"></div>
    <div id="bar"><div class="dot"></div><div class="l">අනාවරණය · <b>${mark}</b></div>${chapter[0] ? `<div class="r"><b>${String(chapter[0]).padStart(2, "0")}</b> / ${String(chapter[1]).padStart(2, "0")}</div>` : ""}<div class="rule"></div></div>
${g.html}`,
    js: g.js,
  };
}

/** Caption block per line + its timeline. A = align lines (a0/a1), L = script lines. */
export function caps(L, A, { dark = true, hold = 0.28 } = {}) {
  const blocks = [];
  L.forEach((l, i) => {
    const a = A[i] || { a0: 0, a1: 0 };
    const t = TAG[l.tag] || TAG.F;
    if (l.parts && l.parts.length) {
      l.parts.forEach((pt) => blocks.push({ tag: l.tag, col: t, text: pt.text, a0: pt.a0, a1: pt.a1 }));
    } else {
      blocks.push({ tag: l.tag, col: t, text: l.cap, a0: a.a0, a1: a.a1 });
    }
  });
  const html = `    <div id="capwrap">` + "\n" + blocks.map((b, i) => {
    return `    <div class="cb" id="cb${i}">${b.tag ? `<div class="ct" style="color:${b.col[1]}"><i style="background:${b.col[1]}"></i>${b.col[0]}</div>` : ""}<div class="cc">${b.text}</div></div>`;
  }).join("\n") + `\n    </div>`;
  const js = blocks.map((b, i) => {
    const out = i + 1 < blocks.length ? Math.min(b.a1 + hold, blocks[i + 1].a0 - 0.12) : b.a1 + hold;
    return `      tl.fromTo("#cb${i}", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, ${r(b.a0 - 0.12)});
      tl.to("#cb${i}", { opacity: 0, y: -10, duration: 0.32, ease: "power1.in" }, ${r(out)});`;
  }).join("\n");
  return { html, js };
}

/** Chapter card: a bronze slip with the number, the stamp line and the title. */
export function card(id, { n, stamp, title, sub = "", t = 0, dark = false }) {
  const css = `
    #${id} { position: absolute; inset: 0; z-index: 60; display: flex; align-items: center; justify-content: center; }
    #${id} .in { position: relative; width: 1240px; padding: 54px 64px 58px; background: ${P.bronze}; color: ${P.abyss};
      box-shadow: 0 40px 90px rgba(0,0,0,0.55); }
    #${id} .in:before { content: ""; position: absolute; inset: 12px; border: 1px solid rgba(20,23,28,0.22); }
    #${id} .n { font: 600 30px/1 "AW Sans"; letter-spacing: 4px; color: ${P.bronze3}; }
    #${id} .st { font: 600 27px/1 "AW Sans"; letter-spacing: 0.5px; color: #4a4030; margin-top: 10px; }
    #${id} .ti { font: 700 82px/1.12 "AW Serif"; margin-top: 22px; letter-spacing: -0.5px; }
    #${id} .su { font: 500 30px/1.5 "AW Sans"; color: #4a4030; margin-top: 14px; }
    #${id} .ln { position: absolute; left: 64px; right: 64px; top: 0; height: 6px; background: ${P.verdigris2}; transform-origin: 0 50%; }`;
  const html = `    <div id="${id}"><div class="in"><div class="ln"></div><div class="n">${n}</div><div class="st">${stamp}</div><div class="ti">${title}</div>${sub ? `<div class="su">${sub}</div>` : ""}</div></div>`;
  const js = `
      tl.set("#${id}", { opacity: 0 }, ${t});
      tl.set("#${id}", { opacity: 1 }, ${r(t + 0.01)});
      tl.fromTo("#${id} .in", { opacity: 0, y: 34, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "power3.out" }, ${t});
      tl.fromTo("#${id} .ln", { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power2.inOut" }, ${r(t + 0.1)});
      tl.fromTo("#${id} .n", { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5 }, ${r(t + 0.25)});
      tl.fromTo("#${id} .st", { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5 }, ${r(t + 0.36)});
      tl.fromTo("#${id} .ti", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6 }, ${r(t + 0.5)});
      ${sub ? `tl.fromTo("#${id} .su", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, ${r(t + 0.72)});` : ""}
      tl.to("#${id} .in", { opacity: 0, y: -26, scale: 1.01, duration: 0.5, ease: "power2.in" }, ${r(t + 2.5)});
      tl.set("#${id}", { opacity: 0 }, ${r(t + 3.05)});`;
  return { css, html, js };
}

/** A plate with a slow move. `kb` = [scaleA, xA, yA, scaleB, xB, yB]. */
export function plate(id, src, { z = 5, kb = [1.06, 0, 0, 1.12, 0, -10], t0 = 0, dur = 60, o = "50% 50%" } = {}) {
  const css = `
    #${id} { position: absolute; inset: 0; z-index: ${z}; overflow: hidden; }
    #${id} img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; object-fit: cover; transform-origin: ${o}; }
    #${id} .sc { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10,11,13,0.42) 0%, rgba(10,11,13,0.05) 34%, rgba(10,11,13,0.12) 66%, rgba(10,11,13,0.62) 100%); }`;
  const html = `    <div id="${id}"><img src="${src}" alt="" /><div class="sc"></div></div>`;
  const js = `      tl.fromTo("#${id} img", { scale: ${kb[0]}, x: ${kb[1]}, y: ${kb[2]} }, { scale: ${kb[3]}, x: ${kb[4]}, y: ${kb[5]}, duration: ${dur}, ease: "none" }, ${t0});`;
  return { css, html, js };
}

/** A single-stroke glyph drawn on demand. `d` = svg path, `w` = stroke width in viewBox units. */
export function glyph(id, g, { w = 3.2, color = P.bronze, opacity = 1, x = 0, y = 0, wpx = 700, hpx = 700, z = 20, vb = "0 0 200 200", nodraw = false } = {}) {
  const d = typeof g === "string" ? g : g.d;
  if (typeof g === "object" && g.vb) vb = g.vb;
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${wpx}px; height: ${hpx}px; z-index: ${z}; opacity: ${opacity}; }
    #${id} path { fill: none; stroke: ${color}; stroke-width: ${w}; stroke-linecap: round; stroke-linejoin: round; }`;
  const html = `    <svg id="${id}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet"><path d="${d}"/></svg>`;
  return { css, html, js: nodraw ? "" : `      tl.set("#${id} path", { strokeDasharray: 2400, strokeDashoffset: 2400 }, 0);` };
}

/** Draw-on animation for every path inside a container. */
export function draw(id, t, dur = 1.6, ease = "power2.inOut") {
  return `      tl.to("#${id} path", { strokeDashoffset: 0, duration: ${dur}, ease: "${ease}" }, ${r(t)});`;
}

/** A typewriter reveal for a block of text: splits into spans, then reveals them. */
export function typeText(id, t, { stagger = 0.012 } = {}) {
  return `      { const el = document.querySelector("#${id}"); const txt = el.textContent; el.textContent = "";
        const frag = document.createDocumentFragment(); const spans = [];
        for (const ch of txt) { const s = document.createElement("span"); s.textContent = ch; s.style.opacity = "0"; frag.appendChild(s); spans.push(s); }
        el.appendChild(frag); spans.forEach((s, i) => tl.to(s, { opacity: 1, duration: 0.01 }, ${r(t)} + i * ${stagger})); }`;
}

/** Bottom scrim for captions over a photograph. */
export function scrim(id = "scrim", op = 0.62) {
  return {
    css: `    #${id} { position: absolute; inset: 0; z-index: 33; pointer-events: none; background: linear-gradient(180deg, rgba(10,11,13,0) 42%, rgba(10,11,13,${(op * 0.55).toFixed(3)}) 68%, rgba(10,11,13,${op}) 100%); }`,
    html: `    <div id="${id}"></div>`,
    js: "",
  };
}

/** A number that counts up. kind: int | km | dec1 */
export function counter(id, to, t, dur = 1.1, kind = "int") {
  const fmt = kind === "km" ? "Math.round(o.v).toLocaleString('en-US')" : kind === "dec1" ? "o.v.toFixed(1)" : "Math.round(o.v).toLocaleString('en-US')";
  return `      { const o = { v: 0 }; tl.to(o, { v: ${to}, duration: ${dur}, ease: "power2.out", onUpdate: () => { document.querySelector("#${id}").textContent = ${fmt}; } }, ${r(t)}); }`;
}

/** A rubber stamp that lands. */
export function stamp(id, text, { x = 0, y = 0, size = 34, color = "#8e2b1c", rot = -12, t = 0, auto = true } = {}) {
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; z-index: 40; opacity: 0; transform: rotate(${rot}deg); }
    #${id} .in { position: relative; border: 3px solid ${color}; color: ${color}; padding: 10px 18px; font: 600 ${size}px/1 "AW Plex Mono"; letter-spacing: 3px; border-radius: 4px; white-space: nowrap; opacity: 0.9; }
    #${id} .in:after { content: ""; position: absolute; inset: 4px; border: 1px solid ${color}; border-radius: 2px; opacity: 0.6; }`;
  const html = `    <div id="${id}"><div class="in">${text}</div></div>`;
  const js = auto ? `
      tl.fromTo("#${id}", { opacity: 0, scale: 1.7 }, { opacity: 1, scale: 1, duration: 0.28, ease: "power3.in" }, ${r(t)});
      tl.to("#${id}", { opacity: 0.85, duration: 0.2 }, ${r(t + 0.3)});` : "";
  return { css, html, js };
}

/** A big statement: one short line, set in the display serif, centred on its own. */
export function statement(id, text, { t = 0, size = 74, color = P.bone, x = 0, y = 380, w = 1920, align = "center", sub = "", subColor = P.ash2 } = {}) {
  const css = `
    #${id} { position: absolute; left: ${x}px; top: ${y}px; width: ${w}px; z-index: 45; text-align: ${align}; }
    #${id} .a { font: 700 ${size}px/1.18 "AW Serif"; color: ${color}; letter-spacing: -0.5px; }
    #${id} .b { font: 500 30px/1.5 "AW Sans"; color: ${subColor}; margin-top: 18px; letter-spacing: 0.5px; }`;
  const html = `    <div id="${id}"><div class="a">${text}</div>${sub ? `<div class="b">${sub}</div>` : ""}</div>`;
  const js = `
      tl.fromTo("#${id}", { opacity: 0 }, { opacity: 1, duration: 0.01 }, ${r(t)});
      tl.fromTo("#${id} .a", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, ${r(t)});
      ${sub ? `tl.fromTo("#${id} .b", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6 }, ${r(t + 0.35)});` : ""}`;
  return { css, html, js };
}
