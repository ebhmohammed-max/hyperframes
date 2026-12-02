# EP25 மங்கோலியர்கள்: இந்தியாவை ஏன் வெல்லலை? — status

Topic given by the user on 2 Dec 2026 in their own words ("Why did the Mongols fail to conquer India? Genghis Khan, Alauddin Khalji, Lahore"),
length about 20–30 minutes. Code pattern: the EP24 long-film code (widescreen bars, chapter cards, one script file per chapter, maps drawn in
code). The project was made by copying the tracked files of `projects/nk-ep24-kumarikandam`. Read `OUTLINE.md` first.

## Where it stands (2 Dec 2026, after the third working turn)

| Step | State |
| --- | --- |
| Research | 29 web searches and two articles read in full. `FACT_SHEET.md`: every claim with a source and a status, second to fourth "pass" tables, a "Maps" section, and "To check before publishing". No chronicle and no scholarly book was read directly |
| Script | **Final and frozen: 22 clips (N01–N22), 145 lines, 21,999 characters.** `SCRIPT_TA.md` is the readable copy. Only the `fx` fields (graphics, maps) may still change |
| Narration (voice-02) | **All 22 clips and `END.mp3` done and aligned: 23 min 43 s** (145 lines; two flagged, both single short lines: N06 line 6 "லாகூர்", N19 line 3 "மாலிக் கஃபூர்"). N11 is the second take ("past seventy"). Nobody has listened to the clips |
| Shot list | **Complete: 111 pictures for the whole film** (`shots/shots.txt`; 001–050 for N01–N08, 051–111 for N09–N22). `shots/expand.py` holds the looks (G, M, D, L, P, X, O) and fifteen invented cast figures. 24 script lines show an earlier picture again (`reuse:`); 15 are carried by maps. Every clip builds with `node film/gen.mjs <clip>` and reports which pictures are still missing |
| Pictures | **20 of 111 made (001–020, batches B01 and B02, on Drive).** To make again (`shots/redo.txt`): **003** (the rider who leaps is dressed as a Mongol) and **020** (European heraldry in the painted plate; the painted look now forbids it). Next: 021–030. At ten a turn the pictures need nine or ten more turns |
| Maps | **Fifteen map kinds written and checked as stills** (`film/maps/maps.mjs`, data in `film/maps/geo.json` built by `build_geo.mjs` from Natural Earth): `falls`, `khwarezm`, `chase`, `multan`, `frontier`, `forts`, `four`, `four2`, `march`, `empty`, `foothills`, `raids`, `south`, `timur`, `babur`. Each is attached to its script line (`map:` in `script/chNN.mjs`); every sentence index a map uses exists in the recorded line. `falls` was seen in the rendered N02. `babur` was moved down after the last sheet and `frontier`, `forts`, `foothills`, `south`, `khwarezm` were last seen before small label fixes: look at each in its clip's stills. Stills: `node tools/mapstill.mjs <sheet.jpg> kind@0.97 …; $PY tools/mapsheet.py` |
| Film code | Hook sound cues, chapter card backgrounds (chapters 1 and 2 only), title (`film/title.mjs`: pictures 001, 006, 009) and end card (`film/end.mjs`, timed to this `END.mp3`) belong to this film. `flashTop` (new fx field) lowers a flashed word that would land on a face (N01 line 5). Chapter card backgrounds for chapters 3–7 (`CARD_BG` in `film/gen.mjs`) wait for their pictures. `tools/gain.txt` is still EP24's 3.0 dB; N01 and N02 measure −17.3 and −17.8 LUFS, so expect about +3.5 dB: measure all clips before the join |
| Render, join, Drive film | **N02 (46.6 s, 35 MB) and TITLE (12 s, 13 MB) rendered, frames looked at, both on Drive in `clips_work`.** N01 was rendered too (42.2 s, 277 s of work) and looks right, but it contains picture 003, which is to be made again, so it was **not** uploaded: render N01 again after the redo. A clip with a map renders slower (N02: 435 s). Joined film: not started |

Narration lengths (s): N01 41.2, N02 45.7, N03 59.8, N04 54.4, N05 77.6, N06 52.3, N07 63.6, N08 55.0, N09 60.0, N10 76.1, N11 76.6,
N12 68.8, N13 66.5, N14 74.1, N15 57.2, N16 55.0, N17 90.9, N18 63.9, N19 70.1, N20 64.7, N21 76.0, N22 74.7, END 12.5.

Open points: N17 is 91 s long, so its rendered clip may pass 100 MB and need splitting for `clips_work`. The hook picture 012
("a commander charging", N02) was made before the cast figure `{ZK}` existed; when 076–078 are made, see that Zafar Khan looks like the same man.

