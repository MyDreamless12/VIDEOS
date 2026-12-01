#!/usr/bin/env bash
# Renderiza el anuncio en 16:9 y 9:16 y le pone la locución.
# Uso: generar_videos.sh <carpeta de salida> [sufijo]
set -euo pipefail
B="$(cd "$(dirname "$0")/.." && pwd)"; OUT="$1"; SUF="${2:-v1}"; mkdir -p "$OUT"
AUDIO="$B/audio/locucion-dula-v1.mp3"; DUR=80
for FMT in 16x9 9x16; do
  node "$B/herramientas/render_video.js" "$B/animacion/index.html" "$FMT" video "$OUT/mudo-$FMT.mp4" 0 $DUR &
done
wait
for FMT in 16x9 9x16; do
  ffmpeg -v error -y -i "$OUT/mudo-$FMT.mp4" -i "$AUDIO" -filter_complex "[1:a]loudnorm=I=-16:TP=-1.5:LRA=11,apad[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -t $DUR -movflags +faststart "$OUT/bronkitose-ania-$FMT-$SUF.mp4"
  rm "$OUT/mudo-$FMT.mp4"
done
ls -la "$OUT"
