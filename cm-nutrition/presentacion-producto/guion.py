"""Guion del video de presentación del producto (16:9, para juntas): Creatina monohidratada CM Nutrition 300 g.

Uso (desde la raíz del repo): python3 cm-nutrition/presentacion-producto/guion.py
Escribe guion.json (texto como se ve, por escenas; lo usan alinear_locucion.py y la animación) y locucion.txt (texto
como se dice: números con letra y siglas deletreadas). Cada escena es (clave, texto como se ve, texto dicho); si el
dicho es None, se dice igual que se ve. Imprime cuántos bytes tiene la locución: Fish Audio cobra 1 crédito por byte.

La voz se grabó en tres tomas y pausas.py las empalma:
  1. audio/locucion-esqueleto.mp3: el guion completo (su «sanitizado» ya no se usa: hablaba del producto diluido);
  2. audio/locucion-coa.mp3: el certificado pregunta por pregunta (PREGUNTAS), solo para la versión larga;
  3. audio/locucion-spray.mp3: «sanitizado» con el Citrus 21 Total en spray.
La versión final es la corta (elección del cliente, 23 dic 2026). La larga: python3 …/guion.py larga.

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
 ('sanitizado', 'Ya secos, los desinfectamos con Citrus 21 Total en spray: ya viene listo para usar, no se prepara ni se diluye. Es un desinfectante de origen natural, orgánico y biodegradable, hecho en México a base de extracto de semillas cítricas. Sirve para frutas, verduras, carnes, mariscos, utensilios y envases, y según su etiqueta elimina el 99.99 % de los gérmenes. Lo rociamos, lo dejamos actuar 3 minutos y dejamos que escurra, sin enjuagar. Con él desinfectamos también todo el equipo.',
  'Ya secos, los desinfectamos con Citrus veintiuno Total en spray: ya viene listo para usar, no se prepara ni se diluye. Es un desinfectante de origen natural, orgánico y biodegradable, hecho en México a base de extracto de semillas cítricas. Sirve para frutas, verduras, carnes, mariscos, utensilios y envases, y según su etiqueta elimina el noventa y nueve punto noventa y nueve por ciento de los gérmenes. Lo rociamos, lo dejamos actuar tres minutos y dejamos que escurra, sin enjuagar. Con él desinfectamos también todo el equipo.'),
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

# versión larga (4:50): en lugar del párrafo corto, el certificado pregunta por pregunta, como si hubiera dudas de su calidad
PREGUNTAS = [
 ('coa', 'Y al final, el certificado de análisis del proveedor de la materia prima. Supongamos que alguien duda de la calidad de esta creatina. Revisemos el certificado, pregunta por pregunta.', None),
 ('identidad', '¿De verdad es creatina? En la prueba de identificación, el pico principal de la muestra sale al mismo tiempo que el del estándar de referencia. Sí, es creatina.', None),
 ('pureza', '¿Está rebajada con otra cosa? Su pureza, medida por HPLC, es de 99.60 %, y el mínimo es 99.5 %. Y al quemarla en el laboratorio casi no deja residuo: 0.049 %, cuando el máximo es 0.1 %.',
  '¿Está rebajada con otra cosa? Su pureza, medida por hache pe ele ce, es de noventa y nueve punto sesenta por ciento, y el mínimo es noventa y nueve punto cinco. Y al quemarla en el laboratorio casi no deja residuo: cero punto cero cuarenta y nueve por ciento, cuando el máximo es cero punto uno.'),
 ('agua', '¿Y por qué trae 11.66 % de agua? Porque es monohidratada: cada molécula de creatina lleva una de agua dentro de su cristal. Su ficha técnica pide entre 10.5 y 12 %. Por eso la pureza se calcula sin esa agua.',
  '¿Y por qué trae once punto sesenta y seis por ciento de agua? Porque es monohidratada: cada molécula de creatina lleva una de agua dentro de su cristal. Su ficha técnica pide entre diez punto cinco y doce por ciento. Por eso la pureza se calcula sin esa agua.'),
 ('impurezas', '¿Y las impurezas? El certificado revisa tres por nombre: creatinina, 40.56 partes por millón, con un límite de 60; diciandiamida, 14.68, con un límite de 30; y dihidrotriazina, dentro de su límite de 5. Una parte por millón es un gramo en una tonelada.',
  '¿Y las impurezas? El certificado revisa tres por nombre: creatinina, cuarenta punto cincuenta y seis partes por millón, con un límite de sesenta; diciandiamida, catorce punto sesenta y ocho, con un límite de treinta; y dihidrotriazina, dentro de su límite de cinco. Una parte por millón es un gramo en una tonelada.'),
 ('metales', '¿Metales pesados? Plomo, mercurio y cadmio salen por debajo de 0.1 partes por millón, que es su límite; el arsénico, por debajo de 0.049, y el total, por debajo de 0.5.',
  '¿Metales pesados? Plomo, mercurio y cadmio salen por debajo de cero punto uno partes por millón, que es su límite; el arsénico, por debajo de cero punto cero cuarenta y nueve, y el total, por debajo de cero punto cinco.'),
 ('micro', '¿Bacterias u hongos? La cuenta total de bacterias y la de levaduras y mohos salen por debajo de 50 por gramo, con un máximo de 100. Y salmonela, E. coli y estafilococo dorado, negativos.',
  '¿Bacterias u hongos? La cuenta total de bacterias y la de levaduras y mohos salen por debajo de cincuenta por gramo, con un máximo de cien. Y salmonela, e coli y estafilococo dorado, negativos.'),
 ('disuelve', '¿Y por qué no se disuelve toda en el agua? Porque la creatina monohidratada es poco soluble, y así lo marca su especificación: si queda un poco en el fondo del vaso, es normal. El polvo es blanco, cristalino y sin olor, como debe ser.', None),
 ('respaldo', '¿Y quién lo respalda? Casi todas las pruebas siguen la Farmacopea de los Estados Unidos, edición 43, y la pureza se mide por HPLC. Son 29 pruebas, y las 29 cumplen. Y es el certificado del lote de origen de la creatina que se envasó: se ubica con el lote impreso en el frasco.',
  '¿Y quién lo respalda? Casi todas las pruebas siguen la Farmacopea de los Estados Unidos, edición cuarenta y tres, y la pureza se mide por hache pe ele ce. Son veintinueve pruebas, y las veintinueve cumplen. Y es el certificado del lote de origen de la creatina que se envasó: se ubica con el lote impreso en el frasco.'),
]

if __name__ == '__main__':
    import sys
    larga = 'larga' in sys.argv[1:]
    esc = [x for e in ESCENAS for x in (PREGUNTAS if larga and e[0] == 'coa' else [e])]
    json.dump({'escenas': [[k, v] for k, v, _ in esc]}, open(os.path.join(AQUI, 'guion.json'), 'w'), ensure_ascii=False, indent=1)
    def escribe(nombre, lista):
        texto = '\n'.join(d or v for _, v, d in lista) + '\n'
        open(os.path.join(AQUI, nombre), 'w').write(texto)
        print(f'{nombre}: {len(lista)} escenas, {len(texto.split())} palabras, {len(texto.encode("utf-8"))} bytes (= créditos de voz)')
    escribe('locucion.txt', esc)
    escribe('locucion-spray.txt', [e for e in ESCENAS if e[0] == 'sanitizado'])      # toma 3
    escribe('locucion-coa.txt', PREGUNTAS)                                            # toma 2
