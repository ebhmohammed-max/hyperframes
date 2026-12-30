// EP44: the left/right world map. Reads Natural Earth country shapes (world-atlas, 1:50m, public domain), projects them (Equal Earth),
// and writes film/world.json: four SVG paths (right-hand countries, India, the United Kingdom, the other left-hand countries),
// a dot for every left-hand country too small to see, and the projection constants film/world.mjs needs to place a name.
//   node tools/worldgen.mjs /tmp/wa        (after: cd /tmp/wa && npm pack world-atlas@2 topojson-client@3, both untarred)
// The list of left-hand countries: the 54 sovereign states of FACT_SHEET.md (line N06/0), plus territories that also keep left.
// India is drawn with the outline that official Indian maps use: the whole of the former state of Jammu and Kashmir is added to the
// Natural Earth shape by a hand-drawn outline (CLAIM, accurate to about half a degree, which is 2 px at this scale).
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const WA = process.argv[2] || "/tmp/wa";
const require = createRequire(import.meta.url);
const topo = require(join(WA, "topojson-client-3.1.0/package/dist/topojson-client.js"));
const world = JSON.parse(readFileSync(join(WA, "world-atlas-2.0.2/package/countries-50m.json"), "utf8"));
export const LEFT = { // ISO 3166-1 numeric → name (54 sovereign states)
  826: "United Kingdom", 372: "Ireland", 470: "Malta", 196: "Cyprus",
  356: "India", 586: "Pakistan", "050": "Bangladesh", 144: "Sri Lanka", 524: "Nepal", "064": "Bhutan", 462: "Maldives",
  764: "Thailand", 458: "Malaysia", 702: "Singapore", 360: "Indonesia", "096": "Brunei", 626: "Timor-Leste", 392: "Japan",
  "036": "Australia", 554: "New Zealand", 598: "Papua New Guinea", 242: "Fiji", "090": "Solomon Islands", 882: "Samoa", 776: "Tonga", 296: "Kiribati", 798: "Tuvalu", 520: "Nauru",
  710: "South Africa", 516: "Namibia", "072": "Botswana", 716: "Zimbabwe", 894: "Zambia", 454: "Malawi", 508: "Mozambique", 834: "Tanzania", 404: "Kenya", 800: "Uganda", 426: "Lesotho", 748: "Eswatini", 480: "Mauritius", 690: "Seychelles",
  328: "Guyana", 740: "Suriname", 388: "Jamaica", "044": "Bahamas", "052": "Barbados", 780: "Trinidad and Tobago", "028": "Antigua and Barbuda", 212: "Dominica", 308: "Grenada", 659: "Saint Kitts and Nevis", 662: "Saint Lucia", 670: "Saint Vincent and the Grenadines",
};
const TERR = { 344: "Hong Kong", 446: "Macau", 238: "Falkland Islands", 136: "Cayman Islands", "060": "Bermuda", 850: "US Virgin Islands", 92: "British Virgin Islands", 796: "Turks and Caicos", 660: "Anguilla", 500: "Montserrat", 833: "Isle of Man", 832: "Jersey", 831: "Guernsey", 184: "Cook Islands", 570: "Niue", 654: "Saint Helena", 239: "South Georgia", 162: "Christmas Island", 574: "Norfolk Island", 612: "Pitcairn", 772: "Tokelau" };
if (Object.keys(LEFT).length !== 54) throw new Error("the list must hold 54 states, has " + Object.keys(LEFT).length);
const CLAIM = [[75.4, 32.3], [74.7, 32.5], [74.4, 32.8], [74.0, 33.0], [73.6, 33.1], [73.6, 33.6], [73.5, 34.1], [73.4, 34.5], [73.9, 34.9], [73.5, 35.2], [73.1, 35.8], [72.6, 36.2], [72.6, 36.6], [73.2, 36.9], [74.0, 36.85], [74.6, 37.0], [75.1, 37.0], [75.6, 36.8], [76.2, 36.7], [77.0, 36.6], [77.8, 36.2], [78.5, 36.0], [79.3, 35.95], [80.0, 35.6], [80.4, 35.3], [80.3, 34.7], [79.8, 34.4], [79.5, 33.8], [79.4, 33.2], [79.2, 32.6], [78.6, 32.5], [78.2, 32.6], [77.6, 32.9], [76.8, 33.1], [76.1, 32.9], [75.9, 32.4]];

