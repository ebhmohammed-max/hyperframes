#!/bin/bash
# Join every rendered clip, in film order, into one file: out/final/EP29_Andaman_1947_FULL_1080p.mp4
#   bash tools/join.sh            (needs all 12 clips in out/renders/: N01, TITLE, N02 … N10, END; in EP28 the title follows the opening count)
# The picture is not encoded again (stream copy). The sound gets ONE gain for the whole film (tools/gain.txt, dB; measured for
# EP24: the clips sat at -16.5 LUFS, +3.0 dB with the limiter gave -14.1; measure again for EP28 before the join) and a peak limiter, then AAC 192k.
set -e
. /tmp/hfenv.sh
cd "$(dirname "$0")/.."
mkdir -p out/final
G=$(cat tools/gain.txt)
ORDER="N01 TITLE $(python3 -c "import json;print(' '.join(c['id'] for c in json.load(open('script/clips.json')) if c['ch']>0))") END"
: > out/final/join.txt
for c in $ORDER; do [ -s out/renders/$c.mp4 ] || { echo "MISSING $c"; exit 1; }; echo "file '../renders/$c.mp4'" >> out/final/join.txt; done
o=out/final/EP29_Andaman_1947_FULL_1080p.mp4
ffmpeg -nostdin -hide_banner -loglevel warning -y -f concat -safe 0 -i out/final/join.txt -map 0:v:0 -map 0:a:0 -c:v copy \
  -af "volume=${G}dB,alimiter=limit=0.75:attack=2:release=60:level=false" -c:a aac -b:a 192k -ar 48000 -movflags +faststart $o
echo "ORDER $ORDER"
echo "FILM $o $(stat -c %s $o) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $o) $(md5sum $o | cut -c1-32)"
echo JOIN-END
