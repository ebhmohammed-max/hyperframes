#!/bin/bash
# Join every rendered clip, in film order, into one file: out/final/EP02_GobekliTepe_FULL_1080p.mp4
#   bash tools/join.sh             (needs all 18 clips in out/renders/: N01 TITLE N02 … N16 END)
# The picture is not encoded again (stream copy). The sound gets ONE gain for the whole film
# (tools/gain.txt, dB; measured on the hook + chapter-1 narration, target -14 LUFS) and a peak
# limiter, then AAC 192k.
set -e
. /tmp/hfenv.sh
cd "$(dirname "$0")/.."
mkdir -p out/final
G=$(cat tools/gain.txt)
ORDER="N01 TITLE N02 N03 N04 N05 N06 N07 N08 N09 N10 N11 N12 N13 N14 N15 N16 END"
: > out/final/join.txt
for c in $ORDER; do [ -s out/renders/$c.mp4 ] || { echo "MISSING $c"; exit 1; }; echo "file '../renders/$c.mp4'" >> out/final/join.txt; done
o=out/final/EP02_GobekliTepe_FULL_1080p.mp4
ffmpeg -nostdin -hide_banner -loglevel warning -y -f concat -safe 0 -i out/final/join.txt -map 0:v:0 -map 0:a:0 -c:v copy \
  -af "volume=${G}dB,alimiter=limit=0.75:attack=2:release=60:level=false" -c:a aac -b:a 192k -ar 48000 -movflags +faststart $o
echo "ORDER $ORDER"
echo "FILM $o $(stat -c %s $o) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $o) $(md5sum $o | cut -c1-32)"
echo JOIN-END
