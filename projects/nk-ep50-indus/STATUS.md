# EP50 · செங்கிஸ் கான்: இந்தியாவுக்குப் பயந்தாரா? · status

Last update: 23 Dec 2026 (turn 1 of this film): **not finished.** Branch `arena/d486087a-hyperframes`.
Drive folder `EP50_GenghisIndia`, id `1ioQ3qYYtuTnEvGsTWsuJaNWBuXwn2GJX`.

## Done
- Topic from the user: "Genghis Khan : Why was the world's most cruel king afraid of India ?"; 8–12 minutes. The title asks "was he afraid?"
  (FACT_SHEET.md says why).
- Script frozen and recorded: 7 clips (N01–N07), 51 lines, 910 words, voice 477.5 s; END 7.1 s. Form: a balance of six weights. Opening EV,
  closing FACT. Line timings `narration/align.json` (51 lines, none flagged), `narration/end.json`.
  Drive: `EP50_narration_a.zip` `1IAdcW3okPavwh5BpBsrP9ix9srPMWZ3y` (N01–N07, END).
- New look, "the weighing room": `film/look.mjs` (`balance()`), the part cards, `film/title.mjs`, `film/end.mjs`; five charts (`film/maps.mjs`).
- `script/fx_table.mjs` written for all seven clips (`FX_STRICT=1 node script/build.mjs` passes).
- Pictures 001–005, 007–011 generated (N01, N02): Drive `EP50_pictures_a.zip` `1EtSO3IaliAt_MhHKltw0WkyxabOvGhHQ`. Charts 006, 015, 017, 020, 022
  are drawn by `node tools/mapgen.mjs`.
- `FACT_SHEET.md`, `OUTLINE.md`; row 50 of `projects/SERIES_LOG.md`.
- Rendered: see "Clips" below.

## Not done
1. Pictures 012, 013, 014, 016, 018, 019, 021, 023, 024, 025 (the limit of ten pictures a turn was reached). The prompts are in
   `shots/prompts.json`. Then `zip` them as `EP50_pictures_b.zip` and upload.
2. `$PY tools/sheet.py 1 25`; `$PY tools/stills.py N03 N04 N05 N06 N07` and read the sheets (none of these five clips has been seen).
3. Render N03–N07 (`bash tools/render.sh N03 …`, one at a time), read frames, upload each clip.
4. `bash tools/join.sh full`; loudness; the checks (`caplines`, `statwidth`, `platecheck`, `lint_empty`); the film to Drive by the relay
   (over 100 MB: `projects/nk-ep45-silkroad/tools/relay/README.md`).
5. `PUBLISH.md` (title, description with the sources and the AI label, chapters from `tools/chapters.py`).

## Clips
| Clip | State | Drive |
| --- | --- | --- |
| TITLE | rendered (second render), 10.0 s, frames read | `EP50_clip_TITLE.mp4` `1aU_8GufDOMAWAQKC64XdfDm7uMqacp40` |
| N01 | rendered (second render), 71.4 s, frames read | `EP50_clip_N01.mp4` `1A52FIyAy89Y6cZ5gn0A-izRiYF9uuCie` |
| N02 | rendered, 82.1 s, frames read | `EP50_clip_N02.mp4` `1G4svtturbyp0Rp1j_qLeeX1hgjQbuMiB` |
| N03–N07 | not rendered: pictures missing; plates written, seen in no still | |
| END | rendered, 11.0 s, frame read | `EP50_clip_END.mp4` `10XlFLNur99Y-m6LYIih9mG5uIOXDXTy6` |

Preview (opening, title, weight 1; 2 min 43 s; -14.8 LUFS): `EP50_preview_N01_TITLE_N02.mp4` `17gnI6rJPC-qS9JPLkP_aZWYm1UQGkNCF`.
"Frames read" means a handful of frames of each clip were looked at. Nobody watched a clip through and nobody listened to the narration.

## Known flaws and doubts
- **The order of work:** the narration was recorded before the fact sheet was written and before all of the reading was done (FACT_SHEET.md, top).
  No line had to change, but that was luck, not method.
- N03 line 5 (Ögedei and Sistan) names no source and follows a line on Juvaini; its source is Rashid al-Din. A new recording of N03 would mend it.
- N02 line 1 leaves out that, by the same account, Iltutmish had Jalal al-Din's envoy killed.
- Picture 002 (the leap): the horse hangs above the water in an odd way and a strip of northern forest is cut off by a window (`tools/sheet.py`, CROP).
  Picture 005 (the balance) has an oil lamp with a glass chimney, which is not of the thirteenth century; the picture stands for the film's own balance,
  not for a scene of 1221. Picture 007 (Delhi) is an imagined view. Both 002 and 005 could be generated again.
- N02 at about 14 s: the chart and the picture of Delhi lie over each other for the length of the cross-fade.
- `node tools/platecheck.mjs` lists 40 plate words that the voice does not say in that form: headings and changed word endings; no figure among them.
- The loudness was measured on the preview only.

## Starting again after a reset
1. `bash tools/setup.sh` by `start_process` (about 2 min), then `. /tmp/hfenv.sh`.
2. Drive connector `download_file` for every `EP50_narration_*.zip`, `EP50_pictures_*.zip` and `EP50_clip_*.mp4` of the folder (they land in
   `<repo>/google_drive/`), then `bash tools/restore.sh`.
3. A Drive folder is made with the connector tool `create_file` (there is no `create_folder`): `name`, `mime_type:
   "application/vnd.google-apps.folder"`, `fields: "id,name"`, `supports_all_drives: true`, and every other field of its schema passed as `null`.
4. `generate_image` gives ten pictures a turn.
