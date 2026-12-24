// Which map names could stand under a row of chips? A coarse list to look at, not a verdict (17 Dec 2026: N22 line 1 and N80 line 2
// had chips lying on town names; tools/overlap.mjs looks only at number cards and year plates).
//   node tools/mapgen.mjs --check ; node tools/statwidth.mjs ; node tools/chipmap.mjs [clips…]
// The chips stand in a centred block 1,660 px wide from y = 320 (film/fx.mjs, .fx-chs); a chip is its text (tools/statwidth.json)
// plus 78 px, with 32 px between chips, about 120 px high. The picture under the chips is taken from `reuse` and `cuts` (the
// number of cuts at or before the chips' first sentence). It does not know which names are already drawn at that moment.
import fs from "fs"; import path from "path"; import { fileURLToPath, pathToFileURL } from "url";
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, "..");
const FX = (await import(pathToFileURL(path.join(ROOT, "script/fx_table.mjs")))).default;
const BOX = JSON.parse(fs.readFileSync(path.join(HERE, "mapboxes.json"), "utf8")), W = JSON.parse(fs.readFileSync(path.join(HERE, "statwidth.json"), "utf8"));
const want = process.argv.slice(2), D = 24; let n = 0, seen = 0;
for (const [c, ls] of Object.entries(FX)) {
  if (want.length && !want.includes(c)) continue;
  for (const [q, l] of Object.entries(ls)) {
    const re = l.reuse || [], cuts = l.cuts || [];
    for (const p of (l.p || []).filter((p) => p.k === "chips")) {
      const f = p.from ?? 0, u = p.until ?? 99;
      // every picture that is on screen between the chips' first and last sentence
      const pics = new Set(); re.forEach((nm, i) => { const a = i === 0 ? -1 : cuts[i - 1] ?? 99, b = cuts[i] ?? 99; if (a < u && b > f) pics.add(nm); });
      const maps = [...pics].filter((x) => x.startsWith("m_")).map((x) => x.slice(2)); if (!maps.length) continue;
      seen++;
      // rows of chips
      const ws = p.w.map((t) => Math.min(1540, (W.chip?.[t] ?? t.length * 40) + 78)); const rows = [[]];
      for (const w of ws) { const r = rows[rows.length - 1], sum = r.reduce((a, b) => a + b + 32, 0); if (r.length && sum + w + 32 > 1660) rows.push([w]); else r.push(w); }
      const boxes = rows.map((r, i) => { const tot = r.reduce((a, b) => a + b + 32, 0); return [960 - tot / 2, 320 + i * 122, 960 + tot / 2, 320 + i * 122 + 122]; });
      for (const m of maps) {
        const hit = (BOX[m] || []).filter(([, x0, y0, x1, y1]) => boxes.some((b) => x0 - D < b[2] && b[0] < x1 + D && y0 - D < b[3] && b[1] < y1 + D)).map((b) => b[0]);
        if (hit.length) { n++; console.log(`${c} q${q} map ${m}: chips [${p.w.join(" | ")}] (${rows.length} row${rows.length > 1 ? "s" : ""}, sentences ${f}–${u === 99 ? "end" : u}) may lie on: ${hit.join(", ")}`); }
      }
    }
  }
}
console.log(`${seen} chip plates over a map; ${n} to look at`);
