// Adds picture-language fields to the fx object of script lines without touching the spoken text.
//   node tools/addfx.mjs '[["N09",5,"reuse: [\"name\"]"], …]'     (clip, line number, text to put inside the fx braces)
// A line that already has the first key of the addition is left alone. Run `node script/build.mjs` afterwards.
import { readFileSync, writeFileSync } from "node:fs";
const ADD = JSON.parse(process.argv[2]);
const { CLIPS } = await import(process.cwd() + "/script/script.mjs");
const len = {}; for (const c of CLIPS) c.lines.forEach((l, q) => (len[c.id + ":" + q] = l.length));
let done = 0;
for (let k = 0; k < 8; k++) {
  const f = `script/ch0${k}.mjs`; const src = readFileSync(f, "utf8").split("\n"); let clip = null, q = -1, n = 0;
  for (let i = 0; i < src.length; i++) {
    const m = src[i].match(/\{ id: "(N\d\d)"/); if (m) { clip = m[1]; q = -1; continue; }
    if (!/^    \["/.test(src[i])) continue; q++;
    const a = ADD.find((x) => x[0] === clip && x[1] === q); if (!a) continue;
    const key = a[2].split(":")[0]; if (new RegExp("[{ ,]" + key + ": ").test(src[i].slice(src[i].lastIndexOf('", ')))) { console.log("has", clip, q, key); continue; }
    const L = len[clip + ":" + q], s = src[i];
    if (L === 4) { if (!s.endsWith(" }],")) throw new Error("tail " + clip + q); src[i] = s.slice(0, -4) + ", " + a[2] + " }],"; }
    else { if (!s.endsWith('"],')) throw new Error("tail " + clip + q); src[i] = s.slice(0, -2) + ', ""'.repeat(3 - L) + ", { " + a[2] + " }],"; }
    n++; done++;
  }
  if (n) writeFileSync(f, src.join("\n"));
}
console.log("added", done, "of", ADD.length);
