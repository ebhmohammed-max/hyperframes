// Atlas Studio engine — episode generator.
// One narration clip -> one HyperFrames project in film/<clip>/.
//   node engine/gen-episode.mjs <episode-dir> [clip ids...]
// Reads:  <episode-dir>/episode.json  (clips, lines, cues)
//         <episode-dir>/narration/align.json  (line windows from audio)
//         <episode-dir>/profile.json  (channel profile; falls back to engine default)
// Writes: <episode-dir>/film/<clip>/{index.html, compositions/*.html, hyperframes.json}
//         <episode-dir>/assets/  (fonts/vendor/sfx staged from the engine, vo/, plates/)
// Visual language: every cue is a code-built scene with motion (SCENEWRIGHT L1/L2/L5):
// plates are stills, ALL text and movement live in code, nothing is a static slide.
import { mkdirSync, writeFileSync, copyFileSync, existsSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, rng, esc, syl, units, chunks, scene, index, writeProject } from "./lib.mjs";

const ENGINE = join(dirname(fileURLToPath(import.meta.url)));
const J = (p) => JSON.parse(readFileSync(p, "utf8"));

const cam = (mv, id, t0, t1) =>
  `      tl.fromTo("#${id}", { scale: ${mv.a[0]}, x: ${mv.a[1]}, y: ${mv.a[2]} }, { scale: ${mv.b[0]}, x: ${mv.b[1]}, y: ${mv.b[2]}, duration: ${r(t1 - t0)}, ease: "none", transformOrigin: "${mv.o}" }, ${r(t0)});`;

/** Caption engine: chunks each line by syllable weight within its measured window. */
function buildCaptions(win, P) {
  let html = "", js = "", n = 0;
  const caps = [];
  for (const w of win) {
    const U = units(w.l.cap || w.l.text);
    const un = w.a.un && w.a.un.length === U.length ? w.a.un : null;
    const totW = U.reduce((s, u) => s + syl(u), 0);
    let acc = 0;
    U.forEach((u, ui) => {
      const u0 = un ? w.t0 + (un[ui][0] - w.a.a0) : w.t0 + ((w.t1 - w.t0) * acc) / totW;
      const u1 = un ? w.t0 + (un[ui][1] - w.a.a0) : w.t0 + ((w.t1 - w.t0) * (acc + syl(u))) / totW;
      acc += syl(u);
      const ch = chunks(u, P.captions.maxChars), cw = ch.reduce((s, c) => s + syl(c), 0);
      let a2 = 0;
      for (const c of ch) {
        caps.push({ text: c, t0: r(u0 + ((u1 - u0) * a2) / cw), vEnd: r(u0 + ((u1 - u0) * (a2 + syl(c))) / cw), q: w.q });
        a2 += syl(c);
      }
    });
  }
  // merge short neighbours inside one line (two short lines may share the screen)
  const merged = [];
  for (const c of caps) {
    const p = merged.at(-1);
    if (p && p.q === c.q && [...(p.text + " " + c.text)].length <= 40) { p.text += " " + c.text; p.vEnd = c.vEnd; }
    else merged.push({ ...c });
  }
  for (const c of merged) {
    const id = `cc${++n}`;
    const dur = Math.max(0.3, c.vEnd - c.t0 + 0.12);
    html += `    <div id="${id}" class="a-cap clip" data-start="${c.t0}" data-duration="${r(dur)}" data-track-index="${1 + (n % 2)}"><div id="${id}-in" class="a-in">${esc(c.text)}</div></div>\n`;
    js += `      tl.fromTo("#${id}-in", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.18, ease: "power2.out" }, ${c.t0});\n` +
          `      tl.to("#${id}-in", { opacity: 0, duration: 0.16, ease: "power2.in" }, ${r(Math.max(c.t0, c.vEnd - 0.04))});\n`;
  }
  return { html, js, count: n };
}

