# EP35 status

**Film:** கோஹினூர் (the Koh-i-Noor diamond), asked for at 8–12 minutes. **Expected: about 9 min 30 s** (voice 526.9 s; title 9 s;
end card 12 s; cards and pauses).
**State (9 Dec 2026, end of turn 1):** script, narration, picture language, title and end card finished; pictures 001–010 of 20
made; TITLE, END, N01–N03 rendered. **Not finished:** pictures 011–020, clip N03 again, clips N04–N08, the join, the upload of the
film, `PUBLISH.md`. Nobody has listened to the narration.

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
- **N03 must be rendered again:** after the render the titles of its plate "தலைப்பாகைக் கதை எங்கிருந்து?" (line 3) were shortened in
  `script/fx_table.mjs` because they stood too small. Delete `out/renders/N03.mp4`, `node film/gen.mjs N03`, render, replace
  `EP35_clip_N03.mp4` on Drive.
- Row 35 in `projects/SERIES_LOG.md`.

## To do (next turn)

1. Pictures 011–020 (`python3 tools/next.py` prints the prompts); `tools/batch.py 2 11 20`; upload the zip.
2. `node film/gen.mjs N04 N05 N06 N07 N08`; `tools/caplines.mjs`; render; a frame sheet of every clip (`tools/fs.sh`).
3. `tools/join.sh`; loudness; the film to Drive through the relay (`tools/relay/README.md`, function name `ep35-relay`).
4. `PUBLISH.md`; this file; PR #1 "State of EP35".

## After a wipe

1. `git fetch origin arena/d486087a-hyperframes && git reset --hard FETCH_HEAD`; `bash tools/setup.sh` (as a background process).
2. Download from the Drive folder into `<repo>/google_drive/`: `EP35_narration.zip`, every `EP35_B*_images_*.zip`,
   every `EP35_clip_<name>.mp4` (save as `out/renders/<name>.mp4`).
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
| `EP35_clip_N03.mp4` (stale: see above) | `1_s4Dz0gEZLIt1MmOx6twW3bcKaF7P7oL` |
