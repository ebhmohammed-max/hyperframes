#!/usr/bin/env bash
# AU001 mix: VO(7) + score/motif (sidechained) + SFX + room -> au001_mix.wav (360s)
set -euo pipefail
cd "$(dirname "$0")/audio"
ffmpeg -y -v error \
 -i vo1_cold.wav -i vo2_world.wav -i vo3_cracks.wav -i vo4_sea.wav \
 -i vo5_storm.wav -i vo6_letter.wav -i vo7_coda.wav \
 -i score360.wav -i motif.wav \
 -i whoosh.wav -i clink.wav -i lowhit.wav -i lowhit.wav \
 -i tick.wav -i tick.wav -i tick.wav -i tick.wav -i tick.wav -i tick.wav \
 -stream_loop -1 -i room_tone.wav \
 -filter_complex "
 [0:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=600,apad=pad_len=17280000[v0];
 [1:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=26500,apad=pad_len=17280000[v1];
 [2:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=76500,apad=pad_len=17280000[v2];
 [3:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=133000,apad=pad_len=17280000[v3];
 [4:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=196000,apad=pad_len=17280000[v4];
 [5:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=266000,apad=pad_len=17280000[v5];
 [6:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=324500,apad=pad_len=17280000[v6];
 [v0][v1][v2][v3][v4][v5][v6]amix=inputs=7,volume=6.0[vo];
 [vo]asplit=2[vokey][vomain];
 [7:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,volume=volume='if(between(t,125,127.5),0.10,1)':eval=frame[sc];
 [8:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,asplit=2[m1][m2];
 [m1]adelay=126000[ma];
 [m2]adelay=346000[mb];
 [sc][ma][mb]amix=inputs=3[mus];
 [mus][vokey]sidechaincompress=threshold=0.015:ratio=6:attack=25:release=450,atrim=0:360[musd];
 [9:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=19500,apad=pad_len=17280000[s0];
 [10:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=42200,apad=pad_len=17280000[s1];
 [11:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=93600,apad=pad_len=17280000[s2];
 [12:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=196700,apad=pad_len=17280000[s3];
 [13:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=273200,apad=pad_len=17280000[s4];
 [14:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=274000,apad=pad_len=17280000[s5];
 [15:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=274800,apad=pad_len=17280000[s6];
 [16:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=289100,apad=pad_len=17280000[s7];
 [17:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=290000,apad=pad_len=17280000[s8];
 [18:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=mono,adelay=291000,apad=pad_len=17280000[s9];
 [s0][s1][s2][s3][s4][s5][s6][s7][s8][s9]amix=inputs=10,volume=8.0,atrim=0:360[sfx];
 [19:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,atrim=0:360,volume=0.30[room];
 [vomain][musd][sfx][room]amix=inputs=4,volume=8.9,alimiter=limit=0.7:level=false,atrim=0:360,afade=t=out:st=356.8:d=3.2[out]
 " -map "[out]" -ac 2 -ar 48000 -c:a pcm_s16le au001_mix.wav
echo "mix written"
