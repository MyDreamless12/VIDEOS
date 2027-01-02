#!/usr/bin/env bash
# Une el video sin audio de un capítulo de la serie con su mezcla y deja los MP4 finales para redes (H.264 + AAC, −14 LUFS).
# Uso (desde la raíz del repo): bash cm-nutrition/serie-creatina/comun/unir.sh v01-mira-esto-primero
# Lee <video>/video/mudo.mp4, <video>/audio/mezcla.wav y mezcla-sin-musica.wav; escribe <video>/video/creatina-<video>-9x16.mp4
# y creatina-<video>-9x16-sin-musica.mp4 (voz y efectos, para poner un sonido en tendencia desde la app).
# Loop: el último medio segundo se funde con el primer cuadro, así la repetición automática de la app no se nota.
set -euo pipefail
S="$(cd "${SERIE:-$(dirname "$0")/..}" && pwd)"; V="${1%/}"; V="${V##*/}"; cd "$S/$V"
P="${PREFIJO:-creatina}"; OUT="video/$P-$V-9x16.mp4"; OUT2="video/$P-$V-9x16-sin-musica.mp4"
DUR=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 video/mudo.mp4)
FUNDE=$(python3 -c "print(round($DUR - 0.5, 3))")
CUADRO0=$(mktemp --suffix=.png); trap 'rm -f "$CUADRO0"' EXIT
ffmpeg -v error -y -i video/mudo.mp4 -frames:v 1 "$CUADRO0"
# dos pasadas: primero se mide la mezcla y luego se ajusta de forma lineal (sin bombeo)
L="alimiter=limit=0.7:attack=3:release=60:level=0"
norma() {
  local M; M=$(ffmpeg -hide_banner -nostats -i "$1" -af "$L,loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
  v() { echo "$M" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
  echo "$L,loudnorm=I=-14:TP=-1.0:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true"
}
ffmpeg -v error -y -i video/mudo.mp4 -loop 1 -t "$DUR" -i "$CUADRO0" -i audio/mezcla.wav \
  -filter_complex "[1:v]format=rgba,fade=t=in:st=$FUNDE:d=0.5:alpha=1[c0];[0:v][c0]overlay=shortest=1,format=yuv420p[v]" -map "[v]" -map 2:a \
  -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -profile:v high -movflags +faststart \
  -af "$(norma audio/mezcla.wav)" -c:a aac -b:a 192k -ar 48000 -t "$DUR" "$OUT"
if [ -f audio/mezcla-sin-musica.wav ]; then
  ffmpeg -v error -y -i "$OUT" -i audio/mezcla-sin-musica.wav -map 0:v -map 1:a -c:v copy -movflags +faststart \
    -af "$(norma audio/mezcla-sin-musica.wav)" -c:a aac -b:a 192k -ar 48000 -t "$DUR" "$OUT2"
fi
ffprobe -v error -show_entries format=duration,size -of compact "$OUT"
