"""Escribe animacion/datos.js de cada video a partir de audio/tiempos-esqueleto.json (salida de alinear_locucion.py).

Uso: python3 cm-nutrition/serie-creatina/comun/datos.py [vNN-… ...]   (sin argumentos: todos)
"""
import glob, json, os, sys

SERIE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
carpetas = sys.argv[1:] or sorted(os.path.basename(d) for d in glob.glob(os.path.join(SERIE, 'v[0-9]*')))
for c in carpetas:
    d = os.path.join(SERIE, c)
    T = json.load(open(os.path.join(d, 'audio', 'tiempos-esqueleto.json')))
    os.makedirs(os.path.join(d, 'animacion'), exist_ok=True)
    pal = ','.join(json.dumps(p, ensure_ascii=False, separators=(',', ':')) for p in T['palabras'])
    open(os.path.join(d, 'animacion', 'datos.js'), 'w').write(f'window.TIEMPOS={{"duracion":{T["duracion"]},"palabras":[{pal}]}};\n')
    print(c, T['duracion'], len(T['palabras']), 'palabras')
