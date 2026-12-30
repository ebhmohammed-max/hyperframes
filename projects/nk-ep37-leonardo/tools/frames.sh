#!/bin/bash
# Sample frames of a rendered clip into one sheet (3 columns) for a check by eye.
#   bash tools/frames.sh <clip> <sheet name without .jpg> <t1> <t2> …   → <repo>/google_drive/<sheet name>.jpg
. /tmp/hfenv.sh
cd "$(dirname "$0")/.."
c=$1; name=$2; shift 2; d=/tmp/chk/$c; rm -rf $d; mkdir -p $d
f=out/renders/$c.mp4; [ -s "$f" ] || f=$c
for t in "$@"; do ffmpeg -nostdin -v error -y -ss $t -i $f -frames:v 1 -vf "scale=640:360,drawtext=text='$c $t':x=4:y=4:fontsize=12:fontcolor=yellow" $d/f_$(printf %07.1f $t).jpg; done
n=$#; rows=$(( (n + 2) / 3 ))
ffmpeg -nostdin -v error -y -pattern_type glob -i "$d/f_*.jpg" -vf "tile=3x$rows" -frames:v 1 -q:v 4 ../../google_drive/$name.jpg
ls -la ../../google_drive/$name.jpg
