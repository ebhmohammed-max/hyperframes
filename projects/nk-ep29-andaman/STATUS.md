# EP29 status

**State: finished and delivered (5 Dec 2026).** The film is joined and on Drive; `PUBLISH.md` is the sheet to upload from. Nobody has watched it from start to finish or listened to the narration: each clip was checked on sampled frames.

| Piece | State |
| --- | --- |
| Script (15 clips, 122 lines) | written and frozen (all recorded); `SCRIPT_TA.md` |
| Narration | N01–N15 and END recorded; `narration/align.json` (122 lines, 0 flagged); `narration/end.json` (sentence times of the end line, from the pauses) |
| Pictures | 001–060 made and on Drive (batches B01–B06) |
| Graphics | `script/fx_table.mjs` filled: 30 plates (7 charts, 4 claim boards, 7 quotations, 5 lists, 4 bar plates, 1 calendar, 2 jail plans) and 43 number cards. Planned length 20 min 46 s (`python3 tools/chapters.py`) |
| Film code | `film/reg.mjs` (plates), `fx.mjs`, `gen.mjs`, `title.mjs`, `end.mjs` rewritten for EP29. `node film/gen.mjs Nxx` works for all 15 clips; all pictures present |
| Renders | All 17 clips rendered, checked on sampled frames and on Drive (`clips_work`; N08 = `N08_v2.mp4`). Clips at -16.4 to -16.5 LUFS (N01 -17.8), peaks about -1.5 dBFS |
| Film | `EP29_Andaman_1947_FULL_1080p.mp4`, 763,924,040 bytes, 1,247.3 s, md5 `e39183bacc1047d752e7fe9efd0fb4c7`; gain +3.0 dB and limiter → -14.1 LUFS, peak -2.1 dBFS; decodes without error; Drive size and md5 match |

## Drive

Folder `EP29_Andaman_1947`: `1sBnBvSc13DQAqTzFDiVPGAChX672uL7u` (in the series folder).

