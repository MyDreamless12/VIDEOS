# Presentación del producto: Creatina monohidratada CM Nutrition 300 g

Video **horizontal (16:9, 1920 × 1080)** para mostrar el producto en una junta o presentación presencial. Narra **«Esqueleto voz»** (Fish Audio, s3-pro), la voz de CM Nutrition. La versión final es la **corta** (2 min 50 s); la **larga** (4 min 51 s), con el certificado pregunta por pregunta, se puede volver a producir (ver «Dos versiones»).

**Lo que no lleva** (indicación del cliente, 20 dic 2026): correo, teléfono, precio, condiciones de venta ni aviso de COFEPRIS. Tampoco el nombre del proveedor de la creatina: se dice «el proveedor de la materia prima». La leyenda «Suplemento alimenticio…» sí va, porque viene en la etiqueta.

**Observaciones del cliente, 23 dic 2026** (ya aplicadas):
- el desinfectante **no se prepara**: es el Citrus 21 Total **en spray, listo para usar**, y se deja actuar **3 minutos** (antes el video hablaba del producto diluido, 10 mL por litro y 5 minutos). La escena dice más del producto y usa la botella real de su foto;
- Kosher y Metrocert salen en texto chico, como dato del fabricante; el logotipo de la FDA no se usa;
- el sello lleva la impresión real («SEALED for YOUR PROTECTION / SELLADO para SU PROTECCION») y el medidor tiene la forma del real (`apoyo/foto-sello-y-medidor.jpg`);
- la creatina se ve como polvo (superficie con grumos y grano suelto) y el medidor descansa en ella sin tocar la pared ni salirse por la boca; en el lavado y el sanitizado ninguna pieza se encima con otra;
- el video final es solo el corto.

## Dos versiones

| Versión | Certificado | Cómo se arma |
|---|---|---|
| **Corta, la final** (2 min 50 s) | un párrafo (escena 14, «coa») | `producir.sh`, tal cual |
| Larga (4 min 51 s) | 8 preguntas (escenas 14L a 22L) | `python3 …/guion.py larga`, `python3 …/pausas.py larga` y luego `producir.sh` (escribe el mismo MP4: guardar antes el corto) |

La larga con el desinfectante anterior está en git, en el commit `0609679`.

**Certificado ampliado, solo en la versión larga** (pedido del cliente, 21 dic 2026: «que indague más en el certificado de análisis del proveedor de la creatina, como si hubiera dudas de su calidad»): la parte del certificado se volvió una sección de 8 preguntas (escenas 14L a 22L) con su propia voz. La caducidad del lote de origen (14 MAR 2028) no sale en ninguna de las dos versiones: el cliente eligió no mostrarla, porque es anterior a la caducidad de la etiqueta (ver pendientes). En el PDF real del QR sigue igual.

**Material del cliente** (sin el audio original):
- el video del llenado y pesado (bata, cofia, cubrebocas y guantes);
- el video del sellado con la selladora de inducción de mano (el 22 dic 2026 mandó uno nuevo, que reemplazó al primero);
- la foto del equipo de inducción;
- la foto de los sellos y los medidores escurriendo en rejillas de acero inoxidable;
- la foto del sello y el medidor (23 dic), de donde salen las piezas en 3D;
- la foto de la botella del Citrus 21 Total en spray (23 dic). `recorte_spray.py` le quita el fondo y le borra la caducidad impresa de esa botella de muestra.

Los frascos y las tapas se lavan igual, pero de eso no hay foto; en esa parte salen en 3D. En el video nuevo del sellado la persona trae bata, cofia, cubrebocas y guantes (en el primero no traía cofia ni guantes). Dura 15.9 s y se acomoda a la voz: la selladora baja sobre el frasco en «inducción», el sellado va un poco acelerado mientras se explica, se levanta en «protegido» y las manos revisan el frasco en «se nota si alguien ya lo abrió».

## Guion