/** Big-number stat card (cue type "number"): count-up then settle. */
function cueNumber(cue, w, P, rand, exitT) {
  const id = `v${w.q}`;
  const t0 = w.t0, t1 = exitT;
  const num = cue.value, label = cue.label || "";
  const html = `    <div id="${id}" class="v-num clip" data-start="${r(t0 - 0.25)}" data-duration="${r(t1 - t0 + 0.25)}" data-track-index="${1 + (w.q % 2)}">
      <div id="${id}-kb" class="v-kb">
        <div id="${id}-val" class="v-val">${esc(num)}</div>
        <div id="${id}-lab" class="v-lab">${esc(label)}</div>
      </div>
    </div>\n`;
  const js = `      tl.fromTo("#${id}-kb", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, ${r(t0 - 0.2)});
      tl.fromTo("#${id}-val", { scale: 1.35, opacity: 0, y: 26 }, { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: "back.out(1.4)" }, ${r(t0)});
      tl.fromTo("#${id}-lab", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, ${r(t0 + 0.35)});
      tl.fromTo("#${id}-kb", { scale: 0.94 }, { scale: 1.045, duration: ${r((t1 - t0) * 0.72)}, ease: "none" }, ${r(t0)});
      tl.to("#${id}-kb", { opacity: 0, scale: 1.07, duration: 0.3, ease: "power2.in" }, ${r(t1 - 0.28)});\n`;
  return { html, js };
}

/** Kinetic typography (cue type "type"): words punch in on the line's beats. */
function cueType(cue, w, P, rand, exitT) {
  const id = `t${w.q}`;
  const words = cue.words || [];
  const span = w.t1 - w.t0;
  const per = Math.max(0.22, Math.min(0.6, span / Math.max(words.length, 1)));
  let html = `    <div id="${id}" class="v-type clip" data-start="${r(w.t0 - 0.2)}" data-duration="${r(exitT - w.t0 + 0.25)}" data-track-index="${1 + (w.q % 2)}"><div id="${id}-kb" class="v-kb">\n`;
  let js = `      tl.fromTo("#${id}-kb", { opacity: 0 }, { opacity: 1, duration: 0.2 }, ${r(w.t0 - 0.15)});\n`;
  words.forEach((word, i) => {
    const wid = `${id}-w${i}`;
    const t = r(w.t0 + i * per);
    html += `      <div id="${wid}" class="v-word${i % 2 ? " v-word-alt" : ""}">${esc(word)}</div>\n`;
    js += `      tl.fromTo("#${wid}", { opacity: 0, y: 46, rotate: ${i % 2 ? 1.5 : -1.5} }, { opacity: 1, y: 0, rotate: 0, duration: 0.34, ease: "back.out(1.6)" }, ${t});\n`;
  });
  js += `      tl.to("#${id}-kb", { scale: 1.03, duration: ${r(Math.max(0.3, exitT - w.t0 - 0.35))}, ease: "none" }, ${r(w.t0)});
      tl.to("#${id}-kb", { opacity: 0, y: -22, duration: 0.26, ease: "power2.in" }, ${r(exitT - 0.24)});\n`;
  html += `    </div></div>\n`;
  return { html, js };
}

