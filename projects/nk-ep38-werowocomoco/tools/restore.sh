#!/bin/bash
# Files ignored by git (out/, *.zip, *.mp3 ...) are NOT kept between sessions here; untracked files that
# are not ignored are kept. So the pictures live outside the project's .gitignore, in
#   <repo>/google_drive/ep38_pics/raw/NNN.jpg  and  <repo>/google_drive/ep38_pics/cast/<key>.jpg
# and out/raw, out/cast are symlinks to them. This script relinks, unpacks any EP23 zips downloaded from
# the Drive images folder into <repo>/google_drive/, and rebuilds out/img and the contact sheets.
#   bash tools/restore.sh      (needs /tmp/nkvenv with pillow; bash tools/setup.sh builds everything)
set -e
cd "$(dirname "$0")/.."
GD=../../google_drive; ST=$GD/ep38_pics
mkdir -p $ST/raw $ST/cast out/sheets out/up out/renders
[ -e out/raw ] || ln -s ../$ST/raw out/raw
[ -e out/cast ] || ln -s ../$ST/cast out/cast
ln -sfn ../narration shared/vo; ln -sfn ../out/img shared/plates
for z in $GD/EP38_B*_images_*.zip; do
  [ -f "$z" ] || continue
  python3 - "$z" "$ST" <<'PY'
import sys, zipfile
z = zipfile.ZipFile(sys.argv[1])
for n in z.namelist():
    if n.startswith("cast_"):   # a likeness reference shipped inside a batch zip: cast_S_photo_reference_only.jpg -> cast/S_photo.jpg
        open(f"{sys.argv[2]}/cast/" + n[5:].replace("_reference_only", ""), "wb").write(z.read(n))
    elif n.startswith("EP38_"):
        open(f"{sys.argv[2]}/raw/{n.split('_')[1]}.jpg", "wb").write(z.read(n))
print("restored", sys.argv[1], len(z.namelist()))
PY
  rm -f "$z"
done
# Pictures made again are in EP38_B90_..., EP38_B91_..., EP38_B92_...: the loop above takes the zips in name order, so they are
# unpacked after B01-B08 and win. (The loop below is for zips named EP38_R*, which this film does not have.)
for z in $(ls $GD/EP38_R*_images_*.zip 2>/dev/null | sort); do
  python3 - "$z" "$ST" <<'PY'
import sys, zipfile
z = zipfile.ZipFile(sys.argv[1])
for n in z.namelist():
    open(f"{sys.argv[2]}/raw/{n.split('_')[1]}.jpg", "wb").write(z.read(n))
print("restored redo", sys.argv[1], len(z.namelist()))
PY
  rm -f "$z"
done
# Reproductions (look W): the source files come from EP38_works_src_*.zip; the mats are made again from them by tools/mat.py
# (so the zips EP38_B03_works_… and EP38_B08_works_…, which hold mats of the first, larger box, are not needed).
mkdir -p works/src
for WZ in $(ls $GD/EP38_works_src_*.zip 2>/dev/null | sort); do python3 - "$WZ" <<'PY'
import sys, zipfile, os
z = zipfile.ZipFile(sys.argv[1])
for n in z.namelist():
    if not n.endswith("/") and not n.endswith(".tsv"): open("works/src/" + os.path.basename(n), "wb").write(z.read(n))
print("restored sources", sys.argv[1], len(z.namelist()))
PY
rm -f "$WZ"; done
/tmp/nkvenv/bin/python tools/mat.py | grep -c . | sed 's/^/mats made: /'
# cast zips: EP38_cast.zip, then EP38_cast_v2.zip ... (the later one wins)
for CZ in $(ls $GD/EP38_cast*.zip 2>/dev/null | sort); do python3 - "$CZ" "$ST" <<'PY'
import sys, zipfile, os
z = zipfile.ZipFile(sys.argv[1])
for n in z.namelist():
    if n.endswith(".jpg"): open(f"{sys.argv[2]}/cast/" + os.path.basename(n), "wb").write(z.read(n))
PY
rm -f "$CZ"; done
PY=/tmp/nkvenv/bin/python
last=$(ls $ST/raw | grep '^[0-9]' | tail -1 | cut -c1-3); last=$((10#$last))
for a in $(seq 1 10 $last); do b=$((a+9)); $PY tools/sheet.py $a $b 2>/dev/null | grep -v "^size" || true; done
[ -f shots/crops.json ] && $PY tools/crops.py || true
echo "pictures: $(ls $ST/raw | wc -l), cast: $(ls $ST/cast | wc -l)"