| # | Escena | Voz | En pantalla |
|---|---|---|---|
| 1 | apertura | Un solo ingrediente. Un proceso cuidado, paso a paso. Y toda su información, a un escaneo de distancia. | Estudio oscuro con piso brillante. El frasco 3D sube girando y se refleja en el piso. Entran con la voz «UN SOLO INGREDIENTE.», «UN PROCESO CUIDADO.» y «TODA SU INFORMACIÓN, A UN ESCANEO.»; en «escaneo», unas esquinas de lector y una línea verde barren el frasco. El logotipo queda fijo arriba a la izquierda en todo el video, salvo en el cierre. |
| 2 | producto | Esta es la creatina monohidratada CM Nutrition: 300 gramos, 60 porciones de 5 gramos y un solo ingrediente, sin sabor, con una pureza mínima de 99.5 %, medida por HPLC. | El frasco gira a la derecha. A la izquierda: «CREATINA MONOHIDRATADA» y tarjetas que entran con la voz: 300 g · 60 porciones · 5 g por porción · 1 solo ingrediente · sin sabor · pureza 99.5 %*. Nota: «*Pureza mínima por HPLC (base seca), según el certificado de análisis de cada lote». Leyenda de suplemento abajo. |
| 3 | recepcion | La creatina llega en bolsa, con el certificado de análisis del proveedor de la materia prima. | Encabezado del proceso «1 · RECEPCIÓN» y una línea de 7 pasos que se va llenando en las escenas 3 a 9. Cuadro del video del llenado donde se ve la bolsa en la caja, y una tarjeta de documento: «Certificado de análisis · proveedor de la materia prima». |
| 4 | lavado | Antes de envasar, lavamos con detergente los frascos de polietileno de alta densidad, las tapas de polipropileno, los sellos y los medidores, y los dejamos escurrir en rejillas de acero inoxidable. | «02 · LAVADO CON DETERGENTE». En 3D, cada pieza entra cuando la voz la nombra: el frasco abierto, la tapa, el sello de aluminio y el medidor, entre burbujas. A la izquierda, una lista con palomitas: FRASCOS (PEAD · polietileno de alta densidad), TAPAS (PP · polipropileno), SELLOS (de aluminio), MEDIDORES (de 5 g). En «escurrir» entra la foto de las rejillas con un acercamiento lento y la etiqueta «Rejillas de acero inoxidable». |
| 5 | sanitizado | Ya secos, los desinfectamos con Citrus 21 Total en spray: ya viene listo para usar, no se prepara ni se diluye. Es un desinfectante de origen natural, orgánico y biodegradable, hecho en México a base de extracto de semillas cítricas. Sirve para frutas, verduras, carnes, mariscos, utensilios y envases, y según su etiqueta elimina el 99.99 % de los gérmenes. Lo rociamos, lo dejamos actuar 3 minutos y dejamos que escurra, sin enjuagar. Con él desinfectamos también todo el equipo. | «03 · CITRUS 21 TOTAL». Cuatro momentos: (a) la botella real rocía las piezas en 3D, con fichas «Listo para usar · spray de 470 mL · uso directo», «No se prepara» y «No se diluye»; (b) la botella en grande entre rodajas y semillas de cítricos, con la lista de lo que es, seis íconos de para qué sirve y una lupa sobre su etiqueta con «99.99 % de los gérmenes · según la etiqueta del producto», y en texto chico «Información de la etiqueta y del fabricante, que declara certificación Kosher (KMD México) y Metrocert»; (c) vuelve a rociar: «Se rocía», «Actúa 3 minutos» con un reloj que llega a 3:00 y «Escurre, sin enjuagar» con gotas; (d) la foto del equipo y «También todo el equipo». |
| 6 | llenado | Con bata, cofia, cubrebocas y guantes, llenamos cada frasco y lo pesamos en báscula, hasta los 300 gramos. | «04 · LLENADO Y PESADO». El video del llenado en un marco vertical («Proceso real»). Íconos que entran con la voz: bata, cofia, cubrebocas, guantes. Una báscula digital que cuenta hasta «300 g». |
| 7 | medidor | Adentro va su medidor de 5 gramos. | «05 · MEDIDOR DE 5 G». En 3D, el frasco abierto con la creatina en polvo; el medidor translúcido flota sobre la boca, cae y se acomoda en el polvo, y la cámara se acerca. Hay 2.6 s de pausa para verlo. |
| 8 | sellado | Luego le ponemos el sello de aluminio y la tapa, y lo sellamos por inducción: la selladora calienta el aluminio a través de la tapa y lo pega a la boca del frasco. Así queda cerrado y protegido del aire y la humedad, y se nota si alguien ya lo abrió. | «06 · SELLADO POR INDUCCIÓN». En 3D, el sello de aluminio impreso baja a la boca y la tapa se enrosca. Después entran el video del sellado y un recorte de la foto de la selladora; la tapa del frasco 3D se vuelve transparente y la orilla del sello se pone al rojo con ondas encima. Fichas: «Cerrado y protegido del aire y la humedad» y «Se nota si ya se abrió». |
| 9 | etiquetas | Al final le ponemos sus dos etiquetas plateadas. Al frente, lo esencial. Atrás, la información nutrimental, el modo de uso, las advertencias, el lote, la caducidad y un código QR. | «07 · DOS ETIQUETAS». Las etiquetas se van pegando alrededor del frasco mientras gira; en «al frente» frena con el frente a la cámara. En «atrás» entra la etiqueta trasera en grande y se van marcando, con la voz, la tabla nutrimental, el modo de uso, las advertencias, el lote, la caducidad y el QR; a la izquierda, una lista con palomitas. Leyenda de suplemento abajo. |
| 10 | qr | Al escanearlo se abre la ficha del producto, con el certificado de análisis de su lote. | Un teléfono genérico, sin marca de ninguna app, apunta al QR de la etiqueta; lo detecta, sale el aviso «Ficha y certificado · CM Nutrition · PDF» y se abre el PDF. A la izquierda: «AL ESCANEARLO SE ABRE LA FICHA CON EL CERTIFICADO DE SU LOTE». |
| 11 | ficha | Primero, la ficha: contenido, porciones, pureza y cómo es el polvo. | Desde aquí hasta la escena 14 es una sola toma: el índice de 4 partes a la izquierda (se marca la parte que se explica), un acercamiento de la página al centro y el teléfono a la derecha con la página resaltada. Ficha: página 1, con recuadros en 300 g, 60 porciones, 99.5 % y el polvo. |
| 12 | grande | Después, la etiqueta en grande, para leerla con calma, con su modo de uso y sus advertencias. | Páginas 2 (tabla nutrimental) y 3 (modo de uso y advertencias). En la página 3 está tapado el renglón de contacto (correo y teléfono). |
| 13 | lote | Luego, la trazabilidad: con el lote impreso en el frasco se ubica el lote de origen de la creatina y la fecha de su análisis. | Página 4 y la cadena: lote CM Nutrition 20260807 → lote de origen 202603-15 → análisis 15 MAR 2026. |
| 14 | coa (final) | Y al final, el certificado de análisis del proveedor de la materia prima: pureza de 99.6 %, metales pesados por debajo del límite, y salmonela, E. coli y estafilococo, negativos, con métodos de la farmacopea de Estados Unidos. | Páginas 5 y 6: acercamiento al lote de origen, su fabricación y su análisis (la caducidad de origen está tapada), y fichas que entran con la voz: «Pureza · 99.60 %» (ensayo por HPLC, mínimo 99.5 %), «Metales pesados: por debajo del límite», «Microbiología: Salmonella, E. coli y S. aureus, negativo», «Métodos USP 43 · Farmacopea de los Estados Unidos». |
| 14L | coa (larga) | Y al final, el certificado de análisis del proveedor de la materia prima. Supongamos que alguien duda de la calidad de esta creatina. Revisemos el certificado, pregunta por pregunta. | Página 5 en el teléfono y un acercamiento al producto, el lote de origen, su fabricación y su análisis (la caducidad de origen está tapada). En «Supongamos» cambia a la escena de la duda: las dos páginas del certificado flotan a la derecha y una lupa recorre la página 6; «¿Y SI ALGUIEN DUDA DE SU CALIDAD?» y las 8 preguntas en fichas. |
| 15L | identidad | ¿De verdad es creatina? En la prueba de identificación, el pico principal de la muestra sale al mismo tiempo que el del estándar de referencia. Sí, es creatina. | Desde aquí hasta el cierre, arriba va una barra con las 8 preguntas que marca la actual. Cada pregunta tiene el mismo orden: «Pregunta n de 8», el titular, el recorte real del certificado con el renglón resaltado («Así viene en el certificado · pág. N»), el veredicto en una ficha verde y una infografía a la derecha. Aquí: un cromatograma esquemático (estándar contra la muestra del lote 202603-15) con «Mismo tiempo» y la nota «Esquema ilustrativo». Veredicto: «Sí, es creatina». |
| 16L | pureza | ¿Está rebajada con otra cosa? Su pureza, medida por HPLC, es de 99.60 %, y el mínimo es 99.5 %. Y al quemarla en el laboratorio casi no deja residuo: 0.049 %, cuando el máximo es 0.1 %. | Una regla de 99.0 a 100 % con la zona del mínimo y un contador que llega a 99.60 %; una barra del residuo de ignición contra su máximo. Veredicto: «Cumple los dos límites». |
| 17L | agua | ¿Y por qué trae 11.66 % de agua? Porque es monohidratada: cada molécula de creatina lleva una de agua dentro de su cristal. Su ficha técnica pide entre 10.5 y 12 %. Por eso la pureza se calcula sin esa agua. | La molécula de creatina con su molécula de agua (C₄H₉N₃O₂ · H₂O), el rango de 10.5 a 12.0 % con la marca en 11.66 % y la ficha «La pureza se calcula sin esa agua · ensayo en base seca, según su ficha técnica». Veredicto: «Es parte de su cristal». |
| 18L | impurezas | ¿Y las impurezas? El certificado revisa tres por nombre: creatinina, 40.56 partes por millón, con un límite de 60; diciandiamida, 14.68, con un límite de 30; y dihidrotriazina, dentro de su límite de 5. Una parte por millón es un gramo en una tonelada. | Barras de cada impureza contra su límite, la nota «Su ficha técnica permite hasta 100 ppm de creatinina y 50 ppm de diciandiamida» y dos cubos: 1 g contra una tonelada. Veredicto: «Las tres, dentro del límite». |
| 19L | metales | ¿Metales pesados? Plomo, mercurio y cadmio salen por debajo de 0.1 partes por millón, que es su límite; el arsénico, por debajo de 0.049, y el total, por debajo de 0.5. | Cuatro fichas como de tabla periódica (Pb, Hg, Cd, As) con su resultado y su límite, la ficha del total («0.1 ppm es 0.1 mg por kilo») y una nota sobre el signo «<». Veredicto: «Todos bajo su límite». |
| 20L | micro | ¿Bacterias u hongos? La cuenta total de bacterias y la de levaduras y mohos salen por debajo de 50 por gramo, con un máximo de 100. Y salmonela, E. coli y estafilococo dorado, negativos. | Dos cajas de Petri («< 50 UFC/g, máximo 100») y tres sellos de «Negativo»: Salmonella, E. coli y S. aureus, con el tamaño de muestra. Veredicto: «Negativos y bajo el límite». |
| 21L | disuelve | ¿Y por qué no se disuelve toda en el agua? Porque la creatina monohidratada es poco soluble, y así lo marca su especificación: si queda un poco en el fondo del vaso, es normal. El polvo es blanco, cristalino y sin olor, como debe ser. | Un vaso donde el polvo se disuelve casi todo y un poco se asienta («Un poco en el fondo»), la ficha «Ligeramente soluble en agua» y tres datos: blanco, cristalino, sin olor. Veredicto: «Es normal: es poco soluble». |
| 22L | respaldo | ¿Y quién lo respalda? Casi todas las pruebas siguen la Farmacopea de los Estados Unidos, edición 43, y la pureza se mide por HPLC. Son 29 pruebas, y las 29 cumplen. Y es el certificado del lote de origen de la creatina que se envasó: se ubica con el lote impreso en el frasco. | Las 29 pruebas en una cuadrícula que se va palomeando, «USP 43 · Farmacopea de EE. UU. · 25 pruebas», «HPLC · pureza», la nota de las tres sin método (olor y las dos densidades) y la cadena lote CM Nutrition 20260807 → lote de origen 202603-15 → analizado el 15 MAR 2026. Veredicto: «29 de 29 pruebas cumplen». |
| 15 | cierre | Creatina monohidratada CM Nutrition: un solo ingrediente, un proceso cuidado y la información de cada lote, a un escaneo. Para quienes entrenan. | El frasco girando con el frente a la cámara en «CM Nutrition», el logotipo grande, «CREATINA MONOHIDRATADA», tres fichas (un solo ingrediente · un proceso cuidado · la información de cada lote) y «PARA QUIENES ENTRENAN.». Leyenda de suplemento. |

