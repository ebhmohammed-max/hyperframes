// Builds film/maps/europe.json (coastlines and a few present-day country outlines, as rings of [lon, lat]) from Natural Earth
// 1:50m data (npm world-atlas, public domain).  Run once:  cd /tmp/geo && npm i world-atlas topojson-client && node <this file> /tmp/geo
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const req = createRequire(join(process.argv[2] || "/tmp/geo", "x.js"));
const topo = req("world-atlas/countries-50m.json"), { feature } = req("topojson-client");
const BOX = [-32, 8, 130, 83]; // lon0, lat0, lon1, lat1
const clipEdge = (ring, inside, cut) => { const out = []; for (let i = 0; i < ring.length; i++) { const a = ring[i], b = ring[(i + 1) % ring.length], ia = inside(a), ib = inside(b); if (ia) out.push(a); if (ia !== ib) out.push(cut(a, b)); } return out; };
const clip = (ring) => {
  let g = ring.slice(0, -1);
  const X = (v) => (a, b) => { const t = (v - a[0]) / (b[0] - a[0]); return [v, a[1] + t * (b[1] - a[1])]; }, Y = (v) => (a, b) => { const t = (v - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), v]; };
  g = clipEdge(g, (p) => p[0] >= BOX[0], X(BOX[0])); if (g.length < 3) return null;
  g = clipEdge(g, (p) => p[0] <= BOX[2], X(BOX[2])); if (g.length < 3) return null;
  g = clipEdge(g, (p) => p[1] >= BOX[1], Y(BOX[1])); if (g.length < 3) return null;
  g = clipEdge(g, (p) => p[1] <= BOX[3], Y(BOX[3])); if (g.length < 3) return null;
  return g;
};
const simp = (g, tol) => { const out = [g[0]]; for (let i = 1; i < g.length; i++) { const p = g[i], q = out.at(-1); if (Math.hypot((p[0] - q[0]) * 0.62, p[1] - q[1]) >= tol || i === g.length - 1) out.push(p); } return out; };
const area = (g) => { let s = 0; for (let i = 0; i < g.length; i++) { const a = g[i], b = g[(i + 1) % g.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s / 2); };
const rings = (geom, tol, minA) => {
  const polys = geom.type === "Polygon" ? [geom.coordinates] : geom.type === "MultiPolygon" ? geom.coordinates : [];
  const out = [];
  for (const poly of polys) for (const ring of poly) { const c = clip(ring); if (!c) continue; const s = simp(c, tol); if (s.length >= 4 && area(s) >= minA) out.push(s.map(([a, b]) => [Math.round(a * 100) / 100, Math.round(b * 100) / 100])); }
  return out;
};
const land = rings(feature(topo, topo.objects.land).features[0].geometry, 0.05, 0.012);
const WANT = { SE: "Sweden", CH: "Switzerland", ES: "Spain", PT: "Portugal", IE: "Ireland", GB: "United Kingdom", TR: "Turkey", CY: "Cyprus", N_CY: "N. Cyprus", NL: "Netherlands", BE: "Belgium", LU: "Luxembourg", FR: "France", IT: "Italy", IS: "Iceland" };
const C = {};
for (const f of feature(topo, topo.objects.countries).features) { const k = Object.keys(WANT).find((x) => WANT[x] === f.properties.name); if (k) C[k] = rings(f.geometry, 0.05, 0.004); }
const out = join(dirname(fileURLToPath(import.meta.url)), "europe.json");
writeFileSync(out, JSON.stringify({ src: "Natural Earth 1:50m via world-atlas (public domain); present-day outlines", box: BOX, land, c: C }));
console.log("land rings", land.length, "points", land.reduce((s, g) => s + g.length, 0), Object.entries(C).map(([k, v]) => k + ":" + v.length).join(" "));
