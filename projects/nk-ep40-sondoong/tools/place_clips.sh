#!/bin/bash
# After the Drive downloads of the join (download_file with each id of tools/clip_ids.tsv; the files land in <repo>/google_drive/
# under their Drive names): move each one to out/renders/<clip>.mp4 and list what is still missing for the join.
#   bash tools/place_clips.sh
cd "$(dirname "$0")/.."
mkdir -p out/renders
while IFS=$'\t' read -r c id rest; do   # columns: clip, drive_id, bytes, note; the Drive name is EP40_<clip>.mp4
  [ "$c" = clip ] && continue
  for f in "../../google_drive/EP40_${c}_v2.mp4" "../../google_drive/EP40_$c.mp4"; do   # a second render is on Drive as EP40_<clip>_v2.mp4
    [ -s "$f" ] && [ ! -s out/renders/$c.mp4 ] && mv "$f" out/renders/$c.mp4
  done
done < tools/clip_ids.tsv
for c in N01 TITLE $(seq -f "N%02g" 2 9) END; do [ -s out/renders/$c.mp4 ] || echo "MISSING $c"; done
echo "$(ls out/renders/*.mp4 2>/dev/null | wc -l) clips in out/renders"
