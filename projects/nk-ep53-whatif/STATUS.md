# EP53 status (What if the British had never ruled India?)

**State on 31 Dec 2026, end of turn 2: IN WORK.** Five of the seven narrated clips are rendered and on Drive (N01–N05), with the
title and the end card. **N06 and N07 wait for pictures 021–024** (the limit of ten pictures per turn was reached again: 011–020 were
made this turn). The film is not joined yet. `PUBLISH.md` is a draft: its section 1 is filled in after the join.

- Title: `பிரிட்டிஷ் இந்தியாவை ஆளாம இருந்திருந்தா?` · `வரலாறு விட்டு வெச்ச மூணு ஒப்பீடு`. Form, look, clip table: `OUTLINE.md`. Claims and sources: `FACT_SHEET.md`.
- Voice: `voice-02`, N01–N07 and END recorded once, 574.3 s; alignment `narration/align.json`, 50 lines, 0 flagged. **The script is frozen.**
- Pictures: `shots/shots.txt`, 24 rows, all generated. 001–020 exist and were looked at (no face, no writing, no flag).
  **021–024 to generate**: the prompts are in `shots/prompts.json` (`prompt` of rows 21–24) → `out/raw/021.jpg … 024.jpg`,
  then `$PY tools/sheet.py 1 24` and a look at `out/sheets/` for faces, writing, flags, black bars.
- Plates: `script/fx_table.mjs` is written for all seven clips; stills of all seven were looked at (N06, N07 with empty frames where
  021–024 belong). Mended on 31 Dec: N04 line 7 (picture order; a long row split), N05 line 6 (a long row split), N06 line 2 and
  N07 lines 1 and 2 (`cuts`: the second picture comes in at the sentence that names it).

Drive folder `EP53_WhatIf_BritishIndia`: `1T6Qk42K536bvlAGtgGxmOMqrIclXNRTR`
- `EP53_narration_a.zip` `1_UBmozNNbpI6KMCvLV-yy5Cg1JVjc94p` (N01–N07, END)
- `EP53_pictures_a.zip` `10bUclrjar1dxQzzgpkt3Sej0-OqBl5Oe` (001–010 as generated)
- `EP53_pictures_b.zip` `1mp_OJaaC4PP1h6kog62VPPCTLne9FMgn` (011–020 as generated)
- `EP53_PREVIEW_first_2min39.mp4` `1-sh1B6cZ_yKPZLzxZktTjbJJaDOm1yY4`: N01, TITLE, N02 joined (159.5 s, -14.7 LUFS): a look at the new style, not the film

## Clips

| Clip | Part | Length | State | Drive |
| --- | --- | --- | --- | --- |
| N01 | opening | 67.3 s | rendered, frames looked at | `EP53_clip_N01.mp4` `1nkgwBS2IO0bUMAtbM3i_hfhNbQDpkKXD` |
| TITLE | | 10 s | rendered, a frame looked at | `EP53_clip_TITLE.mp4` `1DuzgkLbaQsDF8uZ-0sb-VsPOxB30G5tK` |
| N02 | 1 கேள்வி | 82.2 s | rendered, frames looked at | `EP53_clip_N02.mp4` `1mFXK6EpX1akvI-7QL55jAsXi6S9mIbXA` |
| N03 | 2 உள்ளே | 92.9 s | rendered, frames looked at | `EP53_clip_N03.mp4` `1dturu5VeupRYy6utwLJs7la2Ga3Br5lc` |
| N04 | 3 வெளியே | 107.6 s | rendered, frames looked at | `EP53_clip_N04.mp4` `13ZXhOcu-9Ww4HhwCH3EVIELvtbGQuW7v` |
| N05 | 4 முன்னே | 102.8 s | rendered, frames looked at | `EP53_clip_N05.mp4` `1KYY2Pd7p_ZQ_ZEFAR6r7hRx2TShvVXb4` |
| N06 | 5 கணக்கு | 92.6 s | stills looked at; waits for pictures 021–023 | |
| N07 | 5 கணக்கு | 63.3 s | stills looked at; waits for picture 024 | |
| END | | 14 s | rendered twice (the first had two sentences one over the other; it is in the Drive trash), stills looked at | `EP53_clip_END.mp4` `1XVwer7nBKmX9yArNABMgnlNTcjSD0dy5` |

Expected film: about 10 min 33 s (633 s).

## Next (turn 3)

1. Generate 021–024 (four pictures), `$PY tools/sheet.py 1 24`, look at each; zip them as `EP53_pictures_c.zip` and upload.
2. `node film/gen.mjs N06 N07`, `$PY tools/stills.py N06 N07 --E53J`, look at the frames that now have their pictures.
3. `bash tools/render.sh N06 N07` by `start_process` (about 3.5 s of work per film second: 9 minutes), `bash tools/clipframes.sh` for each, upload both.
4. `bash tools/join.sh full` → `out/final/EP53_WhatIf_FULL_1080p.mp4` (about 380 MB: the relay,
   `projects/nk-ep45-silkroad/tools/relay/README.md`); loudness check; size and md5 on Drive.
5. `PUBLISH.md` section 1 and the chapter times (`python3 tools/chapters.py` after `. /tmp/hfenv.sh`); the last cells of row 53 in
   `projects/SERIES_LOG.md` (length, 24 pictures).

## After a workspace reset

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD` (only when nothing local is newer)
2. `bash tools/setup.sh` by `start_process`, then `. /tmp/hfenv.sh`.
3. Download the zips (narration, pictures a, b) and the clips (N01–N05, TITLE, END) of the Drive folder (they land in `<repo>/google_drive/`), then `bash tools/restore.sh`.

## Doubts noted

- Picture 010 (the Baroda school): the slates have pale frames and may read as something newer at a glance. Kept; say so if it should be made again.
- Picture 011 (children on a path by a backwater): they walk away from the camera, no face, but nearer than "far away". Kept.
- Picture 001 (the quay): porters at middle distance, no face readable.
- `FACT_SHEET.md`: Travancore's 47 of 100 rests on a secondary table; 533 → 618 passes over 673 in 1913; sources were read as search results, not in full.
- Nobody has listened to the voice or watched a clip through: frames only.
