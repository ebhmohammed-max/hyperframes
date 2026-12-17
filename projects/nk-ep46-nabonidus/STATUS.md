# EP46 status (Nabonidus): IN PROGRESS, not finished

Written 17 Dec 2026, at the end of the third working turn. The finished film has not been delivered.

## What happened
The workspace was reset before this turn. Git kept the script, the code and the documents. Everything git ignores was lost:
all 16 recordings, all 20 generated pictures, the 11 maps and the 11 rendered pieces. Nothing had been saved on Drive.
This turn made as much as the tool limits allow again (ten pictures and ten recordings a turn) and saved each file on
Drive as soon as it existed.

## Done (and where it is)
- Script (15 clips, 120 lines, 2,424 words), the look, plates, 36 shot rows (25 pictures, 11 maps): in git, unchanged.
- Recordings made again (voice-02), each compared word for word with `narration/text/`: N01, N02, N03, N06, N08, N11,
  N12, N13, N14, END. They run 2–9 % shorter than the lost ones; `narration/align.json` is of the new files.
- Pictures made again: 001, 002, 004, 005, 007, 008, 009, 010, 021, 027.
- Maps drawn again (11, `node tools/mapgen.mjs`).
- Rendered (7 of 17 pieces): TITLE 10.0 s, END 12.0 s, N01 81.8 s, N02 98.9 s, N06 92.8 s, N08 99.5 s, N11 92.6 s.
  One or two frames of N01, N02, N06, N08 and N11 were looked at; none was watched through.
  Loudness: N01 -16.4, N02 -17.2, N06 -16.4, N08 -16.5, N11 -16.9 LUFS (peaks -1.4 to -1.6 dBFS); the join gain stays +2.5 dB.
- Drive folder `EP46_Nabonidus` (id `1c-301-TwuF5l7weSeBXhB_xTyrzyLtv7`): `EP46_narration_a.zip`, `EP46_pictures_a.zip`,
  `EP46_clip_<id>.mp4` for every rendered piece. `tools/restore.sh` puts them back after a reset.

## Not done
- Recordings: N04, N05, N07, N09, N10, N15 (texts in `narration/text/`).
- Pictures (15): 011, 012, 013, 015, 016, 017, 018, 019, 022, 024, 028, 029, 030, 032, 035. Ten a turn: two more turns.
  Of these 028, 029, 030, 032 and 035 were never made, so the clips that use them (N09, N10, N12–N15) have never been
  seen complete.
- Render of N03, N04, N05, N07, N09, N10, N12, N13, N14, N15; the join (`tools/join.sh full`); loudness of the joined film;
  chapter times and section 1 of `PUBLISH.md`; delivery of the film; final check of row 46 in `projects/SERIES_LOG.md`.

## Order of the next turn
1. Recordings N04, N05, N07, N09, N10, N15 → `EP46_narration_b.zip` on Drive; `align.py` with those ids.
2. Pictures 011, 012, 013, 015 (N03 complete), 016, 017, 018, 019, 022, 024 → `EP46_pictures_b.zip` on Drive.
3. `node film/gen.mjs` for all clips; render each clip that prints no MISSING; upload each mp4.
4. The turn after: 028, 029, 030, 032, 035; the last renders; join; deliver.

## Known doubts (full list: PUBLISH.md, section 4)
- Sippar–Babylon: Wikipedia prints "some 69 km"; the coordinates give about 60 km. The film says 60.
- The 26 lines at al-Ḥāʾiṭ: no published reading found; that none exists is not proven.
- No specialist has read the script. Livius translations were read in parts and through search extracts.
- The new recordings were checked against the text by comparing the text sent, not by listening.
