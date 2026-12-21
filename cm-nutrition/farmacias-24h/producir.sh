#!/usr/bin/env bash
# Produce los videos CM Nutrition × Farmacias 24 Horas para las pantallas de las sucursales (16:9, 1920 × 1080, 30 fps).
# Uso (desde la raíz del repo): bash cm-nutrition/farmacias-24h/producir.sh [presentacion abuelita v15 v05 v02]
# Pasos por video: preparar.py (corte, cuadro congelado, datos.js) → render de la pantalla (paneles y cierre) →
# sonido.py (mezcla) → ffmpeg: encima el video vertical tal cual (608 × 1080, en x = 656) hasta el corte, y une el
# sonido normalizado a −14 LUFS. Deja video/<salida> (nombre en videos.json).
# La serie de creatina necesita su audio/cues.json: node cm-nutrition/serie-creatina/comun/cues.js v02-… v05-… v15-…
set -euo pipefail
cd "$(dirname "$0")/../.."
A=cm-nutrition/farmacias-24h
IDS=("$@"); [ ${#IDS[@]} -eq 0 ] && IDS=(presentacion abuelita v15 v05 v02)
L="alimiter=limit=0.7:attack=3:release=60:level=0"
norma() {
  local M; M=$(ffmpeg -nostdin -hide_banner -nostats -i "$1" -af "$L,loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
  v() { echo "$M" | python3 -c "import json,sys; print(json.load(sys.stdin)['$1'])"; }
  echo "$L,loudnorm=I=-14:TP=-1.0:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true"
}
mkdir -p "$A/video"
for ID in "${IDS[@]}"; do
  python3 "$A/preparar.py" "$ID"
  read -r N DUR FUENTE SALIDA < <(python3 -c "
import json,sys; sys.path.insert(0,'$A'); import preparar
v=preparar.CFG['videos']['$ID']; T=preparar.tiempos('$ID'); print(T['n'], T['dur'], v['fuente'], v['salida'])")
  node herramientas/render_video.js "$A/animacion/$ID.html" 16x9 video "$A/video/mudo-$ID.mp4" 0 "$DUR" < /dev/null
  python3 "$A/sonido.py" "$ID"
  ffmpeg -nostdin -v error -y -i "$A/video/mudo-$ID.mp4" -i "$FUENTE" -i "$A/audio/mezcla-$ID.wav" \
    -filter_complex "[1:v]trim=end_frame=$N,setpts=PTS-STARTPTS,scale=608:1080:flags=lanczos[v];[0:v][v]overlay=656:0:eof_action=pass,format=yuv420p[o]" \
    -map "[o]" -map 2:a -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -profile:v high -movflags +faststart \
    -af "$(norma "$A/audio/mezcla-$ID.wav")" -c:a aac -b:a 192k -ar 48000 -t "$DUR" "$A/video/$SALIDA"
  ffprobe -v error -show_entries format=duration,size -of compact "$A/video/$SALIDA"
  echo "listo $ID → $A/video/$SALIDA"
done
