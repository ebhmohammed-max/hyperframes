// imgbed_build.mjs — injects the Anawarana §12 image bed into each composition (playbook Phase I)
// Idempotent: strips previous BED blocks, rewrites between markers. Skips scenes with no stills.
// Run: node tools/imgbed_build.mjs   (from animator/au001)
import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";

const NAMES = { s0:"cold", s1:"title", s2:"world", s3:"cracks", s4:"ashmid",
                s5:"seapeoples", s6:"storm", s7:"letter", s8:"coda", s9:"end" };
// s1 (title) excluded: playbook keeps the title card clean.
const SCENES = [
  { slug: "s0", dur: 20,   credit: false },
  { slug: "s2", dur: 49.5, credit: true  },
  { slug: "s3", dur: 51,   credit: false },
  { slug: "s4", dur: 8,    credit: false },
  { slug: "s5", dur: 64,   credit: true  },
  { slug: "s6", dur: 71,   credit: true  },
  { slug: "s7", dur: 61,   credit: true  },
  { slug: "s8", dur: 31,   credit: true  },
  { slug: "s9", dur: 5.5,  credit: true  },
];

const IMG_DIR = "assets/img";
const files = existsSync(IMG_DIR) ? readdirSync(IMG_DIR) : [];

const CSS = `
      .bed { position:absolute; inset:0; z-index:0; overflow:hidden; }
      .bed .frame { position:absolute; inset:-4%; background-size:cover; background-position:center; opacity:0; will-change:transform,opacity; }
      .bed .bedveil { position:absolute; inset:0; z-index:2; pointer-events:none;
        background:linear-gradient(90deg, rgba(14,23,18,.86) 0%, rgba(14,23,18,.62) 34%, rgba(14,23,18,0) 66%); }
      .bed .bedcredit { position:absolute; right:36px; bottom:28px; z-index:3;
        font:400 18px "IBM Plex Mono", monospace; letter-spacing:.06em; color:rgba(240,232,216,.45); }`;

for (const sc of SCENES) {
  const stills = files.filter((f) => f.startsWith(sc.slug + "-") && f.endsWith(".jpg")).sort();
  const path = `compositions/${sc.slug}_${NAMES[sc.slug]}.html`;
  if (!stills.length) { console.log(`${sc.slug}: no stills yet, skipped`); continue; }
  if (!existsSync(path)) { console.log(`${sc.slug}: ${path} missing`); continue; }
  let html = readFileSync(path, "utf8");

  // idempotency: strip previous injections
  html = html.replace(/<!-- BED:START -->[\s\S]*?<!-- BED:END -->/g, "");
  html = html.replace(/\n *\/\/ ---- image bed[\s\S]*?\/\/ BEDJS:END/g, "");
  if (!html.includes(".bed { position:absolute")) {
    const anchor = html.indexOf("</style>");
    if (anchor < 0) { console.log(`${sc.slug}: no </style>`); continue; }
    html = html.slice(0, anchor) + CSS + "\n    " + html.slice(anchor);
  }

  // HTML: right after the first div opening tag following </style> (the bg layer) — bed becomes its first child
  const bgRe = new RegExp(`(</style>\\s*)(<div[^>]*>)`);
  if (!bgRe.test(html)) { console.log(`${sc.slug}: bg layer not found`); continue; }
  const framesHtml = stills
    .map((f) => `<div class="frame" style="background-image:url('assets/img/${f}')"></div>`)
    .join("");
  const bedHtml = `<!-- BED:START --><div class="bed">${framesHtml}` +
    `<div class="bedveil"></div>` +
    (sc.credit ? `<div class="bedcredit" data-layout-ignore>AI imaging — Atlas Understory Studio</div>` : "") +
    `</div><!-- BED:END -->`;
  html = html.replace(bgRe, `$1$2${bedHtml}`);

  // JS: bed animation before the timeline registration
  const reg = new RegExp(`(window\\.__timelines\\["${sc.slug}"\\] = tl;)`);
  if (!reg.test(html)) { console.log(`${sc.slug}: timeline registration not found`); continue; }
  const n = stills.length;
  const durMatch = html.match(/data-duration="([0-9.]+)"/);
  const dur = durMatch ? parseFloat(durMatch[1]) : sc.dur;
  // short scenes (<15s): tighter window so the bed never inverts
  const bedStart = dur < 15 ? 1 : 2;
  const bedEnd = dur < 15 ? Math.max(bedStart + 1, dur - 1.5) : dur - 6;
  const step = (bedEnd - bedStart) / n;
  const js = `
  // ---- image bed (playbook §12) — BEDJS:START
  (function () {
    const frames = document.querySelectorAll("#${sc.slug} .bed .frame, [data-composition-id=${sc.slug}] .bed .frame");
    const N = ${n}, STEP = ${step.toFixed(3)}, T0 = ${bedStart};
    frames.forEach((el, i) => {
      const t = T0 + i * STEP;
      const zoomIn = i % 2 === 0;
      const a = zoomIn ? 1.04 : 1.10, b = zoomIn ? 1.10 : 1.04;
      const dx = (i % 3 - 1) * 1.2;
      tl.fromTo(el, { scale: a, xPercent: -dx }, { scale: b, xPercent: dx, duration: STEP + 0.9, ease: "none" }, t);
      tl.to(el, { opacity: 1, duration: 0.8, ease: "power1.inOut" }, t);
      if (i < N - 1) tl.to(el, { opacity: 0, duration: 0.8, ease: "power1.inOut" }, t + STEP);
    });
  })();
  // BEDJS:END`;
  html = html.replace(reg, js + `\n  $1`);

  writeFileSync(path, html);
  console.log(`${sc.slug}: bed with ${n} stills, step ${step.toFixed(2)}s`);
}
