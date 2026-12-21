"""Prepara los videos de la colaboración CM Nutrition × Farmacias 24 Horas (pantallas, 16:9).

Uso (desde la raíz del repo): python3 cm-nutrition/farmacias-24h/preparar.py [presentacion abuelita v15 v05 v02]

Lee videos.json y, por cada video:
  - redondea el corte al cuadro (30 cuadros/s) y calcula cuándo entra la voz del cierre y cuánto dura el video;
  - saca el último cuadro del video vertical antes del corte, escalado a 608 × 1080 (el mismo tamaño y filtro con que
    se encima el video en la pantalla), a animacion/cuadros/<id>.png: la animación lo usa para que el corte no se note;
  - escribe animacion/datos.js (window.VIDEOS) y animacion/<id>.html (la página que se renderiza).
"""
import json, os, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI))
FPS = 30
CFG = json.load(open(os.path.join(AQUI, 'videos.json')))


def tiempos(vid):
    v = CFG['videos'][vid]; f = CFG['frases'][v['frase']]
    n = round(v['corte'] * FPS); corte = n / FPS
    a0 = round(corte + CFG['cierre']['entra_voz'], 3)
    fin_voz = f['palabras'][-1][2]
    dur = round(round((a0 + fin_voz + CFG['cierre']['cola']) * FPS) / FPS, 3)
    return {'n': n, 'corte': round(corte, 4), 'a0': a0, 'dur': dur,
            'palabras': [{'w': w, 't0': round(a0 + t0, 3), 't1': round(a0 + t1, 3)} for w, t0, t1 in f['palabras']],
            'frase': v['frase']}


def main(ids):
    cuadros = os.path.join(AQUI, 'animacion', 'cuadros'); os.makedirs(cuadros, exist_ok=True)
    datos = {}
    for vid in CFG['orden']:
        datos[vid] = tiempos(vid)
    for vid in ids:
        v = CFG['videos'][vid]; T = datos[vid]
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(RAIZ, v['fuente']),
                        '-vf', f"select=eq(n\\,{T['n'] - 1}),scale=608:1080:flags=lanczos", '-frames:v', '1',
                        os.path.join(cuadros, f'{vid}.png')], check=True)
        html = f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>CM Nutrition × Farmacias 24 Horas · {v['titulo']} (16:9)</title>
<!-- Lo escribe preparar.py. Render: node herramientas/render_video.js cm-nutrition/farmacias-24h/animacion/{vid}.html 16x9 video <salida.mp4> 0 {T['dur']} -->
<link rel="stylesheet" href="estilo.css">
</head>
<body>
<div id="escena"></div>
<script>window.VID = '{vid}';</script>
<script src="datos.js"></script>
<script type="importmap">{{"imports":{{"three":"../../../herramientas/vendor/three/three.module.js"}}}}</script>
<script type="module" src="pantalla.js"></script>
</body>
</html>
'''
        open(os.path.join(AQUI, 'animacion', f'{vid}.html'), 'w').write(html)
        print(f"{vid}: corte {T['corte']} s (cuadro {T['n']}), voz del cierre a los {T['a0']} s, dura {T['dur']} s")
    with open(os.path.join(AQUI, 'animacion', 'datos.js'), 'w') as f:
        f.write('// Lo escribe preparar.py desde videos.json: corte, entrada de la voz del cierre (a0), duración y tiempos de cada palabra.\n')
        f.write('window.VIDEOS = ' + json.dumps(datos, ensure_ascii=False) + ';\n')


if __name__ == '__main__':
    main(sys.argv[1:] or CFG['orden'])
