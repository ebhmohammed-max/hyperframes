#!/bin/bash
# Join every rendered clip, in film order, into one file: out/final/EP44_KeepLeft_FULL_1080p.mp4
#   bash tools/join.sh            (needs all 8 parts in out/renders/: N01, TITLE, N02 … N06, END; the title follows the opening)
# The picture is not encoded again (stream copy). The sound gets ONE gain for the whole film (tools/gain.txt, dB) and a peak
# limiter, then AAC 192k. Measured on 10 Dec 2026 on N02, N06 and N10: -16.5 LUFS, peak -1.5 dBFS, so the gain is +2.5 dB for
# about -14 LUFS. Measure the joined file again (ffmpeg -af ebur128=peak=true) and correct gain.txt if it is off by 0.5 or more.
# Limiter: with limit=0.75 the EP37 film measured -14.4 LUFS but a true peak of -0.2 dBFS (11 Dec 2026), so it is 0.66 now:
# EP37 -14.7 LUFS, true peak -2.9 dBFS. EP38 (12 Dec 2026): -14.7 LUFS, range 3.3 LU, true peak -3.1 dBFS; EP39 (14 Dec 2026): -14.7 LUFS, range 3.4 LU, true peak -3.2 dBFS; left there, the
# same as EP37 (a higher gain would only push the voice further into the limiter).
# EP41 was 7 min 30 s and came to 203 MB (about 0.45 MB a second; EP40, 14 min, 568 MB); the join takes under a minute.
set -e
. /tmp/hfenv.sh
cd "$(dirname "$0")/.."
mkdir -p out/final
G=$(cat tools/gain.txt)
ORDER="N01 TITLE $(python3 -c "import json;print(' '.join(c['id'] for c in json.load(open('script/clips.json')) if c['id']!='N01'))") END"
: > out/final/join.txt
for c in $ORDER; do [ -s out/renders/$c.mp4 ] || { echo "MISSING $c"; exit 1; }; echo "file '../renders/$c.mp4'" >> out/final/join.txt; done
o=out/final/EP44_KeepLeft_FULL_1080p.mp4
ffmpeg -nostdin -hide_banner -loglevel warning -y -f concat -safe 0 -i out/final/join.txt -map 0:v:0 -map 0:a:0 -c:v copy \
  -af "volume=${G}dB,alimiter=limit=0.66:attack=2:release=60:level=false" -c:a aac -b:a 192k -ar 48000 -movflags +faststart $o
echo "ORDER $ORDER"
echo "FILM $o $(stat -c %s $o) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $o) $(md5sum $o | cut -c1-32)"
echo JOIN-END
