# EP51 status (the Abauntz stone)

**State on 25 Dec 2026, end of turn 3: NOT FINISHED.** Script complete; all 14 clips and the end card recorded and aligned;
45 of 55 generated pictures made (001–010, 036–045); 36 stills of the drawn stone; plates written for every clip (N11–N14 not
yet seen in stills); TITLE, N01–N03, N05–N10 and END rendered. **Left: pictures 059–068, the clips N04 and N11–N14, the join,
loudness, the upload of the film, PUBLISH.md.**

Drive folder `EP51_AbauntzMap`: `1PPeH7VjPAF6sP1C9jXir4Bt8yfb4uyEL`
- `EP51_narration_a.zip` `1rbaYN1voC68tL8UyLx1iUrr9wY7T0ym5` (N01–N10; its N10 is the withdrawn recording)
- `EP51_narration_b.zip` `1pQm_6KsCawAEp21BKfe-G_8sz3RuQMHQ` (N10 again, N11–N14, END: unzip after `_a`)
- `EP51_pictures_a.zip` `1LQvEaZBqrFyBC8gIJZtac9qX4d2P-ipi` (001–010, raw)
- `EP51_pictures_b.zip` `1gAsg9k40pcwlKtkuJiplNhGoHo9anzui` (036–045, raw)
- clips: see the table (`EP51_clip_<id>.mp4`; a second render is `_v2` and takes the place of the first: `tools/restore.sh`)

## Clips

| Clip | Part | Voice | Pictures | Plates | Rendered | Drive |
| --- | --- | --- | --- | --- | --- | --- |
| TITLE |  | 10 s | drawn |  | yes | `EP51_clip_TITLE.mp4` `1Qu4pYhJh7TBgzym3HORmals60LcF2Hl0` |
| N01 | hook | 69.6 s | ready | seen in the render | yes (2nd) | `EP51_clip_N01_v2.mp4` `1PzGccd9IJlPPMq-vWi729bzDhZKlsTbP` |
| N02 | 1 குகை | 88.9 s | ready | seen in the render | yes | `EP51_clip_N02.mp4` `1gmmawPlqKUeUlyA7JZ4AqyrYeyTK0GMe` |
| N03 | 1 குகை | 78.7 s | ready | seen in the render | yes (2nd) | `EP51_clip_N03_v2.mp4` `1gaeSIVFt4hB_S6pJwERlDn_FWc207oXT` |
| N04 | 2 கருவி | 86.9 s | **059 missing** | written, seen in stills with 007 in its place | **no** |  |
| N05 | 2 கருவி | 76.7 s | ready | seen in the render | yes | `EP51_clip_N05.mp4` `1ix05TAd5jiow3a8waSze8TexyU2sicPr` |
| N06 | 3 கோடு | 76.5 s | ready | seen in the render | yes (2nd) | `EP51_clip_N06_v2.mp4` `106ioJdbFUM-lW6nDi9uoCjTevhB_6Ax6` |
| N07 | 3 கோடு | 76.9 s | ready | seen in the render | yes | `EP51_clip_N07.mp4` `1AjfRb59O2hWIZUa9T1NM9kg5Ymo5izcX` |
| N08 | 3 கோடு | 79.6 s | ready | seen in the render | yes (2nd) | `EP51_clip_N08_v2.mp4` `10rAsKu2W2-_P5sGeUOpARsyztsUwaC3-` |
| N09 | 4 நிலம் | 82.0 s | ready | seen in the render | yes | `EP51_clip_N09.mp4` `1xu-CtJRyZWx06rPUAYvws1N5CC21baoK` |
| N10 | 4 நிலம் | 84.2 s | ready | seen in the render | yes (2nd; the first was not uploaded) | `EP51_clip_N10.mp4` `1tmEws6zgqmg0JeRRXPRrL_NTdqTy4mCK` |
| N11 | 5 சந்தேகம் | 88.7 s (voice) | **060 missing** | written, **never seen** | **no** |  |
| N12 | 6 மத்தவை | 86.4 s (voice) | **061–063 missing** | written, **never seen** | **no** |  |
| N13 | 6 மத்தவை | 70.1 s (voice) | **064–066 missing** | written, **never seen** | **no** |  |
| N14 | 7 உலகம் | 93.5 s (voice) | **067, 068 missing** | written, **never seen** | **no** |  |
| END |  | 11 s | drawn | seen in the render | yes | `EP51_clip_END.mp4` `1oejr5uOJc19wXsoJnvxUH6s6N5d6YYtI` |

