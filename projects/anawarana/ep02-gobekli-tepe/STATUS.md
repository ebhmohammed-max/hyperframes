# EP02 — ගොබක්ලි තේපේ: කන්ද යටේ තිබුණු ලෝකය

STATUS — overwritten every turn. Previous turns: `git log -p -- projects/anawarana/ep02-gobekli-tepe/STATUS.md`.

## Where it stands

| | |
|---|---|
| Script | 16 clips, 139 lines, 10,908 spoken chars — frozen (`node script/build.mjs` clean) |
| Narration | N01–N16 recorded, voice-01, **867.6 s = 14:28**; aligned (`narration/align.json`, 139 lines, 1 soft flag N15 q01) |
| Film | all 16 clips build; N01 + N05 + N06 + TITLE rendered and QC'd; N01–N04 complete |
| Plates | **20 of 36** — `shared/plates/001–020.jpg`; 16 still to generate (021–036) |
| Loudness | clip renders −16.6 LUFS → `tools/gain.txt` +2.5 dB → −14.1 LUFS at packaging |

Film length once complete: 947 s of clips + 16 chapter cards (4.4 s) + TITLE 9 s + END 11 s ≈ **18 min**.

## This turn

1. **Sandbox had reset**: `out/`, ep01 renders and the /tmp toolchain were gone; only source and
   `shared/plates/011–020` survived. Committed everything (`df1af7f`) so a reset cannot take the
   source again. Plates and narration are deliberately **in Git** (2.5 MB per 10 plates, 3.5 MB of
   mp3): they cost a turn of generation budget each, everything else rebuilds from code.
2. **Toolchain rebuilt** (was `/tmp/nk_setup.sh`, now gone): `/tmp/hfenv.sh` —
   hyperframes 0.10.29 + `@sparticuz/chromium` (libs unpacked to `/tmp/hf/x_al2023/lib`, needed
   for libnss3/libnspr4), ffprobe from the npm package `ffprobe-static`, ffmpeg from pip
   `imageio-ffmpeg`. No sudo, no apt, no debian mirror.
3. **`tools/render.sh` fixed**: hyperframes 0.10 serves assets over HTTP and 404s on the old
   `assets -> ../../shared` symlink, so each composition now gets a real copy of `shared/` plus
   `narration/` as `assets/vo`. It also no longer repoints `shared/plates` at `out/img`.
4. **`tools/measure.mjs`** — measures real rendered text width with the film's own fonts, and
   reports the largest size that fits a box. Caught the title overflowing: "ගොබක්ලි තේපේ: කන්ද යටේ
   තිබුණු ලෝකය" is 1740 px at 92 px, so the title is now 80 px over a soft dark band.
   (Both stills tools must load the page from a **file** — Chromium refuses `file://` fonts inside
   `about:blank`, and a fallback font measures very differently from Noto Sinhala.)
5. **The case board is now the film's spine, not a per-line flash** (`film/fx.mjs`): a board state
   holds until the next state replaces it, so the case accumulates across a chapter. A board with
   no photograph under it sits on a case-file ground (hairline grid + vignette) and gets a slow
   1.018 push so the frame is never frozen. Before this, N09 had ~40 s of empty screen.
6. **`tools/boardstill.mjs`** — stills of every board state in `script/fx_table.mjs` without
   building a clip; how the board was checked without plates 021–036.
7. Script fixes: N03 title "ටොන් 20 ක ප්‍රශ්නය" → **"ටොන් 10–50 ක ප්‍රශ්නය"** (the lines say 10–50 t);
   N07 title "නියර් වූ කැණීම" (not Sinhala) → **"නොනිමා කුළුණ"**. BOARD sed in build.mjs verified
   correct: N08→col A q1,2 · N09→col B q1,2,3 · N10→q3 · N16→q1,2,3.
8. `shots/prompts.json` 34 → **36 shots**: N09 had no plates at all (it is the board chapter), so
   two were added — 035 gathering at dusk, 036 rebuilding the enclosure.

## Turn after that

- **Plates 001–010 generated** (hook, chapters 1–3) and verified: the tell at dawn, T-pillar tops in
  ploughed soil, the 1990s trench, the canopy at dusk, the Harran plain, flint blades, the central
  pillar pair, the quarry face, the aerial enclosure, the bedrock socket. N01–N04 now build with no
  missing plates; N01 (the hook, 85.7 s) is rendered and frame-checked.
- **A graphic over a bright plate was unreadable.** The region map at N01 q2 sat on ploughed soil:
  hairline box and 24 px labels at ~30% contrast, effectively invisible. Every code-drawn plate
  (timeline, ladder, plan, register, strata, region) and every board that sits over a photograph now
  gets `.fx-scrim` — a radial dark field, 0.86 at the centre fading to 0.05 at the edges — so the
  picture stays visible around the graphic and the type reads. Verified at 20.5 s (map) and 76 s
  (board over the canopy).

## Next

1. Generate the **16 missing plates** (10 per turn — 021–036), then
   `PYTHONPATH=/tmp/pylibs python3 shots/ingest.py` to normalise them to ≤1920 px / q86.
2. `node film/gen.mjs N01 … N16` then `bash tools/render.sh all` (~2.5 s per film second,
   ~40 min for the whole film).
3. QC every clip at 4–6 frames (captions 2–3 lines, tags inside the top bar, no clipped type),
   `tools/lint_empty.mjs`, then `bash tools/join.sh` for the master at −14 LUFS.
4. Drive delivery under `Anawarana_Sinhala` (EP02 folder), one upload per call, relay above 100 MB.
5. SERIES_LOG.md row at delivery.

## Known

- Two caption lines (N01 q9 128 chars, N02 q3 155 chars) set as 3 lines at 50 px. Everything else
  is ≤2 lines. Acceptable, not yet changed.
- Plates are 1376×768 and get upscaled to 1920 — soft, but the grain and the 2.2:1 crop carry it.
- `hyperframes lint` reports 1 error on these compositions; the render continues (best-effort).
  Not yet triaged — check whether it is the audio element or the layout overflow flags.
