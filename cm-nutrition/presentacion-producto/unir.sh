#!/usr/bin/env bash
# Une el video sin audio de la presentación con su mezcla: H.264 + AAC, −14 LUFS (dos pasadas, ajuste lineal, sin bombeo).
# Uso (desde la raíz del repo): bash cm-nutrition/presentacion-producto/unir.sh
# Lee video/mudo.mp4 y audio/mezcla.wav; escribe video/cm-nutrition-creatina-presentacion-16x9.mp4.
# A diferencia de los videos de redes, no lleva fundido de bucle: es para pasarse una vez en una junta.
# CRF 22 para que el MP4 (4 min 36 s) quede abajo de 100 MB, el límite de GitHub por archivo.
set -euo pipefail
P="$(cd "$(dirname "$0")" && pwd)"; cd "$P"
OUT="video/cm-nutrition-creatina-presentacion-16x9.mp4"
DUR=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 video/mudo.mp4)
L="alimiter=limit=0.7:attack=3:release=60:level=0"
M=$(ffmpeg -hide_banner -nostats -i audio/mezcla.wav -af "$L,loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
v() { echo "$M" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
AF="$L,loudnorm=I=-14:TP=-1.0:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true"
ffmpeg -v error -y -i video/mudo.mp4 -i audio/mezcla.wav -map 0:v -map 1:a \
  -c:v libx264 -crf 22 -preset slow -pix_fmt yuv420p -profile:v high -movflags +faststart \
  -af "$AF" -c:a aac -b:a 192k -ar 48000 -t "$DUR" "$OUT"
ffprobe -v error -show_entries format=duration,size -of compact "$OUT"
