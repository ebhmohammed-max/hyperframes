// Builds film/maps/ocean.json for EP25 from Natural Earth (public domain):
//   world: land rings (1:50m, npm world-atlas) for the Indian Ocean box;  south: land rings (1:10m) and the sea deeper than 200 m (1:10m bathymetry K_200)
// Run:  cd /tmp/geo && npm i world-atlas topojson-client
//       gh api -H "Accept: application/vnd.github.raw" repos/nvkelso/natural-earth-vector/contents/geojson/ne_10m_land.geojson > land10.geojson
//       gh api -H "Accept: application/vnd.github.raw" repos/nvkelso/natural-earth-vector/contents/geojson/ne_10m_bathymetry_K_200.geojson > b200.geojson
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
const WORLD = [-12, -60, 162, 50], SOUTH = [68, -1, 90, 20];
const land50 = [feature(topo, topo.objects.land).features[0].geometry];
const land10 = JSON.parse(readFileSync(join(DIR, "land10.geojson"), "utf8")).features.map((f) => f.geometry);
const deep = JSON.parse(readFileSync(join(DIR, "b200.geojson"), "utf8")).features.map((f) => f.geometry);
const out = {
  note: "Natural Earth (public domain). world.land 1:50m; south.land 1:10m; south.deep and world.deep = sea deeper than 200 m (1:10m bathymetry K_200), polygons with holes.",
  world: { box: WORLD, land: rings(land50, WORLD, 0.12, 0.05, 100), deep: polys(deep, WORLD, 0.25, 0.3, 100) },
  south: { box: SOUTH, land: rings(land10, SOUTH, 0.012, 0.0004, 1000), deep: polys(deep, SOUTH, 0.02, 0.002, 1000) },
};
const s = JSON.stringify(out);
if (OUT) writeFileSync(OUT, s);
console.log("world land", out.world.land.length, "deep", out.world.deep.length, "south land", out.south.land.length, "deep", out.south.deep.length, "bytes", s.length);
