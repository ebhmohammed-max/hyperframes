# EP28 status: ஐயாயிரம் பொருள் (the tomb of Tutankhamun, 1922)

**State on 4 Dec 2026: the film is made and checked; three files are not on Drive yet.** All 12 clips are rendered and the film is joined (`out/final/EP28_Tutankhamun_FULL_1080p.mp4`, 579,360,679 bytes, 857.5 s, md5 `532af94eeab4cbc21760f922bd4b7e6a`, -14.2 LUFS). The Drive connector stopped file uploads for that turn (rate limit) after `N05.mp4`: **`N10.mp4`, `N08.mp4` and the film exist only in the sandbox.** If the sandbox is wiped before they are uploaded, N08 and N10 must be rendered again (about 10 min each) and the film joined again.

## Done

| Piece | State | Where |
|---|---|---|
| Fact sheet, outline | Written | `FACT_SHEET.md`, `OUTLINE.md` |
| Script | 10 clips, 84 lines, 12,208 characters. **Frozen**: the narration is recorded | `script/ch00.mjs`–`ch03.mjs`, `SCRIPT_TA.md` |
| Narration | N01–N10 recorded with voice-02, 793.6 s. Line timings measured, 0 lines flagged | mp3 on Drive; `narration/align.json` |
| Shot list | 40 pictures | `shots/shots.txt`, `SHOTLIST.md` |
| Pictures 031–039, 022 | 032–039 made (batch B04). 022 made again (redo R1): the name-rings now hold only picture signs. **031 (the gilded shrine) was not made**: the request was declined once and the turn's limit was used up; the "nest" plate now covers the whole line (N08 q1), and 031 joined 030 and 040 in `DROP` (`film/gen.mjs`). The film uses 37 pictures | Drive, B04 and R1 |
| Pictures 020–029 | Made (batch B03). 030 (fireball) and 040 (the tomb today) are dropped; their lines reuse 027 and 017 | Drive, batch B03 |
| Renders | All 12 clips, each checked on sampled frames (`tools/frames.sh`). Reuse lines added before the render: N05 q4 (003), N10 q1 (039) | `out/renders/` (git-ignored), Drive `clips_work` |
| Film | Joined with `tools/join.sh` (gain +3.0 dB, limiter): 14 min 17 s, -14.2 LUFS, peak -2.1 dBFS; decodes without error; checked on 34 frames | `out/final/` (git-ignored). **Not on Drive yet** |
| Publish sheet, series log | Written | `PUBLISH.md`, `../SERIES_LOG.md` |
| Pictures 001–019 | Made. 009 was made again (the group is now seen from behind). 014 shows eight rings. 016 shows the two robbers from behind | Drive, batches B01 and B02 |
| Film code | Written for this film: register plates (`film/reg.mjs`, 16 kinds), object cards and tag pill (`film/gen.mjs`), number cards (`film/fx.mjs`), title (`film/title.mjs`), end card (`film/end.mjs`). `script/fx_table.mjs` places 20 plates and 20 number cards. Every plate was checked on a still and again in the render | `film/`, `script/fx_table.mjs` |
| End card | One spoken line for this film: the answer to the closing question (Horemheb), "9 of 5,398", subscribe. 9.64 s | `narration/text/END.txt`, `narration/end.json`; `END.mp3` on Drive |

## Drive

Folder `EP28_Tutankhamun`: `1sRC8v4UsxzZV6AxU4GJ7cwuuYGcj3pL7` (subfolders `images` `14-BdBGuU_TgruO2_mRAd_8IzXRacYaGQ`, `clips_work` `1kQL0AZ9nMkqECu4vrsQ4vv6-f_zc-U-D`).

