// Lint: how long does a cards / list / quote / bars plate stand empty before its first item?  node tools/lint_empty.mjs [min seconds, default 2]
// (found in N18: a plate opened at sentence 2 and its first card came at sentence 4: five empty seconds.)
import fs from "fs";
const m = await import("../script/fx_table.mjs"); const T = m.FX || m.default || Object.values(m).find((v) => v && v.N01);
const A = JSON.parse(fs.readFileSync("narration/align.json", "utf8")); const min = +(process.argv[2] || 2);
const at = (un, a0, a1, f) => { const k = Math.floor(f), fr = f - k; const s = k < un.length ? un[k][0] : a1; const e = k + 1 < un.length ? un[k + 1][0] : a1; return s + (e - s) * fr; };
let n = 0;
for (const [c, lines] of Object.entries(T)) { if (!A[c]) continue;
  for (const [q, o] of Object.entries(lines)) { const r = o.reg; if (!r || !["cards", "list", "quote", "bars"].includes(r[0])) continue;
    const al = A[c].lines[+q]; if (!al) continue; const items = r[2]; if (!Array.isArray(items)) continue;
    const ts = items.map((it) => (Array.isArray(it) ? it[it.length - 1] : null)).filter((x) => typeof x === "number"); if (!ts.length) continue;
    const from = o.regFrom ?? 0; const t0 = at(al.un, al.a0, al.a1, from), t1 = at(al.un, al.a0, al.a1, Math.min(...ts)); const gap = t1 - t0;
    if (gap > min) { n++; console.log(`${c} line ${q} ${r[0]} "${r[1]}": opens at sentence ${from}, first item at ${Math.min(...ts)}: empty ${gap.toFixed(1)} s`); } } }
console.log(n ? `${n} plates stand empty longer than ${min} s` : `no plate stands empty longer than ${min} s`);
