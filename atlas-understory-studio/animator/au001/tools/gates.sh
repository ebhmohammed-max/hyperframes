#!/usr/bin/env bash
# gates.sh — Anawarana §16 master QC suite. Usage: bash tools/gates.sh <file.mp4>
set -euo pipefail
F="${1:-renders/au001.mp4}"
echo "=== GATES: $F ==="
echo "--- 1. decode (0 errors) ---"
DEC=$(ffmpeg -v error -i "$F" -f null - 2>&1 | wc -l); echo "decode error lines: $DEC"
[ "$DEC" -eq 0 ] || { echo "FAIL decode"; exit 1; }
echo "--- 2. loudness ebur128 (target -14 LUFS ±0.5, TP <= -1 dBFS) ---"
ffmpeg -i "$F" -af ebur128=peak=true -f null - 2>&1 | tail -14
echo "--- 3. blackdetect pix_th=0.06 d=0.4 (only end-card fade allowed) ---"
ffmpeg -i "$F" -vf "blackdetect=d=0.4:pix_th=0.06" -an -f null - 2>&1 | grep -E "black_start" || echo "(no black segments)"
echo "--- 4. per-clip silencedetect n=-45dB d=1.2 (quietest ~-45..-50, not -91) ---"
ffmpeg -i "$F" -af silencedetect=n=-45dB:d=1.2 -f null - 2>&1 | grep -E "silence_" | head -20 || echo "(no silence holes)"
echo "--- 5. ffprobe spec ---"
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,avg_frame_rate,sample_rate,channels -of default=nw=1 "$F"
echo "--- 6. md5 ---"
md5sum "$F"
echo "=== GATES DONE ==="