/** Code-drawn map (cue type "map"): route draws itself, places pop as reached. */
function cueMap(cue, w, P, rand, exitT) {
  const id = `m${w.q}`;
  const pts = cue.route || [];
  const places = cue.places || [];
  const total = pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0) || 1;
  const d = `M ${pts.map((p) => p.join(" ")).join(" L ")}`;
  let html = `    <div id="${id}" class="v-map clip" data-start="${r(w.t0 - 0.25)}" data-duration="${r(w.end - w.t0 + 0.25)}" data-track-index="${1 + (w.q % 2)}">
      <svg id="${id}-svg" viewBox="0 0 1920 1080">
        <g id="${id}-sea">` + (cue.graticule || []).map((g) =>
          `<line x1="${g[0]}" y1="0" x2="${g[0]}" y2="1080" class="m-grid"/><line x1="0" y1="${g[1]}" x2="1920" y2="${g[1]}" class="m-grid"/>`).join("") + `</g>
        <path id="${id}-route" d="${d}" pathLength="100" class="m-route"/>
        ${places.map((p, i) => `<g id="${id}-p${i}" class="m-place"><circle cx="${p.x}" cy="${p.y}" r="7" class="m-dot"/><text x="${p.x + 16}" y="${p.y + 8}" class="m-name">${esc(p.name)}</text></g>`).join("")}
      </svg>
    </div>\n`;
  const drawDur = Math.max(1.2, Math.min(3.5, (w.t1 - w.t0) * 0.72));
  let js = `      tl.fromTo("#${id}-route", { strokeDasharray: "100 120", strokeDashoffset: 110 }, { strokeDashoffset: 0, duration: ${r(drawDur)}, ease: "power1.inOut" }, ${r(w.t0)});
      tl.fromTo("#${id}-svg", { opacity: 0 }, { opacity: 1, duration: 0.3 }, ${r(w.t0 - 0.2)});\n`;
  places.forEach((p, i) => {
    const t = r(w.t0 + drawDur * ((i + 1) / (places.length + 1)));
    js += `      tl.fromTo("#${id}-p${i}", { opacity: 0, scale: 0.4, transformOrigin: "${p.x}px ${p.y}px" }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, ${t});\n`;
  });
  const mv = P.motion.moves[Math.floor(rand() * P.motion.moves.length)];
  js += cam(mv, `${id}-svg`, w.t0, exitT);
  js += `      tl.to("#${id}", { opacity: 0, duration: 0.28, ease: "power2.in" }, ${r(exitT - 0.27)});\n`;
  return { html, js };
}

/** Still plate (cue type "plate"): camera move over a generated image. */
function cuePlate(cue, w, P, rand, exitT) {
  const id = `p${w.q}`;
  const mv = P.motion.moves[Math.floor(rand() * P.motion.moves.length)];
  const t0 = w.t0, t1 = exitT;
  const html = `    <div id="${id}" class="v-plate clip" data-start="${r(t0 - 0.3)}" data-duration="${r(t1 - t0 + 0.3)}" data-track-index="${1 + (w.q % 2)}">
      <div id="${id}-kb" class="v-kb"><img src="assets/plates/${esc(cue.src)}" alt="" /></div>
    </div>\n`;
  const js = `      tl.fromTo("#${id}", { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.out" }, ${r(t0 - 0.25)});
${cam(mv, `${id}-kb`, t0, t1)}
      tl.to("#${id}", { opacity: 0, duration: 0.3, ease: "power1.in" }, ${r(t1 - 0.3)});\n`;
  return { html, js };
}

const CUES = { number: cueNumber, type: cueType, map: cueMap, plate: cuePlate };

