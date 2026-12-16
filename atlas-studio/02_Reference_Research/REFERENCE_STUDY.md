# Reference study — Nilavan 1 (read-only)

Source: branch `arena/d486087a-hyperframes` of `ebhmohammed-max/hyperframes`,
studied via `git fetch` + `git log/show/ls-tree` only (never checked out, never
modified, never pushed). 820 commits of production history, EP11–EP45, 37
episode projects under `projects/`. Channel: **நிலவன் கதைகள்** (Tamil
documentary channel). Facts below are **verified** from the branch unless
marked *inferred*.

## 1. Per-episode project structure (verified)

```
projects/nk-epNN-<slug>/
  FACT_SHEET.md   OUTLINE.md   PUBLISH.md   RESEARCH_NOTES.md
  SCRIPT_TA.md    SHOTLIST.md  STATUS.md
  script/    ch01..ch08.mjs, clips.json, lines.json, script.mjs, align.py
  narration/ text/N01..N80.txt, align.json
  shots/     prompts.json, credits.json, CAST.md
  film/      gen.mjs, fx.mjs, maps.mjs, title.mjs, end.mjs, land.json…
  kit/       build.mjs, gen/lib.mjs, gen/caps.mjs, gen/s01..s09.mjs
  shared/    brand, fonts (NK Sans Tamil, NK Oswald…), sfx, tex, vendor
  tools/     ~45 production scripts (below)
  film/Nxx/  one HyperFrames project per narration clip (generated)
```

Episode scale (EP45): 8 parts × 10 clips (N01–N80) ≈ 126 min; ~1,380–1,500
Tamil characters per clip; 16 min per part; 160 map scenes drawn in code;
80 generated picture plates + reproductions with credit lines.

## 2. Production loop per episode (verified from STATUS.md)

1. Topic → OUTLINE.md (parts, form) → RESEARCH_NOTES.md → FACT_SHEET.md
   (line-by-line claims + doubts).
2. Script per part as `.mjs` modules → `script/build.mjs` → clips.json +
   lines.json (per-line text). Script table discipline: every line carries
   timecode, voiceover words, on-screen text, type-labeled visual cue.
