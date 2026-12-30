# EP52 status (the Antikythera mechanism)

**State on 30 Dec 2026: FINISHED and on Drive. Nobody has watched it through or listened to it** (`PUBLISH.md`, sections 4 and 5).

- Film: `EP52_Antikythera_FULL_1080p.mp4`, 252,028,387 bytes, md5 `29f277baaaa3e078c580a1ebf1550e6d` (the same on Drive), 10 min 13 s
  (613.4 s), -14.9 LUFS, peak -3.1 dBFS. Drive id `1sGEkpS0PExzXNHCw9CRsjUybGN-nWdrB`. Order: N01, TITLE, N02 … N08, END.
  `python3 tools/chapters.py` gives the chapter times.
- Sent by the relay (3 pieces, one push, one call with `ch: 16777216`, 11.4 s); function `ep52-relay` deleted; the branch was reset to
  the commit before the pieces and pushed with `-f`.
- The film was finished on 28 Dec, when the Drive account was full; it went up on 30 Dec, after picture 014 was made again.
- Title: `திறக்க முடியாத இயந்திரம்` · `ஆன்டிகிதேரா: நாலு பார்வை`. Form, look, clip table: `OUTLINE.md`. Claims and sources: `FACT_SHEET.md`.
- Voice: `voice-02`, N01–N08 and END recorded once, 554.3 s; alignment `narration/align.json`, 48 lines, 0 flagged.
- Pictures: `shots/shots.txt`, 37 rows: 001–020 generated (014 twice; the second is in the film), 021–037 the diagrams (`film/maps.mjs`).

Drive folder `EP52_Antikythera`: `1Z4NzUA5IEvwO5SLOTEb1jr6hrC8Om7y3`
- `EP52_narration_a.zip` `16I05Xer5ZKnw_LB92815cvS9Aajwndt9` (N01–N08, END)
- `EP52_pictures_a.zip` `1cA0iC1HeuWWoMO3EjpdfdYDWfn84qSLC` (001–010), `_b.zip` `1jA3hHMVYBx1A4ErAAHp3D29uTZu_oaRi` (011–020; its 014 is the first, not used),
  `_c.zip` `1t3ZVSA-ttjSTCY1U5TnXSCJO8xAGy1sH` (014 again: unzip after `_b`); all as generated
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
| N05 | 3 அடுக்கு | 72.0 s | rendered, frames looked at | `EP52_clip_N05.mp4` `1mLNaNEE5QMkDK7rQzss6I06SGoDc5aS4` |
| N06 | 4 மாதிரி | 78.4 s | rendered twice (the second, with the new 014, is in the film), frames looked at | `EP52_clip_N06.mp4` `1JvYCvt7xRhFncqQ8YODwi_jJoAkNOefr` |
| N07 | 5 இடைவெளி | 89.7 s | rendered twice (the second is in the film), frames looked at | `EP52_clip_N07.mp4` `10VCAn5dVw4anDD-1-w9aQwt1PGVHfX3-` |
| N08 | 5 இடைவெளி | 36.1 s | rendered, frames looked at | `EP52_clip_N08.mp4` `1w8WmRN-V4Vh1nS7AUgdWjuyWzS8Niuc7` |
| END | | 14 s | rendered, frames looked at | `EP52_clip_END.mp4` `1LCa73tmk_50Newd_GooQiaCSf-jGoQA-` |

## After a workspace reset

1. `git fetch -q origin arena/d486087a-hyperframes && git merge -q --ff-only FETCH_HEAD`
2. `bash tools/setup.sh` by `start_process` (if pip times out: the retry loop noted in `projects/SERIES_LOG.md`), then `. /tmp/hfenv.sh`.
3. Download the zips and clips of the Drive folder (they land in `<repo>/google_drive/`), then `bash tools/restore.sh`.
4. Every clip comes back from Drive (`restore.sh` puts them into `out/renders/`); `bash tools/join.sh full` joins them again
   (same length; the md5 of a new join differs from the one above). To change a clip: remove its mp4, `node film/gen.mjs <clip>`,
   `$PY tools/stills.py <clip>`, `bash tools/render.sh <clip>` by `start_process`; a second cut goes to Drive under a `_v2` name.
5. `node tools/serve.mjs` by `start_process`: a page to watch and download the film from the work machine (used while Drive was full).

## Checks on the rendered clips

- `caplines`: one caption (N06, "இவ்வளவு பெரிய எண்ணை…") is counted as three lines; in the film it stands on two (seen in a frame). `platecheck`: 7 words flagged, all of them a spoken word in another case ending
  (எழுத்து / எழுத்தை, நாடு / நாட்டுல, அருங்காட்சியகம் / அருங்காட்சியகத்துல, பங்கு / பங்கை, பொறிச்சது / பொறிச்ச, வருஷம் / வருஷத்துல) or a name said in the line (கரகலோஸ்).
- `statwidth`, `lint_empty`: do not apply (no `stat` plate in this film; `lint_empty` knows the older plate kinds only).
- Loudness of a clip -16.4 to -17.2 LUFS; the join adds +2.5 dB (`tools/gain.txt`): the preview measures -14.8 LUFS.
- Nobody has listened to the voice or watched a clip through: frames only.
