// AW EP03 — build every composition from the script, the narration and the scene modules.
//   node film/gen.mjs            all clips: N01 … N09 TITLE END
//   node film/gen.mjs N01 TITLE  only these
// Each clip gets its own folder with index.html (audio), compositions/<ID>.html (the scene) and a
// real copy of shared/ + narration/ under assets/ (hyperframes serves assets over HTTP and does not
// follow symlinks).
import { mkdirSync, writeFileSync, cpSync, rmSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { scene, index, r } from "./lib.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const LINES = (await import("../script/lines.json", { with: { type: "json" } })).default;
const CLIPS = (await import("../script/clips.json", { with: { type: "json" } })).default;
const ALIGN = (await import("../narration/align.json", { with: { type: "json" } })).default;
const only = process.argv.slice(2);

const JOBS = [...CLIPS.map((c) => ({ ...c })), { id: "TITLE", slug: "title", dur: 13 }, { id: "END", slug: "end", dur: 14 }];
for (const c of JOBS) {
  if (only.length && !only.includes(c.id)) continue;
  const isClip = c.id.startsWith("N");
  const L = isClip ? LINES.filter((l) => l.clip === c.id) : [];
  const A = isClip ? ALIGN[c.id].lines : [];
  const dur = isClip ? ALIGN[c.id].dur : c.dur;
  const mod = await import(`./${isClip ? "s" + c.id.slice(1) : c.id.toLowerCase()}.mjs`);
  const s = mod.default({ A, L, dur, clip: c });
  // One room-tone bed under every clip: without it the pauses between sentences are dead silence,
  // which is the single cheapest-sounding thing a film can do. EP02 did the same at 0.3.
  s.audio.push({ id: "amb", src: "assets/sfx/room-tone.mp3", start: 0, dur: r(dur - 0.02), vol: 0.3, mstart: 0 });
  const OUT = join(ROOT, "film", c.id);
  mkdirSync(join(OUT, "compositions"), { recursive: true });
  writeFileSync(join(OUT, "compositions", c.id + ".html"), scene({ id: c.id, css: s.css, html: s.html, js: s.js }));
  writeFileSync(join(OUT, "index.html"), index({ title: `AW EP03 — ${c.id}`, dur, hosts: [{ id: c.id, dur }], audio: s.audio }));
  writeFileSync(join(OUT, "_still.html"), `<!doctype html><html lang="si"><head><meta charset="utf-8"><script src="assets/vendor/gsap.min.js"></script><style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1920px;height:1080px;overflow:hidden;background:#0b0908}#root{position:relative;width:1920px;height:1080px;overflow:hidden}${s.css}</style></head><body><div id="root" data-width="1920" data-height="1080">${s.html}</div><script>const tl = gsap.timeline({ paused: true });${s.js}\nwindow.tl = tl;</script></body></html>`);
  if (!existsSync(join(OUT, "assets")) || process.env.FRESH) {
    rmSync(join(OUT, "assets"), { recursive: true, force: true });
    cpSync(join(ROOT, "shared"), join(OUT, "assets"), { recursive: true });
    cpSync(join(ROOT, "narration"), join(OUT, "assets", "vo"), { recursive: true });
  }
  console.log(c.id.padEnd(6), "dur", dur.toFixed(2), "audio", s.audio.length, "lines", L.length);
}
