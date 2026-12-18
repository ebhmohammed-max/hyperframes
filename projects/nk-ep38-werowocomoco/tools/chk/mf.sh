#!/bin/bash
# bash /tmp/st37/mf.sh <sheet> <clip> <clip> ...  six frames of each rendered clip, 3 columns → google_drive/<sheet>.jpg
. /tmp/hfenv.sh
cd "$(dirname "$0")/../.."
name=$1; shift; d=/tmp/chk/$name; rm -rf $d; mkdir -p $d; i=0
for c in "$@"; do f=out/renders/$c.mp4
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f)
  for p in 0.10 0.27 0.44 0.61 0.78 0.94; do t=$(awk -v d=$dur -v p=$p 'BEGIN{printf "%.1f", d*p}'); i=$((i+1))
    ffmpeg -nostdin -v error -y -ss $t -i $f -frames:v 1 -vf "scale=640:360,drawtext=text='$c $t':x=4:y=4:fontsize=13:fontcolor=yellow" $d/f_$(printf %03d $i).jpg; done; done
rows=$(( (i + 2) / 3 ))
ffmpeg -nostdin -v error -y -pattern_type glob -i "$d/f_*.jpg" -vf "tile=3x$rows" -frames:v 1 -q:v 4 /home/user/hyperframes/google_drive/$name.jpg
ls -la /home/user/hyperframes/google_drive/$name.jpg
