# EP53 status (What if the British had never ruled India?)

**State on 31 Dec 2026: FINISHED and on Drive. Nobody has watched it through or listened to it** (`PUBLISH.md`, sections 4 and 5).

- Film: `EP53_WhatIf_FULL_1080p.mp4`, 348,900,022 bytes, md5 `85e4040d3d9289a344e65e4ed62bedb8` (the same on Drive), 10 min 33 s
  (632.7 s), -14.7 LUFS, peak -3.2 dBFS. Drive id `11H-u0pr2TysGfeVhhWYQwXvADsWHJE6M`. Order: N01, TITLE, N02 … N07, END.
  `python3 tools/chapters.py` (after `. /tmp/hfenv.sh`) gives the chapter times.
- Sent by the relay (4 pieces, one push of 37 s, one call with `ch: 16777216`, 9.1 s); function `ep53-relay` deleted; the branch was
  reset to the commit before the pieces and pushed with `-f`.
- Title: `பிரிட்டிஷ் இந்தியாவை ஆளாம இருந்திருந்தா?` · `வரலாறு விட்டு வெச்ச மூணு ஒப்பீடு`. Form, look, clip table: `OUTLINE.md`. Claims and sources: `FACT_SHEET.md`.
- Voice: `voice-02`, N01–N07 and END recorded once, 574.3 s; alignment `narration/align.json`, 50 lines, 0 flagged. **The script is frozen.**
- Pictures: `shots/shots.txt`, 24 rows, all generated (001–010 on 30 Dec, 011–020 and 021–024 on 31 Dec: ten pictures a turn).
  All were looked at: no face, no writing, no flag. The prompts are in `shots/prompts.json`.
- Plates: `script/fx_table.mjs` is written for all seven clips; stills of all seven were looked at with their pictures. Mended on 31 Dec: N04 line 7 (picture order; a long row split), N05 line 6 (a long row split), N06 line 2 and
  N07 lines 1 and 2 (`cuts`: the second picture comes in at the sentence that names it).

Drive folder `EP53_WhatIf_BritishIndia`: `1T6Qk42K536bvlAGtgGxmOMqrIclXNRTR`
- `EP53_narration_a.zip` `1_UBmozNNbpI6KMCvLV-yy5Cg1JVjc94p` (N01–N07, END)
- `EP53_pictures_a.zip` `10bUclrjar1dxQzzgpkt3Sej0-OqBl5Oe` (001–010 as generated)
- `EP53_pictures_b.zip` `1mp_OJaaC4PP1h6kog62VPPCTLne9FMgn` (011–020 as generated)
- `EP53_pictures_c.zip` `1O0UIkIBfLPUcnwF7WljpujOErzSKpbWr` (021–024 as generated)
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
| N06 | 5 கணக்கு | 92.6 s | rendered, frames looked at | `EP53_clip_N06.mp4` `1bm185Lu40VwXIE2UuVBhUqfd47sAXwmW` |
| N07 | 5 கணக்கு | 63.3 s | rendered, frames looked at | `EP53_clip_N07.mp4` `1P5pte4nfN7sjNGfpbr1mQNSoaaMEpVue` |
| END | | 14 s | rendered twice (the first had two sentences one over the other; it is in the Drive trash), stills looked at | `EP53_clip_END.mp4` `1XVwer7nBKmX9yArNABMgnlNTcjSD0dy5` |

Film: 10 min 33 s (632.7 s).

## Open (offers, not asked for)

- A picture made again: 011 (children near the camera), 010 (slates), 021 (the plain can read as African), 024 (chimneys on the huts).
- One sentence in the description about later work on Iyer's finding (`PUBLISH.md`, section 4, point 3).
- A new recording of any line, if the voice says a name or a figure badly: nobody has listened.

## After a workspace reset

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD` (only when nothing local is newer)
2. `bash tools/setup.sh` by `start_process`, then `. /tmp/hfenv.sh`.
3. Download the zips (narration, pictures a, b, c) and the clips (N01–N07, TITLE, END) of the Drive folder (they land in `<repo>/google_drive/`), then `bash tools/restore.sh`.

## Doubts noted

- Picture 010 (the Baroda school): the slates have pale frames and may read as something newer at a glance. Kept; say so if it should be made again.
- Picture 011 (children on a path by a backwater): they walk away from the camera, no face, but nearer than "far away". Kept.
- Pictures 021, 022, 024: see `PUBLISH.md`, section 4, point 10.
- Picture 001 (the quay): porters at middle distance, no face readable.
- `FACT_SHEET.md`: Travancore's 47 of 100 rests on a secondary table; 533 → 618 passes over 673 in 1913; sources were read as search results, not in full.
- Nobody has listened to the voice or watched a clip through: frames only.
