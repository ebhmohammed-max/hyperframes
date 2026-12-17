#!/bin/bash
# sheet.sh — extract 6 evenly spread frames from a clip render for eyeball QC
# usage: bash production/v2/tools/sheet.sh N01
set -u
export PATH=/tmp/bin:$PATH
c="${1:?clip id, e.g. N01}"
V2=/home/user/hyperframes/production/v2
f=$(ls -t $V2/film/$c/renders/*.mp4 2>/dev/null | head -1)
[ -n "$f" ] || { echo "no render for $c"; exit 1; }
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")
mkdir -p $V2/sheets
out=$V2/sheets/${c}_sheet.jpg
ts=$(python3 - <<EOF
d=$d
print(' '.join('%.2f' % (d*p) for p in (0.04, 0.22, 0.40, 0.58, 0.76, 0.94)))
EOF
)
args=""
for t in $ts; do args="$args -ss $t"; done
# pull frames individually then tile 3x2
tmp=$(mktemp -d)
i=0
for t in $ts; do
  i=$((i+1))
  ffmpeg -y -v error -ss "$t" -i "$f" -frames:v 1 -vf scale=560:315 "$tmp/f$i.jpg"
done
ffmpeg -y -v error -i "$tmp/f%d.jpg" -vf "tile=3x2" -q:v 3 "$out"
rm -rf "$tmp"
echo "$out  (dur=$d)"
