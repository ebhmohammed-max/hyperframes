// Atlas Studio V2 film generator — image-based cinematic episodes.
//   node engine/gen-film.mjs <episode-dir> C01 [C02 …]
// Schema (episode.json): clips[].lines[] carry `img` (1–3 plate names, files in
// <episode-dir>/img/<name>.jpg) and optional fx: { letter|stat|quote|doc|map }.
// Alignment: narration/align.json (a0/a1/un per line; un = sentence units).
// Visuals: engine/photo.mjs (shot language, letterbox, grain, SFX, subtitles).
// Everything static HTML + paused GSAP — deterministic, render-safe.
import { mkdirSync, writeFileSync, copyFileSync, existsSync, readdirSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { r, rng, esc, syl, units, scene, writeProject } from "./lib.mjs";
import { buildShots, filmLook, subtitles, letterProp, sfx, roomTone, MOVES, PUNCH, HOLD } from "./photo.mjs";

const ENGINE = join(dirname(fileURLToPath(import.meta.url)));
const STUDIO = join(ENGINE, "..");
const ROOT = process.argv[2];
const IDS = process.argv.slice(3);
if (!ROOT || !IDS.length) { console.error("usage: node gen-film.mjs <episode-dir> C01 …"); process.exit(1); }
const J = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const EP = J("episode.json"), ALIGN = J("narration/align.json");
const K = JSON.parse(readFileSync(join(STUDIO, "profiles", "looks", `${J("profile.json").look}.json`), "utf8"));
const FF = K.fonts.map((f) =>
  `@font-face{font-family:"${f.family}";src:url("assets/fonts/${f.file}") format("woff2");font-weight:${f.weight};font-display:block;}`).join("\n    ");
const imgFile = (name) => join(ROOT, "img", `${name}.jpg`);
const CARD = 5.6; // chapter card seconds
const BAR = 104;

/** Sentence i of line w starts here (film clock). Falls back to a weight estimate. */
function U(w, i, lead) {
  const S = units(w.l.text);
  if (i >= S.length) throw new Error(`line q${w.q}: sentence ${i} asked, has ${S.length}`);
  if (w.a.un && w.a.un.length === S.length) return r(lead + w.a.un[i][0]);
  const tot = S.reduce((n, x) => n + syl(x), 0);
  const off = S.slice(0, i).reduce((n, x) => n + syl(x), 0);
  return r(lead + w.a.a0 + ((w.a.a1 - w.a.a0) * off) / tot);
}

for (const cid of IDS) {
  const clip = EP.clips.find((c) => c.id === cid), ci = EP.clips.indexOf(clip);
  const A = ALIGN[cid];
  if (!A) throw new Error(`no align data for ${cid}`);
  const L = clip.lines.map((l, q) => ({ ...l, q }));
  const isHook = clip.sec === "HOOK", hasCard = !!clip.title;
  const lead = hasCard ? CARD + 0.25 : 0.4;
  const D = r(lead + A.dur + 0.6);
  const rand = rng(1100 + ci * 17);
  const win = L.map((l, i) => {
    const a = A.lines[l.q] || A.lines[i];
    return { q: l.q, t0: r(lead + a.a0), t1: r(lead + a.a1), end: r(i + 1 < L.length ? lead + (A.lines[l.q + 1] || A.lines[i + 1]).a0 : D), a, l };
  });

  // ── shots: one per picture named in the line, cut at sentence starts ──
  const shots = [];
  let mv = Math.floor(rand() * MOVES.length), pk = 0;
  for (const w of win) {
    const names = (w.l.img || []).filter((n) => existsSync(imgFile(n)));
    if (!names.length) { if (shots.length) shots.at(-1).t1 = r(w.end - 0.14); continue; }
    const from = shots.length ? r(Math.max(0, w.t0 - 0.14)) : 0, to = r(w.end - 0.14), k = names.length;
    const S = units(w.l.text);
    const starts = w.a.un && w.a.un.length === S.length ? w.a.un.map((u) => lead + u[0]) : null;
    const cuts = [];
    for (let j = 1; j < k; j++) {
      const target = from + ((to - from) * j) / k;
      const near = starts ? starts.filter((p) => Math.abs(p - target) < (to - from) / k / 2.6).sort((x, y) => Math.abs(x - target) - Math.abs(y - target))[0] : null;
      cuts.push(r(Math.max(from + 1.3, near ?? target)));
    }
    const E = [from, ...cuts, to];
    names.forEach((n, j) => {
      mv = (mv + 1 + Math.floor(rand() * 3)) % MOVES.length;
      shots.push({ plate: n, t0: r(E[j]), t1: r(E[j + 1]), cut: j > 0 ? 1 : 0, q: w.q, ...MOVES[mv] });
    });
  }
  if (!shots.length) throw new Error(`${cid}: no pictures (check img/ files against line img names)`);
  shots[0].t0 = 0; shots.at(-1).t1 = D;
  // long holds → punch-in crops of the same picture
  {
    const allP = win.flatMap((w) => [w.t0 - 0.14, ...(w.a.un || []).slice(1).map((u) => lead + u[0])]);
    const outS = [];
    for (const s of shots) {
      const dur = s.t1 - s.t0, k = Math.min(3, Math.ceil(dur / HOLD));
      if (k < 2) { outS.push(s); continue; }
      const E = [s.t0];
      for (let j = 1; j < k; j++) {
        const target = s.t0 + (dur * j) / k;
        const near = allP.filter((p) => Math.abs(p - target) < dur / k / 2.5 && p - E.at(-1) >= 3.2 && s.t1 - p >= 3.2).sort((x, y) => Math.abs(x - target) - Math.abs(y - target))[0];
        E.push(r(near ?? target));
      }
      E.push(s.t1);
      for (let j = 0; j < k; j++) {
        if (j === 0) outS.push({ ...s, t1: E[1] });
        else { pk = (pk + 1) % PUNCH.length; outS.push({ ...s, t0: E[j], t1: E[j + 1], cut: 1, ...PUNCH[pk] }); }
      }
    }
    shots.length = 0; shots.push(...outS);
  }
  const missing = [...new Set(shots.map((s) => s.plate))].filter((n) => !existsSync(imgFile(n)));
  if (missing.length) throw new Error(`${cid}: missing images: ${missing.join(", ")}`);

  // hook cuts hard and quick; chapters breathe with long film dissolves
  const P = buildShots(shots, {
    src: (s) => `assets/img/${s.plate}.jpg`,
    trans: (i, s) => (isHook
      ? (s.cut ? { type: i % 2 ? "zoom" : "fade", d: 0.2 } : { type: "fade", d: 0.32 })
      : s.cut ? { type: "fade", d: 0.5 } : { type: "fade", d: 0.9 }),
  });
  const LOOK = filmLook({ D, rand, bar: BAR });
  const picCss = `    ${P.css}\n${LOOK.css}`;
  const picHtml = P.html + LOOK.html;
  const picJs = P.js + LOOK.js;

  // ── captions (subtitles above the bottom bar) ──
  const CAP = subtitles(win, { lead, kit: { fontText: K.fontText, ink: K.ink } });

  // ── overlay: chapter card + fx plates ──
  let ovlCss = `    ${FF}\n    .ovl-dim { position: absolute; left: 0; top: ${BAR}px; width: 1920px; height: ${1080 - 2 * BAR}px; background: radial-gradient(ellipse at 50% 42%, rgba(8,10,12,0.88) 0%, rgba(6,8,10,0.93) 70%); opacity: 0; z-index: 45; }`;
  let ovlHtml = "", ovlJs = "";
  const audio = [];
  if (hasCard) {
    const t = (clip.title.main || ""), fs = [...t].length <= 30 ? 88 : [...t].length <= 44 ? 72 : 60;
    ovlCss += `
    #k-card { position: absolute; inset: 0; z-index: 80; }
    #k-in { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
    #k-eyebrow { position: absolute; left: 0; top: 300px; width: 1920px; text-align: center; font: 600 30px/1.5 "${K.fontText}", sans-serif; color: ${K.accent}; letter-spacing: 0.32em; text-transform: uppercase; opacity: 0; }
    #k-main { position: absolute; left: 120px; top: 380px; width: 1680px; text-align: center; font: 800 ${fs}px/1.12 "${K.fontDisplay}", sans-serif; color: ${K.ink}; letter-spacing: -0.01em; text-wrap: balance; text-shadow: 0 8px 40px rgba(0,0,0,0.9); opacity: 0; }
    #k-rule { position: absolute; left: 760px; top: 560px; width: 400px; height: 3px; background: ${K.accent}; transform-origin: 50% 50%; }
    #k-num { position: absolute; left: 0; top: 600px; width: 1920px; text-align: center; font: 600 26px/1.5 "${K.fontText}", sans-serif; color: rgba(232,236,239,0.55); letter-spacing: 0.24em; opacity: 0; }`;
    ovlHtml += `    <div id="k-card" class="clip" data-start="0" data-duration="${r(CARD)}" data-track-index="5" data-layout-allow-overflow>
      <div id="k-in">
        <div id="k-eyebrow">${esc(clip.title.eyebrow || "ATLAS UNDERSTORY")}</div>
        <div id="k-main">${esc(clip.title.main)}</div>
        <div id="k-rule"></div>
        <div id="k-num">${esc(clip.title.sub || "")}</div>
      </div>
    </div>\n`;
    ovlJs += `      tl.fromTo("#k-in", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out" }, 0);
      tl.fromTo("#k-eyebrow", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, 0.5);
      tl.fromTo("#k-main", { opacity: 0, scale: 1.06, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }, 0.75);
      tl.fromTo("#k-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: "expo.out" }, 1.25);
      tl.fromTo("#k-num", { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" }, 1.55);
      tl.to("#k-in", { opacity: 0, y: -22, duration: 0.45, ease: "power2.in" }, ${r(CARD - 0.5)});\n`;
    audio.push(sfx("whoosh-cinematic", 0.35, 0.14, D), sfx("impact-bass-1", 0.95, 0.2, D));
  }
  // fx plates per line
  let n = 0;
  for (const w of win) {
    const fx = w.l.fx; if (!fx) continue;
    const t0 = r(Math.max(0.05, w.t0 - 0.1)), tE = r(Math.min(D - 0.05, w.end - 0.12));
    if (fx.letter) {
      // a prop persists past its own line: it plays from its anchor sentence into
      // the following lines, stopping before the next fx line (or at its own dur)
      const at = fx.letter.at != null ? U(w, fx.letter.at, lead) : t0;
      const nextFx = win.find((x) => x.q > w.q && x.l.fx && x.q !== w.q);
      const cap = nextFx ? nextFx.t0 - 0.25 : D - 0.35;
      const end = Math.min(D - 0.35, Math.max(tE, Math.min(at + (fx.letter.dur || 7), Math.max(cap, tE))));
      const d = end - at;
      if (d < 2.5) continue;
      const LP = letterProp({ id: `lp${++n}`, t: at, dur: d, lines: fx.letter.lines || 3, kit: K });
      ovlCss += `\n${LP.css}`;
      ovlHtml += `\n${LP.html}`;
      ovlJs += `\n${LP.js}`;
      audio.push(...LP.sfx.map((s) => ({ ...s, start: r(s.start), dur: r(s.dur) })));
    }
    if (fx.stat) {
      const st = fx.stat, at = st.at != null ? U(w, st.at, lead) : t0, id = `st${++n}`;
      ovlCss += `\n    #${id} { position: absolute; inset: 0; z-index: 50; }
    #${id}-b { position: absolute; left: 130px; top: 300px; width: 700px; }
    #${id}-v { font: 800 170px/1 "${K.fontDisplay}", sans-serif; color: ${K.ink}; letter-spacing: -0.02em; opacity: 0; }
    #${id}-l { margin-top: 12px; font: 600 38px/1.4 "${K.fontText}", sans-serif; color: ${K.accent}; opacity: 0; }
    #${id}-s { margin-top: 18px; font: 400 26px/1.4 "${K.fontText}", sans-serif; color: rgba(232,236,239,0.55); opacity: 0; }`;
      ovlHtml += `\n    <div id="${id}" class="clip" data-start="${r(at - 0.1)}" data-duration="${r(tE - at + 0.2)}" data-track-index="6" data-layout-allow-overflow>
      <div id="${id}-b"><div id="${id}-v">${esc(st.big)}</div><div id="${id}-l">${esc(st.label)}</div><div id="${id}-s">${esc(st.source || "")}</div></div>
    </div>\n`;
      ovlJs += `\n      tl.fromTo("#${id}-v", { opacity: 0, scale: 1.3, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: "power3.out" }, ${r(at)});
      tl.fromTo("#${id}-l", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, ${r(at + 0.3)});
      tl.fromTo("#${id}-s", { opacity: 0 }, { opacity: 1, duration: 0.35 }, ${r(at + 0.55)});
      tl.to("#${id}-b", { opacity: 0, x: -30, duration: 0.35, ease: "power2.in" }, ${r(tE - 0.4)});\n`;
      audio.push(sfx("impact-bass-2", at, 0.18, D));
    }
    if (fx.quote) {
      const qo = fx.quote, at = qo.at != null ? U(w, qo.at, lead) : t0, id = `qo${++n}`;
      ovlCss += `\n    #${id} { position: absolute; inset: 0; z-index: 50; }
    #${id}-b { position: absolute; left: 290px; top: 200px; width: 1340px; }
    #${id}-m { height: 60px; font: 800 150px/1 "${K.fontDisplay}", serif; color: ${K.accent}; opacity: 0; }
    #${id}-t { display: inline-block; font: 600 52px/1.5 "${K.fontDisplay}", serif; color: ${K.ink}; text-wrap: balance; opacity: 0; }
    #${id}-s { margin-top: 26px; font: 600 28px/1.5 "${K.fontText}", sans-serif; color: ${K.accent}; opacity: 0; }`;
      ovlHtml += `\n    <div id="${id}" class="clip" data-start="${r(at - 0.1)}" data-duration="${r(tE - at + 0.2)}" data-track-index="6" data-layout-allow-overflow>
      <div id="${id}-b"><div id="${id}-m">“</div><div id="${id}-t">${esc(qo.t)}</div><div id="${id}-s">${esc(qo.src)}</div></div>
    </div>\n`;
      ovlJs += `\n      tl.fromTo("#${id}-m", { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, ${r(at)});
      tl.fromTo("#${id}-t", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, ${r(at + 0.18)});
      tl.fromTo("#${id}-s", { opacity: 0 }, { opacity: 1, duration: 0.35 }, ${r(at + 0.5)});
      tl.to("#${id}-b", { opacity: 0, y: -24, duration: 0.35, ease: "power2.in" }, ${r(tE - 0.4)});\n`;
      audio.push(sfx("whoosh", at, 0.12, D));
    }
    if (fx.doc) {
      const d = fx.doc, id = `dc${++n}`, rows = d.rows.slice(0, 5);
      const a0 = d.from != null ? Math.max(t0, U(w, d.from, lead) - 0.1) : t0;
      const a1 = d.until != null ? Math.min(tE, U(w, d.until, lead) - 0.1) : tE;
      if (a1 - a0 < 1.5) continue;
      ovlCss += `\n    #${id} { position: absolute; inset: 0; z-index: 50; }
    #${id}-b { position: absolute; left: 180px; top: 170px; width: 1560px; }
    #${id}-k { font: 600 30px/1.5 "${K.fontText}", sans-serif; letter-spacing: 0.08em; color: ${K.accent}; text-transform: uppercase; opacity: 0; }
    #${id}-rule { margin: 14px 0 24px 0; width: 300px; height: 3px; background: ${K.accent}; transform-origin: 0% 50%; }
    #${id} .row { font: 600 45px/1.5 "${K.fontText}", sans-serif; color: ${K.ink}; white-space: nowrap; opacity: 0; margin-bottom: 10px; }
    #${id} .row.hi { color: ${K.accent}; } #${id} .row.dim { color: rgba(232,236,239,0.5); }
    #${id}-f { margin-top: 20px; font: 400 26px/1.5 "${K.fontText}", sans-serif; color: rgba(232,236,239,0.55); opacity: 0; }`;
      ovlHtml += `\n    <div id="${id}" class="clip" data-start="${r(a0)}" data-duration="${r(a1 - a0)}" data-track-index="6" data-layout-allow-overflow>
      <div id="${id}-b"><div id="${id}-k">${esc(d.k)}</div><div id="${id}-rule"></div>${rows.map(([t, , cls]) => `<div class="row ${cls || ""}">${esc(t)}</div>`).join("")}<div id="${id}-f">${esc(d.foot || "")}</div></div>
    </div>\n`;
      ovlJs += `\n      tl.fromTo("#${id}-k", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }, ${r(a0 + 0.2)});
      tl.fromTo("#${id}-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "expo.out" }, ${r(a0 + 0.4)});\n`;
      rows.forEach(([t, at2], k) => {
        const T = at2 != null ? Math.min(a1 - 1.0, Math.max(a0 + 0.6 + k * 0.25, U(w, at2, lead) - 0.05)) : a0 + 0.7 + k * 0.3;
        ovlJs += `      tl.fromTo("#${id} .row:nth-child(${k + 3})", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, ${r(T)});\n`;
      });
      ovlJs += `      tl.fromTo("#${id}-f", { opacity: 0 }, { opacity: 1, duration: 0.35 }, ${r(Math.min(a1 - 0.8, a0 + 1.2))});
      tl.to("#${id}-b", { opacity: 0, y: -20, duration: 0.35, ease: "power2.in" }, ${r(a1 - 0.4)});\n`;
      audio.push(sfx("riser", a0, 0.1, D));
    }
  }

  // dim behind plates: a scrim that breathes with any fx span
  // (kept simple: present only when the clip has fx lines)
  if (win.some((w) => w.l.fx)) {
    ovlHtml = `    <div id="ovl-dim" data-layout-ignore></div>\n` + ovlHtml;
    const spans = [];
    for (const w of win) { const fx = w.l.fx; if (!fx) continue; spans.push([Math.max(0.05, w.t0 - 0.1), Math.min(D - 0.05, w.end - 0.12)]); }
    spans.sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const s of spans) { if (merged.length && s[0] <= merged.at(-1)[1] + 0.4) merged.at(-1)[1] = Math.max(merged.at(-1)[1], s[1]); else merged.push([...s]); }
    for (const [a0, a1] of merged) {
      ovlJs += `      tl.to("#ovl-dim", { opacity: 1, duration: 0.35, ease: "power2.out" }, ${r(a0)});
      tl.to("#ovl-dim", { opacity: 0, duration: 0.35, ease: "power2.in" }, ${r(a1 - 0.38)});\n`;
    }
  }

  // ── audio: narration + room tone + sfx ──
  audio.unshift({ id: "vo", src: `assets/vo/${clip.id}.mp3`, start: lead, dur: r(A.dur), vol: 1 });
  audio.push(roomTone(D, 0.045));

  // ── write the project (assets copied as real files: symlinks don't survive the compositor) ──
  const dir = join(ROOT, "film", clip.id);
  rmSync(dir, { recursive: true, force: true });
  const A2 = join(dir, "assets");
  for (const sub of ["fonts", "vendor", "sfx", "tex", "img", "vo"]) mkdirSync(join(A2, sub), { recursive: true });
  copyFileSync(join(ROOT, "narration", `${clip.id}.mp3`), join(A2, "vo", `${clip.id}.mp3`));
  for (const f of readdirSync(join(ENGINE, "assets", "fonts"))) copyFileSync(join(ENGINE, "assets", "fonts", f), join(A2, "fonts", f));
  copyFileSync(join(ENGINE, "assets", "vendor", "gsap.min.js"), join(A2, "vendor", "gsap.min.js"));
  for (const f of readdirSync(join(ENGINE, "assets", "sfx"))) copyFileSync(join(ENGINE, "assets", "sfx", f), join(A2, "sfx", f));
  copyFileSync(join(ENGINE, "assets", "tex", "grain.png"), join(A2, "tex", "grain.png"));
  for (const s of shots) if (!existsSync(join(A2, "img", `${s.plate}.jpg`))) copyFileSync(imgFile(s.plate), join(A2, "img", `${s.plate}.jpg`));

  writeProject(dir, {
    title: `${EP.id} ${clip.id}`, dur: D, bg: "#000",
    hosts: [
      { id: "pic", z: 1 },
      { id: "ovl", z: 40 },
      { id: "cap", z: 70 },
    ],
    audio,
    compositions: {
      pic: scene({ id: "pic", css: `    ${FF}\n${picCss}`, html: picHtml, js: picJs }),
      ovl: scene({ id: "ovl", css: `    ${ovlCss}`, html: ovlHtml, js: ovlJs }),
      cap: scene({ id: "cap", css: `    ${FF}\n${CAP.css}`, html: CAP.html, js: CAP.js }),
    },
  });
  console.log(`${cid}: ${D}s, ${shots.length} shots (${[...new Set(shots.map((s) => s.plate))].length} images), ${CAP.groups.length} caption groups, ${audio.length} audio tracks`);
}
