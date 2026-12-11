#!/usr/bin/env bash
# Extrae los cuadros de los clips de IA para la animación (animacion/cuadros/, no se guarda en git).
# Los clips A y B (gancho) y L (los lentes, escena del cerebro) van a su velocidad original (24 cuadros/s). El clip I (remate) se alarga 1.35 veces
# con interpolación de movimiento a 30 cuadros/s para que dure lo que dura el remate.
set -euo pipefail
A="$(cd "$(dirname "$0")" && pwd)"; C="$A/animacion/cuadros"
mkdir -p "$C/A" "$C/B" "$C/I" "$C/L"
ffmpeg -v error -y -i "$A/ia/clipA-fisicoculturista.mp4" -q:v 2 "$C/A/%04d.jpg"
ffmpeg -v error -y -i "$A/ia/clipB-abuelita.mp4" -q:v 2 "$C/B/%04d.jpg"
ffmpeg -v error -y -i "$A/ia/clipL-abuelita-lentes.mp4" -q:v 2 "$C/L/%04d.jpg"
if [ -f "$A/ia/clipI-los-dos.mp4" ]; then
  ffmpeg -v error -y -i "$A/ia/clipI-los-dos.mp4" -vf "setpts=1.35*PTS,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:vsbmc=1" -q:v 2 "$C/I/%04d.jpg"
fi
n() { ls "$C/$1" | wc -l | tr -d ' '; }
echo "export default { A: $(n A), B: $(n B), I: $(n I), L: $(n L) };" > "$C/cuenta.js"
cat "$C/cuenta.js"
