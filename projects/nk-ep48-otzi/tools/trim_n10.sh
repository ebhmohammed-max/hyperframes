#!/bin/bash
# N10 as recorded ended "ரெண்டாவது சுமை: சோக்தியர்கள்." ("second load: the Sogdians"), while the list of loads in N01 and the
# opening of N11 name the second load "வணிகர்கள்" (merchants). The sentence was cut from the recording on 15 Dec 2026, in the
# pause before it (silence from 95.17 s to 95.55 s), instead of recording the clip again.
#   bash tools/trim_n10.sh    narration/orig/N10_full.mp3 (the take in EP45_part2_narration_N10-N19.zip) → narration/N10.mp3 (95.69 s)
# On Drive the cut file is EP45_N10_cut.mp3; after a wipe take that one, or run this on the full take.
. /tmp/hfenv.sh
cd "$(dirname "$0")/.."
ffmpeg -nostdin -v error -y -i narration/orig/N10_full.mp3 -af "atrim=0:95.40,afade=t=out:st=95.28:d=0.12,apad=pad_dur=0.25" -ar 44100 -ac 1 -b:a 64k narration/N10.mp3
ffprobe -v error -show_entries format=duration -of csv=p=0 narration/N10.mp3
