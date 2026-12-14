# EP41 — status

Film: "வாயேஜர் 1 · மனிதன் செய்ததில் மிகத் தொலைவில் · இன்னும் என்ன அனுப்புகிறது?", 6+ minutes asked; the film as generated is @@LEN@@.
Form, opening and closing type: `OUTLINE.md`. Sources: `RESEARCH_NOTES.md`. Line by line and doubts: `FACT_SHEET.md`.

## Turn 1 (14 Dec 2026)

- Topic and length from the channel owner. Research by web search (NASA's release of 19 Nov 2026, the Voyager blog posts of
  17 Apr and 10 Dec 2026, JPL's release of 12 Sep 2013). Project made from the EP40 tool set.
- Script written: 6 clips, 29 lines, 6,214 characters, 745 words (`script/ch00.mjs`).
- **Narration recorded: N01–N06 and END** (`voice-02`; @@VO@@). **The spoken text is frozen.**
  - The recording was made before the fact sheet was written, which was the wrong order (as in EP40). The check was done
    in the next turn: the switch-off years of the lamp board (1998 and 2008 had been written from memory) agree with NASA's
    table; the news of December 2026 was searched again and stands as dated. **No line had to be recorded again.** What stays
    unchecked is marked M in `FACT_SHEET.md`.
- `shots/shots.txt` (10 pictures) and `shots/expand.py` rewritten for this film; `script/fx_table.mjs` written new.
- Film code for this film: `film/probe.mjs` (the lamp board), the step card in `film/gen.mjs`, `film/title.mjs`, `film/end.mjs`.

## Turn 2 (14 Dec 2026): the film is finished

- **Pictures 001–010 generated**; sheet looked at and all ten enlarged to half size: no face, no legible writing, no logo.
  What a viewer may notice is in `PUBLISH.md`, section 4. Zip on Drive.
- `script/align.py` → 29 lines, none flagged; `tools/endjson.py` → `narration/end.json` (four sentences).
- First run of the generators. Corrected: one plate row was too long (N03 line 4); on the lamp board the names under the
  lamps ran into each other (now in two rows, the years above the lamps).
- **Stills of every card and plate before rendering** (38 stills, `--E41SA`, `--E41SB`), with the picture under each line.
- **Rendered: TITLE (9.0 s), N01 (75.1 s), N02 (65.3 s), N03 (76.2 s), N04 (@@D4@@ s), N05 (@@D5@@ s), N06 (@@D6@@ s), END (11.0 s).**
  Frames inside the lines looked at (@@FRAMECOUNTS@@): as intended. No part was rendered twice.
- **Joined** (`tools/join.sh`): @@JOIN@@
- **Uploaded:** @@UPLOAD@@
- `FACT_SHEET.md`, `OUTLINE.md`, `RESEARCH_NOTES.md`, `PUBLISH.md` written; row 41 of `../SERIES_LOG.md` entered.
- **Not done by anyone: watching the film, listening to the narration.**

## Open for the channel owner

- Watch and listen once (`PUBLISH.md`, section 4), and decide the nine doubts there.
- **Look up NASA's Voyager blog on the day of upload**: the film's last news is of 10–11 Dec 2026.
- Write your role into the description.
@@OPENX@@

## After a wipe

Everything outside git is lost between sessions (`out/`, the narration mp3 files, `<repo>/google_drive/`, `/tmp`).

1. `git fetch origin arena/d486087a-hyperframes && git merge --ff-only FETCH_HEAD`; `bash tools/setup.sh` as a background
   process (about two minutes; then `. /tmp/hfenv.sh`).
2. Drive connector `download_file` (`{"input": {"file_id": …, "acknowledge_abuse": null, "supports_all_drives": true}}`) for
   the narration zip, the picture zip and the parts of `tools/clip_ids.tsv`; the files land in `<repo>/google_drive/`.
3. `unzip -o -q ../../google_drive/EP41_narration_N01-N06_END.zip -d narration/` (the zip holds the mp3 files, `align.json`,
   `end.json` and the texts flat: move `N0x.txt`, `END.txt` to `narration/text/`).
4. `bash tools/restore.sh` (pictures from the `_images_` zip into `google_drive/ep41_pics/raw/`, film copies in `out/img`);
   `bash tools/place_clips.sh` (rendered parts into `out/renders/`).
5. `node script/build.mjs && python3 shots/expand.py`; `node film/title.mjs; node film/end.mjs; node film/gen.mjs <clip>`.

## On Drive (folder `EP41_Voyager`, id `1-yx3BRs647mIPt55Xg3l7WN1EWL8b8qu`)

| File | Id |
| --- | --- |
| `EP41_narration_N01-N06_END.zip` | `1JViR_e0CMxOQaFsMWcmOwBQYSt8FKn_q` |
| `EP41_B01_images_001-010.zip` | `1W8IEeXtpF6dRm-bFR_jMtqCObCpxRTfp` |
| `EP41_TITLE.mp4`, `EP41_END.mp4` | `1VlKFaCYEJDytqOYmieonnbO5BBjyxyWU`, `1dzl7r6Umy7wWOP_5ybzhm5VtBJqXqfgB` |
@@DRIVEROWS@@
