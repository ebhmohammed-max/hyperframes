# EP03 — නාස්කා රේඛා: වැලි මත ලියූ ප්‍රශ්නය (Nazca Lines)

STATUS — overwritten every turn. Build history: `git log -p -- projects/anawarana/ep03-nazca-lines/STATUS.md`.

## DELIVERED — 11 Dec 2026

| | |
|---|---|
| Master | `out/final/EP03_NazcaLines_FULL_1080p.mp4` — 261,862,364 B (250 MB), 489.688 s (8:10), h264 1920×1080 30 fps + AAC 192k stereo, **−13.9 LUFS, true peak −2.1 dBFS**, LRA 3.8 LU, md5 `df5fd62f102f78dc32bbeff1cecbed2a` |
| Drive | `Anawarana_Sinhala/EP03 — නාස්කා රේඛා (Nazca Lines)` — folder `1HxR5Yu48T8zgdoMttsnerMb7xkCy7sSV`. Master as **4 contiguous parts** (the connector moves at most 100 MB per file), plus all 11 scene clips in `EP03 clips (broadcast masters, one per scene)` (`1skK6Fa40KUmLgY_OVJy1cPE6QdkMPskD`). 15 files, every size and md5 read back from Drive and matched to the workspace copies |
| Publish sheet | `PUBLISH.md` — file/md5/Drive id table, checked-vs-not-checked, YouTube settings, description with chapters, tags |
| Series log | `anawarana/SERIES_LOG.md` — EP03 row added (form, made-for-film graphics, what is ours) |
| Script | 9 clips, 61 lines, 868 spoken words / 5,327 chars; narration N01–N09, 462.6 s of voice |
| Film | 11 clips: N01 (hook 38.1 s) · TITLE (13 s) · N02–N09 (chapters 1–8, 42.1–71.7 s) · END (14 s) |

**Not done by design:** thumbnails and the YouTube title — the user makes them himself.

**One thing to know before uploading:** the master is 250 MB and the Drive connector refuses any single
file over 100 MB, so it sits on Drive as four parts cut at scene boundaries (00:00–02:30, 02:30–05:16,
05:16–07:09, 07:09–08:10). For YouTube, join them first — they are a pure stream copy, so
`ffmpeg -f concat -c copy` rebuilds the exact master (md5 `df5fd62f…`) in seconds. Every scene clip is
also on its own, so a single scene can be re-uploaded without touching the rest.

## Final QC (this turn)

- **Black frames: none.** The first render had three fully black clips (N04, N05, N07). Cause: two
  real defects — `_still.html` sat beside `index.html` carrying a `data-composition-id`, so the
  hyperframes runtime could pick the still page as the entry point and find no registered timeline;
  and the caption HTML was being interpolated into the `<style>` block (`css_parse_error: Unknown word
  <div`). Both fixed, the three clips re-rendered, and `blackdetect` over all 11 clips now reports
  **0** black segments. A 52-frame sweep of the joined film (every 10 s) reports no frame darker than
  luma 12.
- **Decode:** `ffmpeg -f null` over the whole master — 0 errors.
- **Loudness:** −13.9 LUFS integrated, true peak −2.1 dBFS, LRA 3.8 LU (target −14).
- **Contact sheets:** 52 frames across the film reviewed, plus full-resolution checks at 168 s, 245 s
  and 355 s (the three stretches that had been black).
- **Stills during the build:** every clip checked at 4–6 points at 1920×1080 before rendering.
- **Drive read-back:** all 15 md5s and byte sizes match the workspace files exactly.

## What the film is

The hook is a 93-metre hummingbird seen from 500 m, drawn in code stroke by stroke, and the question
*කවුද? ඇයි?*. The answer is built as a ledger, not a list of wonders: 800+ straight lines, 300+
geometric figures, 70+ animals, the largest 370 m long but only 15 cm deep. Then how they were made
(pebbles moved by hand, a cord and two stakes, one continuous line, and a desert that gets 3 mm of
rain a year); the book that wrote itself around them (Cieza de León 1553 → Mejía Xesspe 1927 → Kosok
1941 → Maria Reiche → UNESCO 1994); the astronomy theory and its fall (186 lines, 39 matches, half by
chance, then Aveni and Urton's 62 ray-centres on the hilltops where water runs down); the water
ritual reading (Reinhard 1985, shells and ceremonial pots at the trapezoids); the machine (IBM 2018:
142 by hand, 1 by AI; 2022: 47,410 → 1,309 → 303 in six months; 893 known today); the two kinds of
figure (90 m line-type made by a society, 9 m relief-type beside the trails — messages to walkers);
and the fact that the lines are still being walked on (2014, 2018, the floods, 1,000+ unchecked).

The verdict is not "aliens" or "astronomy" — it is that the lines were made to be *walked*, by people
asking for water, and that the film says so while keeping the question open.
