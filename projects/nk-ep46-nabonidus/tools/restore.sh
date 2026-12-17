#!/bin/bash
# After a workspace reset: put back what git does not keep (narration mp3 files, generated pictures, out/), from the zips
# of the Drive folder EP46_Nabonidus (id 1c-301-TwuF5l7weSeBXhB_xTyrzyLtv7). Download every EP46_narration_*.zip and
# EP46_pictures_*.zip first with the Drive connector (download_file; they land in <repo>/google_drive/):
#   EP46_narration_<x>.zip   Nxx.mp3, END.mp3 (flat)
#   EP46_pictures_<x>.zip    NNN.jpg as generated (flat)
#   bash tools/setup.sh && bash tools/restore.sh
# Rendered clips are not on Drive (too large to save one by one); render them again: tools/renderq.sh.
set -e
. /tmp/hfenv.sh
cd "$(dirname "$0")/.."
GD=../../google_drive
mkdir -p out/raw out/img out/sheets out/renders out/final look narration images/raw
for z in $GD/EP46_narration_*.zip; do [ -e "$z" ] && unzip -o -q "$z" -d narration/; done
for z in $GD/EP46_pictures_*.zip;  do [ -e "$z" ] && unzip -o -q "$z" -d images/raw/; done
cp images/raw/*.jpg out/raw/ 2>/dev/null || true
ln -sfn ../narration shared/vo; ln -sfn ../out/img shared/plates
node tools/mapgen.mjs                      # the 11 maps → out/raw
$PY tools/sheet.py 1 36 || true            # out/img; lists the pictures still missing
FX_STRICT=1 node script/build.mjs && $PY shots/expand.py
have=$(cd narration && ls N[0-9][0-9].mp3 2>/dev/null | sed 's/.mp3//' | tr '\n' ' ')
[ -n "$have" ] && $PY script/align.py $have
[ -s narration/END.mp3 ] && $PY tools/endjson.py
node film/title.mjs; node film/end.mjs
[ -n "$have" ] && node film/gen.mjs $have  # prints MISSING for clips whose pictures are not all there
echo "restored: $have; render with: bash tools/renderq.sh TITLE END <clips> (by start_process), then bash tools/join.sh full"
