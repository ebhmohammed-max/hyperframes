#!/bin/bash
# After a wipe: put back what git does not keep (out/, the narration mp3 files, works/src/), from the three zips of the
# Drive folder EP44_KeepLeft. Download them first with the Drive connector (download_file; they land in <repo>/google_drive/):
#   EP44_KeepLeft_narration.zip   N01…N06.mp3, END.mp3, align.json, end.json (flat)
#   EP44_KeepLeft_pictures.zip    raw/001…013.jpg (as generated; 008, 011, 012 matted)
#   EP44_works_src.zip           works/src/NNN.jpg, the files the mats and details are made from
#   bash tools/restore.sh        (needs /tmp/nkvenv with pillow: bash tools/setup.sh)
set -e
. /tmp/hfenv.sh
cd "$(dirname "$0")/.."
GD=../../google_drive
mkdir -p out/raw out/img out/sheets out/renders out/final narration
unzip -o -q $GD/EP44_KeepLeft_narration.zip -d narration/
unzip -o -q $GD/EP44_KeepLeft_pictures.zip -d out/
unzip -o -q $GD/EP44_works_src.zip -d .
$PY tools/mat.py               # the three reproductions on their mats again (shots/works.tsv)
$PY tools/sheet.py 1 13        # out/img (the 1920x1080 copies the film reads) and a contact sheet
ln -sfn ../narration shared/vo; ln -sfn ../out/img shared/plates
node script/build.mjs && $PY shots/expand.py
node film/title.mjs; node film/end.mjs
for c in N01 N02 N03 N04 N05 N06; do node film/gen.mjs $c; done
echo "restored; render with: bash tools/render.sh TITLE END N01 … N06 (about 25 minutes), then bash tools/join.sh"
