// Builds film/maps/geo.json for EP25 from Natural Earth (public domain):
//   land rings (1:50m, npm world-atlas), the big lakes (Caspian, Aral, Balkhash, Baikal …; 1:10m lakes, scalerank 0–1) and rivers (1:10m centre lines)
//   for the box 20–132°E, 4–62°N.
// Run:  mkdir -p /tmp/geo && cd /tmp/geo && npm i world-atlas topojson-client
//       gh api -H "Accept: application/vnd.github.raw" repos/nvkelso/natural-earth-vector/contents/geojson/ne_10m_rivers_lake_centerlines.geojson > rivers10.geojson
//       gh api -H "Accept: application/vnd.github.raw" repos/nvkelso/natural-earth-vector/contents/geojson/ne_10m_lakes.geojson > lakes10.geojson
//       node <this file> /tmp/geo <out.json>
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const DIR = process.argv[2] || "/tmp/geo", OUT = process.argv[3];
const req = createRequire(join(DIR, "x.js"));
const topo = req("world-atlas/land-50m.json"), { feature } = req("topojson-client");
const clipEdge = (ring, inside, cut) => { const out = []; for (let i = 0; i < ring.length; i++) { const a = ring[i], b = ring[(i + 1) % ring.length], ia = inside(a), ib = inside(b); if (ia) out.push(a); if (ia !== ib) out.push(cut(a, b)); } return out; };
const clipper = (BOX) => (ring) => {
  let g = ring.slice(0, -1);
  const X = (v) => (a, b) => { const t = (v - a[0]) / (b[0] - a[0]); return [v, a[1] + t * (b[1] - a[1])]; }, Y = (v) => (a, b) => { const t = (v - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), v]; };
  g = clipEdge(g, (p) => p[0] >= BOX[0], X(BOX[0])); if (g.length < 3) return null;
  g = clipEdge(g, (p) => p[0] <= BOX[2], X(BOX[2])); if (g.length < 3) return null;
  g = clipEdge(g, (p) => p[1] >= BOX[1], Y(BOX[1])); if (g.length < 3) return null;
  g = clipEdge(g, (p) => p[1] <= BOX[3], Y(BOX[3])); if (g.length < 3) return null;
  return g;
};
const simp = (g, tol) => { const out = [g[0]]; for (let i = 1; i < g.length; i++) { const p = g[i], q = out.at(-1); if (Math.hypot(p[0] - q[0], p[1] - q[1]) >= tol || i === g.length - 1) out.push(p); } return out; };
const area = (g) => { let s = 0; for (let i = 0; i < g.length; i++) { const a = g[i], b = g[(i + 1) % g.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s / 2); };
const polysOf = (geom) => (geom.type === "Polygon" ? [geom.coordinates] : geom.type === "MultiPolygon" ? geom.coordinates : []);
const rnd = (d) => ([a, b]) => [Math.round(a * d) / d, Math.round(b * d) / d];
const rings = (geoms, BOX, tol, minA, d) => { const clip = clipper(BOX), out = []; for (const geom of geoms) for (const poly of polysOf(geom)) for (const ring of poly) { const c = clip(ring); if (!c) continue; const s = simp(c, tol); if (s.length >= 4 && area(s) >= minA) out.push(s.map(rnd(d))); } return out; };
// polygons kept with their holes (evenodd fill)
const polys = (geoms, BOX, tol, minA, d) => { const clip = clipper(BOX), out = []; for (const geom of geoms) for (const poly of polysOf(geom)) { const rs = []; poly.forEach((ring, i) => { const c = clip(ring); if (!c) return; const s = simp(c, tol); if (s.length >= 4 && (i === 0 || area(s) >= minA)) rs.push(s.map(rnd(d))); }); if (rs.length) out.push(rs); } return out; };
const WORLD = [20, 4, 132, 62];
const land50 = [feature(topo, topo.objects.land).features[0].geometry];
const lakes = JSON.parse(readFileSync(join(DIR, "lakes10.geojson"), "utf8")).features.filter((f) => (f.properties.scalerank ?? 9) <= 1).map((f) => f.geometry);
// rivers: every centre line of scalerank ≤ 6 as a faint background net, and the ones the film names kept by name so a map can light them up
const NAMED = { Indus: "indus", Ganges: "ganga", Yamuna: "yamuna", Sutlej: "sutlej", Chenab: "chenab", Ravi: "ravi", Jhelum: "jhelum", Beas: "beas", "Amu  Darya": "amu", Panj: "amu", "Syr  Darya": "syr" };
const inBox = (l) => l.some(([x, y]) => x >= WORLD[0] && x <= WORLD[2] && y >= WORLD[1] && y <= WORLD[3]);
const net = [], named = {};
for (const f of JSON.parse(readFileSync(join(DIR, "rivers10.geojson"), "utf8")).features) {
  if (!f.geometry) continue;
  const ls = (f.geometry.type === "MultiLineString" ? f.geometry.coordinates : [f.geometry.coordinates]).filter((l) => l.length > 1 && inBox(l));
  const key = NAMED[f.properties.name_en] || NAMED[f.properties.name];
  for (const l of ls) {
    if (key) (named[key] ||= []).push(simp(l, 0.02).map(rnd(100)));
    else if ((f.properties.scalerank ?? 9) <= 6 && /River/.test(f.properties.featurecla || "")) net.push(simp(l, 0.06).map(rnd(100)));
  }
}
const out = {
  note: "Natural Earth (public domain). world.land 1:50m; world.lakes 1:10m (scalerank 0-1); rivers 1:10m centre lines (net: scalerank <= 6; named: by river).",
  world: { box: WORLD, land: rings(land50, WORLD, 0.07, 0.03, 100), deep: [], lakes: rings(lakes, WORLD, 0.05, 0.02, 100) },
  rivers: { net, named },
};
const s = JSON.stringify(out);
if (OUT) writeFileSync(OUT, s);
console.log(Object.entries(named).map(([k, v]) => k + ":" + v.length + "/" + v.reduce((n, l) => n + l.length, 0)).join(" "), "| net", net.length, "| land rings", out.world.land.length, "| lakes", out.world.lakes.length, "|", s.length, "bytes");
