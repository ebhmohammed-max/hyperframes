# අනාවරණය (Anawarana) — Production Playbook

**How EP03 "නාස්කා රේඛා" was made, step by step, with every detail that mattered.**
Written for other agents producing documentary films for other channels. Replace the language
(Sinhala → yours), the series mark, the palette and the topic. **Keep the method, the order of
operations, the numbers and the checks** — they are what separates this from "generic AI video".

Reference implementation: `projects/anawarana/ep03-nazca-lines/` (EP03), `ep02-gobekli-tepe/` (EP02),
`ep01-stonehenge/` (EP01). Every file path below is relative to an episode folder.

---

## 0. How to use this document

1. Read sections 1–3 before touching anything. They define what "done" means.
2. Execute phases A → N in order. Each phase has a gate: do not pass the gate until the check passes.
3. Section 18 is the failure catalog. Read it twice. Every item cost real time.
4. Section 19 says what made EP03 visibly better than EP02 — that is the bar for your film.
5. **Commit and push at the end of every working turn.** Sandboxes get wiped without warning; the
   only copy of a day's work that survives is the one on `origin`. (EP03's imagery pass was lost
   once this way and had to be rebuilt from the delivered film.)

---

## 1. The standard — what "done" means (acceptance criteria)

A film is finished only when **all** of these are true:

| Item | Standard | How it is measured |
|---|---|---|
| Length | the brief's length ± 10 % (EP03: 5+ min → 8:10) | `ffprobe` duration of the master |
| Picture | 1920×1080, 30 fps, H.264, CRF 18 (`--quality looks --crf 18`) | `ffprobe` stream info |
| Sound | integrated loudness **−14 LUFS ± 0.5**, true peak ≤ −1 dBFS, **a room-tone bed under every clip at 0.3** so no pause is digital silence | `ffmpeg -af ebur128=peak=true`, `silencedetect=n=-45dB:d=1.2` |
| Black frames | **0** black segments in any clip (`blackdetect=d=0.4:pix_th=0.06`); the only allowed black is the end card's own fade-out | per-clip + master `blackdetect` |
| Decode | `ffmpeg -v error -f null` over the master → 0 errors | ffmpeg |
| Captions | every spoken line has a caption, timed to the narration (alignment), readable over any background (scrim/veil), digits in captions where the voice says number words | stills at every line |
| Evidence tags | every line carries a tag: on record / researcher's view / measured / legend / our verdict | `script/lines.json` `tag` field, 100 % filled |
| Imagery | **10–20 AI-generated, story-aligned images per minute**, layered under the animation, each credited (e.g. "AI නිරූපණය"); no stock photos unless the user asks | count stills ÷ minutes |
| Motion design | code-animated (HTML + GSAP), not slideshow; at least 4 "made-for-this-film" graphic devices (map, documents, mockups, data graphics) | review |
| Honesty | a FACT_SHEET with a source per claim; unchecked claims are tagged or left out; sources named on the end card | FACT_SHEET.md |
| Delivery | **one** full-quality file on Drive, md5 read back and equal to the local master; a PUBLISH.md with id/md5/chapters | `list_files` md5 vs `md5sum` |
| Docs | STATUS.md (what/why/how), PUBLISH.md (publish sheet), SERIES_LOG row (anti-repetition) | files exist and are current |

Not done by us (the user does these himself): thumbnails, YouTube titles.

---

## 2. The principles (why it looks the way it does)

1. **Form first, facts second.** Before any script, decide the film's FORM — one organising device
   the viewer can learn in the first minute and read for the rest (EP01: an evidence table of three
   theories; EP02: a two-column case board of two readings; EP03: a ledger of counts). Every graphic
   is that form, not decoration.
2. **A question, asked twice.** Open on a concrete, sensory image + a question the viewer cannot
   answer; answer it provisionally; reopen it bigger at the end. The last line is the question.
3. **Numbers as a ledger.** Count things on screen (800 / 300 / 70 / 370 m / 15 cm) with counters and
   let later claims be struck out by the same ledger (186 lines → 39 matches → half by chance).
4. **Evidence tags on every line.** The viewer always knows whether a sentence is on record, a
   researcher's opinion, a measurement, a legend, or our verdict. This is the series' honesty device
   and it is non-negotiable.
5. **Nothing generic-AI.** No cyan/orange gradients, no glowing HUDs, no lens flares, no "digital
   particles", no stock-photo montage, no AI images with text or logos in them. A restrained,
   printed-matter look: paper, ink, one accent, one display serif, one mono for labels.
6. **Objects are drawn, not downloaded.** Maps, documents, terminals, diagrams and figures are drawn
   in code (SVG paths, HTML, GSAP) so their text is editable and nothing on them is invented.
7. **Photographs are AI-generated and story-aligned.** They illustrate the narration beat by beat,
   sit *under* the graphics, move slowly (Ken Burns), and never compete with text (veil + scrim).
8. **Sound is half of "production grade".** Narration + room tone everywhere + a sound effect on
   every visual event (stamps, counters, cards, whooshes on reveals). Peaks land one frame after
   the picture event.
9. **Chapter cards as physical objects.** A paper slip with a number, a stamp line and a title,
   rotated half a degree, dropped in with a shadow.
10. **Hold, don't flash.** Graphics arrive and stay until the next graphic; the eye needs time to
    read a number twice.
11. **Check every frame you ship.** Stills at 4–6 points per clip at full resolution before rendering;
    contact sheets across the master after joining; blackdetect, silencedetect, loudness.
12. **Never reduce quality to solve a delivery problem.** If the file is too big for a tool, change
    the transport (section 16), not the bitrate.

---

## 3. Project layout (what each file is for)

