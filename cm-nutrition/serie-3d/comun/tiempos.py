"""Tiempos por palabra de un episodio de la serie en 3D: transcribe la voz, la alinea con guion.py y escribe animacion/datos.js.

Uso (desde la raíz del repo): python3 cm-nutrition/serie-3d/comun/tiempos.py e01-ayunas-o-comida
"""
import importlib.util, json, os, subprocess, sys, tempfile

AQUI = os.path.dirname(os.path.abspath(__file__)); SERIE = os.path.dirname(AQUI); RAIZ = os.path.dirname(os.path.dirname(SERIE))
for ep in sys.argv[1:]:
    d = os.path.join(SERIE, ep.rstrip('/').split('/')[-1]); spec = importlib.util.spec_from_file_location('guion', os.path.join(d, 'guion.py')); g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)
    with tempfile.TemporaryDirectory() as t:
        json.dump({'escenas': [list(e) for e in g.ESCENAS]}, open(f'{t}/g.json', 'w'), ensure_ascii=False)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(d, 'audio', 'locucion-esqueleto.mp3'), '-ac', '1', '-ar', '16000', f'{t}/a.wav'], check=True)
        subprocess.run([sys.executable, os.path.join(RAIZ, 'herramientas', 'transcribir.py'), t, f'{t}/a.wav'], check=True, stdout=subprocess.DEVNULL)
        subprocess.run([sys.executable, os.path.join(RAIZ, 'herramientas', 'alinear_locucion.py'), f'{t}/g.json', f'{t}/a.json', f'{t}/a.wav', f'{t}/t.json'], check=True)
        r = json.load(open(f'{t}/t.json'))
    pal = ','.join(json.dumps(w, ensure_ascii=False, separators=(',', ':')) for w in r['palabras'])
    open(os.path.join(d, 'animacion', 'datos.js'), 'w').write(f'window.TIEMPOS={{"duracion":{r["duracion"]},"palabras":[{pal}]}};\n')