// Equal Earth (Šavrič, Patterson, Jenny 2018)
const A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796, M = Math.sqrt(3) / 2;
const ee = (lon, lat) => { const l = (lon * Math.PI) / 180, p = (lat * Math.PI) / 180, t = Math.asin(M * Math.sin(p)), t2 = t * t, t6 = t2 * t2 * t2;
  return [(l * Math.cos(t)) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2))), t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2))]; };
const W = 1400, LAT0 = -57, LAT1 = 82;
const xm = ee(180, 0)[0], k = W / (2 * xm), yT = ee(0, LAT1)[1], yB = ee(0, LAT0)[1], H = Math.round((yT - yB) * k);
export const proj = (lon, lat) => { const [x, y] = ee(lon, lat); return [W / 2 + x * k, (yT - y) * k]; };
const f = (v) => Math.round(v * 10) / 10;

const geo = topo.feature(world, world.objects.countries).features;
const ring = (R) => { // one ring → path piece; points nearer than 0.6 px to the last kept one are dropped; rings smaller than 1 px are dropped
  const P = []; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const [lo, la] of R) { const [x, y] = proj(lo, Math.max(LAT0, Math.min(LAT1, la))); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    const L = P.at(-1); if (!L || Math.hypot(x - L[0], y - L[1]) >= 0.6) P.push([x, y]); }
  if (P.length < 3 || (x1 - x0) * (y1 - y0) < 1) return { d: "", box: [x0, y0, x1, y1] };
  return { d: "M" + P.map(([x, y]) => f(x) + " " + f(y)).join("L") + "Z", box: [x0, y0, x1, y1] };
};
const shape = (g) => { const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates; let d = "", area = 0, cx = 0, cy = 0, big = 0;
  for (const p of polys) for (const R of p) { const o = ring(R), a = (o.box[2] - o.box[0]) * (o.box[3] - o.box[1]); d += o.d; area += a; if (R === p[0] && a >= big) { big = a; cx = (o.box[0] + o.box[2]) / 2; cy = (o.box[1] + o.box[3]) / 2; } }
  return { d, area, cx, cy }; };
const out = { W, H, R: "", Lo: "", IN: "", UK: "", dots: [] }, seen = new Set();
for (const ft of geo) {
  const id = String(ft.id ?? ""); if (id === "010" || !ft.geometry) continue; // Antarctica is not drawn
  const s = shape(ft.geometry), left = LEFT[id] || LEFT[Number(id)], terr = TERR[id] || TERR[Number(id)];
  if (left) seen.add(left);
  if (id === "356") out.IN += s.d; else if (id === "826") out.UK += s.d; else if (left || terr) out.Lo += s.d; else out.R += s.d;
  if (left && s.area < 30) out.dots.push([f(s.cx), f(s.cy)]); // a state too small to see at this scale: a dot marks it
}
out.IN += ring(CLAIM).d;
const miss = Object.values(LEFT).filter((n) => !seen.has(n));
// states that the 1:50m data does not hold at all get their dot from a coordinate
const EXTRA = { Tuvalu: [179.2, -8.5], Nauru: [166.9, -0.5], Maldives: [73.5, 3.2], Seychelles: [55.5, -4.7], Singapore: [103.8, 1.35], Malta: [14.4, 35.9], Kiribati: [173, 1.4], Tonga: [-175.2, -21.2], Samoa: [-172.1, -13.8], Mauritius: [57.6, -20.3], Barbados: [-59.5, 13.2], Grenada: [-61.7, 12.1], "Saint Lucia": [-61, 13.9], Dominica: [-61.4, 15.4], "Antigua and Barbuda": [-61.8, 17.1], "Saint Kitts and Nevis": [-62.7, 17.3], "Saint Vincent and the Grenadines": [-61.2, 13.2] };
for (const n of miss) { if (!EXTRA[n]) throw new Error("no shape and no coordinate for " + n); out.dots.push(proj(...EXTRA[n]).map(f)); }
out.k = k; out.yT = yT;
writeFileSync(join(dirname(fileURLToPath(import.meta.url)), "../film/world.json"), JSON.stringify(out));
console.log("world.json:", W + "×" + H, "| R", out.R.length, "Lo", out.Lo.length, "IN", out.IN.length, "UK", out.UK.length, "| dots", out.dots.length, "| not in the data:", miss.join(", ") || "none");
