# EP37 Leonardo da Vinci: status

Topic (user, 10 Dec 2026): "Leonardo da Vinci: The Genius Who Defined the Renaissance | Full Documentary", 60+ minutes.
Form: twelve lines in his own hand (see `OUTLINE.md`). Opening LIFE, closing FACT.

## Turn 1 (10 Dec 2026)

- Project folder made from the EP36 tool set. Research: Wikipedia article body and seventeen searches (`RESEARCH_NOTES.md`).
- `OUTLINE.md`, `FACT_SHEET.md`, `script/d.mjs`, `script/script.mjs`, `script/ch00.mjs` written: opening and lines 1–3,
  clips N01–N10, 47 lines, 11,928 characters.
- **Narration N01–N10 recorded** (`voice-02`): 85.3, 95.3, 79.0, 80.7, 75.6, 82.7, 65.4, 65.5, 69.6, 91.9 s = 13 min 11 s
  (15.1 characters per second). The spoken text of N01–N10 is frozen.
- `shots/expand.py` rewritten for this film (new look **W**: reproduction of a work by Leonardo, never generated);
  `shots/shots.txt` has 25 rows for N01–N10 (15 generated, 10 reproductions).
- **Pictures 001, 002, 003, 005–011 generated** and looked at on one sheet: no face, no writing that can be read (006 shows
  scribble on the book page), no fault seen. In 011 the ball hangs beside the lantern and looks smaller than 2.5 m.

## Not done yet

1. Script: lines 4–12 and the afterword (about 38 clips, about 45,000 characters); `script/ch01.mjs` onward; add each new
   year to AUTO in `script/d.mjs`; import the new files in `script/script.mjs`.
2. Narration: N11 onward, ten clips a turn.
3. Pictures: generated 016, 019, 020, 022, 025 and those of later clips; reproductions 004, 012–015, 017, 018, 021, 023, 024
   (find with `image_search`, look at each, record the page it came from in `shots/works.tsv`, save as `out/raw/NNN.jpg`).
   `tools/sheet.py` crops to 16:9: a tall work (a portrait, a notebook page) needs a mat, not a crop; that tool is not written.
4. Film code: `film/reg.mjs`, `fx.mjs`, `gen.mjs`, `title.mjs`, `end.mjs` still draw the EP36 map and pins. To write: the line
   card ("வரி n / 12", the line, date, manuscript), the collection label for W pictures, plates (the birth note with the name
   that is missing, the tax return line, the 1476 note, begun/not begun, the Adoration contract and account entries, a map of
   his cities, the ten points of the letter, a timeline of commissions), `script/fx_table.mjs`.
5. `narration/align.json` (`script/align.py`) for N01–N10; first renders; `PUBLISH.md`; row 37 in `../SERIES_LOG.md` when the
   script is finished.

## After a wipe

1. `git fetch origin arena/d486087a-hyperframes && git reset --hard FETCH_HEAD`; `bash tools/setup.sh` (as a background process).
2. Download from the Drive folder into `<repo>/google_drive/`: every `EP37_narration_*.zip`, every `EP37_B*_images_*.zip`.
3. `unzip -o ../../google_drive/EP37_narration_N01-N10.zip -d narration/`; `bash tools/restore.sh`.
4. `node script/build.mjs && python3 shots/expand.py`.

## Drive

Folder `EP37_Leonardo`: `1kh_y6v1u-mOx8LpdyFerKiWk24LYueiN`

| File | Id |
|---|---|
| `EP37_narration_N01-N10.zip` | `1EimG8ZU0oSe4eDw-K3rY3ju6dpZ5VsE-` |
| `EP37_B01_images_001-011.zip` (001–003, 005–011) | `1FeP2EjMluLrZKIVXSNJRnnmkCtnxXKah` |
