# python3 tools/setid.py N27 <id> [note]   -> moves the clip out of a pending row of the Clips table into its own done row
import sys,re
c,i=sys.argv[1],sys.argv[2]; note=sys.argv[3] if len(sys.argv)>3 else ""
p='STATUS.md'; s=open(p,encoding='utf-8').read().split('\n')
import subprocess
d=float(subprocess.run(['/tmp/hfbin/ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'out/renders/{c}.mp4'],capture_output=True,text=True).stdout or 0)
row=f"| {c} | {d:.1f} | **rendered, frames checked, in `clips_work`** (`{c}.mp4` `{i}`){note} |"
k=max(n for n,l in enumerate(s) if 'in `clips_work`' in l and l.startswith('| '))
s.insert(k+1,row)
open(p,'w',encoding='utf-8').write('\n'.join(s)); print(row)
