# EP42 — status

Film: "முகலாயப் பேரரசு · ஒரு குடும்பம் · ஒரு அரியணை · அரியணையா, சவப்பெட்டியா?", 10–15 minutes asked; the film is 13 min 5 s.
Form, opening and closing type: `OUTLINE.md`. Sources: `RESEARCH_NOTES.md`. Line by line and doubts: `FACT_SHEET.md`.
What to do before publishing: `PUBLISH.md`.

## What was done (14 Dec 2026, one turn)

- Topic ("Mughal Empire") and length ("10–15 minutes") from the channel owner. Research by web search only; no book or
  page was read in full. Project made from the EP41 tool set.
- **Script:** 9 clips, 52 lines, 1,264 words (`script/ch00.mjs`). **`FACT_SHEET.md` was written before the recording**
  (in EP40 and EP41 it came after); five lines were corrected by it (listed at its end).
- **Narration recorded: N01–N09 and END** (`voice-02`; 59.3, 89.4, 87.3, 92.5, 79.8, 98.0, 93.3, 103.5, 62.0 s as rendered
  clips). **The spoken text is frozen.** `script/align.py`: 52 lines, none flagged.
- **Pictures (29):** 10 generated views of places (001, 004, 007, 008, 010, 014, 016, 018, 019, 020; no person close, no
  writing); 13 reproductions of works of the time on a mat (`shots/works.tsv`, made by `tools/mat.py`); 6 details of those
  works (`shots/details.tsv`, `tools/detail.py`). Both contact sheets were looked at.
- **Film code written for this film:** `film/tree.mjs` (the family tree), `film/maps.mjs` (ten maps, a battle plan),
  `film/fx.mjs` (eleven kinds of plate), `film/title.mjs`, `film/end.mjs`; `film/gen.mjs` adapted (chapter card with the
  tree, credit line for the works). The table of looks is in `OUTLINE.md`.
- **Stills before rendering,** five rounds (sheets `_sheet_E42A…E` in `<repo>/google_drive/`). Corrected after them: font
  sizes of long Tamil words (they ran off the frame; widths are now estimated by `tw()` in `film/tree.mjs`); wide maps
  with tiny labels (now a panel with a text column); map labels that ran together (N06, N07, N08); the legend of the tree;
  the questions beside the bare tree (cut at the right edge); the end card's phrases (they ran into the names); rivers
  and the note "தோராய வரைபடம்" added to every map.
- **Rendered:** TITLE 9.0 s, N01–N09, END 11.0 s (about 4.5 s of work per film second, 65 minutes in all).
  Frames of every part were looked at afterwards (TITLE 6, END 6, N01 9, N02 13, N03 14, N04 15, N05 14, N06 9, N07 13,
  N08 15, N09 15, at 640×360; two at 1280×720).
  **N07 was rendered twice:** in the first render the detail of Aurangzeb (029) drifted until his head was out of the
  frame behind the "1679" card. The detail was cut again (`shots/details.tsv`) and six frames of the second render looked at.
- **Joined** (`tools/join.sh`): 785.1 s = 13 min 5 s, 23,553 frames, 406,277,957 bytes, md5 `3848ebf49ed9a7d21850d035e23094b8`;
  −14.8 LUFS, range 3.4 LU, true peak −3.1 dBFS (gain +2.5 dB); no silence of 2.5 s or more before the end card's tail;
  15 frames across the joined film looked at.
- **Uploaded:** the film through the relay (`tools/relay/README.md`: five pieces, one push, two `execute_query` calls):
  size and md5 on Drive agree with the file. The pieces were removed from the branch again and the edge function
  `ep42-relay` deleted. TITLE, END, the narration, the pictures and the source files of the works are on Drive too.
  N01–N09 as separate parts are not (the film does not need them).
- **Not done by anyone: watching the film, listening to the narration.**

## Seen on the frames and left as it is

- N04, last map: the label "வங்காள விரிகுடா" is small and sits at the edge of the panel.
- N08, the last map (after 1739): for about six seconds the left half of the frame is empty before its text arrives.
- N03 and N07: the strip of brothers lies across the lower part of the portrait above it.
- N09: the legend under the full tree is small (legible at 1080p, hardly on a phone).
- The end card uses the left half of the frame only.
- Headings on some plates (the strips of brothers, two maps, one order) carry words the voice does not say in that line;
  the rule "every word on a plate is spoken" holds for the rows, not for those headings.

## Open for the channel owner

- Watch and listen once (`PUBLISH.md`, section 4).
- Decide the three weak pictures (006 Humayun, 017/029 Aurangzeb with the hawk, 022 Zafar): replace or accept. A
  replacement means a new file in `works/src/`, `tools/mat.py`, and rendering N03, N07 or N08 again (about 7 minutes each).
- Answer the "altered content" question on the upload form yourself (`PUBLISH.md`, section 2).
- Write your role into the description.

## After a wipe

Everything outside git is lost between sessions (`out/`, the narration mp3 files, `works/src/`, `<repo>/google_drive/`, `/tmp`).

1. `git fetch origin arena/d486087a-hyperframes && git merge --ff-only FETCH_HEAD`; `bash tools/setup.sh` as a background
   process (about two minutes; then `. /tmp/hfenv.sh`).
2. Drive connector `download_file` (`{"input": {"file_id": …, "acknowledge_abuse": null, "supports_all_drives": true}}`) for
   the three zips below; the files land in `<repo>/google_drive/`.
3. `bash tools/restore.sh` (unpacks, cuts the details again, makes `out/img`, runs the generators).
4. `bash tools/render.sh TITLE END N01 … N09` as a background process (about 65 minutes), then `bash tools/join.sh`.

## On Drive (folder `EP42_Mughals`, id `1ay4S2HnpNDX09F3aE6EXs6sn0kP0ZfZF`)

| File | Id | Bytes |
| --- | --- | --- |
| **`EP42_Mughals_FULL_1080p.mp4`** (the film) | `17D2NYQrsVNDaaAemtMDnGlJEGhtNj-IL` | 406,277,957 |
| `EP42_Mughals_narration.zip` | `1PdwuHnSNwCy3zaXRqrUfvi6yfL03tPle` | 5,836,284 |
| `EP42_Mughals_pictures.zip` (029 in its first cut) | `1kQ-Upn0bomMzF7szbAHXGh9GL3N6fNEW` | 7,799,141 |
| `EP42_works_src.zip` | `1w8PPhlYvcmRW3FofjCog_ykYFm_5AqQd` | 15,312,912 |
| `EP42_TITLE.mp4`, `EP42_END.mp4` | `1kxyhCWIBjkOkTXU8ixUHld7JhYj9e1mh`, `1VpZ2Z4kNTfFLoB-iiWEem98BiyFmed4L` | 2,516,856; 1,161,177 |
