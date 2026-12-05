# EP30 status

**Film:** பசிபிக் மேல விமானம் பறக்காதா? · லாஸ் ஏஞ்சலஸ் → டோக்கியோ · ஒரு பயணம், அஞ்சு இடம். Topic from the user: "Why Commercial Airplanes
Never Fly Directly Over the Pacific Ocean", about 8–10 minutes. Started 5 Dec 2026.

## Done

- Research (search extracts), distances computed (`tools/geo.py`), `FACT_SHEET.md`, `OUTLINE.md`.
- Script: 9 clips, 44 lines, 8,262 characters, 1,032 words (`script/ch00.mjs`, `ch01.mjs`; `node script/build.mjs` → `SCRIPT_TA.md`).
- Narration: voice-02, one call per clip, `narration/N01–N09.mp3` and `END.mp3` (521.9 s + 6.9 s); aligned, 44 lines, none flagged
  (`narration/align.json`). The mp3 files are not in git; they are in the Drive zip below.
- Shot list: 30 pictures (`shots/shots.txt` → `python3 shots/expand.py` → `shots/prompts.json`, `SHOTLIST.md`).
- Pictures 001–030 made, checked on three contact sheets, zipped as batches 1 to 3 (Drive). All thirty are used as they came.
- Film code:
  - `film/land50.json`: world coastlines for the code-drawn maps (Natural Earth 1:50m land, public domain, through the npm package
    `world-atlas` 2.0.2, simplified to 1,276 rings and 20,092 points). Midway Atoll is not in it and is drawn as a dot.
  - `film/reg.mjs`: a globe (orthographic, land clipped to the visible half) and a flat map (Mercator), both drawn from the coastlines;
    great-circle routes, the flat-map straight line, range circles, the wind band, an aircraft that follows a route. 17 `geo` plates,
    plus quote, list and bar plates. `node tools/platestill.mjs <dir>` makes a still of every plate and reports text outside the frame.
  - `film/gen.mjs`: place cards ("இடம் n / 5", the route with the five places and the aircraft); `film/fx.mjs`: number cards, also
    several in turn on one line; `script/fx_table.mjs`: 23 plates and 15 number cards.
  - `film/title.mjs` (the globe, the route growing, the five places; no picture) and `film/end.mjs` (the route on the flat map and on
    the globe; one spoken line; `narration/end.json`).
- Rendered: see "Clips" below.

## Next

Nothing. **The film is finished: see `PUBLISH.md`** (film file on Drive, upload settings, description draft, what to check before publishing).

## Clips

Rendered clips are in `out/renders/` (not in git) and in the Drive folder `clips_work`.

| Clip | Length s | Pictures | State | Drive id |
| --- | --- | --- | --- | --- |
| N01 | 52.57 | 001–003 | rendered, frames checked | `1U9pU_06RsY5q1Cpmt07ooI07BbK__3s6` |
| TITLE | 9.00 | none (code) | rendered, frames checked | `18gsegWW9tfK0SyVE0Z6pF91FiDsBsqND` |
| N02 | 85.90 | 004–007 | rendered, frames checked | `1kG-Al7KciYgM8fnbTE6aSNpOVjL_0hZN` |
| N03 | 41.20 | 008–011 | rendered, frames checked | `1CwEI0x2EENQQWyRFqrtETNYh2oOGpQk0` |
| N04 | 55.57 | 012–015 | rendered, frames checked | `10LNLHKsHEbV4IUvu5enMZ6G3Tazg4708` |
| N05 | 83.93 | 016–019 | rendered, frames checked | `1XbutxxJrV-0KMMaOMa6tqrCB4kVie5B2` |
| N06 | 52.13 | 020–022 | rendered, frames checked | `1_fzEZffezFRT_8_vc9amcZYvUVlPGUkC` |
| N07 | 58.97 | 023–024 | rendered twice, frames checked; the film uses `N07_v2.mp4` | `1Fdf6ABUnmoAyfohk5mB6gT5MkAa15skP` (`N07.mp4` `1vFSbZFfH6nwHrTqmpiCWtTewLLi51_RZ` is superseded) |
| N08 | 76.70 | 025–027 | rendered, frames checked | `1raTLqLTveRMrORW1zOpS7I_3Lm9lmzVF` |
| N09 | 41.03 | 028–030 | rendered twice, frames checked; the film uses `N09_v2.mp4` | `1ksmhW0MMXRni6JW2Sk2afWzwLaSIgp1N` (`N09.mp4` `1Z5Yv_hKaebYF-nmHnjA0bYPObdRggjhF` is superseded) |
| END | 11.00 | none (code) | rendered, frames checked | `1VGT9dWcQv8-tDb_pAcbiZxBokilfOHGt` |

Render time: about 4 s of work per film second (N01 219 s, N02 339 s, N03 173 s, N04 228 s, N05 339 s). Loudness before the join: N01 -17.5 LUFS, N02 -16.4 LUFS
(`tools/join.sh` adds the gain and the limiter), N03–N08 -16.4 to -16.5 LUFS. N06 215 s, N07 236 s, N08 291 s, N09 164 s.

**Film:** `EP30_Pacific_Flights_FULL_1080p.mp4`, 236,273,142 bytes, 568.0 s (9 min 28 s), md5 `045ca8a1e82414487023332e58f4f0f7`, -14.1 LUFS, peak -2.2 dBFS
(gain +3.0 dB and limiter). Drive `1yAv91_s3Isq5OMusl5mJelO3mx2mYgpd`, size and md5 confirmed by Drive. It went up through the relay
(`tools/relay/README.md`): three pieces, one push, one call; the pieces and the edge function `ep30-relay` are removed again.

Why two clips were rendered twice: in the Delhi plate of N07 two elements had the key `w`, which is also the name of the plate's own
wrapper, so one line appeared early and one route was animated at the wrong time; in the last plate of N09 the red cross on the flat-map
line lay under the map. `film/reg.mjs` now refuses the key `w`.

Known small points, left as they are: the bar plate of N02 line 5 is empty for about 1.5 s before its first row arrives.

## Drive

- Folder `EP30_Pacific_Flights`: `1N4ZNpUrhb1n9XwFkIbshVj6r0kKRYlil` (https://drive.google.com/drive/folders/1N4ZNpUrhb1n9XwFkIbshVj6r0kKRYlil)
- `clips_work` (rendered clips): `1iNpBwImnYE-jsKfZjAQalKEnGrTT_KIX`
- `EP30_narration_v1.zip` (ten mp3): `1UTx9Wiu74vulh75XwteXYmLwAua7S8dj`
- `EP30_B01_images_001-010.zip`: `1GjCRC3FZC3GEsPfmAchT2-Md34TTb-bm`
- `EP30_B02_images_011-020.zip`: `1nJy_8doBp1OWpcazfpLhn1eTfSLBHcJo`
- `EP30_B03_images_021-030.zip`: `1KPztfdE4ZsMlAmSSQtE1CNaPs_a5JgIc`
- `EP30_Pacific_Flights_FULL_1080p.mp4` (the film): `1yAv91_s3Isq5OMusl5mJelO3mx2mYgpd`

## After a wipe

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD`; toolchain: `bash projects/nk-ep23-hitler/tools/setup.sh`.
2. Download the narration zip and the picture zips from Drive; unzip the mp3 into `narration/`; `bash tools/restore.sh` for the pictures.
3. `node script/build.mjs`, `$PY script/align.py`, `python3 shots/expand.py`, `node film/title.mjs`, `node film/end.mjs`, `node film/gen.mjs Nxx`.
4. Rendered clips: download from `clips_work` into `out/renders/`.
