# EP46 status (Nabonidus): IN PROGRESS, not finished

Written 17 Dec 2026, at the end of the fourth working turn. The finished film has not been delivered.

## Background
The workspace was reset before the third turn; everything git ignores was lost and had to be made again (ten pictures and
ten recordings a turn). Every recording, picture and rendered piece is now saved in the Drive folder `EP46_Nabonidus`
(id `1c-301-TwuF5l7weSeBXhB_xTyrzyLtv7`) in the turn it is made. `tools/restore.sh` puts them back after a reset.

## Done
- Script (15 clips, 120 lines, 2,424 words), the look, plates, 36 shot rows (25 pictures, 11 maps): in git.
- Recordings: all 16 (N01–N15, END), voice-02. The text sent for each was compared word for word with `narration/text/`;
  none was listened to. `narration/align.json` is of these files.
- Pictures: 20 of 25 (001, 002, 004, 005, 007–013, 015–019, 021, 022, 024, 027). Of these:
  - 016 came back as a modern dig (gloves, plastic buckets): not used, to make again (`shots/redo.md`).
  - 012 and 019 came back with modern things at the right; they are used through a crop window (`CROP` in
    `tools/sheet.py`) and are a little softer than their neighbours.
- Maps: 11.
- Rendered (10 of 17 pieces): TITLE 10.0, END 12.0, N01 81.8, N02 98.9, N03 86.9, N05 93.5, N06 92.8, N07 97.6,
  N08 99.5, N11 92.6 s. One or two frames of each narrated clip were looked at; none was watched through.
  Loudness -16.4 to -17.2 LUFS, peaks -1.4 to -1.6 dBFS; the join gain stays +2.5 dB.
- On Drive: `EP46_narration_a.zip`, `_b.zip`; `EP46_pictures_a.zip`, `_b.zip`; `EP46_clip_<id>.mp4` for the ten pieces.

## Not done
- Pictures (6): 028, 029, 030, 032, 035 (never made) and 016 again (wording in `shots/redo.md`).
- Render of N04 (waits for 016), N09 (028), N10 (029, 030), N12 (032), N13 (028), N14 (016, 035), N15 (030):
  about 630 s of film, 55–60 minutes of queue. These six clips besides N04 have never been seen complete.
- The join (`tools/join.sh full`); loudness of the joined film; chapter times and section 1 of `PUBLISH.md`
  (`tools/chapters.py`); delivery of the film; final check of row 46 in `projects/SERIES_LOG.md`.

## Order of the next turn
1. Pictures 028, 029, 030, 032, 035 (prompts in `shots/prompts.json`) and 016 (`shots/redo.md`); look at each;
   `EP46_pictures_c.zip` to Drive; `cp images/raw/*.jpg out/raw/; $PY tools/sheet.py 1 36`.
2. `node film/gen.mjs N04 N09 N10 N12 N13 N14 N15` (no MISSING), stills of the plates not yet seen, then one queue:
   `renderq.sh N04 N09 N10 N12 N13 N14 N15`; upload each mp4.
3. `bash tools/join.sh full`; loudness; `$PY tools/chapters.py`; `PUBLISH.md`; deliver; `SERIES_LOG.md`; commit.

## Known doubts (full list: PUBLISH.md, section 4)
- Sippar–Babylon: Wikipedia prints "some 69 km"; the coordinates give about 60 km. The film says 60.
- The 26 lines at al-Ḥāʾiṭ: no published reading found; that none exists is not proven.
- No specialist has read the script. Livius translations were read in parts and through search extracts.
- The recordings were checked against the text by comparing the text sent, not by listening.