## Next turn, in order

1. If the workspace was wiped: restore (below). Narration: three zips; unzip in the order N01-N08, N09-N16, N17-N22 (the last one carries the second take of N11 and must overwrite). Clips already rendered come back from `clips_work` to `out/renders/<id>.mp4`.
2. Pictures 021–030 (`$PY tools/next.py 10` prints the prompts; save to `out/raw/NNN.jpg`; `bash tools/restore.sh`; `$PY tools/batch.py 3 21 30`; upload the zip to `images`).
3. Render what is complete: after 021, N03 (`node film/gen.mjs N03; bash tools/render.sh N03`, through a background process); look at frames (`$PY tools/frames.py out/renders/N03.mp4 <sheet.jpg> t1 t2 …`); upload to `clips_work` as `EP25_<id>.mp4`.
4. Redo batch for 003 and 020 once the main pictures are done (`EP25_R01_images_…`); N01 must then be rendered again (003 is in N01).

## Script conventions of this episode

- Lines are written with `L(say, tag, digits, fx)` from `script/d.mjs`. `digits` maps number words to digits for the caption and fails loudly
  if a key is not in the spoken text. `node script/build.mjs` writes `narration/text/Nxx.txt`, `script/lines.json`, `script/clips.json`, `SCRIPT_TA.md`.
- Tags: **F** பதிவான உண்மை · **K** பழைய நூல் சொல்வது · **E** இன்றைய ஆய்வாளர் பார்வை · **S** பிற்கால கதை · **O** கருத்து.
  Every army size from a chronicle is tagged K and is followed by a line saying how far to trust it.
- Three things are set up early and paid off later: the fight over the succession when a khan dies (N08 → N10 → N19), the feigned retreat
  (N10 → N14), and the Mongol settlers in Delhi (N11 → N20).
- Violence: the fall of Lahore, the captives after Amroha and the 1311 killing are told in one or two sentences each and will not be pictured.

## Drive

| What | Id |
| --- | --- |
| Series folder | `1WqhshH9XcvNUna4lzyS692eidgWQfeS1` |
| `EP25_Mongols_India` (episode folder) | `1qJ3AcX1Nptf7m2YFU2mvNSnjd7KF8jBX` |
| `images` | `1_eq0F_qJTnb1bYFkWVbVXKkhQTFblt9H` |
| `clips_work` | `1PRwIpWbn-qwq9R8P0wvSuIshoekA7xlA` |
| `EP25_narration_N01-N08.zip` (3,598,883 bytes, md5 `f1b0333eda3aa512a534bd748398dbf1`) | `1jIv15WEjA-XsKmRSDXXr8JZu2iDCgtaI` |
| `EP25_narration_N09-N16.zip` (4,262,812 bytes, md5 `8087f0601cdf709b675d8f612a390976`) | `1Lf-9xO9VefNbR9gONElVpzVtoMOybyfL` |
| `EP25_narration_N17-N22_END_N11v2.zip` (4,238,779 bytes, md5 `365d5e763a47298f2555017be55cd1c6`; N17–N22, END and the second take of N11) | `1B5cj31kf2ss5ag05QiKiMArKWBJ-hlx4` |
| `images/EP25_B01_images_001-010.zip` (2,195,243 bytes) | `12aBdVGxwVSBo9PghEumLR3XtZIiBo3jb` |
| `images/EP25_B02_images_011-020.zip` (2,544,277 bytes) | `1EI7-dLxXq-OyPj62XPIaNgTajXei88Ff` |
| `clips_work/EP25_N02.mp4` (35,331,331 bytes, md5 `282ba200754084a72a1fc45b5e51983c`) | `1jpIMwz1EnG2Omne3mKI4I5tsoioI5G6g` |
| `clips_work/EP25_TITLE.mp4` (12,649,356 bytes, md5 `582746b81788fbe5f3bd5591d0640ded`) | `1-c4YA3IExTZU7xTm2nZWsotKz-LhK0eZ` |

## Restore after a wipe

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD`
2. As a background process: `bash projects/nk-ep23-hitler/tools/setup.sh > /tmp/setup.log 2>&1; echo SETUP-END $? >> /tmp/setup.log`
   (2–3 minutes; expect `SETUP-END 0`; then `. /tmp/hfenv.sh` in every shell).
3. Download the narration zip(s) above from Drive (they land in `<repo>/google_drive/`), unzip into `narration/`.
   `narration/align.json` is tracked, so `gen.mjs` needs the audio only for rendering.
4. Pictures, once there are any: download the batch zips from `images`, then `bash tools/restore.sh`.
