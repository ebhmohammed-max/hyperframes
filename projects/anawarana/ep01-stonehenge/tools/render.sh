#!/bin/bash
# Render film clips that are not yet in out/renders/ (about 6 to 7 s of work per film second).
#   bash tools/render.sh [clips…]   e.g.  bash tools/render.sh N01 TITLE
#   bash tools/render.sh all        every clip: N01 N02 … N09 TITLE END
# Before: bash tools/setup.sh (toolchain); narration mp3s in narration/; stills in out/img
# (shots/EP01_NNN_*.jpg copied as NNN.jpg); node film/gen.mjs <clips>.
. /tmp/hfenv.sh
cd "$(dirname "$0")/.."
ln -sfn ../narration shared/vo; ln -sfn ../out/img shared/plates
mkdir -p out/renders
if [ "$1" = all ]; then set -- N01 N02 N03 N04 N05 N06 N07 N08 N09 TITLE END; fi
for c in "$@"; do
  o=$PWD/out/renders/$c.mp4
  [ -s "$o" ] && { echo "skip $c"; continue; }
  t0=$(date +%s)
  (cd film/$c && hyperframes render --quality looks --crf 18 --output /tmp/render_$c.mp4 > /tmp/render_$c.log 2>&1)
  if [ -s /tmp/render_$c.mp4 ]; then mv /tmp/render_$c.mp4 "$o"; echo "DONE $c $(( $(date +%s) - t0 ))s $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$o")"
  else echo "FAIL $c"; tail -5 /tmp/render_$c.log; fi
done
echo QUEUE-END