function buildClip(clip, ci, ep, P, ROOT) {
  const A = J(join(ROOT, "narration", "align.json"))[clip.id];
  if (!A) throw new Error(`no align data for ${clip.id} — run align.py first`);
  const L = clip.lines.map((l, q) => ({ ...l, q }));
  const lead = P.timing.lead + (clip.title ? 4.4 : 0);
  const D = r(lead + A.dur + P.timing.tail);
  const rand = rng(1100 + ci * 17);

  // ── line windows on the film clock
  const win = L.map((l, i) => {
    const a = A.lines[l.q] || A.lines[i];
    return {
      q: l.q, t0: r(lead + a.a0), t1: r(lead + a.a1),
      end: r(i + 1 < L.length ? lead + (A.lines[l.q + 1] || A.lines[i + 1]).a0 : D),
      a, l,
    };
  });

  // ── visuals: one cue per line; a line without a cue HOLDS the previous visual
  // (exit = the next cue's entrance, never the line's own end)
  let picHtml = "", picJs = "";
  const cueWins = win.filter((w) => w.l.cue && CUES[w.l.cue.type]);
  cueWins.forEach((w, k) => {
    const next = cueWins[k + 1];
    const exit = next ? Math.max(w.t1 + 0.15, next.t0 - 0.25) : w.end;
    const b = CUES[w.l.cue.type](w.l.cue, w, P, rand, exit);
    picHtml += b.html; picJs += b.js;
  });

  // ── title card (its own composition, mounted only when the clip opens a chapter)
  const titleScene = clip.title
    ? scene({
        id: "title",
        css: `${P._fontcss}
    #root { display: flex; align-items: center; justify-content: center; }
    .t-eyebrow { font: 600 30px/1 "${P.look.fontText}"; color: ${P.look.accent}; letter-spacing: 0.3em; text-transform: uppercase; margin-bottom: 26px; }
    .t-main { font: 800 96px/1.08 "${P.look.fontDisplay}"; color: ${P.look.ink}; letter-spacing: -0.01em; text-wrap: balance; text-align: center; padding: 0 140px; }`,
        html: `    <div id="ttl-in">\n      <div class="t-eyebrow">${esc(clip.title.eyebrow || "")}</div>\n      <div class="t-main">${esc(clip.title.main)}</div>\n    </div>\n`,
        js: `      tl.fromTo("#ttl-in", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 0.3);\n      tl.to("#ttl-in", { opacity: 0, y: -20, duration: 0.4, ease: "power2.in" }, ${r(lead - 0.5)});\n`,
      })
    : null;

  // ── captions + ground
  const C = buildCaptions(win, P);
  const css = `${P._fontcss}
    .v-kb { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 18px; }
    .v-val { font: 800 ${P.look.statSize}px/1 "${P.look.fontDisplay}"; color: ${P.look.ink}; letter-spacing: 0; text-shadow: 0 6px 40px rgba(0,0,0,0.45); }
    .v-lab { font: 600 ${Math.round(P.look.statSize * 0.28)}px/1.3 "${P.look.fontText}"; color: ${P.look.accent}; letter-spacing: 0.14em; text-transform: uppercase; }
    .v-type .v-kb { flex-direction: row; gap: 26px; flex-wrap: wrap; padding: 0 160px; }
    .v-word { font: 800 ${P.look.typeSize}px/1.1 "${P.look.fontDisplay}"; color: ${P.look.ink}; }
    .v-word-alt { color: ${P.look.accent}; }
    .v-plate img { width: 100%; height: 100%; object-fit: cover; }
    .v-title { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
    .m-route { fill: none; stroke: ${P.look.accent}; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; filter: drop-shadow(0 0 8px rgba(0,0,0,0.5)); }
    .m-dot { fill: ${P.look.ink}; stroke: ${P.look.ground}; stroke-width: 2; }
    .m-name { font: 600 34px "${P.look.fontText}"; fill: ${P.look.ink}; paint-order: stroke; stroke: rgba(0,0,0,0.55); stroke-width: 5px; }
    .m-grid { stroke: ${P.look.grid || "rgba(255,255,255,0.07)"}; stroke-width: 1; }
    .v-map svg { position: absolute; inset: 0; width: 100%; height: 100%; }`;
  const bg = scene({
    id: "bg",
    css: `    #root { background: ${P.look.ground}; }
    .bg-vig { position: absolute; inset: 0; background: radial-gradient(ellipse 120% 90% at 50% 42%, transparent 55%, rgba(0,0,0,0.5) 100%); }`,
    html: `    <div class="bg-vig"></div>\n`,
  });
  const pic = scene({ id: "pic", css, html: picHtml, js: picJs });
  const cap = scene({
    id: "cap",
    css: `    ${P._fontcss}
    .a-cap { position: absolute; left: ${P.captions.left}px; width: ${1920 - 2 * P.captions.left}px; bottom: ${P.captions.bottom}px; text-align: center; }
    .a-in { opacity: 0; font: 600 ${P.captions.fontSize}px/1.4 "${P.look.fontText}"; color: #fff; text-wrap: balance; text-shadow: 0 0 5px rgba(0,0,0,0.95), 0 2px 12px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.75); }`,
    html: C.html, js: C.js,
  });

  // ── audio: narration + room tone
  const audio = [
    { id: "vo", src: `assets/vo/${clip.id}.mp3`, start: lead, dur: r(A.dur), vol: 1 },
    { id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(D - 0.02), vol: P.audio.roomVol },
  ];

  // ── write the project
  const dir = join(ROOT, "film", clip.id);
  const compositions = { bg, pic, cap };
  const hosts = [
    { id: "bg", z: 1 },
    ...(titleScene ? [{ id: "title", z: 2, dur: r(lead - 0.1) }] : []),
    { id: "pic", z: 3 },
    { id: "cap", kind: "captions", z: 4 },
  ];
  if (titleScene) compositions.title = titleScene;
  writeProject(dir, {
    title: `${ep.id} ${clip.id}`, dur: D, bg: P.look.ground, lang: P.language,
    registry: P.registry,
    hosts,
    audio,
    compositions,
  });
  // assets are copied into the project as real files: the render compositor
  // resolves scripts through its own server root and does not follow the
  // project symlink (checked empirically; the reference's symlink pattern
  // belonged to their CLI version). Only this clip's narration is staged.
  const dst = join(dir, "assets");
  rmSync(dst, { recursive: true, force: true });
  for (const sub of ["fonts", "vendor", "sfx", "plates"]) {
    mkdirSync(join(dst, sub), { recursive: true });
    const S = join(ROOT, "assets", sub);
    if (existsSync(S)) for (const f of readdirSync(S)) copyFileSync(join(S, f), join(dst, sub, f));
  }
  mkdirSync(join(dst, "vo"), { recursive: true });
  copyFileSync(join(ROOT, "narration", `${clip.id}.mp3`), join(dst, "vo", `${clip.id}.mp3`));
  return { id: clip.id, D, lines: L.length, caps: C.count };
}

