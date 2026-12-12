#!/bin/bash
# fs.sh <clip> <name>: frame sheet of a rendered clip, twelve frames spread over the times that tools/pl.py gives.
# Writes ../../google_drive/_tmp_e36_<name>.jpg
cd "$(dirname "$0")/.." && . /tmp/hfenv.sh
F=$(python3 tools/pl.py "$1" | tail -1 | sed 's/.*frames: //')
T=$(python3 -c "
import sys; f=sys.argv[1:]; n=len(f); print(' '.join(f[round(i*(n-1)/11)] for i in range(12)))" $F)
$PY tools/frames.py out/renders/$1.mp4 ../../google_drive/_tmp_e36_$2.jpg $T 2>&1 | tail -1
echo "$1 frames: $T"; ls -la out/renders/$1.mp4 | awk '{print $5}'
