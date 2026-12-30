#!/bin/bash
# After a workspace reset: put back what git does not keep (narration mp3 files, generated pictures, out/), from the zips
# of the Drive folder EP51_AbauntzMap (id 1PPeH7VjPAF6sP1C9jXir4Bt8yfb4uyEL). Download every EP51_narration_*.zip and
# EP51_pictures_*.zip first with the Drive connector (download_file; they land in <repo>/google_drive/):
#   EP51_narration_<x>.zip   Nxx.mp3, END.mp3 (flat)
#   EP51_pictures_<x>.zip    NNN.jpg as generated (flat)
#   bash tools/setup.sh && bash tools/restore.sh
#   EP51_clip_<id>.mp4       rendered pieces (40–50 MB each), optional: a clip is valid only while its recording, pictures
#                            and plates are unchanged; render.sh skips a clip whose mp4 exists
set -e
. /tmp/hfenv.sh
cd "$(dirname "$0")/.."
GD=../../google_drive
mkdir -p out/raw out/img out/sheets out/renders out/final look narration images/raw
for z in $GD/EP51_narration_*.zip; do [ -e "$z" ] && unzip -o -q "$z" -d narration/; done
for z in $GD/EP51_pictures_*.zip;  do [ -e "$z" ] && unzip -o -q "$z" -d images/raw/; done
cp images/raw/*.jpg out/raw/ 2>/dev/null || true
for m in $GD/EP51_clip_*.mp4; do [ -e "$m" ] && { b=$(basename "$m" .mp4); cp "$m" out/renders/${b#EP51_clip_}.mp4; }; done
# a second render of a clip is on Drive as EP51_clip_<id>_v2.mp4 (the connector cannot replace a file): it takes the place of the first
for m in out/renders/*_v2.mp4; do [ -e "$m" ] && mv -f "$m" "${m%_v2.mp4}.mp4"; done
rm -rf shared/vo shared/plates             # they must be links; a real directory here breaks every render
ln -sfn ../narration shared/vo; ln -sfn ../out/img shared/plates
node script/build.mjs && $PY shots/expand.py   # expand.py first: mapgen and sheet.py read shots/prompts.json
node tools/mapgen.mjs                      # the stills of the drawn stone → out/raw
$PY tools/sheet.py 1 68 || true            # out/img; lists the pictures still missing
have=$(cd narration && ls N[0-9][0-9].mp3 2>/dev/null | sed 's/.mp3//' | tr '\n' ' ')
# narration/align.json is in git (with the hand correction of N01): align.py is NOT run again here. After a new recording:
#   $PY script/align.py <clip> && python3 script/align_fix.py
[ -s narration/END.mp3 ] && $PY tools/endjson.py
node film/title.mjs; node film/end.mjs
mkdir -p tmp deliver
for c in $have; do node film/gen.mjs $c >/dev/null 2>&1 && echo "gen $c ok" || echo "gen $c FAILED (a picture of it is missing?)"; done
echo "restored: $have; render with: bash tools/render.sh TITLE END <clips> (by start_process), then bash tools/join.sh full"
