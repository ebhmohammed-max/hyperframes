# AU001 STATUS (rebuilt every turn — Anawarana playbook §18)

**State:** **MASTER DELIVERED (2026-12-12)** — render `renders/au001_2026-12-12_08-20-34.mp4` (236.4 MB, 360.000000 s) → all playbook gates PASS (decode 0, −14.4 LUFS/−2.5 dBTP, blackdetect 0 seg, no silence holes) → `hyperframes check` ALL GREEN (contrast 57/57) → split + relay to Drive `11_Rendered_Videos` as `AU001_MASTER.mp4.part0/1/2`, every part md5 read back from Drive and matching local (full master md5 `97d14046462314b6e922fc86f6e56dca`, reassembly verified locally) → rejected pre-rebuild v2 trashed. See `docs/REASSEMBLY.md`.
**Next:** Drive bundle backup → milestone note → wait for "Let's move on to the next" (Two-Question Protocol §22). Still missing (optional): s7-12 still, stills_plan.md.

## Rebuild recipe (post-reset, verified)
```bash
# toolchain (/tmp is wiped on sandbox reset)
cd /tmp/hf && npm i hyperframes@0.10.34 @sparticuz/chromium puppeteer-core ffprobe-static
pip install --target /tmp/pylibs numpy pillow imageio-ffmpeg
# chromium libs: node zlib.brotliDecompressSync on node_modules/@sparticuz/chromium/bin/{al2023,fonts}.tar.br
#   extract al2023 -> /tmp/al2023/lib, fonts -> /tmp/fonts
# executable: require('@sparticuz/chromium').default.executablePath()  (bare require, cwd=/tmp/hf)
# ffmpeg: ln -s /tmp/pylibs/imageio_ffmpeg/binaries/ffmpeg-linux-x86_64-v9.0.2 /tmp/bin/ffmpeg
# ffprobe: ln -s /tmp/hf/node_modules/ffprobe-static/bin/linux/x64/ffprobe /tmp/bin/ffprobe
# vk icd: /tmp/vk_swiftshader_icd.json -> libvk_swiftshader.so
source .au_tools/env.sh   # PATH, LD_LIBRARY_PATH, PYTHONPATH, FONTCONFIG_PATH, HYPERFRAMES_BROWSER_PATH
```

## Commands
```bash
cd atlas-understory-studio/animator/au001
npx -y hyperframes@0.10.34 lint                 # gates: 0/0
npx -y hyperframes@0.10.34 check --at 5,21,43,62,90,110,127,150,205,250,275,310,335,347,357 --no-cache
node script/build.mjs && python3 script/align.py   # text + alignment (PYTHONPATH=/tmp/pylibs)
node script/gencaps.mjs                             # captions from align.json
node tools/imgbed_build.mjs                         # beds (idempotent)
bash tools_mix.sh                                   # au001_mix.wav (360.000000 s)
npx -y hyperframes@0.10.34 render --quality looks --crf 18
```

## Loss log
- D-019: first sandbox wipe (root docs, toolchain, project clone) — recovered from origin + bundle h.
- D-020: platform history rewrite + workspace reset — project recovered from bundle h; script layer rebuilt from docs/script.md (char totals match); s0–s3 stills regenerated; post-d92211c artifacts (script/, caps, beds, mix) rebuilt from session context.
- **Rule:** bundle the project to Drive after EVERY turn; commit AND push root every turn.