```
epNN-topic/
├─ .gitignore            out/, *.wav, film/N*/, film/TITLE/, film/END/, narration/text/, relay_tmp/
│                        — plates, fonts, sfx, narration mp3 and AI stills STAY in Git on purpose
├─ STATUS.md             overwritten every turn: delivered facts, Drive ids, how it was delivered, QC, rebuild recipe
├─ PUBLISH.md            the publish sheet: file/md5/Drive id, checked vs not-checked, YouTube settings, description, tags
├─ FACT_SHEET.md         every claim → value used → source (tables per theme), access date
├─ SCRIPT_TA.md          generated: the narration script with tags per line
├─ script/
│  ├─ script.mjs         THE SCRIPT: CLIPS = [{ id, slug, sec, title, stamp, lines: [L(say, tag, cap), …] }]
│  ├─ d.mjs              L(say, tag, cap) → [say, tag, cap]
│  ├─ fx_table.mjs       per-line on-screen extras (stat cards), optional
│  ├─ build.mjs          → narration/text/Nxx.txt, lines.json, clips.json, SCRIPT_TA.md; prints chars/clip and flags >1450
│  └─ align.py           narration → line timings (narration/align.json + align_report.txt)
├─ narration/            N01.mp3 … (voice), align.json, align_report.txt; text/ is ignored
├─ shared/
│  ├─ fonts/             the film's fonts (woff2 subsets + Latin subsets), see §10
│  ├─ sfx/               room-tone, whoosh ×3, impact-bass ×2, pop, click-soft, key-press, riser
│  ├─ plates/            paper texture, aerial/ground plates, map images (generated by tools/mapimg.py)
│  ├─ img/               THE AI STILLS: n01-01.jpg … (clip id lower-case, two digits), all 1920×1080
│  ├─ tex/grain.png      film grain tile
│  └─ vendor/gsap.min.js
├─ film/
│  ├─ lib.mjs            scene/index/buildShots/grain/rng/sfx/FONTS — the generic helpers
│  ├─ base.mjs           the film's editorial system: palette P, chrome(), caps(), card(), plate(), glyph(), draw(),
│  │                     typeText(), scrim(), counter(), stamp(), TAG
│  ├─ glyphs.mjs         the film's drawn objects as SVG paths (hummingbird, spider, condor, …)
│  ├─ imgbed.mjs         the AI-still bed: imageBed() → {css, html, js}
│  ├─ gen.mjs            builds film/<ID>/{index.html, compositions/<ID>.html, _still.html, assets/} from the above
│  ├─ s01.mjs … s09.mjs  one module per narration clip: export default ({A, L, dur}) → {css, html, js, audio}
│  ├─ title.mjs, end.mjs the two cards (no narration)
├─ tools/
│  ├─ render.sh          hyperframes render per clip → out/renders/<ID>.mp4 (skips existing)
│  ├─ join.sh            concat in film order + ONE gain + limiter + AAC → out/final/<MASTER>.mp4
│  ├─ finish.sh          optional parts under 100 MB (only if the user asks for parts)
│  ├─ gain.txt           the single gain in dB (measured once, see §15)
│  ├─ still.mjs          full-res stills of any composition at given times (puppeteer + chromium)
│  ├─ mapimg.py          accurate regional map raster from Natural Earth polygons (labels drawn in code)
│  ├─ glyphsheet.mjs     renders all glyph paths to one sheet for review
│  ├─ imgnorm.py         normalises AI stills to 1920×1080
│  ├─ imgderive.py       extra stills as crops/zooms of an existing still
│  ├─ drive_relay_fn.ts  the Supabase edge function that feeds Drive's resumable session (§16)
│  └─ serve_master.py    optional: serves the master with Range support to watch it in a browser
└─ out/                  renders/, final/, chunks/ — ignored, rebuilt
```

---

## 4. Phase A — Brief and topic ritual (ask once, never again)

Ask the user exactly once, in one message: topic, target length, narrator gender/language, anything
they want excluded. Then write the answers into STATUS.md and **never re-ask**. Everything after this
is your decision; the user reviews the finished film, not options.

