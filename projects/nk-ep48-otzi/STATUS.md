# EP48 · பனி மனிதன் ஓட்ஸி · status

Last update: 21 Dec 2026 (turn 5 of this film): **the film is finished and on Drive.** Branch `arena/d486087a-hyperframes`. Drive folder `EP48_Otzi`, id `1Sa2gSHx0lx22EpjnvAPdfmjB1xYVHpQd`.

## Done
- Script frozen: 11 clips (N01–N11), 106 lines, 1,637 words. Form: the clock run backwards. Opening YOU, closing REF.
- Narration recorded (voice-02): **all of it**, N01–N11 and END (N11 70.8 s, END 8.2 s). Line timings in `narration/align.json`
  (`script/align.py`, then `script/align_fix.py`: one hand correction in N01; N11: 10 lines, none flagged), `narration/end.json`.
  Drive: `EP48_narration_a.zip` (N01–N10) `1ZSy6spOzLukt6-H6YXE9MRt48xtgG-yF`, `EP48_narration_b.zip` (N11, END) `1HKb1XJazSb0oyjPI8qkFzHVDVys_TKur`.
- New look, "the evidence table": `film/look.mjs` (palette, table, tags, the clock), part cards, running head, `film/title.mjs` (the dial),
  `film/end.mjs` (the clock with all ten readings, the three phrases one under the other, the button).
  New drawings in `film/fx.mjs`: `route` (N05 line 7), `nail` (N08 line 2). Charts `alps`, `copper`, `anat` in `film/maps.mjs`.
- `script/fx_table.mjs` filled for all 11 clips; `node film/gen.mjs` runs for all 11 (N05–N11 print MISSING for their pictures).
- Pictures: 43 on the shot list (40 generated, 3 charts). Generated and looked at: **001–003, 005–031**. 027 came back with modern laced shoes and a metal buckle: it is not used,
  its place is taken by 002, the table with the finds (`SAME` in `tools/sheet.py`).
  Drive: `EP48_pictures_a.zip` (001–003, 005–011) `1ynhIRv7ApbIKHcSySGVMJje7RwA3Fyds`, `EP48_pictures_b.zip` (012–021) `1zFT_DXFVC8ay5Emwno7IW_6lwxbFZfKO`,
  `EP48_pictures_c.zip` (022–031) `1tLr3ZGlF7hy-ixjclqFIhppKTP6WClDe`.
- Mended on 20 Dec: the darkening under a plate of the last line now holds to the end of the clip (`film/fx.mjs`); N01 rendered again.
- Rendered and looked at in frames: **TITLE** (10 s), **N01** (56.6 s, second render), **N02** (97.7 s), **N03** (83.3 s), **N04** (81.5 s), **N05** (98.7 s), **N06** (80.3 s), **N07** (92.8 s), **N08** (83.7 s), **END** (12 s).
  Stills of every plate of N03–N08 were looked at before their renders.
  Drive: `EP48_clip_TITLE.mp4` `1bK4nHq-D_x-UaE1OE1bfAnLxjgQVSEIk`; `EP48_clip_N01_v2.mp4` `12YpxEfuRBDAYCBMO90PCv8MiLwG3veWk`
  (the first render `EP48_clip_N01.mp4` `17xgWd7R2Lhf1RwZtKzoXjrbgvB7HjigQ` is still in the folder: out of date, do not use);
  `EP48_clip_N02.mp4` `19da1zxJw1h-kJxvYg5HbhRODBhrwVZGz`; `EP48_clip_N03.mp4` `1466Wc3S9t0ieDFYvOa0fvm-NPJIBY96c`;
  `EP48_clip_N04.mp4` `1vXpsQEgGcvvmMGJa_7dmFOgH9xZGl9PF`; `EP48_clip_END.mp4` `1hthm3unP7AgxHhwA2I1hhjjvQikx-yHw`;
  `EP48_clip_N05.mp4` `1LTNAFmY16NS8tVJL9q4VLG6IP-pWbiyp`; `EP48_clip_N06.mp4` `1NLnhhIihFsN1qADScvOy7RoUJXATf97Z`;
  `EP48_clip_N07.mp4` `1avDr_fm9dU6bEqib9YhWEVP7lXTQxmTE`; `EP48_clip_N08.mp4` `1mlkLTYrKScOe5FP8_jgt_aJsNTRNm1-_`.

