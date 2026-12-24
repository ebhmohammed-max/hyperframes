#!/bin/bash
# Join rendered clips, in film order, without encoding the picture again (stream copy).
#   bash tools/join.sh part <n>   → out/final/EP50_GenghisIndia_part<n>.mp4   (part 1 = N01, TITLE, N02 … N10; part n = its ten clips;
#                                    the last part ends with END)
#   bash tools/join.sh full       → out/final/EP50_GenghisIndia_FULL_1080p.mp4 (every part; needs every clip in out/renders/)
#   bash tools/join.sh preview <clips…> → out/final/EP50_preview.mp4 (any clips, in the order given; for a look, not for release)
# The sound gets ONE gain for the whole film (tools/gain.txt, dB) and a peak limiter, then AAC 192k. Measured on N01 (15 Dec 2026):
# -16.5 LUFS, peak -1.5 dBFS, the same as the earlier films, so the gain stays +2.5 dB (about -14.7 LUFS after the limiter).
# Measure a joined file again (ffmpeg -af ebur128=peak=true) and correct gain.txt if it is off by 0.5 or more.
# Size: about 0.65 MB per film second (a part of 16 minutes is 560 to 750 MB; the whole film, 7,893 s, came to 5.1 GB).
set -e
. /tmp/hfenv.sh
cd "$(dirname "$0")/.."
mkdir -p out/final
G=$(cat tools/gain.txt)
ids() { python3 - "$1" <<'PY'
import json, sys
C = json.load(open("script/clips.json", encoding="utf8")); last = max(c["part"] for c in C); out = []
for c in C:
    if sys.argv[1] not in ("full", str(c["part"])): continue
    out.append(c["id"])
    if c["id"] == "N01": out.append("TITLE")  # the title follows the opening
if sys.argv[1] in ("full", str(last)): out.append("END")
print(" ".join(out))
PY
}
case "$1" in
  part) ORDER=$(ids $2); o=out/final/EP50_GenghisIndia_part$2.mp4;;
  full) ORDER=$(ids full); o=out/final/EP50_GenghisIndia_FULL_1080p.mp4;;
  preview) shift; ORDER="$*"; o=out/final/EP50_preview.mp4;;
  *) echo "usage: join.sh part <n> | full | preview <clips…>"; exit 1;;
esac
[ -n "$ORDER" ] || { echo "no clips"; exit 1; }
: > out/final/join.txt
for c in $ORDER; do [ -s out/renders/$c.mp4 ] || { echo "MISSING $c"; exit 1; }; echo "file '../renders/$c.mp4'" >> out/final/join.txt; done
ffmpeg -nostdin -hide_banner -loglevel warning -y -f concat -safe 0 -i out/final/join.txt -map 0:v:0 -map 0:a:0 -c:v copy \
  -af "volume=${G}dB,alimiter=limit=0.66:attack=2:release=60:level=false" -c:a aac -b:a 192k -ar 48000 -movflags +faststart $o
echo "ORDER $ORDER"
echo "FILM $o $(stat -c %s $o) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $o) $(md5sum $o | cut -c1-32)"
echo JOIN-END