The first renders `EP51_clip_N01.mp4`, `EP51_clip_N03.mp4`, `EP51_clip_N06.mp4`, `EP51_clip_N08.mp4` are still in the folder (the connector cannot replace or remove a file): **do not use them**; `tools/restore.sh` lets the `_v2` take their place.

## Trial join (25 Dec)

`bash tools/join.sh preview N01 TITLE N02 N03 N05 N06 N07 N08 N09 N10 END` → 734.3 s, 268 MB (0.365 MB per second: the whole film,
about 1,178 s, will be about 430 MB, five relay pieces). Decodes without an error; **-14.8 LUFS, peak -2.8 dBFS with `tools/gain.txt`
= 2.5: leave the gain.** One frame on each side of all ten joints looked at: in order. The title card and the end card fade through
grey, the clips through the light sheet; left as it is. Forecast of the film: 19 min 38 s (`$PY tools/chapters.py`), longer than the
"about 17 minutes" settled with the user: say so in the final report.

`PUBLISH_DRAFT.md` holds the parts of the publish sheet that do not depend on the last renders (settings, description, doubts);
finish it as `PUBLISH.md` and delete the draft.

## What is left, in order

1. `generate_image` ×10: the rows 059–068 of `shots/shots.txt` are written (prompts in `shots/prompts.json`; save as
   `images/raw/059.jpg` … `068.jpg`): groove_stone (N04), plaque_drawer (N11), tusk_lines, ivory_plaque, mural_wall (N12), slab,
   cellar, clay_tablet (N13), paved_floor, museum_case (N14). Then `cp images/raw/*.jpg out/raw/ && $PY tools/sheet.py 59 68`,
   zip `EP51_pictures_c.zip`, upload.
2. **The note on the likenesses of named museum objects is built but was never seen**: `film/gen.mjs` (`LIKE`, `LIKE_NOTE`) writes
   "மாதிரிப் படம் · உண்மையான பொருளோட புகைப்படம் இல்ல" into the lower bar (`.p-cred`) while tusk_lines, ivory_plaque, mural_wall, slab,
   cellar, clay_tablet or museum_case shows. Look at it in the stills of N12–N14 before any render (is `.p-cred` visible in this layout?).
3. Stills of N04 and N11–N14 (`node film/gen.mjs <clips> && $PY tools/stills.py <clips> --E51x`), look at every plate (N11–N14 were never seen), the four checks
   (`caplines`, `statwidth`, `platecheck`, `lint_empty`), then render them one at a time.
4. `bash tools/join.sh full`, frames at every joint, loudness (aim -14.8 LUFS; raw N01 measured -16.4), `ffmpeg -v error -i … -f null -`.
5. The film to Drive by the relay (`projects/nk-ep45-silkroad/tools/relay/README.md`), md5, `PUBLISH.md` (model:
   `nk-ep50-indus/PUBLISH.md`; read `projects/YOUTUBE_POLICY.md` §8, §14 first), `$PY tools/chapters.py`, row 51 of
   `projects/SERIES_LOG.md` (now "IN WORK"), the final report (say that the title was changed).

## How to start again after a reset

