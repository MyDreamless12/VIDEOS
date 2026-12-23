#!/usr/bin/env bash
# Saca los cuadros de los videos de apoyo del cliente (sin audio) para la animación: 30 cuadros por segundo, en JPG.
# Uso (desde la raíz del repo): bash cm-nutrition/presentacion-producto/preparar.sh
# Escribe animacion/cuadros/llenado/000001.jpg… y animacion/cuadros/sellado/000001.jpg… (no van en git: se rehacen aquí).
set -euo pipefail
A="$(cd "$(dirname "$0")" && pwd)"
for n in llenado sellado; do
  src="$A/apoyo/video-llenado-y-pesado.mp4"; [ $n = sellado ] && src="$A/apoyo/video-sellado-induccion.mp4"
  rm -rf "$A/animacion/cuadros/$n"; mkdir -p "$A/animacion/cuadros/$n"
  # los dos son verticales (llenado 464 × 832; sellado 720 × 1280, grabado girado y de cuadros variables): se dejan a 540 de ancho
  # para el recuadro del video horizontal (ffmpeg aplica el giro y fps=30 empareja los cuadros)
  ffmpeg -v error -y -i "$src" -an -vf "fps=30,scale=540:-2:flags=lanczos,eq=contrast=1.04:saturation=1.06" -q:v 3 "$A/animacion/cuadros/$n/%06d.jpg"
  echo "$n: $(ls "$A/animacion/cuadros/$n" | wc -l) cuadros"
done
