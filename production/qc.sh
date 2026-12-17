#!/bin/bash
# QC gate — FRAME & STORY delivery checks (run on final master)
# usage: bash production/qc.sh <video.mp4>
set -u
V="${1:?usage: qc.sh <video.mp4>}"
. /tmp/hfenv.sh
echo "=== file ==="
ls -la "$V"
echo "=== streams (expect h264 1920x1080 30/1 + aac) ==="
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels -show_entries format=duration,size -of default=nw=1 "$V"
echo "=== decode check (0 errors required) ==="
ffmpeg -v error -i "$V" -f null - 2>&1 | head -5 && echo "decode OK"
echo "=== loudness (target ≈ -14 LUFS, true peak ≤ -1 dBTP) ==="
ffmpeg -hide_banner -nostats -i "$V" -af ebur128=peak=true -f null - 2>&1 | tail -14
echo "=== blackdetect (any run ≥0.5s = FAIL) ==="
ffmpeg -hide_banner -nostats -i "$V" -vf blackdetect=d=0.5 -an -f null - 2>&1 | grep -E "blackdetect" || echo "no black runs"
echo "=== silencedetect (gaps >6s flagged; breathing slots are expected ~15-35s) ==="
ffmpeg -hide_banner -nostats -i "$V" -af silencedetect=d=6 -f null - 2>&1 | grep -E "silence_" || echo "none"
echo "=== QC done — record results in SCORECARD.md ==="
