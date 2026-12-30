# EP53 status (What if the British had never ruled India?)

**State on 30 Dec 2026, end of turn 1: IN WORK.** Script, narration, look, title, end card and the first two clips are done.
Pictures 011–024 are not generated yet (the limit of ten pictures per turn was reached), so N03–N07 are not rendered.

- Title: `பிரிட்டிஷ் இந்தியாவை ஆளாம இருந்திருந்தா?` · `வரலாறு விட்டு வெச்ச மூணு ஒப்பீடு`. Form, look, clip table: `OUTLINE.md`. Claims and sources: `FACT_SHEET.md`.
- Voice: `voice-02`, N01–N07 and END recorded once, 574.3 s; alignment `narration/align.json`, 50 lines, 0 flagged. **The script is frozen.**
- Pictures: `shots/shots.txt`, 24 rows, all generated. 001–010 exist (looked at: no face, no writing, no flag). **011–024 to generate**:
  the prompts are in `shots/prompts.json` (`prompt` of rows 11–24) → `out/raw/011.jpg … 024.jpg`, then `$PY tools/sheet.py 11 24`
  and a look at `out/sheets/` for faces, writing, flags, black bars.
- Plates: `script/fx_table.mjs` is written for all seven clips. Stills looked at: N01, N02, N03 (`$PY tools/stills.py <clip>`).
  N04, N05: the full plates (lists, pairs, bar charts) looked at, without their pictures. **N06, N07 and the labels over the
  pictures of N04–N07: stills not looked at yet** (the clips build; `node film/gen.mjs` reports only the missing pictures).

Drive folder `EP53_WhatIf_BritishIndia`: `1T6Qk42K536bvlAGtgGxmOMqrIclXNRTR`
- `EP53_narration_a.zip` `1_UBmozNNbpI6KMCvLV-yy5Cg1JVjc94p` (N01–N07, END)
- `EP53_pictures_a.zip` `10bUclrjar1dxQzzgpkt3Sej0-OqBl5Oe` (001–010 as generated)
- `EP53_PREVIEW_first_2min39.mp4` `1-sh1B6cZ_yKPZLzxZktTjbJJaDOm1yY4`: N01, TITLE, N02 joined (159.5 s, -14.7 LUFS): a look at the new style, not the film

## Clips

| Clip | Part | Length | State | Drive |
| --- | --- | --- | --- | --- |
| N01 | opening | 67.3 s | rendered, frames looked at | `EP53_clip_N01.mp4` `1nkgwBS2IO0bUMAtbM3i_hfhNbQDpkKXD` |
| TITLE | | 10 s | rendered, a frame looked at | `EP53_clip_TITLE.mp4` `1DuzgkLbaQsDF8uZ-0sb-VsPOxB30G5tK` |
| N02 | 1 கேள்வி | 82.2 s | rendered, frames looked at | `EP53_clip_N02.mp4` `1mFXK6EpX1akvI-7QL55jAsXi6S9mIbXA` |
| N03 | 2 உள்ளே | 92.9 s | plates checked in stills; waits for picture 011 | |
| N04 | 3 வெளியே | 107.6 s | waits for pictures 012–016 | |
| N05 | 4 முன்னே | 102.8 s | waits for pictures 017–020 | |
| N06 | 5 கணக்கு | 92.6 s | waits for pictures 021–023 | |
| N07 | 5 கணக்கு | 63.3 s | waits for picture 024 | |
| END | | 14 s | rendered twice (the first had two sentences one over the other; it is in the Drive trash), stills looked at | `EP53_clip_END.mp4` `1XVwer7nBKmX9yArNABMgnlNTcjSD0dy5` |

Expected film: about 10 min 33 s (633 s).

## Next (turn 2)

1. Generate 011–024, `$PY tools/sheet.py 11 24`, look at every one.
2. `$PY tools/stills.py N04` … `N07`, look, mend `script/fx_table.mjs` (plate rule: every word on a plate is said in that line).
3. `bash tools/render.sh N03 N04 N05 N06 N07` by `start_process` (about 4.5 s of work per film second: 35 minutes), `bash tools/clipframes.sh <clip>` for each.
4. Upload `EP53_pictures_b.zip` and the clips; `bash tools/join.sh full` → `out/final/EP53_WhatIf_FULL_1080p.mp4` (about 380 MB: the relay,
   `projects/nk-ep45-silkroad/tools/relay/README.md`); loudness check.
5. `PUBLISH.md` (title, description, chapters by `python3 tools/chapters.py`, sources, the open points), the last cells of row 53 in
   `projects/SERIES_LOG.md` (length, number of pictures).

## After a workspace reset

1. `git fetch -q origin arena/d486087a-hyperframes && git merge -q --ff-only FETCH_HEAD`
2. `bash tools/setup.sh` by `start_process`, then `. /tmp/hfenv.sh`.
3. Download the zips and clips of the Drive folder (they land in `<repo>/google_drive/`), then `bash tools/restore.sh`.

## Doubts noted

- Picture 010 (the Baroda school): the slates have pale frames and may read as something newer at a glance. Kept; say so if it should be made again.
- Picture 001 (the quay): porters at middle distance, no face readable.
- `FACT_SHEET.md`: Travancore's 47 of 100 rests on a secondary table; 533 → 618 passes over 673 in 1913; sources were read as search results, not in full.
- Nobody has listened to the voice or watched a clip through: frames only.
