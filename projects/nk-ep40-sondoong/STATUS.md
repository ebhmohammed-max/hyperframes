# EP40 — status

Film: "உலகின் மிகப் பெரிய குகை" (Hang Sơn Đoòng), 10–15 minutes asked; the film as generated is 14 min 0 s.
Form, opening and closing type: `OUTLINE.md`. Sources: `RESEARCH_NOTES.md`. Line by line and doubts: `FACT_SHEET.md`.

## Turn 1 (14 Dec 2026)

- Topic and length from the channel owner. Research (the explorers' paper of 2016 as the primary source). Project made from
  the EP39 tool set. Script written: 9 clips, 44 lines, 11,871 characters, 1,510 words (`script/ch00.mjs`).

## Turn 2 (14 Dec 2026)

- **Narration recorded: N01–N09 and END** (`voice-02`; 83.7, 91.7, 83.8, 93.8, 92.6, 91.0, 77.1, 89.2, 70.9, 7.3 s = 781 s).
  **The spoken text is frozen.** `script/align.py` → 44 lines, none flagged; `tools/endjson.py` → `narration/end.json`.
  - The recording was made before the figures were checked, which was the wrong order. The check was done straight after,
    against the paper: doline widths 110 m and 163 m are the paper's own (geology section); "no climbing equipment in 2009",
    38 °C, agarwood and 2008 are sourced (`FACT_SHEET.md`). **No line had to be recorded again.**
- `shots/expand.py` rewritten for this film (picture rules, looks J / C / D / X, `CAST`); `shots/shots.txt`: 30 pictures.
- **Pictures 001–010 generated** (N01, N02), sheet looked at: no face, no writing. 011–030 are not made (the tool allows ten
  pictures a turn).
- Film code written for this film: `film/cave.mjs` (the schematic long section; cross-sections to scale beside the vimana),
  station cards in `film/gen.mjs`, the `sect` plate in `film/fx.mjs`, `film/title.mjs`, `film/end.mjs`,
  `script/fx_table.mjs` (plates for all nine clips). A line in the lower bar says for the whole film that the pictures are
  generated illustrations, not photographs of the cave.
- All nine clips generate without error; stills of every card and plate looked at (`tools/stills.py`); corrected: the end
  card's three words overlapped; the entrance card's labels overlapped; station 6 showed the 90 m climb as a width.
- **Rendered: TITLE (9.0 s), N01 (84.7 s), N02 (98.1 s), END (11.0 s).** Looked at on still frames inside the lines (TITLE 6,
  N01 12, N02 17 with the subscribe pop-up at 44–47 s and the plate "2008" at 50 s, END 6): cards, plates, captions, tags and
  the line "AI உருவாக்கிய சித்திரிப்பு · குகையின் புகைப்படம் அல்ல" are as intended. Nobody has watched or listened to them.
  All four are on Drive (`tools/clip_ids.tsv`).
- After the last corrections the plates of N04–N06 were looked at again (`$PY tools/stills.py N04 N05 N06 --E40SD`): the
  stalagmite label stands beside the section; the lists that fill sentence by sentence (N06 lines 2 and 3) show.
  `FX_STRICT=1 node script/build.mjs` and `node tools/lint_empty.mjs` pass.
- `PUBLISH.md` written as a sheet for an unfinished film (description draft, upload settings, eight doubts, what is ours).
- Committed and pushed; PR #1 retitled "EP11–EP40".

## Turn 3 (14 Dec 2026)

- The machine had been wiped. Restored as in "After a wipe" below: branch from the remote, tool set, the narration zip,
  the first picture zip and the four rendered parts from Drive.
- **Pictures 011–020 generated** (N03 river, N04 great passage, N05 first skylight). Sheet looked at, and four of them
  enlarged (011, 014, 017, 018): every person is seen from behind or is very small; no face, no writing. Zip on Drive.
  What a viewer may notice: 016, the stalagmite is about ten times the height of the person at its foot, not the 75 m of
  the narration (its top leaves the frame); 018, the far daylight sits in an opening that looks regular, almost like a
  tunnel, the picture is harder in outline than the others, and the lamps sit on the back of the two helmets.
- Stills of every card and plate of N03–N05 with their pictures looked at (`--E40SE`).
- **Rendered: N03 (90.2 s), N04 (100.2 s), N05 (99.1 s).** Frames inside the lines looked at (13, 16, 17): cards, plates,
  captions and tags as intended. Left in: N04 is mostly drawings for about 65 s; picture 018 at the start of N05 looks
  like a tunnel (`PUBLISH.md`, section 4). All three on Drive (`tools/clip_ids.tsv`). Rendered so far: 8 min 12 s.

## Next

1. Pictures 021–030 (N06–N09): `generate_image` with the prompts of `shots/prompts.json`, into
   `out/raw/NNN.jpg`; `$PY tools/batch.py <batch> <first> <last>`; look at the sheet; upload the zip.
2. `node film/gen.mjs N06 …`; `$PY tools/stills.py N06 … --<prefix>`; `bash tools/render.sh N06 …`; frames inside the lines
   (`tools/frames.sh`); upload each part.
3. `bash tools/join.sh`; loudness; upload the film (the relay if over 100 MB); `PUBLISH.md`; row 40 of `../SERIES_LOG.md`
   (now "in progress") confirmed on the finished film.

## After a wipe

Everything outside git is lost between sessions (`out/`, the narration mp3 files, `<repo>/google_drive/`, `/tmp`).

1. `git fetch origin arena/d486087a-hyperframes && git merge --ff-only FETCH_HEAD`; `bash tools/setup.sh` as a background
   process (about two minutes; then `. /tmp/hfenv.sh`).
2. Drive connector `download_file` (`{"input": {"file_id": …, "acknowledge_abuse": null, "supports_all_drives": true}}`) for
   the narration zip, every picture zip and every part of `tools/clip_ids.tsv`; the files land in `<repo>/google_drive/`.
3. `unzip -o -q ../../google_drive/EP40_narration_N01-N09_END.zip -d narration/`
4. `bash tools/restore.sh` (pictures from the `_images_` zips into `google_drive/ep40_pics/raw/`, film copies in `out/img`);
   `bash tools/place_clips.sh` (rendered parts into `out/renders/`).
5. `node script/build.mjs && python3 shots/expand.py`; `node film/title.mjs; node film/end.mjs; node film/gen.mjs <clip>`.

## On Drive (folder `EP40_SonDoong`, id `1uUm7loZ6pwLkUBhDEFUKJ5Qbwyg0v3K_`)

| File | Id |
| --- | --- |
| `EP40_narration_N01-N09_END.zip` | `1xrPymULaxsqEaH6C8g0yCWYpfwa31-G-` |
| `EP40_B01_images_001-010.zip` | `1wCFlqasyh_5n_dgLLFCmXW4vTnL3ZG_V` |
| `EP40_B02_images_011-020.zip` | `1Y3twUfa3EQbOAkLze6aiAIVHgJPa-hmB` |
| `EP40_B03_images_021-030.zip` | `1Fog0QrQro32nlp-bg_PS3D2npTk4TfIK` |
| `EP40_<part>.mp4` (TITLE, N01, N02, …, END) | `tools/clip_ids.tsv` |
