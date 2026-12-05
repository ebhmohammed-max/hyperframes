# EP26 ஒரு சகாப்தத்தின் முடிவு: வாரன் பஃபெட் — status

Topic given by the user on 3 Dec 2026 in their own words ("The End of an Era: Remembering Warren Buffett"), length 8–12 minutes, about
45 pictures. The project was made by copying the tracked files of `projects/nk-ep25-mongols` (widescreen bars, chapter cards, one script
file per chapter). Read `OUTLINE.md` first, then `FACT_SHEET.md`.

## Where it stands: finished (fifth working turn, 3 Dec 2026)

| Step | State |
| --- | --- |
| Research | 12 web searches, the Berkshire release of 1 Dec 2026 read (first part). `FACT_SHEET.md` has every claim with source and status and a "To check before publishing" list |
| Script | **Final: 10 clips (N01–N10), 71 lines, 10,197 characters.** `SCRIPT_TA.md` is the readable copy. The Delhi sentence in N08 was reworded on 3 Dec and the clip recorded again |
| Narration (voice-02) | **All 10 clips done and aligned: 10 min 33 s, no line flagged.** `END.mp3` is the EP25 take (the same channel sign-off; times in `film/end.mjs` are its times) |
| Shot list | **Complete: 47 pictures** (`shots/shots.txt`, `shots/prompts.json`, `SHOTLIST.md`). Rules in `shots/CAST.md`: no face of any real person |
| Pictures | **All 47 made and checked (batches B01–B05, B03b, redos R01 and R02, on Drive).** 018 (the seven partners at the table) is mirrored (`EP26_R02_images_018.zip`): the number card at the top left was covering the standing man. 019 (the two men at the restaurant) is the third attempt, with its shadows crushed to black in code so that both men are true silhouettes (`EP26_R01_images_019.zip`). `tools/restore.sh` unpacks the R zips last |
| Film code | Hook sound cues, chapter card backgrounds, title (`film/title.mjs`: pictures 012, 006, 004), end card. `SHIFT` in `film/gen.mjs` has three entries (004, 018, 035; 035 was added after N02 was rendered, where the top of his hair touches the bar for four seconds) |
| Render, join, Drive film | **All 12 clips rendered, frames checked, on Drive in `clips_work`. Joined film `EP26_Buffett_FULL_1080p.mp4`: 482,584,391 bytes, 686.4 s (11 min 26 s), -14.1 LUFS, md5 `185e6b412087d02b6c59333d0d17d3e1`; on Drive with the same size and md5 (id `1youybN_a5Vgd7lZy23gTxERgKe_0qS2Q`), sent through the relay (`tools/relay/`).** The whole file decodes without an error |
| Publish sheet | `PUBLISH.md`: link, chapter times, what was not verified, small flaws left in |

Not done by anyone: watching the film through, listening to the narration.

Narration lengths (s): N01 43.6, N02 44.1, N03 64.2, N04 67.3, N05 79.4, N06 74.3, N07 63.8, N08 68.4 (second recording), N09 63.9, N10 63.6, END 12.5.

## What was left (kept as the recipe; all five steps are done)

1. Pictures 039–047 (nine, one turn; `generate_image` allows ten calls a turn, redos included): `generate_image` → `<repo>/google_drive/ep26_pics/raw/NNN.jpg` with the prompt from `shots/prompts.json`;
   then `bash tools/restore.sh`, `$PY tools/batch.py <batch> <first> <last> [big …]`, look at `google_drive/_sheet_E26Bnn.jpg`, upload the zip
   from `google_drive/ep26_up/` to the Drive `images` folder. Look for: any face of the old man, the young man, the boy or the Indian
   executive; readable writing; logos on bottles and cans.
2. `node film/title.mjs`, `node film/end.mjs`, `node film/gen.mjs N08 N09 N10`; render with `bash tools/render.sh <clips>` through a background
   process; look at frames (`tools/stills.py`, `tools/frames.py`); upload each clip to `clips_work`.
   A clip needs every picture it shows, including reused ones: N08 needs 039, 040; N09 needs 041–044; N10 needs 045–047 and reuses 002, 003, 004, 007, 011.
   The `line` card shows its first field large and the second small: put the amount first (`["38 டாலர்", "வாங்கினது", 0]`).
3. Measure loudness, set `tools/gain.txt`, `bash tools/join.sh`, upload the film (plain `upload_file` if under 100 MB; otherwise the relay in
   `projects/nk-ep25-mongols/tools/relay/`).
4. `PUBLISH.md` with chapter times (`$PY tools/chapters.py`), title, description, the list of what was not verified.
5. N08 was recorded a second time on 3 Dec (the Delhi line now says he spoke about giving and quotes "We are not here to pressure anybody");
   the second recording is `narration/N08.mp3`, on Drive as `EP26_narration_N08v2.zip` (unzip it over the first narration zip).

## Script conventions of this episode

- Spoken Tamil; numbers spelled out in `say`, digits in captions (`L(say, tag, digits, fx)` in `script/d.mjs`).
- Dollars stay dollars; one rupee figure only (the hook). "பில்லியன்", "மில்லியன்", "டிரில்லியன்" are spoken as such.
- Quotations are spoken in Tamil in single quotes and tagged **K**; the English originals are in `FACT_SHEET.md`.
- He is "அவர்" throughout; the boy is "அவன்" in chapter 1 only.

## Drive

