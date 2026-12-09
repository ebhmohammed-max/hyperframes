# EP36 status

**Film:** பெர்முடா முக்கோணம் (the Bermuda Triangle), asked for at 8–12 minutes. Voice 602.4 s; with title, cards and end card the
film will be about 10 min 55 s.
**State (9 Dec 2026, end of turn 1): half made.** Script and narration are finished and frozen. Pictures 001–010 of 20 exist.
TITLE, END and N01–N03 are rendered and on Drive. N04 was rendered once and is to be rendered again (see below). N05–N08 are
written and their plates checked on stills, but have no pictures and are not rendered. Nobody has watched a whole clip or listened to the narration.

## Done

Turn 1 (9 Dec 2026):
- Topic and length from the user. Research: `FACT_SHEET.md` (Wikipedia and one NOAA page; no primary report read; five doubts
  are listed there).
- Project made from EP35's code. Script: `script/d.mjs`, `script.mjs`, `ch00.mjs` (N01–N04), `ch01.mjs` (N05–N08): 8 clips,
  43 lines, 1,119 words. Form (one map and five pins) and tags: `OUTLINE.md`.
- Narration N01–N08 and END recorded (voice of the series): 602.4 s + 7.4 s. **The spoken text is frozen.**
  `script/align.py`: 43 lines, 0 flagged. `narration/end.json` by `tools/endjson.py`.
- Film code is this film's: `film/reg.mjs` (deep sea blue and lamp amber; new plates `tri`, the map with the triangle and the
  pins, and `f19`, the close view of Flight 19; kept `line`, `cards`, `quote`, `list`, `bars`), `film/gen.mjs` (map card for
  each chapter), `film/title.mjs`, `film/end.mjs`.
- `script/fx_table.mjs` for all eight clips; every wording on a plate was compared with the sentence it stands on; the plates
  were seen on stills (`tools/platestill.mjs`) and corrected (labels moved clear of pins 3 and 4, two notes shortened, one
  quotation split in three).
- **Found while drawing the map:** pins 1, 4 and 5 fall on or just outside the drawn line near Miami. The narration says
  only of pin 3 that it is outside. The two plates that count the pins say so in their note; `FACT_SHEET.md`, "The map".
- Shot list: 20 rows (`shots/shots.txt`, `SHOTLIST.md`). Pictures 001–010 made, looked at on the sheet (no face, no writing,
  no markings), uploaded as batch 1.
- Rendered: TITLE (9 s), END (12 s), N01 (70.2 s), N02 (75.1 s), N03 (73.8 s); N04 (88.1 s) once, not valid; see "Looked at" below.
  About 4.7 s of rendering per film second.
- Row 36 in `projects/SERIES_LOG.md`.

## Looked at

Frame sheets (twelve frames of each clip; TITLE and END two frames each), not the running film:
- TITLE, END: rendered twice. First render: on the end card the third phrase ran off the right edge, and the labels of Miami
  and Bermuda lay under pins 4 and 3. Corrected in `film/end.mjs` and `film/reg.mjs`; the second render is the valid one.
- N02: rendered twice. First render: the typewriter picture (005) was never seen because the line of years covered its whole
  line, and the bar plate stood empty for about 3 s. The plates now arrive one sentence later.
- N01: one render, nothing found. The plate of the two questions stands with its title alone for about 1.5 s.
- N03: rendered three times. First: two plate notes ran over the frame line (`.rg-n` now grows to the left). Second: one
  item of the Flight 19 plate touched the frame line; its wording was shortened. **`EP36_clip_N03_v3.mp4` is the valid clip.**
  The formation picture (007) is cropped so that four of its five aircraft show.
- **N04: not valid, render again in turn 2.** Found on the frame sheet: (a) the head and the note of the plate of Taylor's last
  message ran into each other (note shortened); (b) the tanker picture (010) was never seen (the Flight 19 plate of line 3
  now arrives two sentences later); (c) the line about the Mariner showed the picture of the five aircraft, which is wrong
  for it: row 13 of the shot list is now a flying boat for that line. N04 needs picture 013 before it can be made.

## To do (turn 2)

1. `generate_image` for rows 11–20 of `shots/prompts.json` → `google_drive/ep36_pics/raw/011.jpg` … `020.jpg`
   (row 13 belongs to N04); `$PY tools/batch.py 2 11 20`; look at `google_drive/_sheet_E36B02.jpg`; upload the zip.
2. `node film/gen.mjs N04 N05 N06 N07 N08`; `node tools/caplines.mjs`; `rm out/renders/N04.mp4`;
   `bash tools/render.sh N04 N05 N06 N07 N08` (as a background process, about 33 minutes); frame sheets with `bash tools/fs.sh <clip> <name>`; upload the clips.
3. `bash tools/join.sh` → `out/final/EP36_Bermuda_FULL_1080p.mp4`; loudness, decode check, twelve frames.
4. The film to Drive through the relay (`tools/relay/README.md`); `PUBLISH.md`; this file; PR #1 "State of EP36".
5. Settle the doubts in `FACT_SHEET.md` if a primary source can be read; a wrong statement means that clip is recorded again.

## After a wipe

1. `git fetch origin arena/d486087a-hyperframes && git reset --hard FETCH_HEAD`; `bash tools/setup.sh` (as a background process).
2. Download from the Drive folder into `<repo>/google_drive/`: `EP36_narration.zip`, every `EP36_B*_images_*.zip`,
   every `EP36_clip_<name>.mp4` (save as `out/renders/<name>.mp4`; for N03 take `_v3`).
3. `unzip -o ../../google_drive/EP36_narration.zip -d narration/`; `bash tools/restore.sh`.
4. `node script/build.mjs && /tmp/nkvenv/bin/python script/align.py && $PY tools/endjson.py`; `node film/gen.mjs <clip>`;
   `node film/title.mjs`; `node film/end.mjs`.

## Drive

Folder `EP36_Bermuda`: `15hkR4UU6UNbnTlBjOcrjzVl_T8_MV3IG`

| File | Id |
|---|---|
| `EP36_narration.zip` (N01–N08, END) | `1c1TEWDCm5InujwKcmp0lEtd0fRikRgWd` |
| `EP36_B01_images_001-010.zip` | `1WhuY0VabSOR_sexS8EhYQ0o_L8nBvrbX` |
| `EP36_clip_TITLE.mp4` | `1A92-K-DDUZ0x49pskjej4swEYO7LDCrx` |
| `EP36_clip_END.mp4` | `1GDFTK4ycl3h8m6X926jZiz3cq5BmDLLE` |
| `EP36_clip_N02.mp4` | `1D56ptL0bla7dcjJOZj6CN7NT3PZG4kWL` |
| `EP36_clip_N01.mp4` | `1NtFb8QXZ9CDNFjJWlJt-xcYxmvh6O1jv` |
| `EP36_clip_N03.mp4` (stale: first render) | `1q9wt0gqqGEMkcqk7vDP7ThcxBiG_SF6o` |
| `EP36_clip_N03_v2.mp4` (stale: second render) | `1s1MVjgG9M19s_vU-qMeyp7y14ufz_cRv` |
| `EP36_clip_N03_v3.mp4` (valid) | `1OgR2TeZ7zAd_Ir2LUDRhq70EgHT2T-eF` |

N04 is not on Drive (its only render is not valid).
