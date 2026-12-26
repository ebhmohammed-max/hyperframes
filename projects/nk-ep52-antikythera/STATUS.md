# EP52 status (the Antikythera mechanism)

**State: IN WORK. Script, voice, the new look, all 17 diagrams and 10 of the 20 generated pictures are done; 10 pictures are still
to be generated (the tool gives 10 a turn), and with them clips N05–N08.**

- Title: `திறக்க முடியாத இயந்திரம்` · `ஆன்டிகிதேரா: நாலு பார்வை`. Form, look, clip table: `OUTLINE.md`. Claims and sources: `FACT_SHEET.md`.
- Voice: `voice-02`, N01–N08 and END recorded once, 554.3 s (9 min 14 s); alignment `narration/align.json`, 48 lines, 0 flagged.
- Pictures: `shots/shots.txt`, 37 rows. 001–010 generated and checked. **011–020 not generated yet** (prompts ready in
  `shots/prompts.json`). 021–037 are the diagrams (`film/maps.mjs`, rendered by `tools/mapgen.mjs`).
- Graphics per line: `script/fx_table.mjs`. Stills of every graphic of every clip were looked at (`$PY tools/stills.py`); the
  frames of N05–N08 whose picture is missing were black and must be looked at again.
- Order of the film: N01, TITLE, N02 … N08, END; about 10 min 13 s.

Drive folder `EP52_Antikythera`: `1Z4NzUA5IEvwO5SLOTEb1jr6hrC8Om7y3`
- `EP52_narration_a.zip` `16I05Xer5ZKnw_LB92815cvS9Aajwndt9` (N01–N08, END)
- `EP52_pictures_a.zip` `1cA0iC1HeuWWoMO3EjpdfdYDWfn84qSLC` (001–010, as generated)
- clips: the table

## Clips

| Clip | Part | Length | State | Drive |
| --- | --- | --- | --- | --- |
| N01 | opening | 71.2 s | | |
| TITLE | | 10 s | | |
| N02 | 1 கண் | 73.4 s | | |
| N03 | 2 கதிர் | 83.5 s | | |
| N04 | 3 அடுக்கு | 85.1 s | | |
| N05 | 3 அடுக்கு | 72.0 s | waits for 011–013 | |
| N06 | 4 மாதிரி | 78.4 s | waits for 014, 015 | |
| N07 | 5 இடைவெளி | 89.7 s | waits for 016–018 | |
| N08 | 5 இடைவெளி | 36.1 s | waits for 019, 020 | |
| END | | 14 s | | |

## After a workspace reset

1. `git fetch -q origin arena/d486087a-hyperframes && git merge -q --ff-only FETCH_HEAD`
2. `bash tools/setup.sh` by `start_process` (if pip times out: the retry loop noted in `projects/SERIES_LOG.md`), then `. /tmp/hfenv.sh`.
3. Download the zips and clips of the Drive folder (they land in `<repo>/google_drive/`), then `bash tools/restore.sh`.
4. Generate what is missing (`shots/prompts.json` → `out/raw/NNN.jpg`), `$PY tools/sheet.py <from> <to>`, `node film/gen.mjs <clip>`,
   `$PY tools/stills.py <clip>`, then `bash tools/render.sh <clips>` (one render at a time), the four checks, `bash tools/join.sh full`.
