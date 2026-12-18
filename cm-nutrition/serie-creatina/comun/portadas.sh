#!/usr/bin/env bash
# Portadas de la serie (video/portada-vNN.jpg): un cuadro del gancho con el titular completo, acomodado para que el
# texto quepa en el recorte 3:4 de la cuadrícula de Instagram (ver portada.py).
# Uso (desde la raíz del repo): bash cm-nutrition/serie-creatina/comun/portadas.sh v01-mira-esto-primero [v02-… …]
set -euo pipefail
cd "$(dirname "$0")/../../.."
S=cm-nutrition/serie-creatina
TMP=$(mktemp -d)
for V in "$@"; do
  V="${V%/}"; V="${V##*/}"; N="${V%%-*}"
  case "$N" in
    v04) T=5.0 ;;      # el gancho de V04 se completa con los dos anillos (2 % y 20 %)
    v11) T=3.0 ;;      # las tarjetas de proteína y creatina se encienden con la voz
    *) T=1.6 ;;        # el titular del gancho ya está completo a los ~1.4 s
  esac
  node herramientas/render_video.js "$S/$V/animacion/index.html" 9x16 fijas "$TMP/$N" "$T" > /dev/null
  python3 "$S/comun/portada.py" "$TMP/$N/9x16-$(printf '%06.2f' "$T").png" "$S/$V/video/portada-$N.jpg"
  echo "portada $V ($T s)"
done
