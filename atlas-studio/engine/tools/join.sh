#!/bin/bash
# Join rendered clips in episode order, loudness-normalized to -14 LUFS / -1.5 dBTP
# (two-pass EBU R128 loudnorm; this ffmpeg build's alimiter is unreliable — measured
# empirically, see EP001 turn log), then AAC 192k. Prints size/duration/md5 + loudness.
#   bash engine/tools/join.sh <episode-dir> [clips...]  -> out/final/<episode-id>_1080p.mp4
ENV=/home/user/.video-tools/bin
export HYPERFRAMES_FFMPEG_PATH="$ENV/ffmpeg" HYPERFRAMES_FFPROBE_PATH="$ENV/ffprobe"
set -e
ROOT="$1"; shift
EP=$(python3 -c "import json;print(json.load(open('$ROOT/episode.json'))['id'])")
mkdir -p "$ROOT/out/final"
: > "$ROOT/out/final/join.txt"
for c in "$@"; do
  [ -s "$ROOT/out/renders/$c.mp4" ] || { echo "MISSING $c"; exit 1; }
  echo "file '../renders/$c.mp4'" >> "$ROOT/out/final/join.txt"
done
o="$ROOT/out/final/${EP}_1080p.mp4"

# pass 1: measure
M=$("$ENV/ffmpeg" -nostdin -hide_banner -f concat -safe 0 -i "$ROOT/out/final/join.txt" \
  -map 0:a:0 -af loudnorm=I=-14:TP=-1.5:LRA=20:print_format=json -f null - 2>&1)
J=$(echo "$M" | python3 -c "
import sys, re, json
t = sys.stdin.read()
m = re.search(r'\{[^{}]*\"input_i\"[^{}]*\}', t, re.S)
d = json.loads(m.group(0))
print(d['input_i'], d['input_tp'], d['input_lra'], d['input_thresh'])")
I=$(echo $J | cut -d' ' -f1); TP=$(echo $J | cut -d' ' -f2); LRA=$(echo $J | cut -d' ' -f3); TH=$(echo $J | cut -d' ' -f4)
echo "measured: I=$I TP=$TP LRA=$LRA thresh=$TH"

# pass 2: apply (linear when possible, dynamic otherwise)
"$ENV/ffmpeg" -nostdin -hide_banner -loglevel warning -y -f concat -safe 0 -i "$ROOT/out/final/join.txt" \
  -map 0:v:0 -map 0:a:0 -c:v copy \
  -af "loudnorm=I=-14:TP=-1.5:LRA=20:measured_I=$I:measured_TP=$TP:measured_LRA=$LRA:measured_thresh=$TH:offset=0:linear=true,aresample=48000" \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$o"

echo "FILM $o $(stat -c %s "$o") $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$o") $(md5sum "$o" | cut -c1-32)"
"$ENV/ffmpeg" -nostdin -hide_banner -nostats -i "$o" -af ebur128=peak=true -f null - 2>&1 | grep -A16 "Summary:" | grep -E "^\s+(I:|LRA:|Peak:)" | head -3
echo JOIN-END
