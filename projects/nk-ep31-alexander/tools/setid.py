# python3 /tmp/setid.py N27 <id> [note]   -> moves the clip out of a pending row of the Clips table into its own done row
import sys,re
c,i=sys.argv[1],sys.argv[2]; note=sys.argv[3] if len(sys.argv)>3 else ""
p='STATUS.md'; s=open(p,encoding='utf-8').read().split('\n')
import json
A=json.load(open('narration/align.json'))
YEAR="N03 N07 N09 N12 N14 N18 N22 N25 N27 N29 N32 N36 N38 N41 N44".split()
row=f"| {c} | {A[c]['dur']:.1f} | **rendered, frames checked, in `clips_work`** (`{c}.mp4` `{i}`){note} |"
k=max(n for n,l in enumerate(s) if 'in `clips_work`' in l and l.startswith('| '))
s.insert(k+1,row)
open(p,'w',encoding='utf-8').write('\n'.join(s)); print(row)
