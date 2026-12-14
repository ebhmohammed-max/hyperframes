# EP41 — status

Film: "வாயேஜர் 1 · மனிதன் செய்ததில் மிகத் தொலைவில் · இன்னும் என்ன அனுப்புகிறது?", 6+ minutes asked; the film as generated is 7 min 30 s.
Form, opening and closing type: `OUTLINE.md`. Sources: `RESEARCH_NOTES.md`. Line by line and doubts: `FACT_SHEET.md`.

## Turn 1 (14 Dec 2026)

- Topic and length from the channel owner. Research by web search (NASA's release of 19 Nov 2026, the Voyager blog posts of
  17 Apr and 10 Dec 2026, JPL's release of 12 Sep 2013). Project made from the EP40 tool set.
- Script written: 6 clips, 29 lines, 6,214 characters, 745 words (`script/ch00.mjs`).
- **Narration recorded: N01–N06 and END** (`voice-02`; 74.1, 58.8, 69.8, 63.4, 73.8, 56.9, 6.9 s = 404 s). **The spoken text is frozen.**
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
- **Rendered: TITLE (9.0 s), N01 (75.1 s), N02 (65.3 s), N03 (76.2 s), N04 (69.8 s), N05 (80.2 s), N06 (63.4 s), END (11.0 s).**
  Frames inside the lines looked at (TITLE 4, N01 12, N02 14, N03 15, N04 14 and, after the second render, 9, N05 17, N06 14, END 6): as intended.
  **N04 was rendered twice:** `script/fx_table.mjs` gave two number cards the same sentence, so "2004" came up late and stayed
  over the next line; now one card, and `film/fx.mjs` refuses such a list. The first render was not uploaded.
- **Joined** (`tools/join.sh`): 450.0 s = 7 min 30 s, 13,500 frames, 203,305,556 bytes, md5 `cf5114e5c822fdac516bbd600a5af6ce`;
  −14.7 LUFS, range 3.6 LU, true peak −3.3 dBFS (gain left at +2.5 dB); no silence of 2.5 s or more before the end card;
  16 frames across the film looked at.
- **Uploaded:** the film through the relay (`tools/relay/README.md`: three pieces, one push, one `execute_query` call, under a
  minute): Drive id `12FGP_rSiHeY_LCwN1HQVxBCmCF0iGVzv`, size and md5 as above. The pieces were removed from the branch again and the edge function
  `ep41-relay` deleted. **Of the parts, only TITLE and END are on Drive:** the third `upload_file` call was refused ("rate-limiting
  file uploads … do not upload more files in this reply"), so N01–N06 were not sent. They exist only on the machine that made
  them; after a wipe they have to be rendered again (about 30 minutes) if a part is ever needed. The film does not need them.
- `FACT_SHEET.md`, `OUTLINE.md`, `RESEARCH_NOTES.md`, `PUBLISH.md` written; row 41 of `../SERIES_LOG.md` entered.
- **Not done by anyone: watching the film, listening to the narration.**

## Open for the channel owner

- Watch and listen once (`PUBLISH.md`, section 4), and decide the nine doubts there.
- **Look up NASA's Voyager blog on the day of upload**: the film's last news is of 10–11 Dec 2026.
- Write your role into the description.
- The six narration parts (`EP41_N01.mp4` … `EP41_N06.mp4`) are not on Drive (see Turn 2); say so if they are wanted there.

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
| **`EP41_Voyager_FULL_1080p.mp4`** (the film) | `12FGP_rSiHeY_LCwN1HQVxBCmCF0iGVzv` |
