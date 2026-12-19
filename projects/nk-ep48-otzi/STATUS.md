# EP48 · பனி மனிதன் ஓட்ஸி · status

Last update: 19 Dec 2026 (turn 2 of this film). Branch `arena/d486087a-hyperframes`. Drive folder `EP48_Otzi`, id `1Sa2gSHx0lx22EpjnvAPdfmjB1xYVHpQd`.

## Done
- Script frozen: 11 clips (N01–N11), 106 lines, 1,637 words. Form: the clock run backwards. Opening YOU, closing REF.
- Narration recorded (voice-02): **N01–N10**. Line timings in `narration/align.json` (`script/align.py`, then `script/align_fix.py`: one hand correction in N01).
  Drive: `EP48_narration_a.zip` (N01–N10), id `1ZSy6spOzLukt6-H6YXE9MRt48xtgG-yF`.
- New look, "the evidence table": `film/look.mjs` (palette, table, tags, the clock), part cards, running head, `film/title.mjs` (the dial).
  New drawings in `film/fx.mjs`: `route` (N05 line 7), `nail` (N08 line 2). Charts `alps`, `copper`, `anat` in `film/maps.mjs`.
- `script/fx_table.mjs` filled for all 11 clips.
- Shot list: 43 pictures (40 generated, 3 charts). Generated so far: 001–003, 005–011. Drive: `EP48_pictures_a.zip`, id `1ynhIRv7ApbIKHcSySGVMJje7RwA3Fyds`.
- Stills looked at: title, N01, N02 (all plates), N05 route, N08 nail and lists.

- Rendered and looked at in frames (12 and 18 frames): **TITLE** (10 s), **N01** (56.6 s), **N02** (97.7 s).
  Drive: `EP48_clip_TITLE.mp4` `1bK4nHq-D_x-UaE1OE1bfAnLxjgQVSEIk`, `EP48_clip_N01.mp4` `17xgWd7R2Lhf1RwZtKzoXjrbgvB7HjigQ`, `EP48_clip_N02.mp4` `19da1zxJw1h-kJxvYg5HbhRODBhrwVZGz`.
- Fault seen, not mended: in the last 0.4 s of N01 the plate leaves before the table covers the picture, so the picture brightens for a moment
  (the dim layer of the last line should hold to the end of the clip; `film/fx.mjs`). A mend means a new render of N01.

## Not done
- Narration **N11** and **END** (`narration/text/N11.txt`, `END.txt`), then `align.py`, `align_fix.py`, `tools/endjson.py`; second narration zip to Drive.
- Pictures 012–043 except the charts 004, 034, 035 (30 pictures, three turns of ten). Copy `images/raw` → `out/raw`, `tools/sheet.py`, look at each.
- `film/end.mjs` is still EP47's page design: redo on the table (the clock with all ten ticks written).
- Renders: N03–N11 and END wait for their pictures and the last two recordings.
- Stills of N03–N11 before their renders; `tools/platecheck.mjs`, `caplines.mjs`, `lint_empty.mjs`.
- `tools/join.sh` and `tools/restore.sh` still carry EP47 names; `PUBLISH.md`; `SHOTLIST.md` is written by `shots/expand.py`.

## After a reset of the workspace
`git fetch` + fast-forward, `bash tools/setup.sh`, download the Drive zips of this folder (`download_file` → `google_drive/`),
unzip narration zips into `narration/`, picture zips into `images/raw/`, then `cp images/raw/*.jpg out/raw/`, `node tools/mapgen.mjs`,
`$PY tools/sheet.py 1 43`, `node script/build.mjs`, `python3 script/align_fix.py` (after `align.py` only), `node film/gen.mjs <clips>`.

## Doubts so far
- Nobody has listened to the narration; texts were sent from `narration/text/Nxx.txt` and not compared word for word afterwards.
- Facts come from search extracts only; the [M] items of `FACT_SHEET.md` are unconfirmed general knowledge.
- The aligner flagged N01 lines 1–2; mended by hand from the pause list. Other clips: not flagged, not listened to.
