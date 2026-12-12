# EP38 Werowocomoco: status

Topic (user, 12 Dec 2026): "Archaeologists Unearthed Something in Virginia That Doesn't Match What We Know About Powhatan
people", 20–30 minutes. Form: one trench read from the top down, four layers (see `OUTLINE.md`). Opening NUM, closing REF.

## Turn 1 (12 Dec 2026)

- Project folder made from the EP37 tool set. Research: thirteen searches, three pages read (`RESEARCH_NOTES.md`).
- Script written and corrected against the sources: `script/ch00.mjs` (N01–N10), `script/ch01.mjs` (N11–N18).
  **18 clips, 106 lines, 21,346 characters, 2,638 words, about 23 minutes of voice.**
- **Narration N01–N10 recorded** (`voice-02`): 90.7, 78.9, 88.0, 89.6, 78.1, 55.8, 85.6, 97.7, 61.7, 64.4 s = 13 min 10 s.
  Aligned: 59 lines, none flagged. The spoken text of N01–N10 is frozen. Zip on Drive.
- **N11–N18 and END are not recorded**: the limit of ten recordings a turn was reached. Their text was read once more
  before recording and softened where the notes held no source (`FACT_SHEET.md`, last section). `narration/text/END.txt` written.
- Film code rewritten for this film: layer cards (`film/gen.mjs`), title (`film/title.mjs`), end card (`film/end.mjs`),
  credit line with the mark "வெரோவோகோமோகோ அல்ல" for John White's North Carolina drawings, `shots/expand.py`
  (look W: reproductions; no generated face of a real person; no burial; no tipis or feather bonnets).
- `shots/shots.txt`: 65 pictures (51 generated, 14 reproductions). Row 64 was changed before any picture was made
  (ground radar taken out with the sentence it showed).
- **Pictures 001–003, 006–012 generated** (limit of ten a turn) and looked at on one sheet: no face, no writing.
  002 and 006 show people at a dig far away. 012: the man on the pier stands close to the camera, seen from behind.
- **Reproductions found and matted (14)**: 004, 005, 065 (Smith's map of 1612 and two details), 016 (the site, Park
  Service photograph), 018, 037, 046 (John White, 1585), 021 (Pocahontas, engraving of 1616), 022, 023 (title pages of
  1624 and 1608), 032 (Powhatan's Mantle), 033 (rebuilt palisade at James Fort), 048, 050 (the Zúñiga map, a printed
  tracing, and its D mark). **Placeholders to replace before publishing: 032, 033 (museum and site photographs under
  copyright), 046, 048, 050 (low resolution).** Sources: `shots/works.tsv`.
- Plates written for N01–N14 (`script/fx_table.mjs`); stills of the cards and plates of N01, N02, N04–N07, N10 looked at.
  Two faults found and corrected: the long title of layer 2 ran off the card (now two lines); a label of the "5 against 0"
  plate in N07 ran off the frame (shortened).
- Plates for N15–N18 written too (48 of 106 lines carry a plate); a drawn plate for N12 (`dd` in `film/fx.mjs`): the mark
  of the 1608 map beside the plan of the ditches, the found part solid, the expected curve dashed, marked "not to scale".
  The plates of N11–N18 are not tested on a frame: that needs the recorded voice.
- Renders: TITLE (9 s) and **N01 (91.7 s, −16.4 LUFS, peak −1.7 dB) done, ten frames looked at, on Drive.** **N02 (84.1 s, −16.4 LUFS, peak −1.5 dB) done, nine frames looked at, on Drive.**
- **Fault seen in N02:** picture 008 (the woman walking the field edge) has a stone farmhouse behind her that looks
  English, not Virginian, and it is on screen for about 30 s. To do: generate 008 again (a white wooden farmhouse far off,
  or none), then render N02 again. 011 (the drawer of finds): two people's hands hold the drawer; acceptable.
- On Drive (folder `EP38_Werowocomoco`): `EP38_narration_N01-N10.zip`, `EP38_B01_images_001-012.zip`,
  `EP38_works_src_1.zip`, `EP38_N01.mp4`, `EP38_N02.mp4`.
- `../SERIES_LOG.md` row 38 added; PR #1 retitled "…EP11–EP38".

## Next

1. Record N11–N18 and END; zip to Drive; align N11–N18; `$PY tools/endjson.py`; `node film/end.mjs`.
2. Pictures 013–015, 017, 019, 020, 024–031, 034–036, 038–045, 047, 049, 051–064 (41 to generate, ten a turn).
3. After alignment: stills of every plate of N11–N18 (`$PY tools/stills.py N11 … N18 --E38T`), the drawn plate of N12 first.
4. Render clip by clip as their pictures arrive, upload each to Drive, join, `PUBLISH.md`.
