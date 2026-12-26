# EP51 status (the Abauntz stone)

**State on 25 Dec 2026: FINISHED and on Drive. Nobody has watched it through or listened to it** (`PUBLISH.md`, sections 4 and 5).

- Film: `EP51_AbauntzMap_FULL_1080p.mp4`, 467,764,378 bytes, md5 `fc687a54d1549a467356b9f93bd4be6b` (the same on Drive), 19 min 40 s
  (1,180.2 s), -14.8 LUFS, peak -3.1 dBFS. Drive id `1HmF9SKAAI8TRvEAWORZzpT1vU25zKeae`.
- Sent by the relay (5 pieces, one push, one call with `ch: 16777216`, 10.7 s); function `ep51-relay` deleted; the branch was reset to
  the commit before the pieces and pushed with `-f`.
- Order: N01, TITLE, N02 … N14, END. `$PY tools/chapters.py` gives the chapter times (in `PUBLISH.md`).

Drive folder `EP51_AbauntzMap`: `1PPeH7VjPAF6sP1C9jXir4Bt8yfb4uyEL`
- `EP51_narration_a.zip` `1rbaYN1voC68tL8UyLx1iUrr9wY7T0ym5` (N01–N10; its N10 is the withdrawn recording)
- `EP51_narration_b.zip` `1pQm_6KsCawAEp21BKfe-G_8sz3RuQMHQ` (N10 again, N11–N14, END: unzip after `_a`)
- `EP51_pictures_a.zip` `1LQvEaZBqrFyBC8gIJZtac9qX4d2P-ipi` (001–010), `_b.zip` `1gAsg9k40pcwlKtkuJiplNhGoHo9anzui` (036–045),
  `_c.zip` `1hkanIOxzP6nmv7aArcSLxIEsmoPTomAX` (059–068); all as generated
- clips: the table

## Clips (the cut that is in the film)

| Clip | Part | Length | Drive |
| --- | --- | --- | --- |
| N01 | hook | 69.6 s | `EP51_clip_N01_v2.mp4` `1PzGccd9IJlPPMq-vWi729bzDhZKlsTbP` |
| TITLE | | 10 s | `EP51_clip_TITLE.mp4` `1Qu4pYhJh7TBgzym3HORmals60LcF2Hl0` |
| N02 | 1 குகை | 88.9 s | `EP51_clip_N02.mp4` `1gmmawPlqKUeUlyA7JZ4AqyrYeyTK0GMe` |
| N03 | 1 குகை | 78.7 s | `EP51_clip_N03_v2.mp4` `1gaeSIVFt4hB_S6pJwERlDn_FWc207oXT` |
| N04 | 2 கருவி | 87.0 s | `EP51_clip_N04.mp4` `1iUnlZ2ZKvjHfmvdClAjFcqYuDea8kQnN` |
| N05 | 2 கருவி | 76.7 s | `EP51_clip_N05.mp4` `1ix05TAd5jiow3a8waSze8TexyU2sicPr` |
| N06 | 3 கோடு | 76.5 s | `EP51_clip_N06_v2.mp4` `106ioJdbFUM-lW6nDi9uoCjTevhB_6Ax6` |
| N07 | 3 கோடு | 76.9 s | `EP51_clip_N07.mp4` `1AjfRb59O2hWIZUa9T1NM9kg5Ymo5izcX` |
| N08 | 3 கோடு | 79.6 s | `EP51_clip_N08_v2.mp4` `10rAsKu2W2-_P5sGeUOpARsyztsUwaC3-` |
| N09 | 4 நிலம் | 82.0 s | `EP51_clip_N09.mp4` `1xu-CtJRyZWx06rPUAYvws1N5CC21baoK` |
| N10 | 4 நிலம் | 84.2 s | `EP51_clip_N10.mp4` `1tmEws6zgqmg0JeRRXPRrL_NTdqTy4mCK` |
| N11 | 5 சந்தேகம் | 95.2 s | `EP51_clip_N11.mp4` `1UIYNw5l6SqQk1ThpphvIpKmoJ6n5ZGHt` |
| N12 | 6 மத்தவை | 92.8 s | `EP51_clip_N12.mp4` `1lDvW4h83dAk4vgv8Y9WHsOlkAUBbuFiT` |
| N13 | 6 மத்தவை | 71.0 s | `EP51_clip_N13.mp4` `1V12CUnaPa2WrVX3eTNZZrIgfT7JqwZLx` |
| N14 | 7 உலகம் | 99.9 s | `EP51_clip_N14.mp4` `1WWF4JRk-6nBnn8qw3ohYLxr2L0x0jodZ` |
| END | | 11 s | `EP51_clip_END.mp4` `1oejr5uOJc19wXsoJnvxUH6s6N5d6YYtI` |