3. Narration: text per clip in `narration/text/Nxx.txt` (frozen before
   recording); recordings ≤ 10 per turn (the voice tool's cap). Line timing
   recovered from audio by `script/align.py` (ffmpeg silencedetect +
   syllable-nuclei envelope + dynamic-programming assignment against the
   script's syllable counts) → `narration/align.json`. Flagged lines get
   manual review.
4. Pictures: generated as still image plates (`out/img/NNN.jpg`), packed to
   Drive in batches (`pack.py`, ZIP_STORED). Camera moves are code (7 seeded
   move presets, punch-ins, 2.2:1 widescreen frame with 104 px bars).
5. Maps drawn in code (`mapgen.mjs`, `landgen.mjs`, `worldgen.mjs`) from
   mapboxes.json; borders/labels/route animations are live SVG, plates are
   static.
6. Compose: `node film/gen.mjs Nxx` writes `film/Nxx/` — index.html with four
   scene hosts (pic, gfx, ovl, cap) + audio (vo + room tone −30 dB @0.3 +
   hook SFX). `assets` symlinks to `shared/`.
7. QA before render: `tools/stills.py` frames at plate moments; problems
   fixed in gen/fx and composed again. After render: `fs.sh` frame sheets of
   the rendered clip (12 frames); loudness per clip measured (−16 to −17.5
   LUFS raw).
8. Render: `render.sh`/`renderq.sh` (max 2 concurrent, ~6–7 s per film
   second, `--quality looks --crf 18`).
9. Join: `join.sh` — stream-copy concat, ONE global gain (tools/gain.txt,
   +2.5 dB → −14.7…−14.9 LUFS) + alimiter (peak ≈ −3.1 dBFS), AAC 192k,
   +faststart. Prints size, duration and **md5**.
10. Upload to Drive with verification (§6), STATUS.md updated with Drive ids.

## 3. Quality control (verified)

- `platecheck.mjs`: every word on a plate must be spoken in its line.
- `overlap.mjs`, `statwidth.mjs`, `caplines.mjs`, `platetime.mjs`: layout
  collisions, real text widths, caption wrapping, plate-vs-words timing.
- Every clip "rendered **and looked at**"; every plate seen on stills.
- Loudness measured, not guessed; "nobody has listened to any of it" is
  stated plainly in STATUS (honesty about un-heard audio).
- Mend-then-recompose loop; repeated-sound rotation; captions never end on a
  bare era word (Tamil date grammar).
- SERIES_LOG.md: opening/closing type per episode; rule from EP27 — a new
  film may not reuse the opening/closing type of either of the two films
  before it (anti-template, monetization safety).
- YOUTUBE_POLICY.md: full brief of YouTube's repetitive/inauthentic-content
  rules with [YT]/[Ours] source labels and a per-series audit.

## 4. Toolchain (verified — `tools/setup.sh`)

`npm i hyperframes @sparticuz/chromium @ffprobe-installer/ffprobe` +
`imageio-ffmpeg` in a venv; al2023.tar.br brotli-decompressed for NSS libs;
env: `LD_LIBRARY_PATH`, `PRODUCER_HEADLESS_SHELL_PATH=/tmp/chromium`,
`HYPERFRAMES_FFMPEG_PATH`, `HYPERFRAMES_FFPROBE_PATH`,
`HYPERFRAMES_SKIP_SKILLS=1`. Rebuilt in /tmp per session (~2 min).
*(Our sandbox reproduces this at `/home/user/.video-tools`, persistent within
a session, rebuildable via `atlas-studio/setup/setup-video-env.sh`.)*

## 5. Narration (verified: text files, align.py, "ten recordings per turn")

Voice clips are recorded ≤ 10 per working turn — matching the generate_speech
tool's per-turn cap — from frozen `narration/text/Nxx.txt` files. Word/line
timings come from audio analysis, not a speech model.

## 6. Google Drive, > 100 MB and > 2 GB (verified — `tools/relay/`)

`upload_file` (connector) stops at 100 MB. The **relay** (used in production
for EP26 483 MB … EP37 **2.6 GB**, EP38–EP45 parts):

1. Drive connector `initiate_resumable_upload` → session_uri (7-day).
2. `split -b 97517568` the film; `git add -f`; commit pieces; push (≈45 s per
   push); note the sha.
3. Supabase connector `create_edge_function` (project with the `http`
   extension) with `relay.ts`: stateless Deno function that queries Google
   for the received offset, fetches 16 MiB ranges of pieces from
   `raw.githubusercontent.com/<sha>/relay_tmp`, POSTs them to the session;
   runs within a `budget` (15–17 s per call).
4. Drive it via `execute_query` (http_post), ~250–400 MB per call; on Google
   429 wait 3 min and call again — nothing is lost (offset re-queried).
5. Verify with `list_files` (`fields: files(id,name,size,md5Checksum)`);
   record id/size/md5 in STATUS.md. Then clean up: reset branch, force-push,
   delete the edge function, gc.

## 7. What we will keep, adapt, or discard

Keep: the loop (research → script → frozen narration text → aligned timing →
plates+code motion → per-clip compositions → stills QA → render → measured
join with one gain → verified upload), platecheck discipline, stills-before-
render, STATUS/series-log honesty, the relay, the loudness targets.
Adapt: SCENEWRIGHT channel profiles (from the owner's Maps follow-up doc) —
look, fonts, SFX, language become data, not hard-code.
Discard: nothing of the methodology; the *pixels* are theirs (L10: copy the
system, not the pixels). Our own look, palette, typography, map style, and
transition library will be designed fresh for Atlas Understory.

Not accessible: EP01–EP10 (before this branch's history began — earliest
commit is EP11); the actual voice/audio files and rendered films (gitignored,
kept on their Drive); the Arena agent prompt itself. Nothing was inferred
where the branch shows the fact.
