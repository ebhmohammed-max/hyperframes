#!/bin/bash
# Atlas Studio — video production toolchain builder (idempotent).
#
# Rebuilds everything the sandbox needs to render HyperFrames videos from scratch:
#   ffmpeg + ffprobe (static, from PyPI/npm), Chromium 158 with bundled NSS libs,
#   fonts and SwiftShader (from npm @sparticuz/chromium), the hyperframes CLI
#   wrappers, and the local HTTPS registry bridge (github raw + CDN are blocked
#   in this sandbox; the bridge serves the repo's own 449-item registry).
#
# Run:  bash atlas-studio/setup/setup-video-env.sh [--verify]
# Takes ~3 min on a fresh sandbox, seconds when everything is in place.
# Safe to re-run at any time; nothing under /home/user/hyperframes is touched
# except reading registry/ (the bridge is read-only).
set -e

TOOLS=/home/user/.video-tools
BRIDGE_DIR=$TOOLS/registry-bridge
REPO=/home/user/hyperframes
WANT_VERIFY=0
[ "${1:-}" = "--verify" ] && WANT_VERIFY=1

mkdir -p "$TOOLS/bin" "$TOOLS/nsslibs"

echo "== 1/6 FFmpeg + FFprobe =="
if [ ! -x "$TOOLS/bin/ffmpeg" ]; then
  echo "   downloading imageio-ffmpeg wheel (static ffmpeg) from PyPI..."
  (cd "$TOOLS" && pip3 download imageio-ffmpeg --no-deps -d . -q)
  (cd "$TOOLS" && python3 -m zipfile -e imageio_ffmpeg-*.whl wheel-unpack/)
  FF=$(find "$TOOLS/wheel-unpack" -name "ffmpeg-linux-*" | head -1)
  cp "$FF" "$TOOLS/bin/ffmpeg"; chmod +x "$TOOLS/bin/ffmpeg"
fi
if [ ! -x "$TOOLS/bin/ffprobe" ]; then
  echo "   downloading static ffprobe from npm (@ffprobe-installer)..."
  (cd "$TOOLS" && npm pack @ffprobe-installer/linux-x64 --silent >/dev/null)
  mkdir -p "$TOOLS/ffprobe-pkg"
  (cd "$TOOLS" && tar -xzf ffprobe-installer-linux-x64-*.tgz -C ffprobe-pkg)
  cp "$TOOLS/ffprobe-pkg/package/ffprobe" "$TOOLS/bin/ffprobe"; chmod +x "$TOOLS/bin/ffprobe"
fi
echo "   ffmpeg $($TOOLS/bin/ffmpeg -version 2>/dev/null | head -1 | cut -d' ' -f1-3)"

echo "== 2/6 Chromium 158 + libraries =="
if [ ! -x "$TOOLS/chromium/chromium" ]; then
  mkdir -p "$TOOLS/chromium-pkg"
  (cd "$TOOLS/chromium-pkg"
    [ -f package.json ] || npm init -y >/dev/null 2>&1
    npm install @sparticuz/chromium --no-audit --no-fund --silent
    mkdir -p "$TOOLS/chromium"
    TMPDIR="$TOOLS/chromium" node - << 'JS'
import { inflate } from "@sparticuz/chromium";
const t = "/home/user/.video-tools/chromium";
const p = "/home/user/.video-tools/chromium-pkg/node_modules/@sparticuz/chromium/bin";
await inflate(`${p}/chromium.br`);       console.log("chromium");
await inflate(`${p}/fonts.tar.br`);      console.log("fonts");
await inflate(`${p}/swiftshader.tar.br`);console.log("swiftshader");
await inflate(`${p}/al2023.tar.br`);     console.log("nss libs");
JS
  )
fi
# Minimal NSS library dir (only what the system lacks; avoids expat/fontconfig clashes)
cd "$TOOLS/chromium/al2023/lib" 2>/dev/null || true
for lib in libnss3.so libnspr4.so libnssutil3.so libplc4.so libplds4.so libsmime3.so libssl3.so libnssckbi.so libfreebl3.so libsoftokn3.so; do
  [ -f "$lib" ] && ln -sf "$(pwd)/$lib" "$TOOLS/nsslibs/$lib"
done
# fontconfig expects the Lambda layout /tmp/fonts -> fonts dir
[ -e /tmp/fonts ] || ln -sfn "$TOOLS/chromium/fonts" /tmp/fonts
mkdir -p /tmp/fonts-cache 2>/dev/null || true
echo "   $($TOOLS/chromium/chromium --version 2>/dev/null || echo 'chromium (not yet runnable)')"

echo "== 3/6 Python helpers =="
if [ ! -x "$TOOLS/venv/bin/python" ]; then
  python3 -m venv "$TOOLS/venv"
  "$TOOLS/venv/bin/pip" -q install pillow pypdf numpy
