#!/usr/bin/env bash
# Chapter parts from the rendered clips: pure concat (lossless, keyframe-aligned, no re-encode).
#   bash tools/finish.sh p1 N01 TITLE N02
# Part sizes follow the clip sizes; every part must stay under the Drive upload cap (99,600,000 B).
# Checked groups (from out/renders sizes): p1 73.3M p2 95.8M p3 44.7M p4 63.6M p5 51.9M p6 97.6M.
set -euo pipefail
cd "$(dirname "$0")/.."
. /tmp/hfenv.sh
p=$1; shift
rm -f /tmp/finlist.txt
for c in "$@"; do echo "file '$PWD/out/renders/$c.mp4'" >> /tmp/finlist.txt; done
ffmpeg -y -v error -f concat -safe 0 -i /tmp/finlist.txt -c copy out/parts/EP01_part_$p.mp4
sz=$(stat -c %s out/parts/EP01_part_$p.mp4)
if [ "$sz" -gt 99600000 ]; then echo "PART $p OVER CAP ($sz) — split the group"; exit 1; fi
echo "PART $p out/parts/EP01_part_$p.mp4 $sz $(ffprobe -v error -show_entries format=duration -of csv=p=0 out/parts/EP01_part_$p.mp4) $(md5sum out/parts/EP01_part_$p.mp4 | cut -d' ' -f1)"
echo FINISH-END