| File | Id |
| --- | --- |
| `clips_work` (folder) | `1b8JrfcRcQ65sxbkUVjxuLF3S7L99Pdv1` |
| `EP29_narration_A.zip` (N01, N02, N04–N10) | `1VsN6G_9u-BV04AmVCkTISWIMaDCn-NoZ` |
| `EP29_narration_B.zip` (N03, N11–N15, END) | `1k9l-8dFMNebqNeEb2_02L_tsJC7X71e6` |
| `EP29_B01_images_001-010.zip` | `1TP72KzfAXvhzDMj4q3OB4ksGtC0x1cmD` |
| `EP29_B02_images_011-020.zip` | `1-TH7_nHh3TDoQ5Ch1ZCHDCbrz6KdM4tn` |
| `EP29_B03_images_021-030.zip` | `12pWYHPief6UajGTzZo86x4wY4V3PFzjA` |
| `EP29_B04_images_031-040.zip` | `1iWybnsq5u1-G5mSfOeVw5wk_yzQpYh0x` |
| `EP29_B05_images_041-050.zip` | `1gD5gaFY19FPCnRczeuH70m17PaF-qpG3` |
| `EP29_B06_images_051-060.zip` | `1ODer0XYn6rzMTUCYXPywBR7fYMc2boVc` |
| `clips_work/TITLE.mp4` (9 s) | `1lxbXdgsu0a6SQpyo_kK1PeUC_TvA5Vy1` |
| `clips_work/END.mp4` (11 s) | `1PPW71j0J54V5ai2PYikx8YBFpvR1KlDQ` |
| `clips_work/N01.mp4` (63.8 s) | `1oX_NlLda9OVSVIjFCFw327Ys88T1WTlo` |
| `clips_work/N02.mp4` (89.3 s) | `1H8XvLvzfelQZMu6yrVTDgtriSKxaDudY` |
| `clips_work/N03.mp4` (84.3 s) | `1YWMSd6hY7DPRnv53QYFb3Fwbh3pSdq-9` |
| `clips_work/N04.mp4` (89.5 s) | `1kjz6_uioZUYvNIzN9Dk29FWQvXYWQEn-` |
| `clips_work/N05.mp4` (83.4 s) | `1QTFm989-pdGv8R4hXBXmZ3DSIGloA9ZX` |
| `clips_work/N06.mp4` (87.4 s) | `12z7rq--0Yv6Gyk2uGcSUCQjAHVHK1RMO` |
| `clips_work/N07.mp4` (91.2 s) | `1eOSWFKKZixv61nSPpQYdWTASl5enFT6g` |
| `clips_work/N08.mp4` (93.9 s) **first render, superseded** (one caption ran to three lines over the map plate) | `1Zg_Be4MRaYNV4lZNUOAIdcZ4S-8dH-Ll` |
| `clips_work/N08_v2.mp4` (93.9 s) **current N08**; save as `out/renders/N08.mp4` | `1uDODM6JblAoHZYUW6XjLcShsK9D8hGeO` |
| `clips_work/N09.mp4` (64.7 s) | `1ZjUv8TGLtsD8rveGVJWaN9LzSvJO8Ljw` |
| `clips_work/N10.mp4` (90.4 s) | `1tDbq73VL0sb1rlewRP87AZ9q7Ftxy_8o` |
| `clips_work/N11.mp4` (82.0 s) | `1vdg_AMzaCQ7beWdds8iGTmUzo2Iyyc53` |
| `clips_work/N12.mp4` (79.4 s) | `1FQL6ynmkahR0McNSfveV0PJbi5xzYMuI` |
| `clips_work/N13.mp4` (94.5 s) | `1VrGF5grtFvKJQ69IaK5VO3rLJksAW73I` |
| `clips_work/N14.mp4` (88.9 s) | `1T-MEIDQUvXV5MrLDlIwqsTKIXc5UI4NX` |
| `clips_work/N15.mp4` (44.5 s) | `1P4fadJd6IQW88ePjL4z2L8fBCGVapDub` |
| **`EP29_Andaman_1947_FULL_1080p.mp4` (the film)** | `1KrzcDR1dhLjE3QvbxEB8QislYj-NMbB5` |

The call that makes an `images` folder got no answer from Drive; it may or may not exist. Picture zips go into the film's folder itself.

## Rebuild after a wipe

1. `git fetch` and `git reset --hard FETCH_HEAD` on the branch; `bash projects/nk-ep23-hitler/tools/setup.sh` (through a background process).
2. `mkdir -p google_drive`; download the narration and picture zips above into it.
3. In the project: unzip the narration zips into `narration/`; `bash tools/restore.sh` (pictures → `google_drive/ep29_pics/raw`, `out/img`).
4. `node script/build.mjs`; `$PY script/align.py`; `python3 shots/expand.py`.
5. `node film/title.mjs`; `node film/end.mjs`; `node film/gen.mjs N01` … `N15`. Stills of every graphic: `$PY tools/stills.py [clips] --E29S<letter>`.

## Narration