La locución dice los números con letra («trescientos gramos», «noventa y nueve punto cinco por ciento»), las siglas deletreadas («hache pe ele ce», «cu erre», «e coli») y «Citrus veintiuno Total». En la voz se dice «medidor» en vez de «scoop» para que la pronuncie bien, y en pantalla también dice «MEDIDOR» para que coincida con lo que se oye (la etiqueta dice «1 scoop (5 g)»).

## Fuentes de cada dato

- **Etiqueta** (`../marca/etiqueta-*-plata-espejo.png`): 300 g, 60 porciones de 5 g, un solo ingrediente, sin sabor, pureza mínima de 99.5 % por HPLC (base seca) según el certificado de análisis de cada lote, lote 20260807, caducidad 06 ago 2028, el QR y la leyenda.
- **PDF que abre el QR** («CM-Nutrition_Creatina-300g_Ficha-y-Certificado.pdf», 6 páginas, en Google Drive; versión 1.0 del 30 nov 2026). Las páginas son:
  1. ficha;
  2. etiqueta ampliada;
  3. uso, precauciones y origen;
  4. trazabilidad;
  5. y 6. certificado de análisis.

  Se comprobó el 20 dic 2026 que el QR de la etiqueta abre este PDF, así que el video ya puede hablar de escanearlo.