```
git fetch origin arena/d486087a-hyperframes && git merge --ff-only FETCH_HEAD
cd projects/nk-ep51-abauntz && bash tools/setup.sh            # by start_process, about 2 min
# Drive: download EP51_narration_a/b.zip, EP51_pictures_a/b(/c).zip and the EP51_clip_*.mp4 into <repo>/google_drive/
mkdir -p tmp out/raw out/img out/sheets out/renders out/final deliver images/raw
for z in a b; do unzip -o -q ../../google_drive/EP51_narration_$z.zip -d narration/; done
for z in ../../google_drive/EP51_pictures_*.zip; do unzip -o -q $z -d images/raw/; done; cp images/raw/*.jpg out/raw/
for m in ../../google_drive/EP51_clip_*.mp4; do b=$(basename $m .mp4); cp $m out/renders/${b#EP51_clip_}.mp4; done
for m in out/renders/*_v2.mp4; do mv -f $m ${m%_v2.mp4}.mp4; done
ln -sfn ../out/img shared/plates; ln -sfn ../narration shared/vo
. /tmp/hfenv.sh && node script/build.mjs && $PY shots/expand.py && node tools/mapgen.mjs && $PY tools/sheet.py 1 68
# narration/align.json and narration/end.json are in git: align.py is not run again
node film/title.mjs && node film/end.mjs && node film/gen.mjs N04 N11 N12 N13 N14   # gen fails on a clip whose pictures are missing
```

(`bash tools/restore.sh` does the lines from `mkdir` on, mended on 25 Dec; it was not run after the mending: if it fails, use the lines above.)

The Drive folder is made with the connector's `create_file` (`mime_type: application/vnd.google-apps.folder`).

## Known faults of this state

- N10 was recorded twice: the first recording said "the whole land lies within one hour's walk of the cave", found in no source we read. The film uses the second (25 Dec), which says "all of this is land next to the cave".
- N14 was recorded while its sentence "today it is in the Museo de Navarra" stood on a search extract only, and EFE (2009) had the stone on loan to Zaragoza. Checked after the recording: pages of the Government of Navarre (2011, 2016) show block 1 in the museum's Prehistory room. The sentence stands; the order of work was wrong again.
- Picture 045 (the plain with ponds) came out with rings of water more regular than any real meander: a likeness of "ponds and a winding stream on flat ground", not a view of the real plain south of the cave. Picture 042 (the crag seen from the cave mouth) is a likeness too: the real San Gregorio was not seen by us.
- Picture 041 (the left hand drawing a goat): a blurred head stood at the right edge and is cut off (`CROP` in `tools/sheet.py`); 038 came back 1536 × 688 and is cut to 16:9.
- N04 shows the broken nodule (007) through four lines in a row; picture 059 (the grooved stone of line 4) is planned to break it.
- In the stills with names (part 4) the stone is drawn at 0.8 of its size in the other stills, to leave room for the names: it jumps in size at those cuts.
- N03 says "horse first, then deer, ibex": right by number of animals, not by number of bones (FACT_SHEET.md). Left.
- The pictures 001–010 were generated from prompts written by hand; `shots/prompts.json` gives the same subjects with the
  standard tail of `shots/expand.py`, so the wording of the tail differs a little from what was sent.
- Picture 001 shows scratches on the stone in the hand. They are meant to be unreadable; look at it again at full size.
- Picture 007 shows the core as dark flint-like stone inside a pale crust: a likeness of "hard core, soft rind", not the real rock.
- The hind of side B and the horse are plain drawings; the stag's open mouth is hard to see at film size.
- `tools/overlap.mjs` is broken (as in EP50); `tools/renderq.sh` is not to be used.
- N03 line 2: the heading of the dating plate was changed to words the voice says ("ஆய்வுக்கூடம் குடுத்த எண்", the number the lab gave) and the clip rendered again. The heading now stands over both figures, and the second (13,660) is the corrected calendar figure, not the lab's own number; its own label says so ("காலண்டர் வருஷம் · சுமார்").
- The plates of N11–N14 were written without any picture or still: every one of them is unseen.
- In N10 line 5 the row of slips ends about 30 px before the still's note at the lower right: close, not touching.
