// build.mjs — derives lines.json, clips.json, narration text files from script.mjs (playbook §6.3)
import { writeFileSync, mkdirSync } from "node:fs";
import { execSync } from "node:child_process";
import { CLIPS, TAGS } from "./script.mjs";

const out = [];
const clips = [];
let problems = 0;

for (const c of CLIPS) {
  const sayAll = c.lines.map((l) => l.say).join(" ");
  const chars = sayAll.length;
  let dur = null;
  try {
    dur = parseFloat(execSync(
      `ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "${c.audio}"`,
      { cwd: new URL("..", import.meta.url).pathname, encoding: "utf8" }
    ).trim());
  } catch (e) {
    console.log(`WARN no audio for ${c.id}: ${c.audio}`);
  }
  const cps = dur ? chars / dur : null;
  const flag = chars > 1450 ? " >1450!!" : "";
  if (chars > 1450) problems++;
  console.log(
    `${c.id} ${c.slug}: ${c.lines.length} lines, ${chars} chars` +
      (dur ? `, audio ${dur.toFixed(2)}s, ${cps.toFixed(1)} chars/s` : "") + flag
  );
  for (const l of c.lines) {
    if (!l.tag || !TAGS[l.tag]) { console.log(`  BAD TAG in ${c.id}: ${l.say.slice(0, 40)}`); problems++; }
    out.push({
      clip: c.id, slug: c.slug, filmStart: c.filmStart,
      say: l.say, cap: l.cap, tag: l.tag,
    });
  }
  clips.push({
    id: c.id, slug: c.slug, title: c.title, stamp: c.stamp,
    filmStart: c.filmStart, audio: c.audio, dur, lines: c.lines.length, chars,
  });
  mkdirSync(new URL("../narration/text", import.meta.url).pathname, { recursive: true });
  writeFileSync(new URL(`../narration/text/${c.id}.txt`, import.meta.url).pathname, sayAll + "\n");
}

writeFileSync(new URL("./lines.json", import.meta.url).pathname, JSON.stringify(out, null, 1));
writeFileSync(new URL("./clips.json", import.meta.url).pathname, JSON.stringify(clips, null, 1));

// SCRIPT_TA.md — narration script with tags
let md = "# AU001 — Narration script with evidence tags\n\n";
for (const c of CLIPS) {
  md += `## ${c.id} — ${c.title} (film ${c.filmStart}s, ${c.audio})\n\n`;
  c.lines.forEach((l, i) => {
    md += `${i + 1}. [${l.tag} = ${TAGS[l.tag].label}] ${l.say}\n`;
    if (l.cap !== l.say) md += `   cap: ${l.cap}\n`;
  });
  md += "\n";
}
md += "Tag legend: F on record · C researcher's view · T measured · R legend/belief · O our verdict\n";
writeFileSync(new URL("../docs/SCRIPT_TA.md", import.meta.url).pathname, md);

console.log(`\n${out.length} lines, ${problems} problems`);
process.exit(problems ? 1 : 0);
