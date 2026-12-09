# EP34 status

**Film:** கச்சத்தீவு (Katchatheevu), asked for at 8–12 minutes. Planned length 10 min 32 s (title 9 s, eight clips 609.6 s, end 12 s).
**State:** in work. Script, narration, film code and plates are done; 10 of 20 pictures are made; TITLE, END and the first
clips are rendered. Not yet joined. Nobody has listened to the narration or watched a clip from beginning to end.

## Done

Turn 1 (9 Dec 2026):
- Topic and length from the user. Research (`FACT_SHEET.md`); the agreement of 1974 read in full.
- Project made from EP33's code. Script: `script/d.mjs`, `script.mjs`, `ch00.mjs` (N01–N04), `ch01.mjs` (N05–N08): 8 clips,
  54 lines, 1,086 words. Form and tags in `OUTLINE.md`.
- Narration N01–N08 and END recorded (voice of the series): 573.1 s + 7.4 s. `script/align.py`: 54 lines, 0 flagged.
  `narration/end.json` from the pauses of `END.mp3`.
- Film code is this film's: `film/reg.mjs` (deep sea blue and lamp amber; plates `sheet`, `strait`, and the kept `line`, `cards`,
  `quote`, `list`, `bars`), `film/gen.mjs` (sheet card for each chapter), `film/title.mjs`, `film/end.mjs`.
  Coastlines of the strait: `film/palk10.json` (Natural Earth 1:10m).
- `script/fx_table.mjs` for all eight clips (32 plates); every plate seen on stills (`tools/platestill.mjs`) and corrected;
  `tools/lint_empty.mjs` and `tools/caplines.mjs` clean.
- Shot list: 20 rows (`shots/shots.txt`, `SHOTLIST.md`). Pictures 001–010 made, looked at on the sheet, uploaded.
- Rendered and looked at on frame sheets: TITLE (9 s), N01 (75.5 s), N02 (91.6 s), N03 (62.0 s), END (12 s). On Drive.
- Row 34 in `projects/SERIES_LOG.md`.

## To do

1. Pictures 011–020 (`python3 tools/next.py`), sheet, check (no face, no flag, no uniform, no writing), upload as batch 2.
2. `node film/gen.mjs N04` … `N08`; `node tools/caplines.mjs`; render N04–N08 (`bash tools/render.sh N04 …`), frame sheets.
3. `bash tools/join.sh` (gain in `tools/gain.txt`), check length and loudness, upload (above 100 MB: `tools/relay/README.md`).
4. `PUBLISH.md`; PR #1 "State of EP34".

## After a wipe

1. `git fetch origin arena/d486087a-hyperframes && git reset --hard FETCH_HEAD`; `bash tools/setup.sh` (as a background process).
2. Download from the Drive folder into `<repo>/google_drive/`: `EP34_narration.zip`, every `EP34_B*_images_*.zip`,
   every `EP34_clip_<name>.mp4` (save as `out/renders/<name>.mp4`).
3. `unzip -o ../../google_drive/EP34_narration.zip -d narration/`; `bash tools/restore.sh`.
4. `node script/build.mjs && /tmp/nkvenv/bin/python script/align.py`; `node film/gen.mjs <clip>`.

## Drive

Folder `EP34_Katchatheevu`: `1Po6CLiyWE652yM-odyLnBCcD-P6BHChM`

| file | id |
|---|---|
| `EP34_narration.zip` (N01–N08, END) | `1vPh7diR2qZnHi0PYQcWWlm0npcyNQ76P` |
| `EP34_B01_images_001-010.zip` | `1WcN7RuXjPNkseodfa-m3CRomAmi6ufNT` |
| `EP34_clip_TITLE.mp4` | `1_q6V4YI-uMWwZs8-DvPPKTV1ifLeXYr4` |
| `EP34_clip_N01.mp4` | `1EaYRRkwmkh9Wkiqq07SMXrjXypmMgMkV` |
| `EP34_clip_N02.mp4` | `15iQ3SO4oCDenxIiEq0DOPbjdsy8rI02x` |
| `EP34_clip_N03.mp4` | `1Yms6aMWYpAxhkqpseGpycxDG0ohv6AuD` |
| `EP34_clip_END.mp4` | `1ZpJHZ1ysIWAnwZrRI1F0_je-8TrQKPRb` |
