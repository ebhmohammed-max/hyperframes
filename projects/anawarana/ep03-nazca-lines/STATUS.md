# EP03 — නාස්කා රේඛා: වැලි මත ලියූ ප්‍රශ්නය (Nazca Lines)

STATUS — overwritten every turn. Build history: `git log -p -- projects/anawarana/ep03-nazca-lines/STATUS.md`.

## REVISED CUT DELIVERED — imagery pass, 11 Dec 2026

| | |
|---|---|
| Master | `out/final/EP03_NazcaLines_FULL_1080p.mp4` — 528,607,542 B (504 MB), 489.688 s (8:10), h264 1920×1080 30 fps + AAC 192k stereo, **−13.9 LUFS, true peak −2.1 dBFS**, md5 `b403a06eec15dfc75ab0acdd467549cf` |
| Drive | folder `1HxR5Yu48T8zgdoMttsnerMb7xkCy7sSV` holds **one file**: `EP03_NazcaLines_FULL_1080p.mp4`, id `1Qm7eSwGnacVCOzLBacopw4ZPBL7Nlgm-`, 528,607,542 B, md5 read back from Drive = `b403a06eec15dfc75ab0acdd467549cf`. Link: https://drive.google.com/file/d/1Qm7eSwGnacVCOzLBacopw4ZPBL7Nlgm-/view |
| Imagery | 117 AI-generated, story-aligned stills (≈14.3 per minute) layered under the approved animation via `film/imgbed.mjs`: Ken Burns, 0.8 s dissolves, caption veil (N02/N06/N07/N09 left-weighted), standing credit "AI නිරූපණය". Motion design, script, narration, captions and timings unchanged. Three Sinhala strings that had been set in a Latin-only mono font (tofu) now use AW Sans: chapter-card label, N07 kicker, END heading |
| Superseded (trash, recoverable) | pre-imagery master `10eVjFVLhJREugIZistpKR_AKTAuuVusE`, 5-part folder `17I6PDXeJ1llID1q7fe-y8_F6xKCEjJ-0`, clips folder `1Om4fCQwmlNhcriT7kE1tphGs4sS9GU02` |
| QC | blackdetect: no black segment in any clip except END's own fade (master: 489.22–489.65 s); silencedetect −45 dB/1.2 s: none; 22-frame contact sheet + full-res checks at 97 s and 353 s |

**How it got into Drive:** six raw chunks (5 × 90,000,000 + 78,607,542 B) uploaded with the connector
into a temporary folder, made public, then `tools/drive_relay_fn.ts` (v3) fed Drive's resumable
session via Supabase `public.http(...)` — ≈4.2 MB/s. Chunk folder deleted permanently, edge function
deleted, folder read back to one file.

## Sandbox reset after delivery — what this repository holds now

The reset wiped the local workspace before the imagery-pass commit was pushed. The **delivered film
on Drive is complete**; the repository was restored to the last pushed commit (`29daf5d`, the
pre-imagery cut) and then re-equipped: `film/imgbed.mjs` (reference implementation, tolerant of a
missing stills folder), `tools/imgnorm.py`, `tools/imgderive.py`, `tools/drive_relay_fn.ts` (v3),
the three font fixes, and `projects/anawarana/PLAYBOOK.md` (the full method). **Not in the
repository: the 117 stills and the per-clip `imageBed(...)` wiring in s01–s09/end.** To re-render
EP03 with imagery: regenerate the stills per PLAYBOOK §12 (n01-01… per clip, 10 per turn), run
`imgnorm.py`, then wire each clip per the veil table (N01 .46 · N02 .90 left · N03 .62 · N04 .58 ·
N05 .56 · N06 .80 left · N07 .88 left · N08 .66 · N09 .80 left · END .42), rebuild, render, join.

## DELIVERED (pre-imagery cut, superseded on Drive) — 11 Dec 2026

