#!/bin/bash
# 16 frames of a rendered clip on one sheet, for a look after the render: bash tools/clipframes.sh <clip> → tmp/fr_<clip>.jpg
. /tmp/hfenv.sh; cd "$(dirname "$0")/.."; c=$1; mkdir -p tmp
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/renders/$c.mp4)
for i in $(seq 0 15); do t=$(python3 -c "print(round(2.5+($d-3.2)*$i/15,2))"); ffmpeg -v error -y -ss $t -i out/renders/$c.mp4 -frames:v 1 -vf scale=640:360 tmp/_cf_$i.jpg; done
$PY - "$c" <<'PY'
import sys
from PIL import Image
im=Image.new("RGB",(4*640,4*360))
for k in range(16): im.paste(Image.open(f"tmp/_cf_{k}.jpg"),((k%4)*640,(k//4)*360))
im.save(f"tmp/fr_{sys.argv[1]}.jpg",quality=85)
PY
ls -la out/renders/$c.mp4