function stageAssets(ROOT, P) {
  const A = join(ROOT, "assets");
  for (const d of ["fonts", "vendor", "sfx", "plates"]) mkdirSync(join(A, d), { recursive: true });
  for (const f of readdirSync(join(ENGINE, "assets", "fonts"))) copyFileSync(join(ENGINE, "assets", "fonts", f), join(A, "fonts", f));
  copyFileSync(join(ENGINE, "assets", "vendor", "gsap.min.js"), join(A, "vendor", "gsap.min.js"));
  copyFileSync(join(ENGINE, "assets", "sfx", "room-tone.mp3"), join(A, "sfx", "room-tone.mp3"));
  // narration: real files (not a symlink) so check's audio_src_not_found resolves
  const VO = join(A, "vo");
  mkdirSync(VO, { recursive: true });
  const N = join(ROOT, "narration");
  if (existsSync(N))
    for (const f of readdirSync(N).filter((f) => f.endsWith(".mp3"))) copyFileSync(join(N, f), join(VO, f));
}

function main() {
  const ROOT = process.argv[2];
  if (!ROOT) throw new Error("usage: node gen-episode.mjs <episode-dir> [clip ids...]");
  const ep = J(join(ROOT, "episode.json"));
  const P = J(join(ENGINE, "..", "profiles", "default.json"));
  // an episode profile.json overrides the default (top-level keys); it may be
  // just {"look": "lantern-ember"} — everything else inherits
  if (existsSync(join(ROOT, "profile.json"))) Object.assign(P, J(join(ROOT, "profile.json")));
  // adaptive visual identity: P.look may name a kit in profiles/looks/<name>.json
  if (typeof P.look === "string") {
    const kit = J(join(ENGINE, "..", "profiles", "looks", `${P.look}.json`));
    P.look = kit;
    P.lookName = kit.name;
  }
  // fonts + registry resolution
  P._fontcss = P.look.fonts.map((f) =>
    `@font-face{font-family:"${f.family}";src:url("assets/fonts/${f.file}") format("woff2");font-weight:${f.weight};font-display:block;}`).join("\n    ");
  stageAssets(ROOT, P);
  const want = process.argv.slice(3);
  for (const [ci, clip] of ep.clips.entries()) {
    if (want.length && !want.includes(clip.id)) continue;
    const b = buildClip(clip, ci, ep, P, ROOT);
    console.log(`${b.id}: ${b.D}s, ${b.lines} lines, ${b.caps} captions`);
  }
}
main();
