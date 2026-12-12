# EP23 — publish sheet

**ஹிட்லர்: வீடில்லாதவனில் இருந்து ராட்சசன் வரை** (Hitler: From Homeless to Monster) · நிலவன் கதைகள் · 1920×1080, 30 fps · 104 min 30 s

## 1. The film files (Drive folder `EP23_Hitler_Veedillathavan_Mudhal`)

The film is 25 files, each under 100 MB (the upload limit of the Drive connection). Join them **in this order**; the files have no gaps or repeated frames between them.

| # | File (`EP23_1080p_…​.mp4`) | Content |
|---|---|---|
| 1 | `00_hook_title_v3_film` | Hook and title |
| 2, 3 | `01_ch01a`, `01_ch01b` | Chapter 1 |
| 4, 5 | `02_ch02a`, `02_ch02b` | Chapter 2 |
| 6, 7 | `03_ch03a_v3`, `04_ch03b_v3` | Chapter 3 |
| 8, 9 | `05_ch04a_v3`, `06_ch04b` | Chapter 4 |
| 10, 11 | `07_ch05a`, `08_ch05b` | Chapter 5 |
| 12, 13 | `09_ch06a`, `10_ch06b` | Chapter 6 |
| 14, 15 | `11_ch07a`, `12_ch07b` | Chapter 7 |
| 16, 17 | `13_ch08a`, `14_ch08b` | Chapter 8 |
| 18, 19 | **`15_ch09a_v2`**, **`16_ch09b_v2`** | Chapter 9 (animated maps: Poland 1939, the west 1940, 22 June 1941) |
| 20, 21 | `17_ch10a`, **`18_ch10b_v4`** | Chapter 10 (animated map: the trains) |
| 22, 23 | **`19_ch11a_v2`**, **`20_ch11b_v3`** | Chapter 11 (animated maps: summer 1942, summer 1944) |
| 24, 25 | `21_ch12a_v2`, `22_ch12b_v2` | Chapter 12 and end card |

Older versions of a part (same name without the suffix, or a lower `_v` number) stay in the folder because the connection cannot delete files. Use only the names above.

### The joined film

`EP23_Hitler_FULL_1080p.mp4` (2.41 GB, 104 min 31 s) is the 25 files joined without re-encoding. **It is on Drive, in the EP23 folder: https://drive.google.com/file/d/1kwAE1-EjWy4Cv_-yAmxakiqQQtK36j3-/view** (size and md5 checked against the joined file). This is the file to upload to YouTube. To rebuild it from the parts:

### Joining

- **In an editor** (CapCut, DaVinci Resolve, Premiere): drop the 25 files on one track in the order above, export 1080p 30 fps. This is the safe way.
- **With ffmpeg** (one command, re-encodes the picture once):
  put the 25 files and `EP23_join_list.txt` in one folder, then
  `ffmpeg -f concat -safe 0 -i EP23_join_list.txt -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k -movflags +faststart EP23_final.mp4`
  Faster, with no quality loss: `ffmpeg -f concat -safe 0 -i EP23_join_list.txt -c copy -movflags +faststart EP23_final.mp4`. This was tried on parts 18, 19 and 20 (827.6 s, no warnings, the joins decode cleanly); the whole film was not joined here, and at least one part (`11_ch07a`, probably also the hook) was encoded with other settings than the rest, so play across those joins before uploading. If anything stumbles, use the first command.

## 2. Chapters (for the YouTube description)

```
0:00:00 தொடக்கம்
0:01:46 1 · அம்மா செல்லம் (1889–1907)
0:10:49 2 · வீடில்லாதவன் (1908–1913)
0:20:57 3 · போர் கொடுத்த வீடு (1914–1918)
0:30:34 4 · குரல் (1919–1923)
0:40:26 5 · சிறையும் காத்திருப்பும் (1924–1929)
0:47:54 6 · நெருக்கடி (1929–1933)
0:54:28 7 · பதினெட்டு மாசம் (1933–1934)
1:00:52 8 · ஒரு நாடு பின்னாடி போச்சு (1934–1938)
1:08:39 9 · போர் (1939–1941)
1:15:28 10 · பேரழிவு (1941–1945)
1:24:19 11 · சரிவு (1942–1944)
1:34:08 12 · பதுங்கு குழி (1945)
```

The times are computed from the clip lengths; after joining, check two or three of them against the chapter cards (an editor may shift them by a second).

## 3. Before pressing publish

- Nobody has played the film from start to finish. Watch it once after joining; the list of known weak spots is at the top of `STATUS.md`.
- The pictures are AI-generated illustrations, not archive photographs; YouTube asks for the "altered or synthetic content" box to be ticked for realistic generated scenes of real people and events.
- The maps are schematic: coastlines are real (Natural Earth), the front lines and the 1939 borders are drawn by hand and are approximate. The two Poland maps say so on screen.
- Sources for every number and quotation: `FACT_SHEET.md` (also on Drive).
