"""Guion del video de presentación del producto (16:9, para juntas): Creatina monohidratada CM Nutrition 300 g.

Uso (desde la raíz del repo): python3 cm-nutrition/presentacion-producto/guion.py
Escribe guion.json (texto como se ve, por escenas; lo usan alinear_locucion.py y la animación) y locucion.txt (texto
como se dice: números con letra y siglas deletreadas). Cada escena es (clave, texto como se ve, texto dicho); si el
dicho es None, se dice igual que se ve. Imprime cuántos bytes tiene la locución: Fish Audio cobra 1 crédito por byte.

Fuentes de cada dato: guion.md.
"""
import json, os

AQUI = os.path.dirname(os.path.abspath(__file__))

ESCENAS = [
 ('apertura', 'Un solo ingrediente. Un proceso cuidado, paso a paso. Y toda su información, a un escaneo de distancia.', None),
 ('producto', 'Esta es la creatina monohidratada CM Nutrition: 300 gramos, 60 porciones de 5 gramos y un solo ingrediente, sin sabor, con una pureza mínima de 99.5 %, medida por HPLC.',
  'Esta es la creatina monohidratada CM Nutrition: trescientos gramos, sesenta porciones de cinco gramos y un solo ingrediente, sin sabor, con una pureza mínima de noventa y nueve punto cinco por ciento, medida por hache pe ele ce.'),
 ('recepcion', 'La creatina llega en bolsa, con el certificado de análisis del proveedor de la materia prima.', None),
 ('lavado', 'Antes de envasar, lavamos con detergente los frascos de polietileno de alta densidad, las tapas de polipropileno, los sellos y los medidores, y los dejamos escurrir en rejillas de acero inoxidable.', None),
 ('sanitizado', 'Ya secos, los desinfectamos con Citrus 21 Total: un desinfectante de origen natural, a base de extracto de semillas cítricas, que se usa en alimentos, envases y superficies. Lo preparamos a 10 mililitros por litro de agua y lo dejamos actuar 5 minutos. Con él desinfectamos también todo el equipo.',
  'Ya secos, los desinfectamos con Citrus veintiuno Total: un desinfectante de origen natural, a base de extracto de semillas cítricas, que se usa en alimentos, envases y superficies. Lo preparamos a diez mililitros por litro de agua y lo dejamos actuar cinco minutos. Con él desinfectamos también todo el equipo.'),
 ('llenado', 'Con bata, cofia, cubrebocas y guantes, llenamos cada frasco y lo pesamos en báscula, hasta los 300 gramos.',
  'Con bata, cofia, cubrebocas y guantes, llenamos cada frasco y lo pesamos en báscula, hasta los trescientos gramos.'),
 ('medidor', 'Adentro va su medidor de 5 gramos.', 'Adentro va su medidor de cinco gramos.'),
 ('sellado', 'Luego le ponemos el sello de aluminio y la tapa, y lo sellamos por inducción: la selladora calienta el aluminio a través de la tapa y lo pega a la boca del frasco. Así queda cerrado y protegido del aire y la humedad, y se nota si alguien ya lo abrió.', None),
 ('etiquetas', 'Al final le ponemos sus dos etiquetas plateadas. Al frente, lo esencial. Atrás, la información nutrimental, el modo de uso, las advertencias, el lote, la caducidad y un código QR.',
  'Al final le ponemos sus dos etiquetas plateadas. Al frente, lo esencial. Atrás, la información nutrimental, el modo de uso, las advertencias, el lote, la caducidad y un código cu erre.'),
 ('qr', 'Al escanearlo se abre la ficha del producto, con el certificado de análisis de su lote.', None),
 ('ficha', 'Primero, la ficha: contenido, porciones, pureza y cómo es el polvo.', None),
 ('grande', 'Después, la etiqueta en grande, para leerla con calma, con su modo de uso y sus advertencias.', None),
 ('lote', 'Luego, la trazabilidad: con el lote impreso en el frasco se ubica el lote de origen de la creatina y la fecha de su análisis.', None),
 ('coa', 'Y al final, el certificado de análisis del proveedor de la materia prima: pureza de 99.6 %, metales pesados por debajo del límite, y salmonela, E. coli y estafilococo, negativos, con métodos de la farmacopea de Estados Unidos.',
  'Y al final, el certificado de análisis del proveedor de la materia prima: pureza de noventa y nueve punto seis por ciento, metales pesados por debajo del límite, y salmonela, e coli y estafilococo, negativos, con métodos de la farmacopea de Estados Unidos.'),
 ('cierre', 'Creatina monohidratada CM Nutrition: un solo ingrediente, un proceso cuidado y la información de cada lote, a un escaneo. Para quienes entrenan.', None),
]

if __name__ == '__main__':
    json.dump({'escenas': [[k, v] for k, v, _ in ESCENAS]}, open(os.path.join(AQUI, 'guion.json'), 'w'), ensure_ascii=False, indent=1)
    texto = '\n'.join(d or v for _, v, d in ESCENAS) + '\n'
    open(os.path.join(AQUI, 'locucion.txt'), 'w').write(texto)
    n = len(texto.encode('utf-8')); p = len(texto.split())
    print(f'{len(ESCENAS)} escenas, {p} palabras, {n} bytes (= créditos de voz), unos {p / 2.55:.0f} s de voz')
