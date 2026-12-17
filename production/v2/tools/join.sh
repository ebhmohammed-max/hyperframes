#!/bin/bash
# join.sh — concat N01..N09 renders (stream copy) + QC gate
# usage: bash production/v2/tools/join.sh
set -u
export PATH=/tmp/bin:$PATH
V2=/home/user/hyperframes/production/v2
OUT=$V2/out
mkdir -p "$OUT"
LIST=$OUT/concat.txt
: > "$LIST"
total=0
for c in N01 N02 N03 N04 N05 N06 N07 N08 N09; do
  f=$(ls -t $V2/film/$c/renders/*.mp4 2>/dev/null | head -1)
  if [ -z "$f" ]; then echo "MISSING render: $c"; exit 1; fi
  echo "file '$f'" >> "$LIST"
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")
  echo "$c  $d s  $f"
  total=$(python3 -c "print($total + $d)")
done
echo "sum of clips: $total s"
ffmpeg -y -v error -f concat -safe 0 -i "$LIST" -c copy "$OUT/ep01_v2.mp4" || exit 1
echo "joined -> $OUT/ep01_v2.mp4"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT/ep01_v2.mp4"
echo "=== QC ==="
bash /home/user/hyperframes/production/qc.sh "$OUT/ep01_v2.mp4"
