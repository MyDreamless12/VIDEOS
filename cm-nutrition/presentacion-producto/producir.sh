#!/usr/bin/env bash
# Produce la presentación del producto (16:9) de principio a fin: cuadros de apoyo, render, efectos, mezcla y MP4 final.
# Uso (desde la raíz del repo): bash cm-nutrition/presentacion-producto/producir.sh
# Pasos sueltos: preparar.sh (cuadros de los videos del cliente) · render en 3 partes en paralelo → video/mudo.mp4 ·
# cues.js (efectos que anota la animación) · sonido.py (audio/mezcla.wav) · unir.sh (MP4 con audio a −14 LUFS).
set -euo pipefail
P="$(cd "$(dirname "$0")" && pwd)"; R="$(cd "$P/../.." && pwd)"; cd "$R"
[ -d "$P/animacion/cuadros/llenado" ] && [ -d "$P/animacion/cuadros/sellado" ] || bash "$P/preparar.sh"
# duración: la de la voz con pausas (datos.js) más 1.4 s de cola, como en motor16.js
DUR=$(python3 -c "import json,re; t=open('$P/animacion/datos.js').read(); print(round(json.loads(re.search(r'=\s*(\{.*\})', t, re.S).group(1))['duracion'] + 1.4, 2))")
mkdir -p "$P/video"
CORTES=(0 $(python3 -c "print(round($DUR / 3), round(2 * $DUR / 3))") "$DUR")     # tres partes casi iguales
for k in 0 1 2; do
  node herramientas/render_video.js "$P/animacion/index.html" 16x9 video "$P/video/mudo-$k.mp4" "${CORTES[$k]}" "${CORTES[$((k + 1))]}" &
done
wait
LISTA="$P/video/partes.txt"; : > "$LISTA"
for k in 0 1 2; do echo "file 'mudo-$k.mp4'" >> "$LISTA"; done
ffmpeg -v error -y -f concat -safe 0 -i "$LISTA" -c copy "$P/video/mudo.mp4"
rm -f "$LISTA" "$P"/video/mudo-[012].mp4
node "$P/cues.js"
python3 "$P/sonido.py"
bash "$P/unir.sh"
