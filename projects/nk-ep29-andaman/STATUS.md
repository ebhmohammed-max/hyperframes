# EP29 status

**State: in work (turn 1 of about 6 done).** Script written; 9 of 15 narration clips recorded; 10 of 60 pictures made.

| Piece | State |
| --- | --- |
| Script (15 clips, 122 lines) | written; `SCRIPT_TA.md`. Frozen for N01, N02, N04–N10 (recorded) |
| Narration | N01, N02, N04, N05, N06, N07, N08, N09, N10 recorded and timed (`narration/align.json`, 0 lines flagged). **N03 declined by the speech service** (first wording of Lord Mayo's death); reworded, to record. To record: N03, N11–N15, END |
| Pictures | 001–010 made and on Drive (batch B01). 011–060 to make (`shots/prompts.json`) |
| Film code | still EP28's (`film/*.mjs`): to rewrite for this film (maps, claim cards, plates, title, end card) |
| Renders | none |

## Drive

Folder `EP29_Andaman_1947`: `1sBnBvSc13DQAqTzFDiVPGAChX672uL7u` (in the series folder).

| File | Id |
| --- | --- |
| `clips_work` (folder) | `1b8JrfcRcQ65sxbkUVjxuLF3S7L99Pdv1` |
| `EP29_narration_A.zip` (N01, N02, N04–N10) | `1VsN6G_9u-BV04AmVCkTISWIMaDCn-NoZ` |
| `EP29_B01_images_001-010.zip` | `1TP72KzfAXvhzDMj4q3OB4ksGtC0x1cmD` |

The call that makes an `images` folder got no answer from Drive; it may or may not exist. Picture zips go into the film's folder itself.

## Rebuild after a wipe

1. `git fetch` and `git reset --hard FETCH_HEAD` on the branch; `bash projects/nk-ep23-hitler/tools/setup.sh` (through a background process).
2. `mkdir -p google_drive`; download the narration and picture zips above into it.
3. In the project: unzip the narration zips into `narration/`; `bash tools/restore.sh` (pictures → `google_drive/ep29_pics/raw`, `out/img`).
4. `node script/build.mjs`; `$PY script/align.py`; `python3 shots/expand.py`.

## Notes on the pictures so far

- 010 (convicts wading ashore): a brick building stands on the shore, which the first landing of 1858 would not have had.
