#!/bin/bash
# Render EP04 clips that are not yet in out/renders/ (about 2.5 s of work per film second).
#   bash tools/render.sh [clips…]   e.g.  bash tools/render.sh N01 TITLE
#   bash tools/render.sh all        every clip: N01 … N12 TITLE END
# Before: . /tmp/hfenv.sh (browser + ffprobe + hyperframes on PATH); narration in narration/;
# plates in shared/plates; node film/gen.mjs <clips>.
#
# hyperframes 0.10 serves assets over HTTP and does not follow the old `assets -> ../../shared`
# symlink (404 on gsap.min.js), so every composition gets a real copy under film/<clip>/assets.
set -u
cd "$(dirname "$0")/.."
mkdir -p out/renders
if [ "${1:-all}" = all ]; then
  set -- N01 N02 N03 N04 N05 N06 N07 N08 N09 N10 N11 N12 TITLE END
fi
for c in "$@"; do
  o=$PWD/out/renders/$c.mp4
  [ -s "$o" ] && { echo "skip $c"; continue; }
  [ -f "film/$c/index.html" ] || { echo "NOBUILD $c (run: node film/gen.mjs $c)"; continue; }
  t0=$(date +%s)
  (cd "film/$c" && hyperframes render --quality looks --crf 18 --output "/tmp/render_$c.mp4" > "/tmp/render_$c.log" 2>&1)
  if [ -s "/tmp/render_$c.mp4" ]; then
    mv "/tmp/render_$c.mp4" "$o"
    echo "DONE $c $(( $(date +%s) - t0 ))s $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$o")"
  else
    echo "FAIL $c"; tail -6 "/tmp/render_$c.log"
  fi
done
echo QUEUE-END
