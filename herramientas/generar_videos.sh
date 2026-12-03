#!/usr/bin/env bash
# Renderiza un anuncio en 16:9 y 9:16 y le pone la locución.
# Uso: [FORMATOS=9x16] herramientas/generar_videos.sh <carpeta-del-anuncio> <carpeta-salida> <nombre> <duración_s> [sufijo] [audio]
# La carpeta del anuncio debe tener animacion/index.html; el audio por omisión es audio/locucion-dulapro-v1.mp3
# (voz DULA PRO) o, si no existe, audio/locucion-dula-v1.mp3.
set -euo pipefail
R="$(cd "$(dirname "$0")/.." && pwd)"
A="$(cd "$1" && pwd)"; OUT="$2"; NOM="$3"; DUR="$4"; SUF="${5:-v1}"
AUDIO="${6:-}"; if [ -z "$AUDIO" ]; then AUDIO="$A/audio/locucion-dulapro-v1.mp3"; [ -f "$AUDIO" ] || AUDIO="$A/audio/locucion-dula-v1.mp3"; fi
mkdir -p "$OUT"
FORMATOS="${FORMATOS:-16x9 9x16}"   # p. ej. FORMATOS=9x16 para renderizar solo la versión vertical
for FMT in $FORMATOS; do node "$R/herramientas/render_video.js" "$A/animacion/index.html" "$FMT" video "$OUT/mudo-$FMT.mp4" 0 "$DUR" & done; wait
for FMT in $FORMATOS; do
  ffmpeg -v error -y -i "$OUT/mudo-$FMT.mp4" -i "$AUDIO" -filter_complex "[1:a]loudnorm=I=-16:TP=-1.5:LRA=11,apad[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -t "$DUR" -movflags +faststart "$OUT/$NOM-$FMT-$SUF.mp4"
  rm -f "$OUT/mudo-$FMT.mp4"
done
ls -la "$OUT"
