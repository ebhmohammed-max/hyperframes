#!/usr/bin/env bash
# Regenerate the proof's SFX with ffmpeg (repo keeps scripts, not audio binaries).
set -euo pipefail
cd "$(dirname "$0")/assets/audio"
FF="${AU_FFMPEG:-ffmpeg}"
$FF -v error -y -f lavfi -i "anoisesrc=color=brown:duration=15:seed=7" -af "lowpass=f=180,volume=0.05" room_tone.wav
$FF -v error -y -f lavfi -i "sine=frequency=64:duration=0.4" -f lavfi -i "anoisesrc=color=white:duration=0.12:seed=3" \
  -filter_complex "[0:a]volume=1.4,afade=t=out:st=0.05:d=0.35[a];[1:a]lowpass=f=900,volume=0.8,afade=t=out:st=0.02:d=0.1[b];[a][b]amix=inputs=2" stamp.wav
$FF -v error -y -f lavfi -i "anoisesrc=color=white:duration=0.7:seed=11" \
  -af "highpass=f=600,afade=t=in:st=0:d=0.35,afade=t=out:st=0.35:d=0.35,volume=0.35" whoosh.wav
$FF -v error -y -f lavfi -i "sine=frequency=1500:duration=0.07" -af "afade=t=out:st=0.01:d=0.06,volume=0.4" tick.wav
$FF -v error -y -f lavfi -i "sine=frequency=180:duration=0.5" -af "afade=t=in:st=0:d=0.02,afade=t=out:st=0.08:d=0.42,volume=0.5" hit.wav
echo "sfx regenerated"
