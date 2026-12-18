// Builds film/europe.json for EP27 from Natural Earth 1:50m (public domain, npm world-atlas): country polygons clipped to the box 8°W–24°E, 37.5–51.5°N.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const req = createRequire("/tmp/geo/x.js");
const topo = req("world-atlas/countries-50m.json"), { feature } = req("topojson-client");
const BOX = [-8, 37.5, 24, 51.5];
const clipEdge = (ring, inside, cut) => { const out = []; for (let i = 0; i < ring.length; i++) { const a = ring[i], b = ring[(i + 1) % ring.length], ia = inside(a), ib = inside(b); if (ia) out.push(a); if (ia !== ib) out.push(cut(a, b)); } return out; };
const clip = (ring) => { let g = ring.slice(0, -1);
  const X = (v) => (a, b) => { const t = (v - a[0]) / (b[0] - a[0]); return [v, a[1] + t * (b[1] - a[1])]; }, Y = (v) => (a, b) => { const t = (v - a[1]) / (b[1] - a[1]); return [a[0] + t * (b[0] - a[0]), v]; };
  g = clipEdge(g, (p) => p[0] >= BOX[0], X(BOX[0])); if (g.length < 3) return null;
  g = clipEdge(g, (p) => p[0] <= BOX[2], X(BOX[2])); if (g.length < 3) return null;
  g = clipEdge(g, (p) => p[1] >= BOX[1], Y(BOX[1])); if (g.length < 3) return null;
  g = clipEdge(g, (p) => p[1] <= BOX[3], Y(BOX[3])); if (g.length < 3) return null; return g; };
const simp = (g, tol) => { const out = [g[0]]; for (let i = 1; i < g.length; i++) { const p = g[i], q = out.at(-1); if (Math.hypot(p[0] - q[0], p[1] - q[1]) >= tol || i === g.length - 1) out.push(p); } return out; };
const area = (g) => { let s = 0; for (let i = 0; i < g.length; i++) { const a = g[i], b = g[(i + 1) % g.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s / 2); };
const out = {};
for (const f of feature(topo, topo.objects.countries).features) {
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates, rings = [];
  for (const poly of polys) { const c = clip(poly[0]); if (!c) continue; const s = simp(c, 0.05); if (s.length >= 4 && area(s) >= 0.03) rings.push(s.map(([a, b]) => [Math.round(a * 100) / 100, Math.round(b * 100) / 100])); }
  if (rings.length) out[f.properties.name] = rings;
}
writeFileSync(process.argv[2], JSON.stringify({ box: BOX, source: "Natural Earth 1:50m via npm world-atlas (public domain)", countries: out }));
console.log(Object.keys(out).join(", "));