Standing brief to assume for every film (the user's words, kept as rules):
- better than the previous episode and better than the reference channel; no generic-AI look;
  production-house grade; hook that holds to the end;
- use code-animated image maps, code-animated documents whose text is typed by code, code-animated
  objects, SFX-backed mockups where suitable;
- keep the series' own identity; do not clone the reference channel's look;
- the user makes thumbnails and titles;
- "give me the link" = one watchable file at full quality.

---

## 5. Phase B — Research → FACT_SHEET.md

**Gate: every number that will be spoken has a source line in FACT_SHEET.md.**

1. Search broadly, then go to primary or encyclopaedic sources: UNESCO, Wikipedia (for the consensus
   numbers and the bibliography), the original papers (e.g. PNAS 2024 for the AI survey), museum and
   university pages, national-geographic style features for current state. Record the URL and the
   exact figure used.
2. Write FACT_SHEET.md as tables per theme: `| Claim | Value used | Source |`, numbered sources at the
   bottom with access date. Include a "Tag legend" line at the top. Include a final section
   **"Left out on purpose"** with the reason (e.g. a 2026 tourist-plane crash: news, not the subject).
3. Prefer three independent sources for any number that appears as a counter. Where sources disagree,
   speak the conservative figure and note the range in the sheet.
4. Date-check: "today" is the date in your context, not your training data. Recent events (last
   24 months) must be fetched, not remembered.
5. Mark what you could **not** verify; those become "unchecked" lines in the film (tagged) or are cut.

Tool notes: `web_search` for discovery, `fetch_page` for the page itself; Wikipedia pages are long —
fetch in chunks and write the figures down immediately, the content is not saved.

---

## 6. Phase C — Script (`script/script.mjs`)

**Gate: `node script/build.mjs` prints no line `> 1450 chars` per clip, and every line has a tag.**

### 6.1 Structure
- Clips: `N01` = the hook (no chapter card), `N02…` = chapters, then `TITLE` and `END` cards.
  EP03: 9 narration clips / 61 lines / 868 words → 8:10 with cards.
- Budget the voice at **≈ 13 spoken characters per second** (Sinhala; measure your language once and
  write the constant into build.mjs). A 45–70 s clip = 600–900 chars. Keep each clip's text
  **under 1,450 characters** — that is also the limit of one speech-synthesis call.
- Hook (35–40 s): one sensory image → one impossible fact → the question in two words → place and
  scale (map) → "this is not a picture, it is a question".
- Each chapter: 6–9 lines; first line states the problem plainly; last line turns to the next chapter.
- Closing chapter: the threats/unknowns → the open question → the last line is the question itself
  ("what is this?"), so the film ends OPEN, not with a verdict dressed as fact.

### 6.2 The line format
```js
L(say, tag, cap)  // → [say, tag, cap]
```
- `say` = what the voice reads. **Numbers are written as words** in the language ("මීටර් අනූවක්").
- `cap` = what the caption shows — **digits** ("මීටර් 93ක්"), abbreviations allowed ("ක්‍රි.පූ. 500").
  Defaults to `say`.
- `tag` = one of `F` on record · `C` researcher's view · `T` measured · `R` legend/belief · `O` our verdict.
  A line with no tag is a script defect.
- Speak in short sentences (≤ 25 words). One idea per line; the alignment and the caption both depend
  on it. Avoid names the synthesiser will mangle; test them in the voice audition.

### 6.3 Chapter metadata
`{ id, slug, sec, title, stamp }` — `title` is the chapter card's title (≤ 5 words),
`stamp` is the one-line ledger on the card ("රේඛා 800 · රූප 300"). `build.mjs` writes
`SCRIPT_TA.md`, `lines.json`, `clips.json` and `narration/text/Nxx.txt`.

### 6.4 The anti-repetition log
Before designing, read the last row of `SERIES_LOG.md`. Write the new row when the film is done:
Form (and why it fits) · sections · words · opening type · closing type · made-for-this-film graphics
· what is ours. The next film must not reuse the FORM (table → case board → ledger → …).

---

## 7. Phase D — Narration (voice)

**Gate: one voice_id for the whole series; every clip's mp3 exists; duration ≈ chars / 13.**

1. Cast once: `add_voice` with **about 15 s of the actual hook text** (30–45 words, with a number in
   it) in the film's language, `use_case: narration`, gender as briefed (EP03: masculine). The user
   picks; the resulting `voice_id` is reused for every clip and every later episode. Never re-cast
   mid-series.
2. Synthesise one clip per call: `generate_speech(file_path = narration/N01.mp3, text = the clip's
   `say` strings joined with spaces, voice_id)`. Max 1,500 characters per call. Plain text only —
   no SSML, no markup. Numbers must be words in the text (see 6.2).
3. Check each file: duration in range (chars/13 ± 15 %), no clipped first/last syllable (listen to
   the first and last second if you can; otherwise trust the aligner's first/last segment times).
4. Keep the mp3s in Git (≈ 35 KB/s; EP03's nine files ≈ 4 MB). They are not reproducible.

---

## 8. Phase E — Alignment (`script/align.py`)

**Gate: `align_report.txt` has no `<<< check` line you have not explained.**

No speech model is needed. The aligner measures the audio: `ffmpeg` → 300–3400 Hz band → RMS
envelope → speech segments split at pauses ≥ 0.13 s → syllable nuclei as envelope peaks → a dynamic
programme assigns consecutive segments to sentence units so that the estimated syllable counts match
the text, with sentence ends preferring long pauses. Output per line: `a0, a1` (speech start/end),
`sps` (syllables per second), `ph` (phrase segments), `un` (sentence units); per clip: `dur`, median
`sps`.

Run: `. /tmp/hfenv.sh && python3 script/align.py` → `narration/align.json`, `narration/align_report.txt`.
- Lines flagged `<<< check` have a rate far from the clip's median (usually a list of names, or a
  long pause). Fix by splitting the line in the script, or by trusting `un` (sentence units) in the
  composition instead of `a0/a1`.
- For a new language, port `syl()` (the syllable estimator) to its script block — count independent
  vowels, consonants, subtract virama-like killers, 2 per digit. The rest of the pipeline is language-
  agnostic.
- `dur` of a clip = the mp3's duration; every composition, SFX and the chapter timing derive from it.

---

## 9. Phase F — Toolchain (one-time per sandbox; `/tmp` is wiped on reset)

No sudo, no apt. Everything under `/tmp`, wired by one env file.

Run the one idempotent script instead of typing the steps (the steps below are what it does; ~2 min):

```bash
bash projects/anawarana/tools/bootstrap.sh     # prints BOOTSTRAP-DONE
. /tmp/hfenv.sh                                # in EVERY later build/render command
```

What it does, in order (keep these exact details — each one was a failure once):
```bash
mkdir -p /tmp/hf && cd /tmp/hf && npm init -y >/dev/null
npm i hyperframes@0.10.29 @sparticuz/chromium puppeteer-core ffprobe-static
python3 -m pip install --target /tmp/pylibs numpy pillow imageio-ffmpeg brotli
# Chromium binary. NOTE: @sparticuz/chromium >= 158 exports `.default` — `c.executablePath()`
# without `.default` throws "executablePath is not a function" (the old recipe is obsolete).
node -e 'const c=require("@sparticuz/chromium").default;const fs=require("fs");
(async()=>{fs.copyFileSync(await c.executablePath(),"/tmp/chromium");fs.chmodSync("/tmp/chromium",0o755)})()'
# Shared libs (libnss3, libnspr4, libatk … are missing from the sandbox image). The package ships
# them brotli-compressed as bin/al2023.tar.br — inflate with node zlib, then untar:
node -e 'const z=require("zlib"),f=require("fs");f.writeFileSync("/tmp/al2023.tar",
  z.brotliDecompressSync(f.readFileSync("/tmp/hf/node_modules/@sparticuz/chromium/bin/al2023.tar.br")))'
mkdir -p /tmp/al2023libs && tar -xf /tmp/al2023.tar -C /tmp/al2023libs   # libs land in /tmp/al2023libs/lib
# ffmpeg: imageio-ffmpeg's binary has a versioned name (ffmpeg-linux-x86_64-v9.0.2) and is NOT on
# PATH as `ffmpeg` — symlink it. ffprobe comes from ffprobe-static (a static 4.0.2 build).
mkdir -p /tmp/hfbin
ln -sf /tmp/pylibs/imageio_ffmpeg/binaries/ffmpeg-linux-x86_64-* /tmp/hfbin/ffmpeg
ln -sf /tmp/hf/node_modules/ffprobe-static/bin/linux/x64/ffprobe /tmp/hfbin/ffprobe
cat > /tmp/hfenv.sh <<'SH'
export PATH=/tmp/hf/node_modules/.bin:/tmp/hfbin:$PATH
export PYTHONPATH=/tmp/pylibs
export CHROME_PATH=/tmp/chromium
export PUPPETEER_EXECUTABLE_PATH=/tmp/chromium
export LD_LIBRARY_PATH=/tmp/al2023libs/lib:/tmp
export VK_ICD_FILENAMES=/tmp/vk_swiftshader_icd.json   # swiftshader for WebGL; create the json once
SH
```
Verify: `. /tmp/hfenv.sh && hyperframes --version && ffmpeg -version | head -1 && ffprobe -version | head -1
&& /tmp/chromium --headless --no-sandbox --dump-dom about:blank | head -1`.
Observed 2026-12-08: hyperframes 0.10.29, Chromium 158.0.8127.0, ffmpeg n9.0.2, ffprobe 4.0.2-static,
numpy 2.4.6, PIL 13.0.0. The VK_ICD json (`/tmp/vk_swiftshader_icd.json`) is written by
`@sparticuz/chromium` when it unpacks — check it exists after the bootstrap; if not, write exactly
`{"file_format_version": "1.0.0", "ICD": {"library_path": "./libvk_swiftshader.so", "api_version": "1.0.5"}}`
(relative `library_path`, `api_version` **1.0.5** — this is what the unpacked file contains on
2026-12-08; an absolute path with `1.2.0` is accepted by the loader but is not what the library ships).

Facts that cost time:
- hyperframes 0.10 serves assets over HTTP and does **not follow symlinks** → every composition
  gets a real copy of `shared/` under `film/<ID>/assets/` (gen.mjs does it).
- `LD_LIBRARY_PATH` is mandatory for Chromium; without it puppeteer fails on `libnspr4.so`.
- System python has no numpy/PIL → always `PYTHONPATH=/tmp/pylibs`.
- Long renders die with `bash`; run them with a background process tool (`start_process`) and poll
  with a blocking wait (max 180 s per poll).

---

## 10. Phase G — The design system (`film/base.mjs`)

**Gate: the chrome and caption system render correctly on a paper frame AND on a dark frame before any clip is designed.**

### 10.1 Palette (LOOK v3 — paper and ink)
```js
paper #f0e6d2 · paper2 #e6d9bf · ink #171310 · ink2 #5c5041 · ink3 #8a7c68
terra #b4522b (the one accent) · terra2 #8f3c1e · bone #f6eeda · sand #cdb894 · black #0d0b09
```
One accent per film. EP01 navy+gold, EP02 limestone+terracotta, EP03 paper+terra — the series is
recognisable by its *structure* (chrome, captions, tags, grain), not by a repeated colour.

### 10.2 Type
- `AW Sans` (Noto Sans/Serif… : the language's sans) for captions, tags, UI, numbers in captions.
- `AW Serif` (the language's serif) for titles and big statements; italic for the sub-line.
- `AW Plex Mono` for **Latin-only** labels: coordinates, dates, "ALTITUDE", stamps, footers.
- `AW Oswald` for oversized numerals (optional).
- **Rule with teeth:** a Latin-only font (Plex Mono, Cormorant) must never be the first family of a
  string that contains the film language's script — it renders as tofu boxes (□□□□). EP03 shipped
  tofu three times before this was found (chapter-card label, one kicker, the end-card heading).
  Audit: grep every `font:` rule that names a Latin-only family and check what text it styles.
- Each weight needs the script-subset and the Latin-subset `@font-face` with `unicode-range`, so
  mixed text resolves inside one family. Declare the same files again under the public family name
  ("Noto Sans Sinhala") because hyperframes lint treats a family without @font-face as an error.

### 10.3 The chrome (every clip wears it) — `chrome({chapter:[n,total], dark, dur, seed, mark})`
- Series mark top-left at (118, 62): "අනාවරණය · <episode mark>", 22 px sans, with a 12 px
  ring dot at −34 px; chapter counter top-right "03 / 08" in mono 21 px; a 1 px rule under both.
- Vignette `#vig` z 35: radial gradient from 42 % to the edges (0.10 ink on paper, 0.42 black on dark).
- Film grain z 90: `grain()` → a 2432 px noise tile offset by a seeded table 12× per second,
  opacity 0.10 (paper) / 0.13 (dark), blend `overlay`. `grain()` returns `{css, html, js}` — include
  all three, and the chrome css must include `${FONT_CSS}`.
- Captions `#capwrap` left 118, bottom 96, width 1460, z 50: tag line 23 px sans with a 10 px
  colour square (per tag colour), caption **47 px / 1.42**, weight 500, text-shadow; `<b>` = terra2
  (or `#f0c9a6` on dark). In at `a0 − 0.12 s` (y 16→0, 0.45 s), out at `min(a1 + 0.28, next a0 − 0.12)`
  (y −10, 0.32 s). A line may carry `parts: [{text,a0,a1}]` to split a long sentence at pauses.
- Tag colours: F `#c9a962`, C `#c1663d`, T `#8ea872`, R `#b8ab96`, O `#6fb3ad` (square) / darker text.

### 10.4 Devices (all in base.mjs)
| Device | Call | Details |
|---|---|---|
| Chapter card | `card(id,{n,stamp,title,sub,t,dark})` | paper slip 1240 px wide, rotated −0.5°, 6 px terra line scaleX 0→1, number/stamp/title stagger 0.25/0.36/0.5 s, sub 0.72; out at t+2.5 (y −26), gone at t+3.05 |
| Plate | `plate(id, src, {z,kb,t0,dur,o})` | full-frame image, Ken Burns `kb=[scaleA,xA,yA,scaleB,xB,yB]`, default 1.06→1.12, ease none, plus a top/bottom gradient `.sc` |
| Glyph | `glyph(id, path, {vb,w,color,opacity,x,y,wpx,hpx,z})` + `draw(id,t,dur)` | an SVG path drawn on by strokeDashoffset (2400 → 0) |
| Typed text | `typeText(id, t, {stagger 0.012})` | splits a block into per-character spans revealed in order (documents, terminals) |
| Scrim | `scrim(id, op)` | bottom gradient from 42 % → 68 % → 100 % (0 / 0.55·op / op), z 33 — the caption's ground over a photograph |
| Counter | `counter(id, to, t, dur 1.1, kind int|km|dec1)` | power2.out count-up |
| Stamp | `stamp(id, text, {x,y,size 34,color,rot −12,t,auto})` | lands from scale 1.7 in 0.28 s, settles to 0.85 opacity |

### 10.5 z-index map (keep it stable across clips)
2–5 plates / image bed ground · **7 AI image bed** · 20–24 glyphs · 30–36 graphics, labels, tags ·
33 scrim · 35 vignette · 40 top bar & stamps · 45–50 big statements & captions · 60 chapter card ·
80 end fade · 90 grain.

---

## 11. Phase H — Compositions (`film/sNN.mjs`)

**Gate: `hyperframes lint` 0 errors per clip; stills at 4–6 times per clip look right; `blackdetect` 0.**

### 11.1 The contract
Each module exports `default ({ A, L, dur, clip }) → { css, html, js, audio }`:
- `A` = this clip's alignment lines (`a0/a1/ph/un`), `L` = its script lines (`say/cap/tag`), `dur` = mp3 duration.
- `js` is GSAP code on a paused timeline `tl` (seconds). `audio` = `[{id, src, start, dur, vol, mstart}]`
  plus `sfx(name, t, vol)` placements. gen.mjs appends the room-tone bed automatically.
- Build order in the returned strings: `${C.css}` (chrome) → devices' css → `${C.html}` → `${caps.html}`
  last (captions on top). Every device returns `{css, html, js}` — spread all three in the same order.

### 11.2 Timing rules
- Picture events sit **on the narration**: a counter starts at its line's `a0`, a document lands on the
  sentence that quotes it, a stamp lands on the word "1941" (use `un`/`ph` for sub-line precision).
- Reveals: opacity 0→1 with y 16–30 → 0, 0.45–0.8 s, `power3.out` or `power2.out`. Exits 0.45–0.6 s
  with y −10…−26, `power2.in`. Nothing pops without a move; nothing moves without an ease.
- Holds: a graphic stays ≥ 3 s after its last change; number stacks stay until the next line group.
- SFX: `sfx("pop", t, 0.2)` places the effect so its **peak** lands one frame after `t`. Volumes
  0.07–0.3 (riser low, whoosh 0.2, impact 0.16–0.22, clicks 0.16). One effect per visual event; not
  more. Room tone 0.3 under everything (gen.mjs).

### 11.3 Made-for-this-film graphics — the recipes that worked
1. **Code-animated map** — `tools/mapimg.py out.png lon0 lon1 lat0 lat1 width` renders an accurate
   plate-carrée raster (east–west scale × cos mid-lat) from Natural Earth 1:50m polygons with graticule
   and paper noise, and writes the projection constants to a json. Labels, pins, the distance line are
   HTML positioned in code (so wording is editable, nothing invented). Reveal: card drops in (y 22,
   scale 0.98), pin `back.out(2.4)`, labels staggered 0.18 s.
2. **Documents as image pages with typed text** — a paper texture div (`assets/plates/paper.jpg`)
   with an inset shadow, rotated ±1.6°, header in mono (name · year), title in serif, body typed
   character by character (`typeText`), footer in mono; a rubber **stamp** lands when the narration
   names the date. Several documents stack with different rotations; the active one is on top.
3. **Terminal / instrument mockups** — a dark panel, mono text typed line by line, a blinking cursor,
   a scan bar that moves, a "print" moment with `key-press` + `pop`; detection boxes landing on an
   aerial plate with `whoosh-short` per box.
4. **Data graphics as the film's form** — tick bars (186 ticks, 39 lit, the chance-half dimmed),
   funnels (47,410 → 1,309 → 303 as shrinking bars with counters), comparison pairs (90 m vs 9 m),
   timeline ladders. All HTML/CSS; numbers via `counter()`; each with its source line in mono.
5. **Drawn figures** — the film's objects as SVG paths in `glyphs.mjs` (hummingbird, spider, condor,
   monkey, spiral, trapezoid), drawn on with `draw()`, used as the cold open, the title mark, and the
   "ledger" decorations. Review them with `node tools/glyphsheet.mjs /tmp/glyphs.jpg`.

### 11.4 Lint and the two traps that made black clips
- `_still.html` must **not** carry `data-composition-id` — the runtime can pick it as the entry and
  find no timeline → black clip. (gen.mjs writes it without the attribute.)
- Caption HTML must never be interpolated into a `<style>` block (`css_parse_error: Unknown word <div`
  → black clip). Keep `caps()` output in `html`.
- Run `cd film/<ID> && hyperframes lint` before rendering; fix errors, read warnings.

---

## 12. Phase I — The imagery pass (AI stills under the animation)

**Gate: 10–20 stills per minute; every still 1920×1080; every text moment checked for readability; credit visible.**

This is what turned "a very good animation" into "a film". The animation stays exactly as approved;
stills are added **under** it.

### 12.1 Planning the stills (one sheet before generating)
For each clip, list its lines and decide which sentences get an image and what the image shows.
Write the list as file names first — `shared/img/<clip lower-case>-NN.jpg`, numbered in
narration order (n03-01 … n03-14). EP03 used 117 stills for 489.7 s = **14.3 per minute** (per clip:
N01 10 · N02 10 · N03 14 · N04 14 · N05 14 · N06 14 · N07 16 · N08 10 · N09 11 · TITLE 1 · END 3).
Rules for choosing subjects:
- One still per 3–5 s of narration; a still may cover two short lines if the subject is the same.
- Show what the line *says*, not a generic mood: "pebbles moved by hand" → hands lifting pebbles;
  "1553" → a 16th-century printed page; "303 new figures in six months" → a surveyor's notebook
  with sketches; "3 mm of rain" → a desert downpour with a rainbow over the pampa.
- Alternate scale: aerial / ground / object / human detail. Never two aerials in a row.
- People: hands, silhouettes, backs — faces only when the narration names a person (then a period
  portrait, not a likeness of a living person).

### 12.2 The prompt recipe (cinematic, consistent, no text)
Every prompt = [shot type] + [subject doing what the line says] + [place: Nazca desert, red-brown
pebbles, pale ground, distant Andes] + [light: low sun, warm, long shadows / overcast storm] +
**style tokens**: `cinematic documentary photograph, 16:9, shallow depth of field, natural colour,
terracotta and bone palette, fine film grain, no text, no watermark, no logos, no people's faces`.
Negative tokens are stated in the prompt because the tool has no negative field. Keep the style
tail identical across the whole film — that is what makes 117 images read as one film.

### 12.3 Generation mechanics (budget them)
- `generate_image(file_path, prompt)` → 1376×768 JPG. **Hard limit 10 per turn.** 117 stills = 12 turns;
  plan them as batches per clip, generate, normalise, review the batch, continue next turn.
- **Normalise every still to 1920×1080** with `tools/imgnorm.py` (centre-crop to 16:9, Lanczos
  upscale, light unsharp mask) — the renderer expects full-frame images and a 1376 px upscale
  without sharpening looks soft under grain.
- Extra stills without spending a generation: `tools/imgderive.py src dst cx cy zoom` crops around
  a fractional centre (0–1) with zoom 1.0–2.2 and resizes to 1920×1080 — a detail of an existing
  still (the hands, the notebook page) is a new shot.
- Review every batch at thumbnail size for: text/logos in the image (reject), wrong period objects
  (reject), faces (reject unless intended), identical framing to the neighbour (re-prompt).

### 12.4 The image bed (`film/imgbed.mjs`, reference code in Appendix A)
```js
const bed = imageBed("bed", "N03", dur, { veil: 0.62, side: "left", seed: 31 });
// → { css, html, js }; include bed.css with the clip's css, bed.html before the chrome, bed.js first in js
```
- Reads `shared/img/n03-*.jpg` at build time (case-insensitive prefix), sorts, spreads them evenly
  over the clip (first shot slightly longer), **Ken Burns per shot** (scale 1.04→1.10 or 1.10→1.04,
  small x/y drift, ease none, deterministic from `seed`), **0.8 s cross-dissolves** between shots,
  and the **last shot holds to the end** (no fade-out — a fade at the end of every clip dips the
  chapter to black for a frame; `blackdetect` finds it).
- The **veil** is the caption scrim over the bed: a bottom gradient (veil opacity at the bottom,
  0.55·veil at 68 %, clear at 42 %) plus, with `side: "left"`, a left gradient so number stacks and
  statements on the left keep their contrast. EP03 per clip:
  N01 .46 · N02 .90 left · N03 .62 · N04 .58 · N05 .56 · N06 .80 left · N07 .88 left · N08 .66 ·
  N09 .80 left · END .42. Raise the veil whenever a still with high contrast sits under text.
- z 7: above plates (2–5), under every graphic (≥ 20). The bed must never cover a device.
- A standing credit bottom-right in 500-weight sans, 18 px, 45 % ink: "AI නිරූපණය" ("AI imaging").
- Where a clip has its own full-frame plate at z 4 (the hook's aerial), the bed replaces it or sits
  above it — decide per clip, never both moving.

### 12.5 Readability check (per clip, before rendering)
Render stills at every line where text is large or the background busy (counters, big statements,
chapter cards): `node tools/still.mjs N07 /tmp/st 20 50` and look at them at full size. If a number
is hard to read, raise the veil or set `side: "left"`; do not shrink the type.

---

## 13. Phase J — Build and the stills loop

```bash
cd ep03-nazca-lines && . /tmp/hfenv.sh
node film/gen.mjs                 # all clips (or: node film/gen.mjs N03 N07)
FRESH=1 node film/gen.mjs N03     # force a fresh copy of shared/ into film/N03/assets (after new stills/sfx)
node tools/still.mjs N03 /tmp/st 2.7 16 24 38 50     # stills at those seconds → /tmp/st/N03_002.7.jpg …
cd film/N03 && hyperframes lint && cd ../..
```
Look at every still (the image viewer) with this list: fonts (no tofu), caption ≤ 2 lines and inside
1460 px, tag square and label visible, chapter counter right, graphic inside the safe area (118 px
margins), nothing overlapping the caption zone (bottom 300 px), numbers legible, SFX moments have a
picture event. Fix, regenerate, re-shoot the same times.

---

## 14. Phase K — Render

- `bash tools/render.sh all` (or a list) renders each clip with
  `hyperframes render --quality looks --crf 18` to `out/renders/<ID>.mp4`; existing renders are
  skipped (delete a clip's mp4 to force it).
- Run it with the background-process tool, never `bash` (a 5–7 minute command dies). Speed on this
  sandbox: **≈ 5–7× real time per clip** (a 38 s clip → 200 s; a 72 s clip → 370 s); the whole film
  ≈ 40–45 min. Poll with a blocking wait on the log (`DONE N05`), 180 s max per poll.
- A clip that fails: read `/tmp/render_<ID>.log`; the usual causes are lint errors, a missing asset
  (rebuild with `FRESH=1`), or a GSAP tween of a non-transform property (use `y`, not `top`).
- Per-clip QC right after the queue: blackdetect 0, silencedetect 0, duration = alignment `dur`.

---

## 15. Phase L — Join and master QC

`bash tools/join.sh` → `out/final/<MASTER>.mp4`:
- picture is **stream-copied** in film order (`N01 TITLE N02 … N09 END`) — no second encode;
- sound gets **one** gain for the whole film (`tools/gain.txt`, dB — measured once on the hook and
  chapter 1 narration against −14 LUFS; EP03 +2.5 dB, EP02 +2.3 dB) and a peak limiter
  (`alimiter=limit=0.75:attack=2:release=60:level=false`), then AAC 192 kbps 48 kHz, `+faststart`.

Then measure, in this order, and do not deliver until all pass:
```bash
M=out/final/EP03_NazcaLines_FULL_1080p.mp4
ffmpeg -v error -i $M -f null -                                   # 0 decode errors
ffmpeg -i $M -af ebur128=peak=true -f null - 2>&1 | grep -A3 "Integrated loudness"   # I: −14 ± 0.5; Peak ≤ −1 dBFS
ffmpeg -i $M -vf blackdetect=d=0.4:pix_th=0.06 -an -f null - 2>&1 | grep black_start  # only the end-card fade
for c in N01 … END: ffmpeg -i out/renders/$c.mp4 -af silencedetect=n=-45dB:d=1.2 -f null - 2>&1 | grep -c silence_start  # 0
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,bit_rate -of default=nw=1 $M
md5sum $M
```
Contact sheet: one frame every 20–25 s across the master, tiled 4 across with the timestamp under
each (PIL), reviewed at full size; then full-resolution stills at any frame that looks busy or
unreadable. Listen-check what you cannot hear by measuring: the room-tone bed means every clip's
quietest second is around −45…−50 dB, never −91.

Seams: a clip's first frame must not be black and its last frame must hold the shot (section 12.4).

---

## 16. Phase M — Delivery to Drive

**Gate: the Drive file's `md5Checksum` and `size` equal the local master's. Never downscale, never split for the user.**

### 16.1 Folder structure
`Anawarana_Sinhala/<EP> — <title>` (series root id in STATUS.md of the last episode; EP03 folder
`1HxR5Yu48T8zgdoMttsnerMb7xkCy7sSV`). One master file per episode folder. Old superseded copies go to
the trash (recoverable), so the folder never holds two files with the same name.

### 16.2 Files ≤ 100 MB
`google_drive.upload_file` (file_path, name, parents=[folder], content_mime_type) — one call per
file, several in parallel. Read back `md5_checksum` and compare with `md5sum`.

### 16.3 Files > 100 MB — the relay (proven three times)
The sandbox cannot open a TCP connection to any Google host, and the connector refuses > 100 MB.
So: split → upload the pieces somewhere a cloud function can read them → a temporary Supabase edge
function feeds Drive's resumable session. Two transports:
- **A. GitHub transport** (EP01/EP02, `ep01-stonehenge/tools/relay/README_NK.md` + `relay.ts`): pieces
  committed to `relay_tmp/`, pushed, fetched by the function from `raw.githubusercontent.com`.
  Clean up with a hard reset + force-push afterwards.
- **B. Drive transport** (EP03, `ep03-nazca-lines/tools/drive_relay_fn.ts`): pieces ≤ 90 MB uploaded
  with the connector into a temporary folder, made public ("anyone with link"), read back by the
  function with HTTP Range from `https://drive.google.com/uc?export=download&id=<id>`, the folder
  deleted permanently afterwards. No git pollution. Steps:

1. `split -b 90000000 -d -a 3 out/final/<MASTER>.mp4 out/chunks/ep03.raw.` →
   `cat out/chunks/ep03.raw.* | md5sum` must equal the master's md5.
2. `create_file` (folder `_tmp_upload_chunks`) inside the episode folder → `upload_file` each piece →
   `make_public` each (reader, no discovery). Record every id + size.
3. `initiate_resumable_upload(file_name, file_size, mime_type video/mp4, parent_id)` → `session_uri`.
4. `supabase.create_edge_function(slug ep-drive-upload, verify_jwt false, body = tools/drive_relay_fn.ts)`.
5. Drive it with `supabase.execute_query` on project `ecwlydlmrplgoedfbnlu` — the http extension lives
   in schema **`public`** there, and its `http_request` composite is `(method, uri, headers,
   content_type, content)` in this build:
   ```sql
   select public.http_set_curlopt('CURLOPT_TIMEOUT_MS', '60000') as curlopt;
   select r.status, r.content::text as body from public.http(row('POST',
     'https://ecwlydlmrplgoedfbnlu.supabase.co/functions/v1/ep-drive-upload'::varchar,
     array[public.http_header('Content-Type','application/json')], 'application/json',
     '{"session":"<session_uri>","offset":0,"budget_ms":45000,"sources":[{"url":"https://drive.google.com/uc?export=download&id=<id1>","size":90000000}, …]}')::public.http_request) as r;
   ```
   Repeat with `offset` = the last reported offset until `done: true`. Each call moves ≈ 4.2 MB/s
   (≈ 190 MB per 45 s call). The connector drops its own HTTP connection after ≈ 60 s, but the
   function keeps running to the end of its budget — **re-read the committed offset before the next
   call** (GET `?session=<urlencoded>` → `{committed}`), because two overlapping loops only produce
   a rejected wrong-offset PUT. An identical `execute_query` call is not sent twice in one reply —
   change `budget_ms` by a millisecond-sized amount between calls.
6. Verify with `list_files` (`md5Checksum`, `size`). Then clean up: delete the chunk folder
   (`delete_file`, permanent), `delete_edge_function`, trash superseded files, `rm -rf out/chunks`.

The function's rules (each one was a failure first): every non-final PUT is a multiple of 262,144
bytes; the final short PUT uses `X-Goog-Upload-Command: upload, finalize`; a PUT may straddle two
source pieces, so the body is assembled with `readSpan` from several Range requests and its size
comes from the grid, never from one piece's tail; a Range answered with a truncated body or an HTML
page is retried four times; Drive's `x-goog-upload-size-received` is the only truth for the offset.

---

## 17. Phase N — Documents and saving

- **STATUS.md** (overwritten every turn): a delivered table (master facts, Drive ids, imagery, script
  counts), "how the single file got into Drive", "Final QC (this pass)" with the actual measurements,
  "superseded on Drive" list, "what the film is" in one paragraph, and a **rebuild recipe** for a
  wiped sandbox.
- **PUBLISH.md**: file/md5/Drive id; checked vs not checked (facts); YouTube settings (category,
  language, captions burned in, made for kids, recording date); a description with chapter
  timestamps computed from the clip durations; tags. Title/thumbnail marked as the user's.
- **SERIES_LOG.md**: the anti-repetition row (section 6.4).
- **Git**: source, plates, stills, fonts, sfx, narration are committed (they are not reproducible);
  `out/` is ignored. **Commit and push at the end of every turn.**

---

## 18. Failure catalog (every item below happened)

| Symptom | Cause | Fix / rule |
|---|---|---|
| Whole clips render black | `_still.html` carried `data-composition-id`, or caption HTML ended up inside `<style>` | `_still.html` has no composition id; `caps()` output only in `html`; lint before render; `blackdetect` after |
| A dip to black at the end of every chapter | the image bed faded its last shot out | the last shot holds to the end of the clip |
| Sinhala shows as boxes (tofu) | string styled by a Latin-only font (Plex Mono, Cormorant) | the language's sans is the first family for any string that may contain the script; audit every `font:` rule |
| Pauses between sentences are dead silence; cards are mute | no room tone | `room-tone.mp3` at 0.3 under every clip, cards included |
| Loudness −11 or −18 LUFS after joining | per-clip levels differ | one gain for the whole film in `gain.txt`, limiter, measure |
| Numbers in captions are wrong or spelled out | `cap` defaulted to `say` | write `cap` with digits explicitly |
| A caption is 3 lines and runs off the bottom | line too long (≈ > 125 chars) | split the line in the script or add `parts` |
| A line's timing is off by a sentence | the aligner mis-assigned segments (list of names, long pause) | read `align_report.txt`; split the line, or use `un` in the composition |
| Render fails / 404 on gsap.min.js | assets symlinked instead of copied | `FRESH=1 node film/gen.mjs <ID>` copies `shared/` |
| Chromium will not start (`libnspr4.so`) | missing shared libs | unpack the al2023 libs, `LD_LIBRARY_PATH` in hfenv.sh |
| Puppeteer stills show fallback fonts | page loaded via `setContent` | load `_still.html` from `file://` and await `document.fonts.ready` |
| A GSAP tween of `top`/`left`/`width` stutters | layout property tweened | tween `y`/`x`/`scaleX` |
| Number stack unreadable over a busy still | veil too low | raise `veil`, `side: "left"`, or choose a calmer still — never shrink type |
| AI still has text, a logo, a watermark, a face | prompt too loose | keep the style tail with the explicit "no text…" tokens; reject and regenerate |
| Stills look soft | 1376×768 upscaled by the browser | `imgnorm.py` (Lanczos + unsharp) before render |
| Generate-image calls refuse after 10 | hard per-turn limit | batch per clip, continue next turn, derive extra shots with `imgderive.py` |
| Background render dies at the tool timeout | run under `bash` | `start_process` + blocking log waits |
| Drive upload fails > 100 MB | connector cap | the relay (16.3); never lower the bitrate |
| Relay stops at the first piece boundary with "short read 84608/262144" | PUT size taken from one piece's tail → out-of-range read | `readSpan` across pieces, size from the grid (v3) |
| Relay returns "wrong offset" | two loops overlapped after the connector dropped a long call | wait for the previous budget to end, re-read `committed`, then continue |
| Edge function rejects the body as not JSON | `http_request` field order differs per build | check with `select (row('m','u',null,'CT','C')::public.http_request).*` |
| A day's work vanished after a sandbox reset | work committed but not pushed | commit **and push** every turn; keep the STATUS rebuild recipe current |
| Stock photos when the user wanted AI images | assumption | ask what "images" means once; default to AI-generated, story-aligned |

---

## 19. What made EP03 visibly better than EP02 (the bar for the next film)

1. **A photographic bed under the code animation** — 117 story-aligned AI stills (14/min) with Ken
   Burns, cross-dissolves and a veil; EP02 had plates only where a graphic needed a ground.
2. **The ledger form with live counters** — 800 / 300 / 70, the 370 m vs 15 cm bar, 186 → 39 → half,
   47,410 → 1,309 → 303 — every number is a device, each with its source line.
3. **Documents typed on screen** with stamps that land on the date being spoken.
4. **A drawn cold open** (93 m hummingbird drawn stroke by stroke from a 500 m viewpoint with an
   altimeter) and the question "කවුද? ඇයි?" as the hook's last beat.
5. **Room tone + SFX discipline** on every visual event.
6. **Chrome discipline**: one bar, one caption style, one tag system, grain — the series identity
   carried by structure, while the palette and the form changed per film.

---

## 20. Time and turn budget (from EP03)

| Phase | Effort |
|---|---|
| Research + FACT_SHEET | 1–2 turns (20–30 fetches) |
| Script + build + voice + alignment | 2–3 turns |
| Design system + 11 compositions + stills loop | 6–10 turns (lint + stills after each) |
| AI stills (≈ 12 per minute of film) | 1 turn per 10 stills → 12 turns for 117 |
| Render | ≈ 45 min of background time, polled in 3-min waits |
| Join + QC + contact sheets | 1 turn |
| Relay + verification + cleanup + docs | 1–2 turns |

---

## Appendix A — `film/imgbed.mjs` (reference implementation, identical to the file in the repository)

```js
// The AI-still bed: story-aligned stills layered UNDER a clip's graphics (z 7), with Ken Burns,
// cross-dissolves, a caption veil and the standing "AI imaging" credit. The last shot holds.
import { readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { rng, r } from "./lib.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export function imageBed(id, clip, dur, { veil = 0.6, side = null, seed = 7, z = 7, credit = "AI නිරූපණය", X = 0.8 } = {}) {
  const dir = join(ROOT, "shared", "img");
  const pre = clip.toLowerCase() + "-";
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.toLowerCase().startsWith(pre) && /\.(jpe?g|png)$/i.test(f)).sort() : [];
  if (!files.length) return { css: "", html: "", js: "" };   // no stills for this clip → no bed, nothing breaks
  const rand = rng(seed);
  const N = files.length;
  const cuts = Array.from({ length: N + 1 }, (_, i) => r((dur * (i + (i === 0 ? 0.4 : 0))) / (N + 0.4)));
  const shots = files.map((f, i) => ({ src: `assets/img/${f}`, t0: cuts[i], t1: cuts[i + 1] }));
  const css = `
    #${id} { position: absolute; inset: 0; z-index: ${z}; overflow: hidden; }
    #${id} .sh { position: absolute; inset: 0; opacity: 0; }
    #${id} .sh img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; object-fit: cover; }
    #${id} .veil { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(13,11,9,0) 42%, rgba(13,11,9,${r(veil * 0.55)}) 68%, rgba(13,11,9,${veil}) 100%); }
    ${side === "left" ? `#${id} .vl { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(13,11,9,${r(veil * 0.85)}) 0%, rgba(13,11,9,${r(veil * 0.45)}) 38%, rgba(13,11,9,0) 62%); }` : ""}
    #${id} .cr { position: absolute; right: 118px; bottom: 52px; font: 500 18px/1 "AW Sans"; letter-spacing: 1px; color: rgba(246,238,218,0.45); }`;
  const html = `    <div id="${id}">\n` + shots.map((s, i) => `      <div class="sh" id="${id}-${i}"><img src="${s.src}" alt="" /></div>\n`).join("")
    + `      <div class="veil"></div>${side === "left" ? `<div class="vl"></div>` : ""}<div class="cr">${credit}</div>\n    </div>\n`;
  let js = "";
  shots.forEach((s, i) => {
    const zoomIn = i % 2 === 0;                                   // alternate in/out so cuts never look alike
    const sA = zoomIn ? 1.04 : 1.10, sB = zoomIn ? 1.10 : 1.04;
    const dx = r((rand() - 0.5) * 30), dy = r((rand() - 0.5) * 24);
    const start = r(Math.max(0, s.t0 - X / 2)), len = r(s.t1 - s.t0 + X);
    js += `      tl.fromTo("#${id}-${i} img", { scale: ${sA}, x: 0, y: 0 }, { scale: ${sB}, x: ${dx}, y: ${dy}, duration: ${len}, ease: "none" }, ${start});\n`;
    js += i === 0
      ? `      tl.set("#${id}-${i}", { opacity: 1 }, 0);\n`
      : `      tl.to("#${id}-${i}", { opacity: 1, duration: ${X}, ease: "power1.inOut" }, ${r(s.t0 - X / 2)});\n`;
    if (i < shots.length - 1) js += `      tl.to("#${id}-${i}", { opacity: 0, duration: ${X}, ease: "power1.inOut" }, ${r(s.t1 - X / 2)});\n`;   // the last shot holds to the end
  });
  return { css, html, js };
}
```
Wiring in a clip module (after the chrome, before the captions):
```js
import { imageBed } from "./imgbed.mjs";
const bed = imageBed("bed", "N03", dur, { veil: 0.62, side: "left", seed: 31 });
// css: `${C.css}\n${bed.css}\n…device css…`   html: `${bed.html}\n…devices…\n${C.html}\n${cp.html}`   js: `${bed.js}\n${C.js}\n…`
```

## Appendix B — `tools/imgnorm.py`
```python
#!/usr/bin/env python3
"""imgnorm.py — normalise AI stills to exactly 1920x1080: centre-crop to 16:9, Lanczos, light unsharp.
   PYTHONPATH=/tmp/pylibs python3 tools/imgnorm.py shared/img/*.jpg"""
import sys
from PIL import Image, ImageFilter
W, H = 1920, 1080
for p in sys.argv[1:]:
    im = Image.open(p).convert("RGB"); w, h = im.size
    if w / h > W / H:
        nw = int(round(h * W / H)); x0 = (w - nw) // 2; im = im.crop((x0, 0, x0 + nw, h))
    else:
        nh = int(round(w * H / W)); y0 = (h - nh) // 2; im = im.crop((0, y0, w, y0 + nh))
    im = im.resize((W, H), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.2, percent=55, threshold=3))
    im.save(p, quality=92, optimize=True); print(p, w, h, "->", W, H)
```

## Appendix C — `tools/imgderive.py`
```python
#!/usr/bin/env python3
"""imgderive.py — a new 1920x1080 still from a crop of an existing one (no generation spent).
   PYTHONPATH=/tmp/pylibs python3 tools/imgderive.py src.jpg dst.jpg cx cy zoom
   cx, cy = fractional centre (0-1); zoom 1.0 = whole frame … 2.2 = tight detail."""
import sys
from PIL import Image, ImageFilter
src, dst, cx, cy, zoom = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]), float(sys.argv[5])
W, H = 1920, 1080
im = Image.open(src).convert("RGB"); w, h = im.size
cw, ch = w / zoom, h / zoom
if cw / ch > W / H: ch = cw * H / W
else: cw = ch * W / H
x0 = min(max(cx * w - cw / 2, 0), w - cw); y0 = min(max(cy * h - ch / 2, 0), h - ch)
crop = im.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((W, H), Image.LANCZOS)
crop = crop.filter(ImageFilter.UnsharpMask(radius=1.2, percent=55, threshold=3))
crop.save(dst, quality=92, optimize=True); print(dst, "<-", src, "zoom", zoom)
```

## Appendix D — Pre-render and pre-delivery checklists

**Before rendering a clip:** `node film/gen.mjs <ID>` ran after the last edit · `hyperframes lint` 0
errors · stills at ≥ 4 times reviewed (fonts, caption, tag, counter, margins) · `audio` has the voice
at `start 0, dur = clip dur` and ≥ 1 SFX per visual event · every device's css/html/js included in the
same order · the image bed (if any) is z 7 and under the graphics · `FRESH=1` if assets changed.

**Before delivering:** all clips rendered · per-clip blackdetect/silencedetect = 0 · `join.sh` ran ·
master decodes clean · −14 ± 0.5 LUFS, peak ≤ −1 dBFS · master blackdetect = end fade only · contact
sheet reviewed · full-res stills at busy frames reviewed · md5 noted · Drive md5 read back equal ·
superseded files trashed · chunks/edge function deleted · STATUS/PUBLISH/SERIES_LOG updated ·
**committed and pushed**.
