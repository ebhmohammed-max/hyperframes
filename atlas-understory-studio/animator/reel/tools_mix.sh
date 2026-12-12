#!/bin/bash
set -e
A=audio
ffmpeg -v error -y \
 -i $A/vo1.wav -i $A/vo2.wav -i $A/vo3.wav -i $A/vo4.wav -i $A/vo5.wav -i $A/vo6.wav \
 -i $A/score.wav -i $A/room71.wav \
 -i $A/stamp.wav -i $A/whoosh.wav -i $A/pageturn.wav -i $A/clink.wav -i $A/lowhit.wav \
 -filter_complex "\
[0:a]adelay=300|300,volume=1.0[v1];\
[1:a]adelay=11400|11400[v2];\
[2:a]adelay=17300|17300[v3];\
[3:a]adelay=28200|28200[v4];\
[4:a]adelay=41500|41500[v5];\
[5:a]adelay=52500|52500[v6];\
[v1][v2][v3][v4][v5][v6]amix=inputs=6,volume=6.0,apad=pad_len=3600000[vo];\
[6:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,volume=0.9,apad=pad_len=3600000[sc_in];\
[vo]asplit=2[vo_out][sc_ref_pre];\
[sc_ref_pre]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo[sc_ref];\
[sc_in][sc_ref]sidechaincompress=threshold=0.015:ratio=6:attack=25:release=450,volume=0.75,apad=pad_len=3600000[music];\
[7:a]volume=0.30,apad=pad_len=3600000[room];\
[8:a]adelay=8850|8850,volume=0.9[s1];\
[9:a]adelay=27600|27600,volume=0.6[s2];\
[10:a]adelay=33500|33500,volume=0.7[s3];\
[11:a]adelay=42000|42000,volume=0.85[s4];\
[12:a]adelay=64800|64800,volume=0.8[s5];\
[s1][s2][s3][s4][s5]amix=inputs=5,volume=5.0,apad=pad_len=3600000[sfx];\
[music][vo_out][room][sfx]amix=inputs=4,volume=4.0,volume=-4.2dB,alimiter=limit=0.7:attack=5:release=50:level=false,atrim=0:71,afade=t=out:st=68:d=3[out]" \
 -map "[out]" -ar 48000 -ac 2 -c:a pcm_s16le $A/reel_mix.wav
ffprobe -v error -show_entries format=duration -of csv=p=0 $A/reel_mix.wav
