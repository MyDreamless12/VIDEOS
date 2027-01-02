#!/usr/bin/env bash
# Produce un episodio de la serie en 3D: efectos (cues.json) → video sin audio en 4 tramos a la vez → mezcla → MP4.
# Uso (desde la raíz del repo): bash cm-nutrition/serie-3d/comun/producir.sh e01-ayunas-o-comida
# Tarda alrededor de una hora con 4 núcleos y sin tarjeta de video. Un tramo que ya está completo no se repite: para rehacer solo una
# parte, borra su video/mudo-N.mp4 y vuelve a correrlo.
set -euo pipefail
cd "$(dirname "$0")/../../.."; export NODE_PATH="${NODE_PATH:-$(npm root -g)}" SERIE="$PWD/cm-nutrition/serie-3d" PREFIJO=creatina-3d
V="${1%/}"; V="${V##*/}"; D="$SERIE/$V"; C=cm-nutrition/serie-creatina/comun; N="${TRAMOS:-4}"
mkdir -p "$D/video"; CALIDAD='&n=1&w=108' node "$C/cues.js" "$V"
DUR=$(python3 -c "import json; print(json.load(open('$D/audio/cues.json'))['duracion'])")
T=($(python3 -c "n=$N; f=round($DUR*30); print(*[round(f*i/n)/30 for i in range(n+1)])")); P=()
for ((i=0;i<N;i++)); do
  [ -f "$D/video/mudo-$i.mp4" ] && continue
  ( node herramientas/render_video.js "$D/animacion/index.html" 9x16 video "$D/video/mudo-tmp$i.mp4" "${T[$i]}" "${T[$((i+1))]}" && mv "$D/video/mudo-tmp$i.mp4" "$D/video/mudo-$i.mp4" ) & P+=($!)
done
for p in "${P[@]}"; do wait "$p"; done
for ((i=0;i<N;i++)); do echo "file 'mudo-$i.mp4'"; done > "$D/video/mudo-lista.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$D/video/mudo-lista.txt" -c copy "$D/video/mudo.mp4"
python3 "$C/sonido.py" "$V"; bash "$C/unir.sh" "$V"; echo "listo $V"