The first renders `EP51_clip_N01.mp4`, `EP51_clip_N03.mp4`, `EP51_clip_N06.mp4`, `EP51_clip_N08.mp4` are still in the folder (the connector
cannot replace or remove a file): **not in the film**; `tools/restore.sh` lets the `_v2` take their place.

## Open offers (nothing is owed)

- A new recording of any clip, or a picture again (063, the painted wall, shows red patches and not the pattern the voice describes;
  059's flints; 001's scratches), then `node film/gen.mjs <clip>`, `rm out/renders/<clip>.mp4`, `bash tools/render.sh <clip>`,
  `bash tools/join.sh full` and the relay again.
- `bash tools/clipframes.sh <clip>` puts 16 frames of a rendered clip on one sheet (`tmp/fr_<clip>.jpg`).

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
node film/title.mjs && node film/end.mjs && node film/gen.mjs N01 N02 N03 N04 N05 N06 N07 N08 N09 N10 N11 N12 N13 N14
```

(`bash tools/restore.sh` does the lines from `mkdir` on, mended on 25 Dec; it was not run after the mending: if it fails, use the lines above.)

The Drive folder is made with the connector's `create_file` (`mime_type: application/vnd.google-apps.folder`).

## Known faults (all carried into `PUBLISH.md`, sections 4 and 5)

- N10 was recorded twice: the first recording said "the whole land lies within one hour's walk of the cave", found in no source we read. The film uses the second (25 Dec), which says "all of this is land next to the cave".
- N14 was recorded while its sentence "today it is in the Museo de Navarra" stood on a search extract only, and EFE (2009) had the stone on loan to Zaragoza. Checked after the recording: pages of the Government of Navarre (2011, 2016) show block 1 in the museum's Prehistory room. The sentence stands; the order of work was wrong again.
- Picture 045 (the plain with ponds) came out with rings of water more regular than any real meander: a likeness of "ponds and a winding stream on flat ground", not a view of the real plain south of the cave. Picture 042 (the crag seen from the cave mouth) is a likeness too: the real San Gregorio was not seen by us.
- Picture 041 (the left hand drawing a goat): a blurred head stood at the right edge and is cut off (`CROP` in `tools/sheet.py`); 038 came back 1536 × 688 and is cut to 16:9.
- N04: picture 059 (the grooved stone) now stands at line 4; its two flints look like toothed points rather than burins.
- In the stills with names (part 4) the stone is drawn at 0.8 of its size in the other stills, to leave room for the names: it jumps in size at those cuts.
- N03 says "horse first, then deer, ibex": right by number of animals, not by number of bones (FACT_SHEET.md). Left.
- The pictures 001–010 were generated from prompts written by hand; `shots/prompts.json` gives the same subjects with the
  standard tail of `shots/expand.py`, so the wording of the tail differs a little from what was sent.
- Picture 001 shows scratches on the stone in the hand. They are meant to be unreadable; look at it again at full size.
- Picture 007 shows the core as dark flint-like stone inside a pale crust: a likeness of "hard core, soft rind", not the real rock.
- The hind of side B and the horse are plain drawings; the stag's open mouth is hard to see at film size.
- `tools/overlap.mjs` is broken (as in EP50); `tools/renderq.sh` is not to be used.
- N03 line 2: the heading of the dating plate was changed to words the voice says ("ஆய்வுக்கூடம் குடுத்த எண்", the number the lab gave) and the clip rendered again. The heading now stands over both figures, and the second (13,660) is the corrected calendar figure, not the lab's own number; its own label says so ("காலண்டர் வருஷம் · சுமார்").
- The plates of N11–N14 were written without any picture or still; they were seen in stills on 25 Dec before their renders. Two things were mended then: N11 line 5 had six rows on one leaf (now two leaves), and the likeness note stood in the lower bar where it ran through captions of two lines (now a slip in the lower right corner of the picture).
- 061 came back with a black frame and 063 as 1536 × 688: both cut (`CROP` in `tools/sheet.py`). 063 does not show the pattern the voice describes; 066 resembles the Babylonian tablet in outline; 068 is an imagined museum room.
- In N10 line 5 the row of slips ends about 30 px before the still's note at the lower right: close, not touching.