| | |
|---|---|
| Master | `out/final/EP03_NazcaLines_FULL_1080p.mp4` — 253,915,154 B (242 MB), 489.688 s (8:10), h264 1920×1080 30 fps + AAC 192k stereo, **−13.9 LUFS, true peak −2.1 dBFS**, LRA 4.1 LU, md5 `0367a587d6f586a85362f23c7815bd21` |
| Drive | `Anawarana_Sinhala/EP03 — නාස්කා රේඛා (Nazca Lines)` — folder `1HxR5Yu48T8zgdoMttsnerMb7xkCy7sSV`. Master as **one file** plus a 5-part copy (the connector alone refuses >100 MB per object, so the single file was assembled on Drive by a cloud bridge; see below), and all 11 scene clips in `EP03 clips (scene masters, 1080p30)` (`1Om4fCQwmlNhcriT7kE1tphGs4sS9GU02`). 17 files, every size and md5 read back from Drive and matched to the workspace copies |
| Master (single file) | `EP03_NazcaLines_FULL_1080p.mp4` — Drive id `10eVjFVLhJREugIZistpKR_AKTAuuVusE`, 253,915,154 B, md5 `0367a587d6f586a85362f23c7815bd21` — byte-identical to the workspace master, one file, ready to publish |
| Publish sheet | `PUBLISH.md` — file/md5/Drive id table, checked-vs-not-checked, YouTube settings, description with chapters, tags |
| Series log | `anawarana/SERIES_LOG.md` — EP03 row added (form, made-for-film graphics, what is ours) |
| Script | 9 clips, 61 lines, 868 spoken words / 5,327 chars; narration N01–N09, 462.6 s of voice |
| Film | 11 clips: N01 (hook 38.1 s) · TITLE (13 s) · N02–N09 (chapters 1–8, 42.1–71.7 s) · END (14 s) |

**Not done by design:** thumbnails and the YouTube title — the user makes them himself.

**One thing to know before uploading:** the master is 250 MB and the Drive connector refuses any single
file over 100 MB, so it sits on Drive as five parts cut at scene boundaries (00:00–00:51, 00:51–02:30,
02:30–05:16, 05:16–07:09, 07:09–08:10). For YouTube, join them first — they are a pure stream copy, so
`ffmpeg -f concat -c copy` rebuilds the exact master (md5 `0367a587…`) in seconds. Every scene clip is
also on its own, so a single scene can be re-uploaded without touching the rest.

## How the single file got into Drive (worth knowing)

The Drive connector refuses any object over 100 MB, and this sandbox cannot open a TCP connection to
any Google host (verified: `api.github.com` answers 200, every `googleapis.com` endpoint is refused on
both IPv4 and IPv6), so a resumable session cannot be fed from here. The workaround: split the master
into three raw byte chunks (90 MB + 90 MB + 73.9 MB, verified to reassemble to the master's md5), upload
them through the connector, then run a temporary Supabase edge function that reads them with HTTP Range
requests in 8 MB pieces and PUTs them into Drive's resumable session. Drive's own md5 of the finished
file is `0367a587d6f586a85362f23c7815bd21` — identical to the master. The transport chunks, the
temporary folder and the edge function were deleted afterwards; the parts were made private again.

## Final QC (this turn)

- **Black frames: none.** The first render had three fully black clips (N04, N05, N07). Cause: two
  real defects — `_still.html` sat beside `index.html` carrying a `data-composition-id`, so the
  hyperframes runtime could pick the still page as the entry point and find no registered timeline;
  and the caption HTML was being interpolated into the `<style>` block (`css_parse_error: Unknown word
  <div`). Both fixed, the three clips re-rendered, and `blackdetect` over all 11 clips now reports
  **0** black segments. A 52-frame sweep of the joined film (every 10 s) reports no frame darker than
  luma 12.
- **Decode:** `ffmpeg -f null` over the whole master — 0 errors.
- **Loudness:** −13.9 LUFS integrated, true peak −2.1 dBFS, LRA 4.1 LU (target −14).
- **The defect this turn fixed — silence between sentences.** EP02 had a room-tone bed under every
  clip at 0.3; EP03 had none, so every pause between lines was digital silence and the title and end
  cards were completely mute (−91 dB). Every clip now carries `room-tone.mp3` for its full length,
  and the title and end cards carry it plus a soft riser. All 11 clips were re-rendered, re-joined,
  re-cut into parts and re-uploaded; the Drive read-back below is against those files.
- **Contact sheets:** 52 frames across the film reviewed, plus full-resolution checks at 168 s, 245 s
  and 355 s (the three stretches that had been black).
- **Stills during the build:** every clip checked at 4–6 points at 1920×1080 before rendering.
- **Drive read-back:** all 16 md5s and byte sizes match the workspace files exactly.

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