| File | Id |
|---|---|
| `EP28_narration_N01-N10.zip` | `1EJu-wlIthtFltfOr0pOPESHPjr0Irii5` |
| `images/EP28_B01_images_001-010.zip` | `14i09vcXia5vGsCLyJIh61xpGsbP1P20H` |
| `images/EP28_B02_images_009-019.zip` (009 replaces the one in B01) | `1IoYxs9Ov9GUOB1oNnw7e_8C6SEzojUPf` |
| `images/EP28_B03_images_020-029.zip` | `1PiNKoLDFyqcHdhwcOyNBVzvoDOvu0oVu` |
| `images/EP28_B04_images_031-039.zip` (032–039; no 031) | `1PJJ3oe0pxVWnmnygEOeiMWAa_Rf3wwoK` |
| `images/EP28_R1_images_022-022.zip` (022 made again; replaces the one in B03) | `1VMMY_F7wh7SqiR06VPBtVFbAtawjOQPk` |
| `EP28_END.mp3` | `1Xud6jIdTQYLvXZfD7-YAHHrqskzwC9zU` |
| `clips_work/TITLE.mp4` (9.0 s) | `1-H7-NagmGFmUBnSjqdbupp7lqlREleFl` |
| `clips_work/END.mp4` (14.0 s) | `17iIPKik6GUBVTQyoCJ6fBH1bsCToQ1PR` |
| `clips_work/N01.mp4` (51.6 s) | `1GN5o7kLOzgakEg0EEIayb-Eh65o8NaFe` |
| `clips_work/N02.mp4` (95.4 s) | `1XuUcKyT7OLThQYHcjY0ALxd_xDiLwPMk` |
| `clips_work/N03.mp4` (84.2 s) | `1BuBAEfWCa-PcC2vCKnbIoIhMM5i61A95` **superseded**: one picture stayed 22 s; use `N03_v2.mp4` |
| `clips_work/N03_v2.mp4` (84.2 s) | `15O88GfY-HiFNyBXPB4dggecRc2nCEdVF` |
| `clips_work/N04.mp4` (87.8 s) | `1e8Dq3kZ4kBmOUU4U2_Fq7S5KeK7X8iRX` |
| `clips_work/N06.mp4` (92.5 s) | `1YSUTClxJi_WVLp3n7PU-CkP8r26BxmQJ` |
| `clips_work/N07.mp4` (80.3 s) | `1rv08cD-6_zDZu9oK68JTS8YOnM7miqPp` |
| `clips_work/N05.mp4` (95.5 s) | `1bP7o6Jme8capXXGhb4wSCx3bOsDMGS21` |
| `clips_work/N09.mp4` (53.8 s) | `1zrRZh8v6SkelaEwsnFuyMa7JMG00IJMw` |
| `clips_work/N08.mp4` (94.6 s) | **not uploaded yet** |
| `clips_work/N10.mp4` (98.8 s) | **not uploaded yet** |
| `EP28_Tutankhamun_FULL_1080p.mp4` | **not uploaded yet** |

## To do

1. Upload `out/renders/N10.mp4` and `out/renders/N08.mp4` to `clips_work` (Drive `upload_file`).
2. Upload the film to the folder `EP28_Tutankhamun` by the relay (`tools/relay/README.md`): `initiate_resumable_upload`, pieces pushed to the branch, the edge function (create it again; the one made on 4 Dec was deleted unused), `execute_query` until `st: "final"`, check size and md5, then remove the pieces from the branch and delete the function.
3. Put the film's link into `PUBLISH.md` (section 1 and the state note), the ids into the table above, and the "State of EP28" paragraph of PR #1.
4. After a wipe, before step 1: `git reset`, `tools/setup.sh`, download the narration zip, `EP28_END.mp3` (→ `narration/END.mp3`), the picture zips B01–B04 and R1 (→ `google_drive/`, then `bash tools/restore.sh`) and the ten clips (→ `out/renders/`; `N03_v2.mp4` is saved as `N03.mp4`); `node film/gen.mjs N08 N10`; `bash tools/render.sh N08 N10`; `bash tools/join.sh` (the new file has another md5; update `PUBLISH.md`).

## Open points

- The film runs 14 min 17 s (the object cards add 3.6 s each), not the 12 minutes planned.
- Sources were read as search results only. Three points are marked "check before upload" in `FACT_SHEET.md`: the eight rings, the throne under a couch, the bread and sandals.
- The king-list plate (N05) shows five kings, without Smenkhkare and Neferneferuaten; its note says the row is shortened.
- The nickel plate uses 10.8% (the 2016 study). The script says "about 11%".