## Done on 21 Dec (turn 5)
- Pictures **032, 033, 036–043** generated and looked at; all used. Drive: `EP48_pictures_d.zip` `1WJCTwuO1a64YpBSjozIUJYbwa5tkAscj` (as generated).
  **043** (the way down at dusk) came back with the lights of a present-day town in the valley: painted out by program in `tools/sheet.py`
  (`LIGHTS`: warm points inside a box; `LIGHTS_PT`: four named cold lamps, discs of 7 px; 743 px in all). Three earlier tries by a
  "brighter than the ground around" rule left a dark rectangle or smears: do not go back to them.
- Checks before the last renders: `caplines.mjs` 0 of 319 captions on more than two lines; `lint_empty.mjs` no screen without a plate over 2 s;
  `statwidth.mjs` 159 texts, 0 too wide; `platecheck.mjs` lists 86 plate words that the voice does not say (a list, not a fault).
- Rendered and looked at in frames (18 each): **N09** (91.6 s), **N10** (84.1 s), **N11** (77.2 s; rendered after the 043 mend, no lights in its last frames).
  Drive: `EP48_clip_N09.mp4` `13JBLIUBdQ99NSPPj-41y-IzkBp01ew1-`; `EP48_clip_N10.mp4` `1hw7k3R2IHqcQpoiXQ55YrtsNs7yFwMMJ`; `EP48_clip_N11.mp4` `1C4skrgqQ11djmB1iRBzQ8fio_8ccPE6n`.
- **The film:** `tools/join.sh full` → `out/final/EP48_Otzi_FULL_1080p.mp4`, 520,041,986 bytes, 949.6 s (15 min 50 s),
  md5 `60f72bc5624b0c8383fc0e4fa7740245`; -14.7 LUFS, peak -3.2 dBFS (gain 2.5 dB, `tools/gain.txt`); decoded from start to end without an error;
  21 frames of the joined film looked at. **Drive: file id `1nJAZ0GVEE2JO6p7aQUmiQGghp0L3h_EY`**, size and md5 equal the local file.
  Sent by the relay (`../nk-ep45-silkroad/tools/relay/README.md`): 6 pieces of 97,517,568 bytes in two pushes, edge function `ep48-relay`.
  The first call, with blocks of 64 MB, sent the first piece and then failed (`WORKER_RESOURCE_LIMIT`); the second, with blocks of 16 MB,
  took up at byte 97,517,568 and finished in 10.5 s. One base (the sha of the second push) served all six pieces. Afterwards: the branch was reset to the commit before the pieces and pushed with force, the edge function was deleted.
- `PUBLISH.md` written (file, upload settings, description with chapters and sources, doubts, checked / not checked).
- N02 has no darkening plate at all, so the 20 Dec mend of `film/fx.mjs` does not concern it; N02 did not need a second render.

## Not done
- Nothing on the list. Nobody has listened to the narration or watched the film through: see `PUBLISH.md`, sections 4 and 5.
- Open offer: picture 027 (his gear laid out) can be generated again and N07, N08 rendered again; the table of finds (002) stands in for it now.

## After a reset of the workspace
`git fetch` + fast-forward, `bash tools/setup.sh`, download the Drive zips of this folder (`download_file` → `google_drive/`),
unzip narration zips into `narration/`, picture zips into `images/raw/`, then `cp images/raw/*.jpg out/raw/`, `node tools/mapgen.mjs`,
`$PY tools/sheet.py 1 43`, `node script/build.mjs`, `python3 script/align_fix.py` (after `align.py` only), `node film/gen.mjs <clips>`.
Or, after the downloads: `bash tools/restore.sh` (it does all of this and never runs `align.py`). Do not use the old `EP48_clip_N01.mp4`.

## Doubts (the full list is in `PUBLISH.md`)
- Nobody has listened to the narration; texts were sent from `narration/text/Nxx.txt` and not compared word for word afterwards.
- Facts come from search extracts only; the [M] items of `FACT_SHEET.md` are unconfirmed general knowledge.
- The aligner flagged N01 lines 1–2; mended by hand from the pause list. Other clips: not flagged, not listened to.
