# EP52 status (the Antikythera mechanism)

**State: FINISHED, but NOT on Drive: the Drive account is full.** The film file is only on the work machine (`out/final/`, not in
git); after a reset it has to be rebuilt (below). Nobody has watched it through or listened to it (`PUBLISH.md`, sections 4 and 5).

- Film: `EP52_Antikythera_FULL_1080p.mp4`, 246,438,519 bytes, md5 `9da236e59f31cbeedb462754a401171c`, 10 min 13 s (613.4 s),
  -14.9 LUFS, peak -3.1 dBFS. Order: N01, TITLE, N02 … N08, END. `python3 tools/chapters.py` gives the chapter times.
- Title: `திறக்க முடியாத இயந்திரம்` · `ஆன்டிகிதேரா: நாலு பார்வை`. Form, look, clip table: `OUTLINE.md`. Claims and sources: `FACT_SHEET.md`.
- Voice: `voice-02`, N01–N08 and END recorded once, 554.3 s; alignment `narration/align.json`, 48 lines, 0 flagged.
- Pictures: `shots/shots.txt`, 37 rows: 001–020 generated (014 is a cut window), 021–037 the diagrams (`film/maps.mjs`).
- **To do when Drive has room:** rebuild if needed, upload the film (over 100 MB: the relay, `../nk-ep45-silkroad/tools/relay/README.md`),
  `EP52_pictures_b.zip`, the clips N05–N08; then set the Drive id in `PUBLISH.md` and in row 52 of `../SERIES_LOG.md`.

Drive folder `EP52_Antikythera`: `1Z4NzUA5IEvwO5SLOTEb1jr6hrC8Om7y3`
- `EP52_narration_a.zip` `16I05Xer5ZKnw_LB92815cvS9Aajwndt9` (N01–N08, END)
- `EP52_pictures_a.zip` `1cA0iC1HeuWWoMO3EjpdfdYDWfn84qSLC` (001–010, as generated); **011–020 are in git: `shots/EP52_pictures_b.zip`**
- `EP52_PREVIEW_first_2min35.mp4` `1nCa5m5Modr331Y6vQswdQVDCt8tzcFUK`: N01, TITLE, N02 joined (154.6 s, -14.8 LUFS): a look at the new style, not the film
- clips: the table

## Clips

| Clip | Part | Length | State | Drive |
| --- | --- | --- | --- | --- |
| N01 | opening | 71.2 s | rendered, frames looked at | `EP52_clip_N01.mp4` `15D5C4y_ONHzMkxbEfmbU5CMBqbyLrQby` |
| TITLE | | 10 s | rendered, frames looked at | `EP52_clip_TITLE.mp4` `1GQIrKiQClBvtPH-wdUtJHqCOQXAFkQKb` |
| N02 | 1 கண் | 73.4 s | rendered, frames looked at | `EP52_clip_N02.mp4` `1iEkzBfhhTTz4WJLFx7A0nO7uw1pvB46Z` |
| N03 | 2 கதிர் | 83.5 s | rendered, frames looked at | `EP52_clip_N03.mp4` `1wz-hGVjRfH7XFaAKMzgk35mY9GafQ_HK` |
| N04 | 3 அடுக்கு | 85.1 s | rendered, frames looked at | `EP52_clip_N04.mp4` `13_3OKoK-1O1zpHA3TAtQYsc22cvN2pCU` |
| N05 | 3 அடுக்கு | 72.0 s | rendered, frames looked at | not uploaded (Drive full) |
| N06 | 4 மாதிரி | 78.4 s | rendered, frames looked at | not uploaded (Drive full) |
| N07 | 5 இடைவெளி | 89.7 s | rendered twice (the second is in the film), frames looked at | not uploaded (Drive full) |
| N08 | 5 இடைவெளி | 36.1 s | rendered, frames looked at | not uploaded (Drive full) |
| END | | 14 s | rendered, frames looked at | `EP52_clip_END.mp4` `1LCa73tmk_50Newd_GooQiaCSf-jGoQA-` |

## After a workspace reset

1. `git fetch -q origin arena/d486087a-hyperframes && git merge -q --ff-only FETCH_HEAD`
2. `bash tools/setup.sh` by `start_process` (if pip times out: the retry loop noted in `projects/SERIES_LOG.md`), then `. /tmp/hfenv.sh`.
3. Download the zips and clips of the Drive folder (they land in `<repo>/google_drive/`), then `bash tools/restore.sh`.
4. `bash tools/render.sh N05 N06 N07 N08` by `start_process` (about 17 minutes; N01–N04, TITLE and END come back from Drive), then
   `bash tools/join.sh full`. The result has the same length; its md5 will differ from the one above.
5. `node tools/serve.mjs` by `start_process`: a page to watch and download the film from the work machine.

## Checks on the rendered clips

- `caplines`: one caption (N06, "இவ்வளவு பெரிய எண்ணை…") is counted as three lines; in the film it stands on two (seen in a frame). `platecheck`: 7 words flagged, all of them a spoken word in another case ending
  (எழுத்து / எழுத்தை, நாடு / நாட்டுல, அருங்காட்சியகம் / அருங்காட்சியகத்துல, பங்கு / பங்கை, பொறிச்சது / பொறிச்ச, வருஷம் / வருஷத்துல) or a name said in the line (கரகலோஸ்).
- `statwidth`, `lint_empty`: do not apply (no `stat` plate in this film; `lint_empty` knows the older plate kinds only).
- Loudness of a clip -16.4 to -17.2 LUFS; the join adds +2.5 dB (`tools/gain.txt`): the preview measures -14.8 LUFS.
- Nobody has listened to the voice or watched a clip through: frames only.
