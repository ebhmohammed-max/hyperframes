# EP50 · செங்கிஸ் கான்: இந்தியாவுக்குப் பயந்தாரா? · status

Last update: 24 Dec 2026 (turn 2 of this film): **the film is finished and on Drive.** Branch `arena/d486087a-hyperframes`.
Drive folder `EP50_GenghisIndia`, id `1ioQ3qYYtuTnEvGsTWsuJaNWBuXwn2GJX`.

## Done
- Topic from the user: "Genghis Khan : Why was the world's most cruel king afraid of India ?"; 8–12 minutes. The title asks "was he afraid?"
  (FACT_SHEET.md says why).
- Script frozen and recorded: 7 clips (N01–N07), 51 lines, 910 words, voice 477.5 s; END 7.1 s. Form: a balance of six weights. Opening EV,
  closing FACT. Line timings `narration/align.json` (51 lines, none flagged), `narration/end.json`.
  Drive: `EP50_narration_a.zip` `1IAdcW3okPavwh5BpBsrP9ix9srPMWZ3y` (N01–N07, END).
- New look, "the weighing room": `film/look.mjs` (`balance()`), the part cards, `film/title.mjs`, `film/end.mjs`; five charts (`film/maps.mjs`).
- Pictures: 20 generated (001–005, 007–014, 016, 018, 019, 021, 023–025) and 5 charts (006, 015, 017, 020, 022; `node tools/mapgen.mjs`).
  Drive: `EP50_pictures_a.zip` `1EtSO3IaliAt_MhHKltw0WkyxabOvGhHQ`, `EP50_pictures_b.zip` `1ylrooOEZIPtgYJRuEcJ877JoG2TkTqLp`.
  Windows cut by `tools/sheet.py` (`CROP`): 002 (a strip of forest), 013 (came back wider than 16:9).
- `FACT_SHEET.md`, `OUTLINE.md`, `PUBLISH.md`; row 50 of `projects/SERIES_LOG.md`.
- **The film:** `EP50_GenghisIndia_FULL_1080p.mp4`, 246,821,384 bytes, 8 min 58 s, -14.8 LUFS, md5 `1c9c506c197d3950b86382a7d8a243f5`;
  Drive id `1YJK9Obtxz5lIx5aBvipZ4g5P4mdQk_6w` (sent by the relay; size and md5 on Drive equal the local file).

## Clips (all in the film)
| Clip | Length | Drive |
| --- | --- | --- |
| N01 | 71.4 s | `EP50_clip_N01.mp4` `1A52FIyAy89Y6cZ5gn0A-izRiYF9uuCie` |
| TITLE | 10.0 s | `EP50_clip_TITLE.mp4` `1aU_8GufDOMAWAQKC64XdfDm7uMqacp40` |
| N02 | 82.1 s | `EP50_clip_N02_v2.mp4` `1egyOYLXvwqZ2XwDx1u7ubkjAH8xrlbkb` (the first render `EP50_clip_N02.mp4` is superseded) |
| N03 | 76.4 s | `EP50_clip_N03_v2.mp4` `1E2lmCjHjuoj3owAaQ9v29jfWW-Fl8sZb` (the first render `EP50_clip_N03.mp4` is superseded) |
| N04 | 69.0 s | `EP50_clip_N04_v2.mp4` `1L6xpQ6QU36A4l4XyqHWyCbhHi9u3K-0w` (there is no first render on Drive) |
| N05 | 71.9 s | `EP50_clip_N05.mp4` `1wt3tMnZllyQ7T75xVjbTH_YTgjohTZiw` |
| N06 | 72.0 s | `EP50_clip_N06.mp4` `1hqIJpwLQ0qixSTDZABxccaY6ZKMsKzEM` |
| N07 | 74.3 s | `EP50_clip_N07.mp4` `1qgmlbEiwPcaT6yYd532S4oyvULQORmCN` |
| END | 11.0 s | `EP50_clip_END.mp4` `10XlFLNur99Y-m6LYIih9mG5uIOXDXTy6` |

`EP50_preview_N01_TITLE_N02.mp4` (`17gnI6rJPC-qS9JPLkP_aZWYm1UQGkNCF`) is the look of turn 1 with the first render of N02; it is superseded by the film.
The second renders of N02, N03, N04: the verdict plate ("எடை இல்ல", "எடை இருக்கு") now comes with the verdict sentence only, so the picture
stays clear while the reasoning sentence is spoken (as in N05 and N06).

## Known flaws and doubts (the full list is PUBLISH.md, sections 4 and 5)
- The narration was recorded before the fact sheet was written and before all of the reading was done. No line had to change.
- N03 line 5 (Ögedei and Sistan, about 3:46) names no source and follows a line on Juvaini; its source is Rashid al-Din.
- N02 line 1 leaves out that, by the same account, Iltutmish had Jalal al-Din's envoy killed.
- Pictures 002 (the leap) and 005 (the balance with a glass-chimney lamp) are weak; 025 (Lahore) has a gate in a later style.
- Nobody watched the film through; nobody listened to the narration.

## Starting again after a reset
1. `git fetch origin arena/d486087a-hyperframes && git merge --ff-only FETCH_HEAD` if the checkout stands at the base commit (it did on 24 Dec).
2. `bash tools/setup.sh` by `start_process` (about 2 min), then `. /tmp/hfenv.sh`.
3. Drive connector `download_file` for every `EP50_narration_*.zip`, `EP50_pictures_*.zip` and `EP50_clip_*.mp4` of the folder (they land in
   `<repo>/google_drive/`), then `bash tools/restore.sh` (a `_v2` clip takes the place of the first).
4. A Drive folder is made with the connector tool `create_file` (there is no `create_folder`): `name`, `mime_type:
   "application/vnd.google-apps.folder"`, `fields: "id,name"`, `supports_all_drives: true`, and every other field of its schema passed as `null`.
5. `generate_image` gives ten pictures a turn.