- **Certificado de análisis y ficha técnica del proveedor** (los mandó el cliente), lote de origen 202603-15:
  - fabricado y analizado el 15 mar 2026; caduca el 14 mar 2028;
  - ensayo de 99.60 % por HPLC (pide ≥ 99.5 %);
  - metales pesados < 0.5 ppm;
  - bacterias, mohos y levaduras < 50 UFC/g;
  - E. coli, Salmonella y S. aureus negativos;
  - métodos USP 43.

  Los valores coinciden con las páginas 5 y 6 del PDF del QR. Las 29 pruebas del certificado, que salen una por una en las escenas 15L a 22L:
  - físicas y químicas: apariencia, solubilidad, claridad y color, olor, identificación (HPLC), ácido sulfúrico, pérdida por secado 11.66 % (≤ 12.0 %), residuo de ignición 0.049 % (≤ 0.1 %), hierro < 10 ppm, densidad aparente 483 g/L (≥ 430) y compactada 800 g/L (≥ 550);
  - ensayo: 99.60 % por HPLC (≥ 99.5 %);
  - impurezas: creatinina 40.56 ppm (≤ 60), sulfato, diciandiamida 14.68 ppm (≤ 30), dihidrotriazina (≤ 5 ppm), impurezas no especificadas y totales, todas conformes;
  - metales pesados: total < 0.5 ppm, arsénico < 0.049 ppm, plomo, mercurio y cadmio < 0.1 ppm (límite 0.1 cada uno);
  - microbiología: bacterias < 50 UFC/g y levaduras y mohos < 50 UFC/g (máximo 100), E. coli, Salmonella y S. aureus negativos.

  Todas cumplen. 25 siguen la USP 43, el ensayo es por HPLC y tres no traen método (olor y las dos densidades). La ficha técnica pide además ensayo de 99.5 a 102 % en base seca, pérdida por secado de 10.5 a 12.0 %, creatinina ≤ 100 ppm, diciandiamida ≤ 50 ppm, cianuro ≤ 1 ppm y coliformes totales ≤ 100. El certificado es del propio proveedor: el video no dice que sea de un laboratorio independiente.
