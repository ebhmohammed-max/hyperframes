# EP43 — status

Film: "நாகப்பாம்புக்குப் பரிசு · ஆங்கிலேய அரசு ஏன் கொடுத்துச்சு? · ஒரு கதை · நாலு வாக்கியம்". Topic as given: "The British Paid
People to Kill Cobras: Why?", 6–8 minutes asked; the film is 7 min 19 s.
Form, opening and closing type: `OUTLINE.md`. Sources and how each was read: `RESEARCH_NOTES.md`. Line by line and doubts:
`FACT_SHEET.md`. Pictures: `SHOTLIST.md`. What to do before publishing: `PUBLISH.md`.

## Where it stands (15 Dec 2026): FINISHED, joined, on Drive

Film `EP43_Cobra_FULL_1080p.mp4`: 439.05 s = 7 min 19 s, 224,951,996 bytes, md5 `0004e85a13f865a9415b9ed92f45fa4a`,
−14.9 LUFS, range 3.5 LU, true peak −3.0 dBFS. Drive id `1I8gJBzCp-TzndMYUlRf5RMXydBPq2uig` (size and md5 agree).
**Not done by anyone: watching the film, listening to the narration.**

It took two turns: the picture tool allows ten pictures a turn and the film has sixteen generated ones. The last six
(012, 014, 016, 017, 018, 020) were made at the start of the second turn; N04–N07 were rendered after them.

## What was done

- Topic and length from the channel owner. **Research: four sources read in full** (the 1887 note of the Bombay Natural
  History Society, two Hansard debates, the Friends of Snakes report of 2026), one in part (Fayrer 1878), the rest through
  extracts; `FACT_SHEET.md` says for every line which.
- **Script:** 7 clips, 35 lines, 718 words (`script/ch00.mjs`); fact sheet written before the recording.
- **Narration recorded: N01–N07 and END** (`voice-02`). **The spoken text is frozen.** `script/align.py`: 35 lines, none flagged.
- **Pictures (24):** 16 generated views; 5 reproductions of works of the time on a mat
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
- **Second turn:** the six pictures looked at whole and three of them at full size (no writing). Stills of N04–N07 (sheets
  H, J). Corrected: the closing held one picture (the skins) for 25 s, it is now cut into three; on the Hanoi map the word
  "இந்தியா" was hidden by a cross, it is now struck through.
- **Rendered:** all nine parts (about 5.5 s of work per film second). N01 three times (the opening corrections), N02 twice (credit, `doc` plate), N03 once to the end.
  Frames looked at: N01 15 + 6 + 6 + 12, N02 13 + 9, N03 13, N04 9, N05 11, N06 8, N07 14, TITLE 3, END 3 (640×360).
- **Joined** (`tools/join.sh`): figures above; two black stretches at joins (0.7 s before the card of sentence 4, 0.4 s
  before the end card), no silence before the end card's tail; 14 frames across the joined film looked at.
- **Uploaded** through the relay (`tools/relay/README.md`: three pieces, one push, one `execute_query` call). The pieces
  were removed from the branch again and the edge function `ep43-relay` deleted.

## Seen and left as it is

- N02, the map: "டெல்லி?" stands as a question beside a map that marks Delhi with an empty ring; the three presidencies have dots.
- N03: the three chips ("சொல்லப்பட்டது", "ஜாடை", "சந்தேகம் குறைவு") lie over the scrub picture without a darkened ground.
- The tag at the top left (which kind of statement) is small; legible at 1080p, hardly on a phone. The same as in EP42.
- The plate rule (every word on a plate is said in that line) was checked by reading, not by a program. The headings of
  the newspaper pages ("லண்டன் பத்திரிகை · 1873", "இன்னொரு பத்திரிகை") are said in the line; "இந்திய அரசோட தீர்மானம்" is said
  earlier in the same line than its rows.

## Open for the channel owner

- Watch and listen once (`PUBLISH.md`, section 4).
- Accept or replace the four reproductions with a weak source (015, 019, 013, 021). A replacement means a new file in
  `works/src/`, `tools/mat.py` and `tools/detail.py`, and rendering that part again (about 5 minutes each).
- Answer the "altered content" question on the upload form yourself; write your role into the description.
- From older films, still open: nobody has watched EP38–EP42; the three weak pictures of EP42.

## After a wipe

Everything outside git is lost between sessions (`out/`, the narration mp3 files, `works/src/`, `/tmp`).
Drive folder `EP43_Cobra` (id `1luZT7nU5qRuR_V5se8mbbkl95-bq3kFa`) holds:

- `EP43_working_files_1_narration_pictures.zip`: the eight narration files, `out/raw/` (10 pictures), `works/src/` (5 files).
- `EP43_working_files_2a_rendered_N01_TITLE_N02_END.zip` (62,506,106 bytes) and `EP43_working_files_2b_rendered_N03.zip`
  (39,726,589 bytes): `out/renders/`. Size and md5 on Drive agree with the files.

- `EP43_working_files_3_last_six_pictures.zip` (5,574,500 bytes): the six pictures of the second turn and `works/src/` again.
- `EP43_Cobra_FULL_1080p.mp4`: the film. N04–N07 as separate parts are not on Drive (the film does not need them).

Unzip all four inside `projects/nk-ep43-cobra/`. `tools/render.sh` skips a part that is already in `out/renders/`.
**The rendered parts in the zips (N01–N03, TITLE, END) match the code of this commit; after any change to `film/`,
`script/fx_table.mjs` or a picture, delete the part and render it again.**
