// EP47: land outline for the maps (window widened to take in North America; EP45 wrote the tool). Reads Natural Earth land (world-atlas land-50m, public domain) and writes film/land.json:
// every ring that touches the window lon −135…160, lat −25…74, rounded to 0.01°, tiny islets dropped. No political borders are
// drawn anywhere in this film: the maps show land, sea, deserts, mountains, towns and routes only.
//   node tools/landgen.mjs /tmp/wa     (after: cd /tmp/wa && npm pack world-atlas@2 topojson-client@3, both untarred)
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const WA = process.argv[2] || "/tmp/wa";
const require = createRequire(import.meta.url);
const topo = require(join(WA, "topojson-client-3.1.0/package/dist/topojson-client.js"));
const world = JSON.parse(readFileSync(join(WA, "world-atlas-2.0.2/package/land-50m.json"), "utf8"));
const land = topo.feature(world, world.objects.land);
const W = [-135, 160, -25, 74], out = [];
const geoms = land.type === "FeatureCollection" ? land.features.map((f) => f.geometry) : [land.geometry];
for (const g of geoms) for (const poly of g.type === "Polygon" ? [g.coordinates] : g.coordinates) for (const ring of poly) {
  let x0 = 999, x1 = -999, y0 = 999, y1 = -999;
  for (const [x, y] of ring) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 < W[0] || x0 > W[1] || y1 < W[2] || y0 > W[3]) continue;
  if (x1 - x0 < 0.25 && y1 - y0 < 0.25) continue;
  const flat = []; let px = null, py = null;
  for (const [x, y] of ring) { const a = Math.round(x * 100) / 100, b = Math.round(y * 100) / 100; if (a === px && b === py) continue; flat.push(a, b); px = a; py = b; }
  if (flat.length >= 8) out.push(flat);
}
writeFileSync(join(dirname(fileURLToPath(import.meta.url)), "../film/land.json"), JSON.stringify(out));
console.log(out.length, "rings,", out.reduce((s, r) => s + r.length / 2, 0), "points");
