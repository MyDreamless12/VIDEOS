#!/usr/bin/env bash
# Une el video sin audio de un capítulo de la serie con su mezcla y deja el MP4 final para redes (H.264 + AAC, −14 LUFS).
# Uso (desde la raíz del repo): bash cm-nutrition/serie-creatina/comun/unir.sh v01-mira-esto-primero
# Lee <video>/video/mudo.mp4 y <video>/audio/mezcla.wav; escribe <video>/video/creatina-<video>-9x16.mp4.
set -euo pipefail
S="$(cd "$(dirname "$0")/.." && pwd)"; V="${1%/}"; V="${V##*/}"; cd "$S/$V"
OUT="video/creatina-$V-9x16.mp4"
# dos pasadas: primero se mide la mezcla y luego se ajusta de forma lineal (sin bombeo)
L="alimiter=limit=0.7:attack=3:release=60:level=0"
M=$(ffmpeg -hide_banner -nostats -i audio/mezcla.wav -af "$L,loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
v() { echo "$M" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
F="$L,loudnorm=I=-14:TP=-1.0:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true"
ffmpeg -v error -y -i video/mudo.mp4 -i audio/mezcla.wav -map 0:v -map 1:a \
  -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -profile:v high -movflags +faststart \
  -af "$F" -c:a aac -b:a 192k -ar 48000 -shortest "$OUT"
ffprobe -v error -show_entries format=duration,size -of compact "$OUT"
