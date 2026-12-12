#!/usr/bin/env bash
# bootstrap.sh — rebuild the /tmp toolchain after a sandbox reset (PLAYBOOK §9). Idempotent; ~2 min.
#   bash projects/anawarana/tools/bootstrap.sh      then:  . /tmp/hfenv.sh
# Installs under /tmp only (no sudo, no apt): hyperframes CLI, a headless Chromium with its shared
# libs, ffprobe, ffmpeg (from imageio-ffmpeg), and numpy/pillow for the image tools.
set -euo pipefail
mkdir -p /tmp/hf && cd /tmp/hf
[ -f package.json ] || npm init -y >/dev/null
mkdir -p /tmp/hfbin
echo "[bootstrap] npm install"; npm i hyperframes@0.10.29 @sparticuz/chromium puppeteer-core ffprobe-static > /tmp/hf/npm.log 2>&1 || { tail -5 /tmp/hf/npm.log; exit 1; }
echo "[bootstrap] pip install"; python3 -m pip install -q --target /tmp/pylibs numpy pillow imageio-ffmpeg brotli > /tmp/hf/pip.log 2>&1 || { tail -5 /tmp/hf/pip.log; exit 1; }
echo "[bootstrap] chromium unpack + shared libs"
node -e '
const c = require("@sparticuz/chromium").default; const fs = require("fs"); const zlib = require("zlib");
(async () => {
  fs.copyFileSync(await c.executablePath(), "/tmp/chromium"); fs.chmodSync("/tmp/chromium", 0o755);
  fs.mkdirSync("/tmp/al2023libs", { recursive: true });
  fs.writeFileSync("/tmp/al2023.tar", zlib.brotliDecompressSync(fs.readFileSync("/tmp/hf/node_modules/@sparticuz/chromium/bin/al2023.tar.br")));
  console.log("chromium + libs unpacked");
})();
'
tar -xf /tmp/al2023.tar -C /tmp/al2023libs
mkdir -p /tmp/hfbin
ln -sf /tmp/pylibs/imageio_ffmpeg/binaries/ffmpeg-linux-x86_64-* /tmp/hfbin/ffmpeg
ln -sf /tmp/hf/node_modules/ffprobe-static/bin/linux/x64/ffprobe /tmp/hfbin/ffprobe
cat > /tmp/hfenv.sh <<SH
# sourced by every build/render command (PLAYBOOK §9)
export PATH=/tmp/hf/node_modules/.bin:/tmp/hfbin:\$PATH
export PYTHONPATH=/tmp/pylibs
export CHROME_PATH=/tmp/chromium
export PUPPETEER_EXECUTABLE_PATH=/tmp/chromium
export LD_LIBRARY_PATH=/tmp/al2023libs/lib:/tmp
export VK_ICD_FILENAMES=/tmp/vk_swiftshader_icd.json
SH
. /tmp/hfenv.sh
echo "[bootstrap] ffmpeg:    $(ffmpeg -version 2>/dev/null | head -1)"
echo "[bootstrap] chromium:  $(/tmp/chromium --headless --no-sandbox --version 2>&1 | head -1)"
echo "[bootstrap] python:    $(python3 -c 'import numpy, PIL; print(numpy.__version__, PIL.__version__)')"
echo "[bootstrap] hyperframes: $(hyperframes --version 2>&1 | head -1)"
echo BOOTSTRAP-DONE
