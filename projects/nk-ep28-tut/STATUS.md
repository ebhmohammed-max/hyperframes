# EP28 status: ஐயாயிரம் பொருள் (the tomb of Tutankhamun, 1922)

**State on 4 Dec 2026: in work.** Script, narration and film code are finished. 19 of 40 pictures are made. The end-card line is recorded. TITLE, END and N01–N04 are rendered and on Drive.

## Done

| Piece | State | Where |
|---|---|---|
| Fact sheet, outline | Written | `FACT_SHEET.md`, `OUTLINE.md` |
| Script | 10 clips, 84 lines, 12,208 characters. **Frozen**: the narration is recorded | `script/ch00.mjs`–`ch03.mjs`, `SCRIPT_TA.md` |
| Narration | N01–N10 recorded with voice-02, 793.6 s. Line timings measured, 0 lines flagged | mp3 on Drive; `narration/align.json` |
| Shot list | 40 pictures | `shots/shots.txt`, `SHOTLIST.md` |
| Pictures 001–019 | Made. 009 was made again (the group is now seen from behind). 014 shows eight rings. 016 shows the two robbers from behind | Drive, batches B01 and B02 |
| Film code | Written for this film: register plates (`film/reg.mjs`, 16 kinds), object cards and tag pill (`film/gen.mjs`), number cards (`film/fx.mjs`), title (`film/title.mjs`), end card (`film/end.mjs`). `script/fx_table.mjs` places 20 plates and 20 number cards. Every plate was checked on a still; N05–N10 were checked without their pictures | `film/`, `script/fx_table.mjs` |
| End card | One spoken line for this film: the answer to the closing question (Horemheb), "9 of 5,398", subscribe. 9.64 s | `narration/text/END.txt`, `narration/end.json`; `END.mp3` on Drive |

## Drive

Folder `EP28_Tutankhamun`: `1sRC8v4UsxzZV6AxU4GJ7cwuuYGcj3pL7` (subfolders `images` `14-BdBGuU_TgruO2_mRAd_8IzXRacYaGQ`, `clips_work` `1kQL0AZ9nMkqECu4vrsQ4vv6-f_zc-U-D`).

| File | Id |
|---|---|
| `EP28_narration_N01-N10.zip` | `1EJu-wlIthtFltfOr0pOPESHPjr0Irii5` |
| `images/EP28_B01_images_001-010.zip` | `14i09vcXia5vGsCLyJIh61xpGsbP1P20H` |
| `images/EP28_B02_images_009-019.zip` (009 replaces the one in B01) | `1IoYxs9Ov9GUOB1oNnw7e_8C6SEzojUPf` |
| `EP28_END.mp3` | `1Xud6jIdTQYLvXZfD7-YAHHrqskzwC9zU` |
| `clips_work/TITLE.mp4` (9.0 s) | `1-H7-NagmGFmUBnSjqdbupp7lqlREleFl` |
| `clips_work/END.mp4` (14.0 s) | `17iIPKik6GUBVTQyoCJ6fBH1bsCToQ1PR` |
| `clips_work/N01.mp4` (51.6 s) | `1GN5o7kLOzgakEg0EEIayb-Eh65o8NaFe` |
| `clips_work/N02.mp4` (95.4 s) | `1XuUcKyT7OLThQYHcjY0ALxd_xDiLwPMk` |
| `clips_work/N03.mp4` (84.2 s) | `1BuBAEfWCa-PcC2vCKnbIoIhMM5i61A95` **superseded**: one picture stayed 22 s; use `N03_v2.mp4` |
| `clips_work/N03_v2.mp4` (84.2 s) | `15O88GfY-HiFNyBXPB4dggecRc2nCEdVF` |
| `clips_work/N04.mp4` (87.8 s) | `1e8Dq3kZ4kBmOUU4U2_Fq7S5KeK7X8iRX` |

## To do

1. Pictures 020–040 (10 a turn: B03 020–029, B04 030–039, B05 040). Zip each batch with `tools/batch.py` and upload it to the Drive folder `images`.
2. After a wipe: download `EP28_END.mp3` into `narration/END.mp3` and the clips into `out/renders/`.
3. Render: `node film/gen.mjs N01 … N10`, `node film/title.mjs`, `node film/end.mjs`, then `bash tools/render.sh N01 TITLE N02 … N10 END`. TITLE, END and N01–N04 are done; N05–N10 wait for their pictures.
4. Check the stills of N05–N10 again once their pictures exist (`$PY tools/stills.py N05 … --<new tag>`).
5. Join, upload, `PUBLISH.md`, row in `../SERIES_LOG.md`, PR #1.

## Open points

- The film will run about 13 min 45 s, not the 12 minutes planned.
- Sources were read as search results only. Three points are marked "check before upload" in `FACT_SHEET.md`: the eight rings, the throne under a couch, the bread and sandals.
- The king-list plate (N05) shows five kings, without Smenkhkare and Neferneferuaten; its note says the row is shortened.
- The nickel plate uses 10.8% (the 2016 study). The script says "about 11%".
