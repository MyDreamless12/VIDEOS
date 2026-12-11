#!/usr/bin/env bash
# Extrae los cuadros de los clips de IA para la animación (animacion/cuadros/, no se guarda en git).
# P (el gimnasio, clipT) y R (el polvo en el agua) se alargan con interpolación de movimiento a 30 cuadros/s:
# el gimnasio 1.42 veces para que alcance el cierre (7 s) y el polvo 1.45 veces (cámara lenta, 7.25 s).
# Q (kettlebell) y O (cargada con barra) van a su velocidad original (24 cuadros/s).
set -euo pipefail
A="$(cd "$(dirname "$0")" && pwd)"; C="$A/animacion/cuadros"
mkdir -p "$C/P" "$C/O" "$C/Q" "$C/R"
lento() { ffmpeg -v error -y -i "$1" -vf "setpts=$2*PTS,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:vsbmc=1" -q:v 2 "$3/%04d.jpg"; }
lento "$A/ia/clipT-gimnasio.mp4" 1.42 "$C/P"
lento "$A/ia/clipR-polvo-agua.mp4" 1.45 "$C/R"
ffmpeg -v error -y -i "$A/ia/clipO-peso-muerto.mp4" -q:v 2 "$C/O/%04d.jpg"
ffmpeg -v error -y -i "$A/ia/clipQ-kettlebell.mp4" -q:v 2 "$C/Q/%04d.jpg"
n() { ls "$C/$1" | wc -l | tr -d ' '; }
echo "export default { P: $(n P), O: $(n O), Q: $(n Q), R: $(n R) };" > "$C/cuenta.js"
cat "$C/cuenta.js"
