// Which map names could stand under a plate? A coarse list to look at, not a verdict.
//   node tools/mapgen.mjs --check     first: writes tools/mapboxes.json (the box of every name on every map)
//   node tools/statwidth.mjs          and: tools/statwidth.json (real widths of the card values)
//   node tools/overlap.mjs [clips…]
// For every line of script/fx_table.mjs that shows a map (reuse: "m_<name>") and has a number card (top left) or a year plate
// (top right), it prints the names of that map whose box meets the plate's box, 24 px of camera drift allowed. It does not know
// WHEN the map and the plate are on the screen: a line with two pictures may show the map only after the plate has left.
// Found by eye on 16 Dec 2026 (N63 lines 2 and 5, N68 line 6); this tool is the net for the clips not yet seen.
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, "..");
const FX = (await import(pathToFileURL(path.join(ROOT, "script/fx_table.mjs")))).default;
const { tw } = await import(pathToFileURL(path.join(ROOT, "film/annal.mjs")));
const BOX = JSON.parse(fs.readFileSync(path.join(HERE, "mapboxes.json"), "utf8")), W = JSON.parse(fs.readFileSync(path.join(HERE, "statwidth.json"), "utf8"));
const want = process.argv.slice(2), D = 24; let n = 0;
const meet = (a, b) => a[0] - D < b[2] && b[0] < a[2] + D && a[1] - D < b[3] && b[1] < a[3] + D;
for (const [c, ls] of Object.entries(FX)) {
  if (want.length && !want.includes(c)) continue;
  for (const [q, l] of Object.entries(ls)) {
    const maps = (l.reuse || []).filter((x) => x.startsWith("m_")).map((x) => x.slice(2)); if (!maps.length) continue;
    const plates = [];
    for (const s of l.stat ? (Array.isArray(l.stat[0]) ? l.stat : [l.stat]) : []) {
      const bw = W.stat[s[0]] ?? tw(s[0]) * 104, px = bw > 1702 ? Math.floor(108 * 1702 / bw) : 108, w = Math.max(bw * px / 108, tw(s[1]) * 36, tw(s[2] || "") * 27);
      const h = 32 + px * 1.2 + 14 + 48 + (s[2] ? 39 : 0);
      plates.push([`card "${s[0]}"`, s[5] === "r" ? [1856 - w - 78, 150, 1856, 150 + h] : [64, 150, 142 + w, 150 + h]]);
    }
    for (const p of l.p || []) if (p.k === "year") {
      const era = /^(கி\.மு\.|கி\.பி\.) /.test(p.y), w = Math.max((era ? 210 : 0) + 88 * (era ? p.y.length - 6 : p.y.length), tw(p.sub || "") * 37);
      plates.push([`year "${p.y}"`, [1834 - w, 128, 1834, p.sub ? 300 : 250]]);
    }
    for (const m of maps) for (const [what, r] of plates) for (const [t, ...b] of BOX[m] || []) if (meet(r, b)) { n++; console.log(`${c} line ${q}: map ${m}, ${what} [${r.map(Math.round)}] meets "${t}" [${b}]`); }
  }
}
console.log(n + " places to look at");
