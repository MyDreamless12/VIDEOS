#!/usr/bin/env bash
# Produce de principio a fin uno o varios capítulos de la serie: efectos (cues.json) → video sin audio → mezcla → MP4.
# Uso (desde la raíz del repo): bash cm-nutrition/serie-creatina/comun/producir.sh v02-cerebro-semana-a-semana [v03-… …]
set -euo pipefail
cd "$(dirname "$0")/../../.."
S=cm-nutrition/serie-creatina
for V in "$@"; do
  V="${V%/}"; V="${V##*/}"
  mkdir -p "$S/$V/video"
  node "$S/comun/cues.js" "$V"
  DUR=$(python3 -c "import json; print(json.load(open('$S/$V/audio/cues.json'))['duracion'])")
  node herramientas/render_video.js "$S/$V/animacion/index.html" 9x16 video "$S/$V/video/mudo.mp4" 0 "$DUR"
  python3 "$S/comun/sonido.py" "$V"
  bash "$S/comun/unir.sh" "$V"
  echo "listo $V"
done
