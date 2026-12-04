# EP28 status: ஐயாயிரம் பொருள் (the tomb of Tutankhamun, 1922)

**State on 4 Dec 2026: in work.** Script and narration are finished. 10 of 40 pictures are made. No film code for this episode is written yet.

## Done

| Piece | State | Where |
|---|---|---|
| Fact sheet, outline | Written | `FACT_SHEET.md`, `OUTLINE.md` |
| Script | 10 clips, 84 lines, 12,208 characters. **Frozen**: the narration is recorded | `script/ch00.mjs`–`ch03.mjs`, `SCRIPT_TA.md` |
| Narration | N01–N10 recorded with voice-02, 793.6 s. Line timings measured, 0 lines flagged | mp3 on Drive; `narration/align.json` |
| Shot list | 40 pictures | `shots/shots.txt`, `SHOTLIST.md` |
| Pictures 001–010 | Made. **009 must be made again**: the three people behind the man with the candle face the camera | Drive, batch B01 |

## Drive

Folder `EP28_Tutankhamun`: `1sRC8v4UsxzZV6AxU4GJ7cwuuYGcj3pL7` (subfolders `images` `14-BdBGuU_TgruO2_mRAd_8IzXRacYaGQ`, `clips_work` `1kQL0AZ9nMkqECu4vrsQ4vv6-f_zc-U-D`).

| File | Id |
|---|---|
| `EP28_narration_N01-N10.zip` | `1EJu-wlIthtFltfOr0pOPESHPjr0Irii5` |
| `images/EP28_B01_images_001-010.zip` | `14i09vcXia5vGsCLyJIh61xpGsbP1P20H` |

## To do

1. Pictures 011–040 (10 a turn) and 009 again.
2. Film code. `film/case.mjs`, `film/title.mjs`, `film/end.mjs` and the card code in `film/gen.mjs` are still the EP27 police file and must be replaced: object cards with Carter's number and the note "விளக்கப் படம்" (the pictures are not photographs of the real objects), a tomb plan with the four chambers, the nest of shrines and coffins, nickel bars, a king list, a family tree, age bars for the curse study. `script/fx_table.mjs` is empty.
3. End-card line (one spoken line for this film) and `END.mp3`.
4. Render, join, upload, `PUBLISH.md`, row in `../SERIES_LOG.md`, PR #1.

## Open points

- The film will run about 13 min 45 s, not the 12 minutes planned.
- Sources were read as search results only. Three points are marked "check before upload" in `FACT_SHEET.md`: the eight rings, the throne under a couch, the bread and sandals.
- `tools/join.sh`, `tools/finish.sh`, `tools/part.sh` and `tools/chapters.py` still carry EP27 file names.
