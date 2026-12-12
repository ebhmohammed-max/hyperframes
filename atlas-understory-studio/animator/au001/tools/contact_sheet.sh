#!/usr/bin/env bash
# contact_sheet.sh — playbook §16: frame every ~22 s, tiled 4 across, timestamped.
# Usage: bash tools/contact_sheet.sh <file.mp4> [out.jpg]
set -euo pipefail
F="${1:-renders/au001.mp4}"
OUT="${2:-.au_scratch/contact_sheet.jpg}"
mkdir -p "$(dirname "$OUT")/cs"
rm -f "$(dirname "$OUT")/cs"/*.jpg
# extract one frame every 22 s with a drawtext timestamp, then tile 4x
ffmpeg -y -v error -i "$F" -vf "fps=1/22,drawtext=text='%{pts\:hms}':x=12:y=12:fontsize=36:fontcolor=white:box=1:boxcolor=black@0.6:boxborderw=8,scale=480:270,tile=4x4:padding=4:color=0x101410" -frames:v 1 "$OUT"
echo "sheet: $OUT"
