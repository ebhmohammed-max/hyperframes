#!/bin/bash
# Frame sheet of a rendered clip at the moments the generator listed (film/<clip>/stills.json), at most 15, evenly thinned.
#   bash tools/fsheet.sh N02   → <repo>/google_drive/_E42F_N02.jpg
cd "$(dirname "$0")/.."
T=$(python3 -c "
import json,sys
t=[x[0] for x in json.load(open('film/$1/stills.json'))]
k=max(1,-(-len(t)//15)); print(' '.join(str(x) for x in t[::k][:15]))")
bash tools/frames.sh $1 _E42F_$1 $T