- Voice: the series voice (voice-02). Lengths in seconds: N01 62.8, N02 84.9, N03 83.3, N04 88.5, N05 82.4, N06 83.0, N07 90.3, N08 89.4, N09 63.8, N10 85.9, N11 77.6, N12 78.4, N13 90.1, N14 84.5, N15 43.5; END 7.3.
- N03 was declined once by the speech service (the first wording of Lord Mayo's death). The reworded line in `script/ch00.mjs` passed. The old wording must not be sent again.
- Nobody has listened to the clips. The timing check (`script/align.py`) finds each sentence but cannot hear a mispronounced name.

## Graphics: what is drawn in code, and what it claims

- **Charts** (`map` in `film/reg.mjs`): coastlines are about 80 points read off an atlas by eye. Every chart says "குறியீட்டு வரைபடம் · அளவுப்படி இல்லை" (schematic, not to scale). The 1947 borders of the two parts of Pakistan and the Karachi–Chittagong sea route are approximate and marked so.
- **Quotations** carry quotation marks and the note "தமிழாக்கம்" only where the script quotes a paper (Times of India 9 June; Mountbatten 19 June and July; Jinnah 5 July; Nehru 4 July). Plates that give the gist of a paper say "சாராம்சம்" and carry no quotation marks (clause 16, India Office 10 June, the Chiefs' reasoning, the League's four arguments, Australia's question).
- **Census bars**: 1941 figures as given in Nehru's reply (about 34,000; 12,000, 11,000, 8,000, 3,000); 2011 census figures for the first peoples. The religions are drawn in one colour.
- **Party colours** (red, green, saffron) mark Britain, Pakistan and India on part cards, claim boards, title and end card. No flag is drawn anywhere.
- Still to check against the sources (see CHECK in `FACT_SHEET.md`): 190 km to Burma, the 30 % share of the sea zone, "1,500+ km" between the two wings.

## Notes on the pictures so far

- 010 (convicts wading ashore): a brick building stands on the shore, which the first landing of 1858 would not have had. The film shows it under the caption for March 1858; replace it if a picture call is spare.
- 015, 018 (jail corridor): guards are seen far down the corridor, from behind. Usable.
- 016 (the black sea from the stern rail): shows a lit shore, not open sea. Usable.
- 022 (officer at the wall chart): the chart is a painted map of Asia without lettering; other men in khaki stand in the room, from behind. Usable.
- 023 (jail gate standing open): three guards stand at the gate, from behind; the courtyard is not empty as asked. Usable.
- 026 (three service caps): a man sits at the window in the background, seen from behind. Usable.
- 029 (dividers on a chart): the chart carries fine marks that cannot be read as words at film size.
- 037 (parliament benches): two men in hats stand in the gallery, from behind; the chamber was meant to be empty. Usable.
- 038, 040 (the two men writing): seen from behind and slightly from the side; an ear and the line of a cheek show, no face.
- No faces of real people, no readable writing, no flag designs seen in 001–040.
- Stills of N10 and N15 checked (sheet `E29Sg1`): `route` map, 1941 bars (12,000 + 11,000 + 8,000 + 3,000 = 34,000), calendar plate (9 June to 18 July lit) all fit. The doubled tag chip seen on stills sheets does not appear in rendered frames.
- Three-line captions: only N08 c6 in the whole film. The eleven longest captions of N10–N15 were checked on stills (`_tmp_e29_cap4.jpg`): all two lines.
- 042 (court building): small figures walk towards the camera in the street; faces are a few pixels. 050 (trawlers): heavier contrast than the other pictures, and two fishermen from behind in the foreground.
- **Faces from the rear side in 038, 040, 044** (the figures standing for Jinnah, Nehru, Mountbatten): see `shots/CAST.md`. Offered to the user for a remake; not remade yet.
- 052: the patrol aircraft looks like an airliner in grey. 056: a few people very small on the beach below the huts.
- The relay for the film (Supabase edge function `ep29-relay`) was made, used and deleted; the temporary commits with the film pieces were removed from the branch.
- **The render only moves while a turn is open** (the workspace sleeps between turns): N03 stood at 50% after the pause between turns 3 and 4.

## Next

1. Pictures 051–060 (one turn of ten): `$PY tools/batch.py <batch> <first> <last>`, upload the zip, look at the sheet.
2. `node film/gen.mjs` for all clips, stills once more with the pictures in place.
3. Render (`tools/render.sh`, background), measure loudness, `tools/join.sh`, relay the film to Drive.
4. `PUBLISH.md`, `shots/CAST.md`, the EP29 row in `../SERIES_LOG.md`, PR #1 title and body.
