#!/bin/bash
# Join every rendered clip, in film order, into one file: out/final/EP34_Katchatheevu_FULL_1080p.mp4
#   bash tools/join.sh            (needs all 27 clips in out/renders/: N01, TITLE, N02 … N25, END; the title follows the opening)
# The picture is not encoded again (stream copy). The sound gets ONE gain for the whole film (tools/gain.txt, dB; measured for
# this film on 8 Dec 2026: the clips sat at about -17 LUFS, +3.0 dB with the limiter gave -14.0, true peak -1.6 dBFS) and a peak limiter, then AAC 192k.
set -e
. /tmp/hfenv.sh
cd "$(dirname "$0")/.."
mkdir -p out/final
G=$(cat tools/gain.txt)
ORDER="N01 TITLE $(python3 -c "import json;print(' '.join(c['id'] for c in json.load(open('script/clips.json')) if c['id']!='N01'))") END"
: > out/final/join.txt
for c in $ORDER; do [ -s out/renders/$c.mp4 ] || { echo "MISSING $c"; exit 1; }; echo "file '../renders/$c.mp4'" >> out/final/join.txt; done
o=out/final/EP34_Katchatheevu_FULL_1080p.mp4
ffmpeg -nostdin -hide_banner -loglevel warning -y -f concat -safe 0 -i out/final/join.txt -map 0:v:0 -map 0:a:0 -c:v copy \
  -af "volume=${G}dB,alimiter=limit=0.75:attack=2:release=60:level=false" -c:a aac -b:a 192k -ar 48000 -movflags +faststart $o
echo "ORDER $ORDER"
echo "FILM $o $(stat -c %s $o) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $o) $(md5sum $o | cut -c1-32)"
echo JOIN-END