Series folder `1WqhshH9XcvNUna4lzyS692eidgWQfeS1` → `EP26_Buffett` `12kZJGuU3tOBpT4CKm_LDz3zn2vGNPs7I`
(`images` `1wB03_VDmekht9xnToAkHhp5NRgEA2uAv`, `clips_work` `1-IJr2f0QIqpXrxVMBIDx4LoiipwyJS4k`).

| File | Drive id |
| --- | --- |
| `EP26_narration_N01-N10.zip` (4,485,409 bytes, md5 `8d56b4ad605d367b073edaa2e4948a48`) in `EP26_Buffett` | `1juJ4aWC0pC1cMuU0-RSkFXdaFcsuaswe` |
| `END.mp3`: inside `EP25_narration_N17-N22_END_N11v2.zip` (EP25 folder) | `1B5cj31kf2ss5ag05QiKiMArKWBJ-hlx4` |
| `EP26_B01_images_001-010.zip` (1,914,118 bytes) in `images` | `1EdutcJvLj-Ohg9GPVuFWEPi0IQVwjUgS` |
| `EP26_B02_images_011-020.zip` (1,849,006 bytes; its 019 is the rejected one) in `images` | `1lYHfVjgzsc_FZ2HSqzJs1D2I7vMsktks` |
| `EP26_B03_images_019-028.zip` (1,698,219 bytes; its 019 is rejected too) | `1F1Aem_qQ2URGYdCxAc6EXgpAOdC8TOHi` |
| `EP26_B03b_images_035.zip` (132,785 bytes) | `1klPrnCduabncS0DjQY-hzhjwy49-Kzlb` |
| `EP26_B04_images_029-038.zip` (1,919,667 bytes) | `1Hzdz0XGw0r_KIdYy8fu_bLaAh3bBKyhF` |
| `EP26_B05_images_039-047.zip` (1,677,047 bytes) | `1PrsbxqBaUev6DEnXzsFN7-VgWIHQ-XhK` |
| `EP26_R01_images_019.zip` (167,196 bytes; the accepted 019) | `18qrWyoEqHMuicIbWRxNkgFP6Gvy-vjqt` |
| `EP26_R02_images_018.zip` (233,863 bytes; 018 mirrored) | `1q2U6w_5huaSBaDkmra5GG0v_CG0sPQA2` |
| `EP26_narration_N08v2.zip` (490,393 bytes; N08 recorded again) | `1B4PL8951jB5WI4EFLr5MeuwMfXRHeixp` |
| `EP26_N01.mp4` (34,368,852 bytes) in `clips_work` | `1tvaZYaoJxobfTv6Wd4ksi6qSYN2gE44F` |
| `EP26_TITLE.mp4` (8,393,683 bytes) | `1396dZLb5NYsgndY-yqqvcuU0Awp8DrFc` |
| `EP26_END.mp4` (10,024,841 bytes) | `1zVAj-oYx1foSjkjVU3kB-bbcnaX7EfD7` |
| `EP26_N03.mp4` (48,158,553 bytes; the second render) | `1AMNrHn6AgkflB0qswbIdPSCS7TEjuzvX` |
| `EP26_N02.mp4` (31,441,895 bytes) | `1DIXMsiLHKnX419lV1xvf1mps0xFrE1h0` |
| `EP26_N05.mp4` (62,043,703 bytes) | `18fouUIwfiKe3VTDezJ82rKIddCWXsnLU` |
| `EP26_N06.mp4` (54,574,066 bytes) | `1El4ZhNInR-f52plho6xSupvioKPiKnmH` |
| `EP26_N07.mp4` (44,342,423 bytes) | `137N--geCdUm4N7eMMUS2DSQpN6wodjYY` |
| `EP26_N08.mp4` (53,696,259 bytes; with the second recording) | `1drG5QmrW_PxgdNYP_ifB5e-zPbN2QVNG` |
| `EP26_N09.mp4` (38,522,694 bytes; second render) | `1HbIM-5xSH9jaZMtBjrcultjCzDf3ckuD` |
| `EP26_N10.mp4` (50,014,681 bytes; second render) | `1oAlDHcLtXbi4dc1UZe3bWc2hAOkoXBb5` |
| **`EP26_Buffett_FULL_1080p.mp4`** (482,584,391 bytes) in `EP26_Buffett` | `1youybN_a5Vgd7lZy23gTxERgKe_0qS2Q` |
| `EP26_N04.mp4` (46,995,869 bytes; the second render, with 018 mirrored) | `1oSBqHbUChhKsedxep8m11yFTLo93Tk3V` |

Drive connector calls take their arguments directly (`{"name": …, "parents": […]}`, `{"file_path": …, "name": …, "parents": […]}`), not inside `input`.

## Restore after a wipe

1. `git fetch -q origin arena/d486087a-hyperframes && git reset -q --hard FETCH_HEAD`.
2. Background process: `bash projects/nk-ep23-hitler/tools/setup.sh > /tmp/setup.log 2>&1; echo SETUP-END $? >> /tmp/setup.log` (2–3 min; expect `SETUP-END 0`).
3. Narration: download `EP26_narration_N01-N10.zip` and the EP25 zip with `END.mp3` → `unzip -oq` into `narration/` (only `END.mp3` from the EP25 zip).
4. Pictures: download the `EP26_B*_images_*.zip` files into `<repo>/google_drive/`, then `bash tools/restore.sh`.
5. Clips for a join: download from `clips_work`, move to `out/renders/<id>.mp4`.
