#!/bin/bash
# After the Drive downloads of the join (download_file with each id of tools/clip_ids.tsv; the files land in <repo>/google_drive/
# under their Drive names): move each one to out/renders/<clip>.mp4 and list what is still missing for the join.
#   bash tools/place_clips.sh
cd "$(dirname "$0")/.."
mkdir -p out/renders
while IFS=$'\t' read -r c name id; do
  [ -s "../../google_drive/$name" ] && [ ! -s out/renders/$c.mp4 ] && mv "../../google_drive/$name" out/renders/$c.mp4
done < tools/clip_ids.tsv
[ -s ../../google_drive/EP38_TITLE_END.zip ] && unzip -o -q ../../google_drive/EP38_TITLE_END.zip -d out/renders/
for c in N01 TITLE $(seq -f "N%02g" 2 18) END; do [ -s out/renders/$c.mp4 ] || echo "MISSING $c"; done
echo "$(ls out/renders/*.mp4 2>/dev/null | wc -l) clips in out/renders"