fi

echo "== 4/6 Launchers and CLI wrapper =="
cat > "$TOOLS/bin/chromium" << 'EOF'
#!/bin/sh
# Chromium 158 launcher for HyperFrames in this sandbox.
# Self-contained: NSS libs (missing from system), fontconfig fonts, SwiftShader GL.
export LD_LIBRARY_PATH="/home/user/.video-tools/nsslibs:/home/user/.video-tools/chromium${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"
export FONTCONFIG_PATH="/home/user/.video-tools/chromium/fonts"
export VK_ICD_FILENAMES="/home/user/.video-tools/chromium/vk_swiftshader_icd.json"
[ -e /tmp/fonts ] || ln -sfn /home/user/.video-tools/chromium/fonts /tmp/fonts
mkdir -p /tmp/fonts-cache 2>/dev/null
exec /home/user/.video-tools/chromium/chromium "$@"
EOF
chmod +x "$TOOLS/bin/chromium"

cat > "$TOOLS/bin/hf" << 'EOF'
#!/bin/sh
# HyperFrames CLI wrapper with the sandbox environment configured.
export HYPERFRAMES_BROWSER_PATH="/home/user/.video-tools/bin/chromium"
export HYPERFRAMES_FFMPEG_PATH="/home/user/.video-tools/bin/ffmpeg"
export HYPERFRAMES_FFPROBE_PATH="/home/user/.video-tools/bin/ffprobe"
export NODE_EXTRA_CA_CERTS="/home/user/.video-tools/registry-bridge/registry-bridge.crt"
export PUPPETEER_SKIP_DOWNLOAD=1
export PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=1
export DO_NOT_TRACK=1
export HF_OFFLINE_REGISTRY=1
exec npx -y hyperframes "$@"
EOF
chmod +x "$TOOLS/bin/hf"

# System-wide symlinks when sudo allows it (PATH convenience); .video-tools/bin is the fallback.
if command -v sudo >/dev/null 2>&1 && sudo -n true 2>/dev/null; then
  for b in ffmpeg ffprobe chromium hf; do sudo ln -sf "$TOOLS/bin/$b" "/usr/local/bin/$b"; done
fi

echo "== 5/6 Registry bridge (offline catalog + add) =="
mkdir -p "$BRIDGE_DIR"
cp "$REPO/atlas-studio/setup/registry-bridge-server.mjs" "$BRIDGE_DIR/server.mjs"
if [ ! -f "$BRIDGE_DIR/registry-bridge.crt" ]; then
  openssl req -x509 -newkey rsa:2048 -keyout "$BRIDGE_DIR/registry-bridge.key" \
    -out "$BRIDGE_DIR/registry-bridge.crt" -days 3650 -nodes -subj "/CN=localhost" \
    -addext "subjectAltName=DNS:localhost,IP:127.0.0.1" >/dev/null 2>&1
fi
if ! curl -sk -m 3 https://localhost:8788/registry.json >/dev/null 2>&1; then
  (cd "$BRIDGE_DIR" && nohup node server.mjs > /tmp/registry-bridge.log 2>&1 & echo $! > /tmp/registry-bridge.pid)
  sleep 2
fi
if curl -sk -m 3 https://localhost:8788/registry.json >/dev/null 2>&1; then
  echo "   registry bridge up: https://localhost:8788 (use in hyperframes.json)"
else
  echo "   WARNING: registry bridge not reachable — hf add will fail"
fi

echo "== 6/6 Agent skills =="
mkdir -p /home/user/.agents/skills
for s in hyperframes hyperframes-cli hyperframes-registry media-use figma slideshow remotion-to-hyperframes reverse-any-video; do
  if [ ! -d "/home/user/.agents/skills/$s" ] && [ -d "$REPO/skills/$s" ]; then
    cp -r "$REPO/skills/$s" /home/user/.agents/skills/
  fi
done
echo "   $(ls /home/user/.agents/skills | wc -l) skills in ~/.agents/skills"

if [ "$WANT_VERIFY" = "1" ]; then
  echo "== Verify: hyperframes doctor =="
  "$TOOLS/bin/hf" doctor 2>&1 | grep -E "✓|✗|!" | head -25
  echo "== Verify: registry bridge =="
  curl -sk -m 5 https://localhost:8788/blocks/data-chart/registry-item.json | head -4
  echo
fi

cat << 'EOF'

Toolchain ready.
  Use:        hf <command>            (hyperframes CLI, env pre-configured)
  Browser:    /home/user/.video-tools/bin/chromium
  Registry:   set "registry": "https://localhost:8788" in each project's hyperframes.json
  Fast render flags: --browser-gpu --no-low-memory-mode  (BeginFrame capture, ~3-4x faster)
EOF
