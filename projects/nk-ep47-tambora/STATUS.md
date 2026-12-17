# EP47 · கோடை வராத வருஷம் (1816) · status

**In progress.** This file says what exists and what was checked; it is rewritten at delivery.

## Done
- Script frozen: 7 clips, 57 lines, 1,042 words (`SCRIPT_TA.md`, `OUTLINE.md`, `FACT_SHEET.md`).
- Narration recorded (N01–N07, END) and aligned: 57 lines, 0 flagged. Voice 552.4 s; film about 10.2 minutes with title and end.
- New look, "the weather register" (`film/look.mjs`): paper page, print window, case sheet on the part cards, captions in the bottom margin.
- 11 charts drawn by program (`tools/mapgen.mjs`); 19 of 29 pictures made: 001, 003, 005–008, 010–019, 023, 025, 026.
- **Picture style (the user, 17 Dec 2026): the series style, realistic documentary stills as in EP46.** The first nine pictures, made as hand-coloured aquatints, were refused and made again; the old ones lie in `images/aquatint_dropped/` (not used, not in git). The page look around the pictures stays (the user chose "keep").
- Rendered and looked at: TITLE, END, N02 (9 frames), N03 (15 frames), N04 (15 frames, then rendered again after the fix to picture 018). On Drive as `EP47_clip_<id>.mp4`.
- On Drive (folder `EP47_Tambora`): `EP47_narration_a.zip`, `EP47_pictures_a.zip`, `EP47_pictures_b.zip` (10 pictures each, series style; b holds the newer 011), `EP47_clip_TITLE.mp4`, `EP47_clip_END.mp4`, `EP47_clip_N02.mp4` (rendered again with the series-style pictures; 9 frames looked at). The first pictures zip and the first N02 clip (aquatints) are in the Drive trash. `tools/restore.sh` brings the files back.

## Not done
- 10 pictures: 027, 029, 031, 032, 033, 035, 036, 037, 038, 040 (the tool gives 10 per turn).
- Picture faults met and what was done (`tools/sheet.py`, `CROP`, `PADTOP`, `TOP`):
  - 011: the rain gauge came out as a modern-looking lamp post. Made again with a sentence of exclusions; good.
  - 023 (Java, April 1815): a Dutch tricolour flew over the fort; Java was under British rule then. The picture is cut below the flag.
  - 018 (sunspots): came back as an old film frame with a black gate. The gate is cut off; the picture keeps a film grain and one faint
    vertical scratch that the other pictures do not have. Its sky is carried 140 px further up by program so that the sun
    stays whole inside the window while the camera drifts. To make again if a turn has a free picture.
- For the next pictures: 035 (Madras sea front) is to be asked for with "a bare flagstaff, no flag" (a wrong flag came on 023).
- Renders of N01, N05, N06, N07; join; loudness; chapters; `PUBLISH.md`.

## Checks run
- `script/align.py`: 0 lines flagged.
- `tools/caplines.mjs`: 0 of 181 captions over two lines.
- `tools/lint_empty.mjs`: no plate stands empty over 2 s.
- `tools/statwidth.mjs`: 0 number cards too wide; 4 chips are too wide for one slip (N01 line 5, N03 line 2, N05 line 4, N06 line 1); the generator cuts each in two. All four looked at in a frame: good. In N05 line 4 the slips lay on the number card `2,600 கி.மீ.`; the card now leaves before they come.
- `tools/platecheck.mjs`: 44 words flagged. 21 are separators and units (`·`, `°C`, `கி.மீ.`). The other 23 are source labels (`மேரி ஷெல்லி · ஃப்ராங்கன்ஸ்டைன் முன்னுரை, 1831`) and other grammatical forms of a spoken word (`புத்தகங்கள்` for `புத்தகங்களுக்கும்`, `சோதனை` for `சோதிச்சுது`). Read one by one. The source labels do add something the voice does not say in that line: the name of the work and its year (Mary Shelley's 1831 preface, Byron's "Darkness"); both are in `FACT_SHEET.md`.

## Not checked
- Nobody has listened to the recordings. The sent text of N02 was not compared word for word with the script. Years are sent with a hyphen before the suffix; how that sounds is not checked.
- The frost at Madras: we did not see Goldingham's register; the film says so and pictures no frost.
- `tools/gain.txt` (2.5) is EP46's value; loudness is to be measured on the joined film.
