#!/usr/bin/env bash
# Bootstrap the Atlas Understory toolchain inside the sandbox.
# Idempotent: safe to rerun. Only uses registry.npmjs.org / pypi.org / github.com.
set -euo pipefail
REPO="$(cd "$(dirname "$0")/.." && pwd)"
TOOLS="$REPO/.tools"
mkdir -p "$TOOLS"
cd "$TOOLS"

# 1) ffmpeg + ffprobe (static builds shipped inside npm tarballs — no postinstall downloads)
if [ ! -x "$TOOLS/ffmpeg" ]; then
  printf '{"name":"au-tools","version":"1.0.0","private":true}\n' > package.json
  npm install @ffmpeg-installer/ffmpeg @ffprobe-installer/ffprobe --no-audit --no-fund
  ln -sf "$(node -p "require('@ffmpeg-installer/ffmpeg').path")" ffmpeg
  ln -sf "$(node -p "require('@ffprobe-installer/ffprobe').path")" ffprobe
fi

# 2) chromium (npm-shipped binary) + its NSS libs
if [ ! -x "$TOOLS/chromium" ]; then
  npm install @sparticuz/chromium puppeteer-core --no-audit --no-fund
  node -e "require('@sparticuz/chromium').default.executablePath().then(p=>console.log(p))" >/dev/null
  ln -sf /tmp/chromium chromium
  if [ ! -f /tmp/al2023/lib/libnss3.so ]; then
    node -e 'const z=require("zlib"),fs=require("fs");fs.writeFileSync("/tmp/al2023.tar",z.brotliDecompressSync(fs.readFileSync("node_modules/@sparticuz/chromium/bin/al2023.tar.br")))'
    mkdir -p /tmp/al2023 && tar -xf /tmp/al2023.tar -C /tmp/al2023
  fi
fi

# 3) fonts: DejaVu already present; fetch open-licensed display/text faces from google/fonts when needed
mkdir -p "$REPO/assets/fonts"

cat > "$REPO/tools/env.sh" <<'ENV'
export PATH="$REPO/.tools:$PATH" 2>/dev/null || true
ENV
# (real env written below with absolute paths)
cat > "$REPO/tools/env.sh" <<ENV
export AU_TOOLS="$TOOLS"
export PATH="\$AU_TOOLS:\$PATH"
export LD_LIBRARY_PATH="/tmp/al2023/lib:\${LD_LIBRARY_PATH:-}"
export HYPERFRAMES_BROWSER_PATH="/tmp/chromium"
export HYPERFRAMES_FFMPEG_PATH="\$AU_TOOLS/ffmpeg"
export HYPERFRAMES_FFPROBE_PATH="\$AU_TOOLS/ffprobe"
export HYPERFRAMES_SKIP_SKILLS=1 DO_NOT_TRACK=1 HYPERFRAMES_NO_UPDATE_CHECK=1
ENV
echo "bootstrap complete: source $REPO/tools/env.sh"
