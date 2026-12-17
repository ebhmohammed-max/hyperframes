// Plate rule, checked by program: every Tamil word on a plate of script/fx_table.mjs must be said in the line the plate belongs to
// (as a whole word or as the beginning of a longer word form). Figures are not checked (the voice says them in words).
//   node tools/platecheck.mjs [N11 N12 …]     prints each word that the line does not say
import { readFileSync } from "node:fs";
const FX = (await import("../script/fx_table.mjs")).default;
const LINES = JSON.parse(readFileSync(new URL("../script/lines.json", import.meta.url), "utf8"));
const only = new Set(process.argv.slice(2));
const strs = (v, out = []) => { if (typeof v === "string") out.push(v); else if (Array.isArray(v)) v.forEach((x) => strs(x, out)); else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) if (!["k", "reuse", "after", "only", "cuts"].includes(k)) strs(x, out); return out; };
const CLS = new Set(["hi", "hl", "dim", "red", "no", "yes", ""]);
let bad = 0;
for (const [clip, rows] of Object.entries(FX)) {
  if (only.size && !only.has(clip)) continue;
  for (const [q, fx] of Object.entries(rows)) {
    const l = LINES.find((x) => x.clip === clip && x.q === +q); if (!l) { console.log(clip, q, "no such line"); bad++; continue; }
    const said = l.say.split(/[\s.,;:?!()"'–-]+/).filter(Boolean);
    for (const t of strs({ p: fx.p, stat: fx.stat })) {
      if (CLS.has(t)) continue;
      for (const w of t.split(/[\s.,;:?!()"'–\/-]+/).filter(Boolean)) {
        if (/^[0-9,]+$/.test(w) || ["கி", "பி", "மு", "ஆம்"].includes(w)) continue;
        if (!said.some((s) => s.startsWith(w))) { console.log(`${clip} line ${q}: "${w}" (plate "${t}")`); bad++; }
      }
    }
  }
}
console.log(bad ? bad + " words not said" : "every plate word is said in its line");
