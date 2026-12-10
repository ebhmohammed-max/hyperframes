#!/bin/bash
# Frame-sheet QC: extract N evenly spaced frames per rendered clip into one contact sheet.
#   bash tools/sheet.sh            → out/qc/sheet_all.jpg   (all clips, 6 frames each)
#   bash tools/sheet.sh N03        → out/qc/sheet_N03.jpg   (one clip, 12 frames)
# Read the sheet image, then confirm captions/plates against align.json windows.
set -e
. /tmp/hfenv.sh
cd "$(dirname "$0")/.."
mkdir -p out/qc/sheet
if [ -n "$1" ]; then CLIPS="$1"; N=12; else CLIPS="N01 TITLE N02 N03 N04 N05 N06 N07 N08 N09 N10 N11 N12 N13 N14 N15 N16 END"; N=6; fi
for c in $CLIPS; do
  f=out/renders/$c.mp4; [ -s "$f" ] || { echo "missing $c"; continue; }
  d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")
  rm -f out/qc/sheet/${c}_*.jpg
  for i in $(seq 0 $((N-1))); do
    t=$(python3 -c "print(round($d*$i/$N + $d/$N/2, 2))")
    ffmpeg -nostdin -v error -y -ss $t -i "$f" -frames:v 1 -vf scale=480:-1 "out/qc/sheet/${c}_$(printf %02d $i).jpg"
  done
done
if [ -n "$1" ]; then
  OUT=out/qc/sheet_$1.jpg
  ffmpeg -nostdin -v error -y -pattern_type glob -i "out/qc/sheet/$1_*.jpg" -filter_complex "tile=4x3" "$OUT"
else
  # stack per-clip rows: tile each clip to 6x1, then vertically stack 11 rows (2 columns of 5/6)
  for c in $CLIPS; do ffmpeg -nostdin -v error -y -pattern_type glob -i "out/qc/sheet/${c}_*.jpg" -filter_complex "tile=6x1" "out/qc/sheet/row_$c.jpg" 2>/dev/null || true; done
  ffmpeg -nostdin -v error -y $(for c in $CLIPS; do echo -n "-i out/qc/sheet/row_$c.jpg "; done) \
    -filter_complex "$(i=0; for c in $CLIPS; do echo -n "[$i:v]"; i=$((i+1)); done)$(for c in $CLIPS; do echo -n ""; done)vstack=inputs=18 [v]" -map "[v]" out/qc/sheet_all.jpg 2>/dev/null || {
    # fallback: simple vertical stack in two halves
    ffmpeg -nostdin -v error -y -i out/qc/sheet/row_N01.jpg -i out/qc/sheet/row_TITLE.jpg -i out/qc/sheet/row_N02.jpg -i out/qc/sheet/row_N03.jpg -i out/qc/sheet/row_N04.jpg -i out/qc/sheet/row_N05.jpg -i out/qc/sheet/row_N06.jpg -i out/qc/sheet/row_N07.jpg -i out/qc/sheet/row_N08.jpg \
      -filter_complex "[0][1][2][3][4][5][6][7][8]vstack=inputs=9" out/qc/sheet_all_a.jpg
    ffmpeg -nostdin -v error -y -i out/qc/sheet/row_N09.jpg -i out/qc/sheet/row_N10.jpg -i out/qc/sheet/row_N11.jpg -i out/qc/sheet/row_N12.jpg -i out/qc/sheet/row_N13.jpg -i out/qc/sheet/row_N14.jpg -i out/qc/sheet/row_N15.jpg -i out/qc/sheet/row_N16.jpg -i out/qc/sheet/row_END.jpg \
      -filter_complex "[0][1][2][3][4][5][6][7][8]vstack=inputs=9" out/qc/sheet_all_b.jpg
    OUT="out/qc/sheet_all_a.jpg out/qc/sheet_all_b.jpg"
  }
fi
echo "SHEET: $OUT"
