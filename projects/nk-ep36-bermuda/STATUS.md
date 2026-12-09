# EP36 status

**Film:** பெர்முடா முக்கோணம் (the Bermuda Triangle), asked for at 8–12 minutes. Voice 602.4 s; the joined film is 661.0 s
(11 min 1 s).
**State (9 Dec 2026, end of turn 2): the film is made and joined, but it is not on Drive.** All ten clips are rendered and
were looked at on frame sheets; the joined file was checked (decode, loudness, frames at the chapter times). The Drive
connector refused uploads after the first one of turn 2 ("rate-limiting file uploads … do not upload more files in this
reply"), so **the film and the clips N04–N08 exist only in the sandbox** (`out/final/`, `out/up/`), which may be emptied
before the next turn. Picture 019 was never made. Nobody has watched a whole clip or listened to the narration.
`PUBLISH.md` is written and says the same.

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
- **N04, first render: not valid (rendered again in turn 2, see there).** Found on the frame sheet: (a) the head and the note of the plate of Taylor's last
  message ran into each other (note shortened); (b) the tanker picture (010) was never seen (the Flight 19 plate of line 3
  now arrives two sentences later); (c) the line about the Mariner showed the picture of the five aircraft, which is wrong
  for it: row 13 of the shot list is now a flying boat for that line. N04 needs picture 013 before it can be made.

## Turn 2 (9 Dec 2026)

- Pictures 011–018 and 020 made and looked at on the sheet (no fault); batch 2 zip uploaded. **019 (hurricane sea, N08 q03)
  was not made:** the picture tool failed once, and the retry was refused because the turn's allowance of ten was used up.
  `film/gen.mjs` drops 019 (`DROP`); the line shows 017 again.
- N04–N08 built and rendered (N05 83.8 s, N07 80.0 s, N06 88.5 s, N04 88.1 s, N08 80.5 s). Frame sheets:
  - N04 (second render): the three faults of the first render are gone (flying boat on the Mariner line, the tanker picture
    is seen, the quotation plate's note stands clear).
  - N05, N06, N07: nothing found. In N05 the plate of the Navy's last line stands with its title alone for about 2 s.
  - **N08: rendered twice.** First render: the Lloyd's plate stood empty for about 3 s and the Coast Guard / NOAA plate for
    about 6 s, and the storm steamer (017) showed under three lines running. Now both plates arrive one sentence later
    (`regFrom`), and the two lines show the empty sea (002) and the chart table (001) of N01 again. The second render is the
    valid one. `tools/lint_empty.mjs 2` would have found this before the render; it was not run on N08. Run it before rendering.
    (It misreads items that end in a colour name: its "N07 line 4: 3.8 s" is really 1.9 s.)
- `bash tools/join.sh` → `out/final/EP36_Bermuda_FULL_1080p.mp4`: 216,050,780 bytes, 660.99 s, md5
  `2e1bf79acd19b93ea32ac1200d70b22d`; 19,829 frames; decodes without error; -14.0 LUFS, true peak -2.1 dBFS (gain +3.0 dB);
  twelve frames at the chapter times show the seven map cards in order and the end card.
- Chapter times (`tools/chapters.py`, all ten lengths from renders): 0:00 · 1:19 · 2:34 · 3:48 · 5:16 · 6:40 · 8:08 · 9:28.
- `PUBLISH.md` written.
- **Not done: every Drive upload after the batch 2 zip.** `EP36_clip_N05.mp4` was refused (rate limit, with the instruction
  not to upload more in that reply). The relay for the film was therefore not started either.

## To do (turn 3)

1. If the sandbox was emptied: "After a wipe" below, then `node film/gen.mjs N04 N05 N06 N07 N08` and
   `bash tools/render.sh N04 N05 N06 N07 N08` (about 35 minutes, as a background process), `bash tools/join.sh`, and check the
   joined file again (the md5 will differ; correct it in `PUBLISH.md`). Copies of N04, N06 and N08 may still lie in
   `<repo>/google_drive/ep36_keep/`.
2. Upload `out/up/EP36_clip_N04.mp4` … `N08.mp4` to the Drive folder, a few at a time.
3. The film to Drive through the relay (`tools/relay/README.md`); compare size and md5; delete the edge function and the pieces.
4. Put the film's link and the clip ids into `PUBLISH.md` (section 1) and into the table below; PR #1 "State of EP36".
5. Optional: make picture 019 (`shots/prompts.json`, row 19), take 19 out of `DROP` in `film/gen.mjs`, remove the `reuse`
   from N08 line 3 in `script/fx_table.mjs`, render N08 again, join again.
6. Settle the doubts in `FACT_SHEET.md` if a primary source can be read; a wrong statement means that clip is recorded again.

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
| `EP36_B02_images_011-020.zip` (9 pictures; there is no 019) | `1eW4uqCykChdvL0EhKQJd0-D0ufXJwPBf` |

**Not on Drive (9 Dec 2026, end of turn 2):** `EP36_clip_N04.mp4`, `_N05`, `_N06`, `_N07`, `_N08` (all valid, in `out/up/`) and the film
`EP36_Bermuda_FULL_1080p.mp4` (`out/final/`).