- **Citrus 21 Total** (ficha técnica FT-PR-08 y hoja de datos de seguridad HDS-PR-08 del fabricante, revisión 2, mayo 2026; las mandó el cliente):
  - desinfectante líquido de origen natural, de extracto de semillas cítricas y agua desmineralizada;
  - para alimentos, utensilios y equipo, envases y superficies;
  - se aplica por aspersión o inmersión, se deja actuar, se escurre y no se enjuaga;
  - biodegradable;
  - la dosis de 10 mL por litro con 5 minutos es del producto que se diluye: CM Nutrition **no** lo usa así.

  **Versión en spray, la que usa CM Nutrition** (fotos y lámina que mandó el cliente, 23 dic 2026): 470 mL, «uso directo»; «desinfectante natural», «natural, orgánico, biodegradable», «elimina el 99.99 % de gérmenes»; para carnes rojas y blancas, mariscos, frutas y verduras, utensilios de cocina, trapos y esponjas, cubiertos y envases; hecho en México. Los **3 minutos** los dio el cliente.

  Las imágenes traen logotipos de FDA, Kosher (KMD México), Metrocert y otros, pero no vienen los certificados. El 99.99 % se dice «según su etiqueta», Kosher y Metrocert como declaración del fabricante, y la FDA no se menciona.
