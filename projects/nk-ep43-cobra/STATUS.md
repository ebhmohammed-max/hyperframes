# EP43 — status

Film: "நாகப்பாம்புக்குப் பரிசு · ஆங்கிலேய அரசு ஏன் கொடுத்துச்சு? · ஒரு கதை · நாலு வாக்கியம்". Topic as given: "The British Paid
People to Kill Cobras: Why?", 6–8 minutes asked; the film will be about 7 min 20 s.
Form, opening and closing type: `OUTLINE.md`. Sources and how each was read: `RESEARCH_NOTES.md`. Line by line and doubts:
`FACT_SHEET.md`. Pictures: `SHOTLIST.md`. What to do before publishing: `PUBLISH.md` (a draft until the join).

## Where it stands (15 Dec 2026): NOT FINISHED

**Rendered and looked at:** N01 (opening, 51.8 s), TITLE (9 s), N02 (sentence 1, 77.3 s), N03 (sentence 2, 62.2 s), END (11 s).
**Not rendered:** N04 (second half of sentence 2), N05 (sentence 3), N06 (sentence 4), N07 (the closing), about 3 min 50 s.

**Why it stopped:** six of the sixteen generated pictures are still to be made: **012** (specimen room), **014** (snake
eggs), **016** (empty basket), **017** (record room), **018** (skins on a table), **020** (sewer tunnel). The picture tool
allows ten pictures in one turn; ten were made, the six were refused twice. N04–N07 each use at least one of them (the
generator prints `MISSING` and leaves the frame black), so those four parts were not rendered.

## To finish (in this order; about 40 minutes of machine time)

1. `. /tmp/hfenv.sh` (after a wipe: `bash tools/setup.sh`, then unzip the Drive zips named below inside this folder).
2. Generate the six pictures from `out/gen/NNN.txt` (after a wipe: `python3 shots/expand.py` writes them again) into
   `out/raw/NNN.jpg`. Then `$PY tools/mat.py && $PY tools/detail.py && $PY tools/sheet.py 1 24`; look at the sheet.
3. `node film/gen.mjs N04 N05 N06 N07` (no `MISSING` may remain); `$PY tools/stills.py N04 N05 N06 N07 --H`; look.
4. `bash tools/render.sh N04 N05 N06 N07` as a background process (about 25 min); `bash tools/fsheet.sh <clip>` for each; look.
5. `bash tools/join.sh`; measure loudness; frames across the joined film; upload by the relay (`tools/relay/README.md`).
6. Fill `PUBLISH.md` sections 1 and 4 and the chapter times (`python3 tools/chapters.py`); row 43 in `../SERIES_LOG.md`.

## What was done

- Topic and length from the channel owner. **Research: four sources read in full** (the 1887 note of the Bombay Natural
  History Society, two Hansard debates, the Friends of Snakes report of 2026), one in part (Fayrer 1878), the rest through
  extracts; `FACT_SHEET.md` says for every line which.
- **Script:** 7 clips, 35 lines, 718 words (`script/ch00.mjs`); fact sheet written before the recording.
- **Narration recorded: N01–N07 and END** (`voice-02`). **The spoken text is frozen.** `script/align.py`: 35 lines, none flagged.
- **Pictures (24 planned, 18 exist):** 10 of 16 generated views; 5 reproductions of works of the time on a mat
  (`shots/works.tsv`); 3 details of those (`shots/details.tsv`).
- **Film code written for this film:** `film/story.mjs` (the story sheet: four sentences, a pointer, four stamps),
  new plate kinds in `film/fx.mjs` (`dots`, `cols`, `story`, `verdict`, the newspaper `page` with a highlighter), three
  maps in `film/maps.mjs`, new title and end card, a new palette.
- **Stills before rendering,** seven rounds (`out/sheets/still_A…G`). Corrected after them: type size of the story sheet;
  dot-field labels; `doc` and `page` plates (larger, centred; the `doc` block is now centred by the browser, because the
  width estimate was 10% short on a row with many conjuncts and the row ran to 69 px from the edge); detail 022 (blurred at
  3.7 times, cut wider); the opening (the desk is now seen in the clear until the first count is said; the count "74"
  arrived a second after the voice and now arrives with it); the credit of the Fayrer photograph (it now names the
  photographer and the Wellcome Collection, as the licence asks); the credit of the cobra plate (the artist's name was read
  on the plate itself).
- **Rendered:** see above. N01 three times (the opening corrections), N02 twice (credit, `doc` plate), N03 once to the end.
  Frames looked at: N01 15 + 6 + 6, N02 13 + 9, N03 13, TITLE 3, END 3 (640×360).

## Seen and left as it is

- N02, the map: "டெல்லி?" stands as a question beside a map that marks Delhi with an empty ring; the three presidencies have dots.
- N03: the three chips ("சொல்லப்பட்டது", "ஜாடை", "சந்தேகம் குறைவு") lie over the scrub picture without a darkened ground.
- The tag at the top left (which kind of statement) is small; legible at 1080p, hardly on a phone. The same as in EP42.
- The plate rule (every word on a plate is said in that line) was checked by reading, not by a program. The headings of
  the newspaper pages ("லண்டன் பத்திரிகை · 1873", "இன்னொரு பத்திரிகை") are said in the line; "இந்திய அரசோட தீர்மானம்" is said
  earlier in the same line than its rows.

## Open for the channel owner

- Nothing to decide yet. When the film is joined: watch and listen once; answer the "altered content" question on the
  upload form yourself; write your role into the description.
- From older films, still open: nobody has watched EP38–EP42; the three weak pictures of EP42.

## After a wipe

Everything outside git is lost between sessions (`out/`, the narration mp3 files, `works/src/`, `/tmp`).
Drive folder `EP43_Cobra` (id `1luZT7nU5qRuR_V5se8mbbkl95-bq3kFa`) holds:

- `EP43_working_files_1_narration_pictures.zip`: the eight narration files, `out/raw/` (10 pictures), `works/src/` (5 files).
- `EP43_working_files_2a_rendered_N01_TITLE_N02_END.zip` (62,506,106 bytes) and `EP43_working_files_2b_rendered_N03.zip`
  (39,726,589 bytes): `out/renders/`. Size and md5 on Drive agree with the files.

Unzip all three inside `projects/nk-ep43-cobra/`. `tools/render.sh` skips a part that is already in `out/renders/`.
**The rendered parts match the code of the commit that carries this file; after any change to `film/`, `script/fx_table.mjs`
or a picture of N01–N03, delete the part and render it again.**
