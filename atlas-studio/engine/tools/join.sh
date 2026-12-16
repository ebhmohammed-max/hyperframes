#!/bin/bash
# Join rendered clips in episode order, one measured gain + limiter, print size/duration/md5.
#   bash engine/tools/join.sh <episode-dir> [clips...]  -> out/final/<episode-id>.mp4
ENV=/home/user/.video-tools/bin
export HYPERFRAMES_FFMPEG_PATH="$ENV/ffmpeg" HYPERFRAMES_FFPROBE_PATH="$ENV/ffprobe"
set -e
ROOT="$1"; shift
EP=$(python3 -c "import json;print(json.load(open('$ROOT/episode.json'))['id'])")
mkdir -p "$ROOT/out/final"
[ -f "$ROOT/tools/gain.txt" ] || echo "0" > "$ROOT/tools/gain.txt"
G=$(cat "$ROOT/tools/gain.txt")
: > "$ROOT/out/final/join.txt"
for c in "$@"; do
  [ -s "$ROOT/out/renders/$c.mp4" ] || { echo "MISSING $c"; exit 1; }
  echo "file '../renders/$c.mp4'" >> "$ROOT/out/final/join.txt"
done
o="$ROOT/out/final/${EP}_1080p.mp4"
ffmpeg -nostdin -hide_banner -loglevel warning -y -f concat -safe 0 -i "$ROOT/out/final/join.txt" \
  -map 0:v:0 -map 0:a:0 -c:v copy \
  -af "volume=${G}dB,alimiter=limit=0.84:attack=2:release=60:level=false" \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$o"
echo "FILM $o $(stat -c %s "$o") $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$o") $(md5sum "$o" | cut -c1-32)"
"$ENV/ffmpeg" -nostdin -hide_banner -nostats -i "$o" -af ebur128=peak=true -f null - 2>&1 | grep -A 12 "Summary" | grep -E "I:|Peak:" | head -4
echo JOIN-END
