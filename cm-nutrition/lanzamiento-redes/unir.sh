#!/usr/bin/env bash
# Une el video sin audio con la mezcla y deja el MP4 final para redes (H.264 + AAC, −14 LUFS).
# Uso: bash cm-nutrition/lanzamiento-redes/unir.sh video/mudo-9x16-v3.mp4 audio/mezcla-v3.wav video/lanzamiento-redes-9x16-v3.mp4 [audio/mezcla-sin-musica-v3.wav]
# Con el cuarto argumento deja además <salida>-sin-musica.mp4 (voz y efectos, para poner un sonido en tendencia desde la app).
# Loop (desde dic 2026): el último medio segundo se funde con el primer cuadro, así la repetición automática no se nota.
set -euo pipefail
A="$(cd "$(dirname "$0")" && pwd)"; cd "$A"
DUR=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$1")
FUNDE=$(python3 -c "print(round($DUR - 0.5, 3))")
CUADRO0=$(mktemp --suffix=.png); trap 'rm -f "$CUADRO0"' EXIT
ffmpeg -v error -y -i "$1" -frames:v 1 "$CUADRO0"
# dos pasadas: primero se mide la mezcla y luego se ajusta de forma lineal (sin bombeo)
L="alimiter=limit=0.7:attack=3:release=60:level=0"
norma() {
  local M; M=$(ffmpeg -hide_banner -nostats -i "$1" -af "$L,loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
  v() { echo "$M" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
  echo "$L,loudnorm=I=-14:TP=-1.0:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true"
}
ffmpeg -v error -y -i "$1" -loop 1 -t "$DUR" -i "$CUADRO0" -i "$2" \
  -filter_complex "[1:v]format=rgba,fade=t=in:st=$FUNDE:d=0.5:alpha=1[c0];[0:v][c0]overlay=shortest=1,format=yuv420p[v]" -map "[v]" -map 2:a \
  -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -profile:v high -movflags +faststart \
  -af "$(norma "$2")" -c:a aac -b:a 192k -ar 48000 -t "$DUR" "$3"
if [ $# -ge 4 ]; then
  ffmpeg -v error -y -i "$3" -i "$4" -map 0:v -map 1:a -c:v copy -movflags +faststart \
    -af "$(norma "$4")" -c:a aac -b:a 192k -ar 48000 -t "$DUR" "${3%.mp4}-sin-musica.mp4"
fi
ffprobe -v error -show_entries format=duration,size -of compact "$3"
