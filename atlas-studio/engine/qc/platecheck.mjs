// QC — every word shown on a plate/caption value must be spoken in its line.
// usage: node qc/platecheck.mjs <episode-dir>
import { readFileSync } from "node:fs";
import { join } from "node:path";

const fold = (w) => {
  // crude English inflection fold (the reference folds inflected forms only)
  if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 4 && /(sh|ch|ss|x|z)es$/.test(w)) return w.slice(0, -2);
  if (w.length > 5 && w.endsWith("ed")) {
    const s = w.slice(0, -2);
    return /([bcdfglmnprtl])\1$/.test(s) ? s.slice(0, -1) : s; // stopped -> stop ("crossed" -> "cross")
  }
  if (w.length > 5 && w.endsWith("ing")) {
    const s = w.slice(0, -3);
    return /([bcdfglmnprst])\1$/.test(s) ? s.slice(0, -1) : s; // running -> run
  }
  if (w.length > 3 && w.endsWith("s") && !/(ss|us|is)$/.test(w)) return w.slice(0, -1);
  return w;
};
const norm = (s) =>
  String(s).toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/).filter(Boolean)
    .map(fold);

const ROOT = process.argv[2];
const ep = JSON.parse(readFileSync(join(ROOT, "episode.json"), "utf8"));
let issues = 0;
for (const clip of ep.clips) {
  for (const l of clip.lines) {
    const spoken = new Set(norm(l.text));
    const shown = [];
    const cue = l.cue || {};
    if (cue.type === "number" && cue.label) shown.push(...String(cue.label).split(/\s+/));
    if (cue.type === "type" && cue.words) shown.push(...cue.words);
    if (cue.type === "map" && cue.places) for (const p of cue.places) shown.push(...String(p.name).split(/\s+/));
    for (const w of norm(shown.join(" "))) {
      if (!spoken.has(w)) {
        console.log(`${clip.id} line ${l.q}: on-screen word "${w}" is not spoken in the line`);
        issues++;
      }
    }
  }
}
console.log(issues ? `PLATECHECK: ${issues} issue(s)` : "PLATECHECK: clean");
process.exit(issues ? 1 : 0);