- **Proceso de envasado** (cliente, 20 dic 2026):
  1. la creatina llega en bolsa;
  2. frascos (PEAD), tapas (PP), sellos y scoops se lavan con detergente para trastes y escurren en rejillas de acero inoxidable;
  3. ya secos, se rocían con Citrus 21 Total en spray, que ya viene listo (no se prepara); actúa 3 minutos y escurre sin enjuagar. Igual todo el equipo;
  4. cada frasco se llena y se pesa en báscula;
  5. el scoop blanco translúcido de 5 g va adentro;
  6. se pone el sello de inducción de aluminio (impreso por arriba) y la tapa, y se sella por inducción, como se ve en el video: la selladora se pone sobre el frasco ya tapado;
  7. se ponen las etiquetas.

## Cómo se produce

Todo se rehace con `bash cm-nutrition/presentacion-producto/producir.sh` (desde la raíz del repo, unos 30 min la corta y 45 la larga):

1. `guion.py` escribe `guion.json` y los textos para grabar. La voz va en tres tomas:
   - `audio/locucion-esqueleto.mp3`, el guion completo (2,325 créditos de Fish Audio); su «sanitizado» ya no se usa;
   - `audio/locucion-spray.mp3`, el «sanitizado» nuevo con el desinfectante en spray (539 créditos);
   - `audio/locucion-coa.mp3`, el certificado pregunta por pregunta, solo para la larga (2,217 créditos).

   Sus tiempos por palabra están en `audio/tiempos-*.json` (Whisper + `herramientas/alinear_locucion.py`).
2. `pausas.py` empalma las tomas en los silencios (todas tienen el mismo volumen) y agrega pausas entre escenas, porque en una junta conviene que respire. Escribe `audio/locucion-pausas.wav` (168.9 s) y `animacion/datos.js`. Con `larga` usa también la toma del certificado; la animación y la música se acomodan solas a la versión.
3. `preparar.sh` saca los cuadros de los dos videos del cliente (`animacion/cuadros/`, no se suben a git).
4. La animación es `animacion/index.html`:
   - `motor16.js`: motor horizontal (1920 × 1080), derivado del de la serie;
   - `extras3d.js`: las piezas 3D nuevas (frasco abierto, creatina en polvo, sello impreso con el calor de la inducción, medidor translúcido, tapa que se enrosca, etiquetas que se van pegando);
   - `video.js`: las escenas (las 15 del guion; en la larga, las del certificado y la de la duda, que entra a media escena 14L);
   - `estilo16.css`;
   - `img/citrus21-spray.png`: la botella recortada (`recorte_spray.py`);
   - `img/pag-*.jpg`: las 6 páginas del PDF del QR. En `img/pag-5.jpg` está tapada la caducidad de origen; el PDF original en `apoyo/` no se tocó.

   Para revisar cuadros sueltos: `node herramientas/render_video.js cm-nutrition/presentacion-producto/animacion/index.html 16x9 fijas <carpeta> 3 15 50 …`.
5. El render va en tres partes en paralelo y se une en `video/mudo.mp4`.
6. `cues.js` guarda los efectos que anota la animación, `sonido.py` arma la mezcla (voz, música original más tranquila que la de redes y efectos; en las 8 preguntas la música baja a una base de bombo, platillos suaves y una melodía tenue) y `unir.sh` deja `video/cm-nutrition-creatina-presentacion-16x9.mp4` a −14 LUFS.

## Pendientes

- **Citrus 21 Total:** pendientes los certificados Kosher y Metrocert del fabricante. Si los manda, se puede quitar el «declara».
- El código de barras de la etiqueta parece de ejemplo (2 001234 567893). En este video no se acerca la cámara a él.
- **Caducidad que no cuadra:** la etiqueta dice «CAD: 06 AGO 2028», pero la creatina del lote de origen caduca el 14 MAR 2028, casi 5 meses antes. Por eso el video no muestra la caducidad de origen. Pendiente que el cliente corrija la etiqueta o lo justifique con un estudio de estabilidad.
- **Pruebas que faltan en el certificado:** la ficha técnica del proveedor pide cianuro (≤ 1 ppm) y coliformes totales (≤ 100), pero el certificado del lote 202603-15 no los reporta. El video no los menciona. Pendiente pedirlos al proveedor.
- **Sugerencia:** el certificado es del propio proveedor. Si alguien de verdad duda de la calidad, lo más fuerte sería un análisis de un laboratorio independiente de un lote de CM Nutrition (pureza por HPLC, metales y microbiología). Queda a decisión del cliente.
- El permiso de publicidad de COFEPRIS sigue pendiente. Este video es para juntas, no es un anuncio, y el cliente pidió que no lleve el aviso.
