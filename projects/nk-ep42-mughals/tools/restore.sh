#!/bin/bash
# After a wipe: put back what git does not keep (out/, the narration mp3 files, works/src/), from the three zips of the
# Drive folder EP42_Mughals. Download them first with the Drive connector (download_file; they land in <repo>/google_drive/):
#   EP42_Mughals_narration.zip   N01…N09.mp3, END.mp3, align.json, end.json (flat)
#   EP42_Mughals_pictures.zip    raw/001…029.jpg (as generated, matted or cut; 029 in its first cut)
#   EP42_works_src.zip           works/src/NNN.jpg, the files the mats and details are made from
#   bash tools/restore.sh        (needs /tmp/nkvenv with pillow: bash tools/setup.sh)
set -e
. /tmp/hfenv.sh
cd "$(dirname "$0")/.."
GD=../../google_drive
mkdir -p out/raw out/img out/sheets out/renders out/final narration
unzip -o -q $GD/EP42_Mughals_narration.zip -d narration/
unzip -o -q $GD/EP42_Mughals_pictures.zip -d out/
unzip -o -q $GD/EP42_works_src.zip -d .
$PY tools/detail.py            # the details again from shots/details.tsv (029 was cut again after the zip was made)
$PY tools/sheet.py 1 29        # out/img (the 1920x1080 copies the film reads) and a contact sheet
ln -sfn ../narration shared/vo; ln -sfn ../out/img shared/plates
node script/build.mjs && $PY shots/expand.py
node film/title.mjs; node film/end.mjs
for c in N01 N02 N03 N04 N05 N06 N07 N08 N09; do node film/gen.mjs $c; done
echo "restored; render with: bash tools/render.sh TITLE END N01 … N09 (about an hour), then bash tools/join.sh"
