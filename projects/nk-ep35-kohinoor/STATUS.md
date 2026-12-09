# EP35 status

**Film:** கோஹினூர் (the Koh-i-Noor diamond), asked for at 8–12 minutes. **Finished: 9 min 45 s** (585.5 s), 220 MB, on Drive:
https://drive.google.com/file/d/1zIDJ4OtA2s6ZKbULCX2DwWSETpa8Vi2j/view
**State (9 Dec 2026, end of turn 2):** everything is made and delivered; `PUBLISH.md` says what to check before publishing.
Nobody has watched the whole film or listened to the narration.

## Done

Turn 1 (9 Dec 2026):
- Topic and length from the user. Research: `FACT_SHEET.md` (one secondary source carries most of it; said there).
- Project made from EP34's code. Script: `script/d.mjs`, `script.mjs`, `ch00.mjs` (N01–N04), `ch01.mjs` (N05–N08): 8 clips,
  44 lines, 1,006 words. Form (a ledger of handovers) and tags: `OUTLINE.md`.
- Narration N01–N08 and END recorded (voice of the series): 526.9 s + 8.0 s. **The spoken text is frozen.**
  `script/align.py`: 44 lines, 0 flagged. `narration/end.json` by `tools/endjson.py`.
- Film code is this film's: `film/reg.mjs` (velvet plum and champagne gold; new plates `ledger` and `route`; kept `line`, `cards`,
  `quote`, `list`, `bars`), `film/gen.mjs` (ledger card for each chapter), `film/title.mjs`, `film/end.mjs`.
- `script/fx_table.mjs` for all eight clips (24 plates, of them 9 ledgers); every plate seen on stills (`tools/platestill.mjs`)
  and corrected; `tools/lint_empty.mjs`: one report, a false one (N07 line 4: its first item is coloured, so the tool reads the
  second).
- Shot list: 20 rows (`shots/shots.txt`, `SHOTLIST.md`). Pictures 001–010 made, looked at on the sheet (no clear face, no writing),
  uploaded as batch 1.
- Rendered and looked at on frame sheets: TITLE (9 s), END (12 s), N01 (62.8 s, 291 s to render), N02 (74.8 s, 374 s),
  N03 (52.5 s, 252 s). On Drive.
- N03 was rendered once with the titles of its plate "தலைப்பாகைக் கதை எங்கிருந்து?" (line 3) too small; the titles were shortened in
  `script/fx_table.mjs` and the clip rendered again in turn 2 (`EP35_clip_N03_v2.mp4`).
- Row 35 in `projects/SERIES_LOG.md`.

Turn 2 (9 Dec 2026):
- N03 rendered again (52.5 s); the cards of line 3 read.
- Pictures 011–020 made, looked at on the sheet (no clear face, no writing), uploaded as batch 2. All 20 exist.
- `node film/gen.mjs N04 … N08`; `tools/caplines.mjs`: 0 of 179 captions on more than two lines.
- Rendered and looked at on frame sheets: N04 (63.8 s), N05 (76.4 s), N06 (70.2 s), N07 (70.5 s), N08 (93.4 s). About 4.6–5 s
  of rendering per film second.
- N07 line 4 (the Tower's label): the plate fills; the report of `tools/lint_empty.mjs` was a false one, as said.
- **N08 rendered twice.** On the first render the claim tag "ஆப்கானிஸ்தான்" covered the last letter of "ஷா ஷுஜா" on the closing
  ledger: the ledger estimates widths by code point, which is too small for wide letters beside a long tag. `film/reg.mjs` now
  takes `sizes: [[row, col, px]]` for a ledger plate, `script/fx_table.mjs` sets that one cell to 24 px, and the gaps between
  every name and its tag were measured in the browser (20 to 244 px). `EP35_clip_N08_v2.mp4` is the valid clip.
- `tools/join.sh`: 219,748,938 bytes, 585.5 s, 17,565 frames, md5 `27871f28fe66908b438dd181b870526a`; -14.0 LUFS, true peak
  -2.0 dBFS; decodes without an error; twelve frames looked at (opening, title, seven chapter cards, closing ledger twice, end card).
- The film went to Drive through the relay (`tools/relay/README.md`: three pieces, one push, one call); Drive reports the same
  size and md5. The relay function and the temporary commit are removed.
- `PUBLISH.md`; PR #1 "State of EP35".

## To do

Nothing in the making. Before publishing: `PUBLISH.md`, section 4.

## After a wipe

1. `git fetch origin arena/d486087a-hyperframes && git reset --hard FETCH_HEAD`; `bash tools/setup.sh` (as a background process).
2. Download from the Drive folder into `<repo>/google_drive/`: `EP35_narration.zip`, every `EP35_B*_images_*.zip`,
   every `EP35_clip_<name>.mp4` (save as `out/renders/<name>.mp4`; for N03 and N08 take the `_v2` files).
3. `unzip -o ../../google_drive/EP35_narration.zip -d narration/`; `bash tools/restore.sh`.
4. `node script/build.mjs && /tmp/nkvenv/bin/python script/align.py && $PY tools/endjson.py`; `node film/gen.mjs <clip>`;
   `node film/title.mjs`; `node film/end.mjs`.

## Drive

Folder `EP35_Kohinoor`: `10dAguxackVp2FkdRh3J_v0hBdliAM2-F`

| File | Id |
|---|---|
| `EP35_narration.zip` (N01–N08, END, align.json, texts) | `1w6boz6_gLlitGRf79JwTfLz6Lp74eJQq` |
| `EP35_B01_images_001-010.zip` | `1ZL6Iq7C2M2RhbC9a8DznvUUeJgmwrwR5` |
| `EP35_clip_TITLE.mp4` | `1gYWkDifRbbNV-w-WwB1eRkRZWTpOUbOV` |
| `EP35_clip_END.mp4` | `1lHWHryHzdF0LWCp1fchuiWGqshxyKnkW` |
| `EP35_clip_N01.mp4` | `1DuLXCr-dMyPd_GzcNIAnw-iL_W1bkDVx` |
| `EP35_clip_N02.mp4` | `13zf8jo4PBus_ErNv_CzRwWuVNGKUluSg` |
| `EP35_clip_N03.mp4` (stale: first render) | `1_s4Dz0gEZLIt1MmOx6twW3bcKaF7P7oL` |
| `EP35_clip_N03_v2.mp4` (valid) | `1saAtV1IjH6n08A7v6eF5t-_AxJuZToy8` |
| `EP35_B02_images_011-020.zip` | `1wXbGghhMbmq78CqDp0ymu04zHKTYIXMu` |
| `EP35_clip_N04.mp4` | `1XczLHfYs7p8ac9l_uWldZaGG2SNzNO6y` |
| `EP35_clip_N05.mp4` | `1iQ2aGMH3V3QNw2GDqhfbgdyyydzSRwmI` |
| `EP35_clip_N06.mp4` | `190LCgZqqic4ahyNPcSVbGlJdTBoMzdEf` |
| `EP35_clip_N07.mp4` | `1hAZ1IWhxReYybk4ec6T_W-8dTAMp8O0_` |
| `EP35_clip_N08.mp4` (stale: first render) | `1kRD7XwBqlhnMjTYiMaKknbyUyDpZ-jsK` |
| `EP35_clip_N08_v2.mp4` (valid) | `1yncXz0W80Z9GSuInqwmOzABRJ66LxCvQ` |
| **`EP35_Kohinoor_FULL_1080p.mp4`** (the film) | `1zIDJ4OtA2s6ZKbULCX2DwWSETpa8Vi2j` |
