// Prints, for every line of the given clips that has a plate or a picture change, the two ways the line is counted:
//   S = sentences as film/fx.mjs counts them (split after . ? ! :, so "கி.பி." is one of its own): `from`, `until`, `at`, `ats`, row times
//       and number-card times are these numbers (a fraction = that share of the sentence);
//   U = the units of narration/align.json (`un`, as the captions split them): `cuts` are these numbers.
//   node tools/fxdump.mjs N46 N47          add --cuts to print only lines with `cuts`
import fs from "node:fs";
const L = JSON.parse(fs.readFileSync("script/lines.json", "utf8")), A = JSON.parse(fs.readFileSync("narration/align.json", "utf8"));
const args = process.argv.slice(2), onlyCuts = args.includes("--cuts"), want = new Set(args.filter((a) => !a.startsWith("--")));
for (const l of L) {
  if (!want.has(l.clip) || !l.fx) continue;
  const fx = { ...l.fx }; if (onlyCuts ? !fx.cuts : !(fx.cuts || fx.p || fx.stat)) continue;
  const S = l.say.split(/(?<=[.?!:])\s+/).filter(Boolean), al = A[l.clip]?.lines[l.q];
  const sh = (s) => (s.length > 40 ? s.slice(0, 19) + "…" + s.slice(-19) : s);
  console.log(`## ${l.clip} ${l.q}  U=${al ? al.un.length : "?"}${al ? " [" + al.un.map((u) => (u[0] - al.a0).toFixed(1)).join(" ") + "]" : ""}`);
  if (!onlyCuts) console.log("  S: " + S.map((s, i) => i + " " + sh(s)).join(" | "));
  console.log("  " + JSON.stringify(fx));
}
