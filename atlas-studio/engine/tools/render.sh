#!/bin/bash
# Render episode clips not yet in out/renders/.
#   bash engine/tools/render.sh <episode-dir> [clip ids...]
# Requires the toolchain: bash atlas-studio/setup/setup-video-env.sh first.
ENV=/home/user/.video-tools/bin
export HYPERFRAMES_BROWSER_PATH="$ENV/chromium" HYPERFRAMES_FFMPEG_PATH="$ENV/ffmpeg" HYPERFRAMES_FFPROBE_PATH="$ENV/ffprobe"
export NODE_EXTRA_CA_CERTS=/home/user/.video-tools/registry-bridge/registry-bridge.crt
ROOT=$(realpath "$1"); shift
[ -z "$ROOT" ] && { echo "usage: render.sh <episode-dir> [clips...]"; exit 1; }
mkdir -p "$ROOT/out/renders"
for c in "$@"; do
  o="$ROOT/out/renders/$c.mp4"
  [ -s "$o" ] && { echo "skip $c"; continue; }
  t0=$(date +%s)
  (cd "$ROOT/film/$c" && npx -y hyperframes render --quality looks --crf 18 --browser-gpu --no-low-memory-mode --output "$o" > "/tmp/render_$c.log" 2>&1)
  if [ -s "$o" ]; then
    echo "DONE $c $(( $(date +%s) - t0 ))s $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$o")"
  else
    echo "FAIL $c"; tail -5 "/tmp/render_$c.log"
  fi
done
echo QUEUE-END
