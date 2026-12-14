#!/usr/bin/env bash
# QC the joined master. Every number in STATUS/PUBLISH comes from this run.
#   bash tools/qc.sh
set -euo pipefail
cd "$(dirname "$0")/.."
. /tmp/hfenv.sh
M=$(ls out/final/EP05_Antikythera_FULL_1080p.mp4 2>/dev/null || true)
[ -n "$M" ] || { echo "NO MASTER — run tools/join.sh first"; exit 1; }

echo "== container"
ffprobe -v error -show_entries format=duration,size,bit_rate:stream=codec_name,width,height,r_frame_rate,bit_rate,channels,sample_rate -of default=nw=1 "$M"

echo "== decode (must print nothing)"
ffmpeg -v error -i "$M" -f null - && echo "decode clean"

echo "== loudness (target -14 LUFS +/-0.5, true peak <= -1 dBFS)"
ffmpeg -hide_banner -nostats -i "$M" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+I:|^\s+Peak:|LRA:" | tr -s ' '

echo "== black segments (>=0.4 s)"
ffmpeg -hide_banner -nostats -i "$M" -vf blackdetect=d=0.4:pix_th=0.06 -f null - 2>&1 | grep -E "black_start" || echo "none"

echo "== silence (>=1.2 s below -45 dB)"
ffmpeg -hide_banner -nostats -i "$M" -af silencedetect=n=-45dB:d=1.2 -f null - 2>&1 | grep -E "silence_start" || echo "none"

echo "== md5"
md5sum "$M"
echo QC-END
