# EP34 status

**Film:** கச்சத்தீவு (Katchatheevu), asked for at 8–12 minutes. **Finished: 10 min 32 s** (631.7 s; title 9 s, eight clips, end 12 s).
**State:** finished and on Drive (9 Dec 2026). The film file, its checks, the upload settings, the description and everything to
look at before publishing: `PUBLISH.md`. Nobody has listened to the narration or watched the film from beginning to end.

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

Turn 2 (9 Dec 2026):
- Pictures 011–020 made, looked at on the sheet (no flag, no uniform, no readable sign, no clear face), uploaded as batch 2.
- `film/gen.mjs` N04–N08; `tools/caplines.mjs` 0 of 197 captions over two lines; `tools/lint_empty.mjs` clean.
- Renders (seconds to render, length, bytes): N04 438 s, 74.93 s, 21,613,685 · N05 414 s, 68.00 s, 40,074,541 · N06 486 s, 83.23 s,
  20,217,177 · N07 487 s, 82.10 s, 80,430,611 · N08 454 s, 73.33 s, 30,493,067. Each looked at on a sheet of twelve frames.
- `tools/join.sh` (gain 3.0 dB): `EP34_Katchatheevu_FULL_1080p.mp4`, 310,231,493 bytes, 631.65 s, 18,949 frames,
  md5 `0c87967e1bbdad83f92607c7bb3ca30d`; -14.0 LUFS, true peak -2.1 dBFS; full decode without an error; twelve frames at the
  joins looked at.
- Film to Drive through the relay (`tools/relay/README.md`: four pieces, one push, two calls); Drive reports the same size and
  md5. Pieces removed from the branch, the edge function `ep34-relay` deleted.
- `PUBLISH.md` written; PR #1 "State of EP34" replaced.

## To do

Nothing on this side. On yours: `PUBLISH.md`, section 4.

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
| `EP34_B02_images_011-020.zip` | `105ioXTiS3HOBqYLz8wniyQEKOrBhSuvK` |
| `EP34_clip_TITLE.mp4` | `1_q6V4YI-uMWwZs8-DvPPKTV1ifLeXYr4` |
| `EP34_clip_N01.mp4` | `1EaYRRkwmkh9Wkiqq07SMXrjXypmMgMkV` |
| `EP34_clip_N02.mp4` | `15iQ3SO4oCDenxIiEq0DOPbjdsy8rI02x` |
| `EP34_clip_N03.mp4` | `1Yms6aMWYpAxhkqpseGpycxDG0ohv6AuD` |
| `EP34_clip_END.mp4` | `1ZpJHZ1ysIWAnwZrRI1F0_je-8TrQKPRb` |
| `EP34_clip_N04.mp4` | `1gB98saaTsWxiv9snRVSyeRrBEFg6Sqnb` |
| `EP34_clip_N05.mp4` | `1Jyobtc8zb0P7jKD6PxBWK6Rwo8XZu1pO` |
| `EP34_clip_N06.mp4` | `1boskIrt6R5lZW54XmUPMaDzxP8oxD3OB` |
| `EP34_clip_N07.mp4` | `16DLEbToRWi-FlvcLxdGTT23h4xi5i4MV` |
| `EP34_clip_N08.mp4` | `1d6n_l8QoL8APKFj8AVtvtBsQn7dhaMoM` |
| **`EP34_Katchatheevu_FULL_1080p.mp4`** (the film) | `1-rpGL71w8y0akcoFqLARPjoBzv1mGI0I` |
