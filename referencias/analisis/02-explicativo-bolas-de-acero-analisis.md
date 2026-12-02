# Análisis de referencia: «Dormir agarrando bolas de acero (hipnagogia)»

**Archivo:** `99381c3a-Vas_a_probarloSi_quieres_hacer_v_deos_como_estos_m_tete_en_mi_perfil.mp4`
**Propósito:** referencia para planear un video animado original. Este informe describe; no propone copiar planos, personajes, textos ni diseños.

---

## 0. Método y convenciones

| Aspecto | Detalle |
|---|---|
| Lectura y metadatos | `ffprobe` / `ffmpeg`. |
| Extracción de cuadros | **Todos** los cuadros a la frecuencia original: 1428 extraídos = 1428 declarados. Intervalo constante de 0,0333 s (verificado en todos los PTS). |
| Inspección visual | Revisión en orden de los **1428 cuadros** en 48 hojas de contacto de 30 cuadros (1 s por hoja), más cuadros completos y recortes ampliados para el texto pequeño. Interpretación visual hecha directamente sobre las imágenes, sin OCR externo. |
| Métricas por cuadro | Diferencia de luminancia, cambio de histograma, brillo medio y movimiento global por correlación de fase en bloques, en los 1428 cuadros. |
| Cámara | Trayectoria de escala y desplazamiento cada 15 cuadros, comprobada con cuadrículas superpuestas. |
| Transcripción | faster-whisper 1.2.1, modelo *medium*, local, español, marcas por palabra. |
| Numeración | **Cuadro 1 = 0,000 s**; inicio del cuadro n = (n − 1) / 30. «#n» = cuadro n. |
| Etiquetas | **[Obs]** observado · **[Inf]** inferido · confianza alta / media / baja. |

---

## 1. Datos y narración

### 1.1 Datos técnicos

| Dato | Valor |
|---|---|
| Duración | 47,69 s (contenedor); video 47,60 s |
| Resolución | 720 × 1280 (vertical 9:16) |
| Frecuencia de cuadros | 30 fps constantes |
| Cuadros | 1428 |
| Códecs | H.264 · AAC estéreo 44,1 kHz |
| Bitrate total | ≈ 1033 kb/s |

### 1.2 Transcripción con marcas de tiempo

Una voz narradora en segunda persona, coloquial (español de España: «coges», «de un bote»).

| Inicio–fin (s) | Narración |
|---|---|
| 0,00–4,38 | Si te duermes agarrando dos bolas de acero, puede que te despiertes siendo un genio. |
| 4,54–10,78 | Mira, primero pones dos platos de metal en el suelo, te sientas justo encima y coges una bola de acero en cada mano. |
| 10,90–13,16 | Luego, simplemente, te vas quedando dormido. |
| 13,30–14,50 | Y ahora viene lo raro. |
| 14,66–21,20 | En cuanto te duermes, se te aflojan las manos, las bolas se estampan contra los platos y el ruido te despierta de un bote. |
| 21,40–25,80 | Parece la peor siesta del mundo, pero dicen que Thomas Edison lo hacía a propósito. |
| 25,80–33,72 | Y es porque, justo antes del sueño profundo, tu cerebro pasa por un estado rarísimo, ni despierto ni dormido, que se llama hipnagogia, |
| 33,94–37,22 | donde empieza a juntar ideas que nunca juntaría estando despierto. |
| 37,58–40,76 | Normalmente te hundes, lo pasas de largo y se te olvida todo, |
| 41,00–43,44 | pero el golpe te saca de un tirón justo en mitad, |
| 43,68–46,60 | así que te despiertas agarrando la idea, en vez de las bolas. |

**Palabras dudosas:** ninguna relevante. Todas las palabras tienen una probabilidad ≥ 0,75 y coinciden con los subtítulos quemados. Las de probabilidad algo menor son monosílabos: «Si» (0,0 s), «y» (8,5 s y 19,2 s), «Y» (25,8 s), «ni» (31,4 s), «te» (38,1 s).

**Ritmo de habla:** 156 palabras en 46,6 s, unas 3,35 palabras/s (≈ 200 ppm). Pausas típicas de 0,15–0,25 s. La mayor está en 37,22–37,58 s (0,36 s) y coincide con la transición al ascensor.

### 1.3 Voz, música y efectos

- **Voz [Obs]:** continua del 0,00 al 46,60 s (≈ 92 % del tiempo).
- **Música [Inf, confianza media]:** no identifico una base musical continua. Los huecos entre frases caen casi a silencio en el espectrograma.
- **Efectos [Inf, confianza baja-media]:** hay dos zonas con energía no vocal visible en el espectrograma:
  - ~3,9–4,45 s: líneas tonales agudas, que coinciden con la bombilla de «idea» (#117–130);
  - ~19,95–20,45 s: ruido de banda ancha, que coincide con el rayo hacia el cerebro, «te despierta de un bote».
  Pueden ser efectos sonoros, pero no puedo confirmarlo.
- **Final:** silencio total desde 46,6 s hasta el final (≈ 1 s) [Obs].

### 1.4 Estructura narrativa

| Bloque | Tiempo | Función | Conexión |
|---|---|---|---|
| Gancho | 0,00–4,38 | Premisa extraña con promesa («…siendo un genio»). Primer plano dormido, alejamiento revelador, impacto con parpadeo de luz y bombilla de idea. | La imagen cuenta la premisa completa en 4 s. |
| Instrucciones | 4,54–13,16 | Paso a paso: platos, sentarse, bolas, dormirse. Cada objeto aparece o se transforma al nombrarse. | Fundidos entre planos generales y detalles. |
| Giro | 13,30–21,20 | «Y ahora viene lo raro»: un escáner convierte al personaje en radiografía; la mano se afloja, la bola cae, el sonido se propaga y la señal llega al cerebro. | Cambio de lenguaje visual (realista → esquemático). |
| Valoración y autoridad | 21,40–25,80 | Gesto de fastidio («la peor siesta») y aparición de un segundo personaje anciano presentado como Thomas Edison. | Fundido a una biblioteca cálida. |
| Explicación | 25,80–37,22 | Infografía vertical de la «profundidad del sueño» (como un mar) en la que la cámara baja y sube siguiendo «ni despierto, ni dormido»; título «HIPNAGOGIA»; tablero de corcho con ideas conectadas por hilos y un «invento» resultante. | La infografía sustituye al decorado; la cámara ilustra literalmente el texto. |
| Mecanismo final | 37,58–43,44 | Metáfora del ascensor: normalmente se baja a «SUEÑO PROFUNDO» y se olvida todo; el golpe sube de un tirón a la planta «HIPNAGOGIA». | Nueva metáfora espacial, coherente con la infografía. |
| Cierre | 43,68–47,60 | Vuelta a la habitación inicial: el personaje ríe con el invento detrás y remate verbal en espejo («agarrando la idea en vez de las bolas»). Destellos en las bolas. Sin llamada a la acción hablada. | Estructura circular. |

---

## 2. Registro visual cuadro por cuadro

### 2.1 Rasgos constantes [Obs]

- **Personaje principal:**
  - cabeza grande y redonda color crema con flequillo castaño;
  - contorno negro grueso;
  - ojos y boca de líneas simples que cambian por expresión;
  - cuerpo en forma de pastilla azul;
  - brazos y piernas de línea.
- **Decorado principal:**
  - habitación oscura con bombilla colgante y cono de luz verdoso;
  - suelo de anillos concéntricos marrones y ocres;
  - mesitas y taburetes con libros y bolas;
  - retrato ovalado con silueta en la pared derecha;
  - viñeta fuerte y textura de grano.
- **Subtítulos:** centrados a media altura (sobre el pecho del personaje), de 1–2 palabras por vez, blanco en negrita con contorno oscuro y sin acumulación. En algunas escenas suben o bajan para no tapar la acción.
- **Duplicados:** 92 cuadros son prácticamente idénticos al anterior, en momentos de pausa del personaje.

### 2.2 Registro por tramos

| Cuadros | Tiempo (s) | Escena, acción y movimiento | Texto en pantalla (subtítulos y rótulos) |
|---|---|---|---|
| #1–~35 | 0,00–1,15 | Primer plano de la cara dormida: ojos en línea y una burbuja de moco con borde azul junto a la boca. **Alejamiento rápido** que revela al personaje sentado en una silla en el centro de los anillos, con platos blancos en el suelo y bolas en las manos. La perspectiva del suelo cambia durante el alejamiento (posible elevación o inclinación de cámara [Inf]). | «Si te» #2, «duermes» #9, «agarrando» #21 |
| #36–78 | 1,17–2,57 | Plano general picado; el personaje sigue dormido con un ligero balanceo. | «dos bolas» #39, «de acero,» #54, «puede que» #72 |
| #79 | 2,60 | **Impacto:** líneas blancas radiales alrededor de los platos, cara sobresaltada (ojos redondos, boca ondulada) e imagen más brillante. | — |
| #80–91 | 2,63–3,00 | **Parpadeo de luz** dentro del plano: oscuro (#80–83, brillo < 20), claro (#84–85), tenue (#86–87), claro (#88+). Los ojos pasan de sobresaltados a apretados (#88–91). | «te despiertes» #82 |
| #92–108 | 3,03–3,57 | Ojos muy abiertos (#92–103); luego la expresión pasa a satisfecha o pícara (ojos entornados, sonrisa). | «siendo» #102 |
| #109–130 | 3,60–4,33 | Acercamiento a plano medio. La bombilla se convierte en una bombilla de «idea» con rayos (#117–130). | «un genio.» #111 |
| #130–135 | 4,30–4,47 | **Transición:** fundido encadenado a un plano general frontal. El personaje está de pie a la izquierda de una silla de madera, con platos en el suelo y mesitas con bolas metálicas. | «Mira,» #131 |
| #136–167 | 4,50–5,53 | Personaje de pie, mirada neutra. | «primero» #142, «pones» #153, «dos platos» #163 |
| #168–175 | 5,57–5,80 | Los platos blancos se transforman en platos metálicos grises y abollados. | «de metal» #179 |
| #176–220 | 5,83–7,30 | Plano sostenido, con pequeños gestos. | «en el» #190, «suelo,» #198, «te sientas» #213 |
| #221–226 | 7,33–7,50 | El personaje pasa de estar de pie a sentado en la silla, en el centro, y sonríe con los ojos cerrados (^^). | «justo» #232, «encima,» #241 |
| #241–278 | 8,00–9,23 | Sentado. | «y coges» #258, «una bola» #275 |
| #279–299 | 9,27–9,93 | Las bolas de las mesitas se desplazan hacia sus manos. | «de acero» #288 |
| #298–309 | 9,90–10,27 | Destellos blancos de 4 puntas en las bolas; sonríe (#306). | «en cada» #300, «mano.» #312 |
| #324–330 | 10,77–10,97 | Expresión somnolienta (ojos entornados). El subtítulo baja a la altura de las manos (~85 % de la altura). | «Luego,» #324 |
| #331–359 | 11,03–11,93 | **Acercamiento** desde plano general a primer plano de la cara; los ojos se cierran poco a poco (#349: líneas). | «simplemente,» #339 |
| #360–365 | 12,00–12,17 | **Transición:** fundido encadenado a un plano detalle de las manos con las bolas brillantes sobre el plato dorado de anillos. | «te vas» #360 |
| #366–390 | 12,20–12,97 | Oscurecimiento progresivo desde arriba y abajo, como párpados que se cierran [Inf]; se abre parcialmente (#384–390). | «quedando» #369, «dormido.» #380 |
| #391–396 | 13,03–13,17 | **Transición:** fundido encadenado a un plano general picado del personaje sentado y dormido, con burbuja. | «Y ahora» #397 |
| #397–420 | 13,23–13,97 | Plano sostenido. | «viene» #409, «lo raro.» #418 |
| #421–432 | 14,00–14,37 | Una **línea de escáner cian** barre de arriba abajo; a su paso el personaje se vuelve una radiografía u holograma azul translúcido, con el cerebro rosa visible y un nervio amarillo del cerebro a la mano. | — |
| #433–528 | 14,43–17,57 | Vista de radiografía. El nervio amarillo se apaga y se afina (~#461–470); torso con barras verticales. | «En cuanto» #437, «te duermes,» #449, «se te» #470, «aflojan» #477, «las manos,» #491, «las bolas» #513 |
| #529–540 | 17,63–18,00 | La bola cae de la mano al plato; arco de impacto alrededor del plato (#536–540). | «se estampan» #529 |
| #541–600 | 18,03–20,00 | Ondas sonoras circulares tenues se expanden desde el plato. | «contra» #549, «los platos,» #557, «y el» #579, «ruido» #586, «te despierta» #595 |
| #601–619 | 20,03–20,63 | Un **rayo amarillo** en zigzag sube del plato y la mano al cerebro, que se ilumina. La cámara sube y se acerca a la cabeza (la bombilla entra por arriba). | «de un bote.» #615 |
| #619–621 | 20,60–20,67 | **Transición con desenfoque fuerte** (#620 borroso) de la radiografía al personaje normal sobresaltado. | — |
| #621–641 | 20,67–21,37 | Personaje despierto y sobresaltado, en plano medio. | «Parece» #637 |
| #642–690 | 21,40–23,00 | La expresión cambia a fastidio (cejas bajas, ojos entornados, boca hacia abajo); pequeñas marcas de vibración junto a la cabeza (#643–660). Acercamiento continuo. | «la peor» #648, «siesta» #663, «del mundo,» #674 |
| #691–696 | 23,03–23,17 | **Transición:** fundido encadenado a un **segundo personaje**: hombre mayor de pelo gris, piel anaranjada, ojos cerrados y sonrisa, con traje negro y pajarita, en una biblioteca de luz ámbar (estanterías, bocina de gramófono dorada a la izquierda). | «pero» #693 |
| #696–735 | 23,17–24,50 | Alejamiento de primer plano a plano general: está sentado en una silla con bolas en las manos y platos en el suelo, entre taburetes, sobre suelo de madera. | «dicen que» #698, «Thomas» #713, «Edison» #724 |
| #736–774 | 24,53–25,77 | Plano general sostenido; guiño y sonrisa pícara (#753+). | «lo hacía» #737, «a propósito.» #750 |
| #775–781 | 25,80–26,00 | **Transición:** fundido encadenado a una **infografía vertical** de la profundidad del sueño como agua. Arriba, superficie negra con el personaje azul sentado en su silla y el rótulo «DESPIERTO». Debajo, agua turquesa con rayos de luz y «SUEÑO LIGERO»; una franja morada entre líneas discontinuas con iconos flotando (llaves, peces, paraguas, rombos, «? ? ?»); abajo, azul marino con «SUEÑO PROFUNDO». A la izquierda, una regla vertical de profundidad. | Rótulos: **«DESPIERTO»**, **«SUEÑO LIGERO»**, **«SUEÑO PROFUNDO»** (mayúsculas, negrita, blanco o gris); «? ? ?» en la franja morada. Subtítulo: «Y es» #775 |
| #781–880 | 26,03–29,30 | El personaje se hunde desde la superficie hacia la franja morada con burbujas ascendentes. La cámara baja siguiéndolo y «DESPIERTO» sale por arriba (~#856–871). | «porque,» #783, «justo» #796, «antes» #808, «del sueño» #817, «profundo,» #832, «tu cerebro» #851, «pasa» #866, «por un» #874 |
| #856–918 | 28,53–30,57 | Una línea de **onda cerebral** cian se dibuja en vertical a la derecha, de arriba abajo; en la franja morada se vuelve un zigzag de alta frecuencia. | «estado» #881, «rarísimo,» #895 |
| #919–937 | 30,60–31,20 | **Subida rápida** de cámara hasta la superficie (#919–924) y pausa arriba. | «ni despierto» #919; rótulo pequeño **«ONDAS CEREBRALES»** junto a la onda, arriba a la derecha |
| #938–960 | 31,23–31,97 | **Bajada rápida** de cámara hasta «SUEÑO PROFUNDO» (#938–950). | «ni dormido,» #945 |
| #961–972 | 32,00–32,37 | **Subida** de vuelta hasta centrar la franja morada. | «que se» #967 |
| #972–990 | 32,37–32,97 | **Acercamiento rápido** al personaje dentro de la franja morada, iluminado en azul y con burbujas. Abre los ojos de golpe (#987: iris azules grandes, mirada fija). | «llama» #973, «hipnagogia,» #985; título grande **«HIPNAGOGIA»** (mayúsculas espaciadas, blanco azulado con brillo) sobre el pecho #987–1014 |
| #991–1012 | 33,00–33,70 | Primer plano fijo; suben burbujas alrededor de la cabeza (#996–1014). | — |
| #1012–1018 | 33,73–33,93 | **Transición:** fundido encadenado a un **tablero de corcho** con luz cálida y viñeta: una nota de papel con un icono de llave, el texto «LLAVE» y una chincheta roja. | «donde» #1014, «empieza» #1020 |
| #1029–1050 | 34,27–35,00 | **Alejamiento** que revela más notas e hilos rojos que se dibujan entre ellas (de LLAVE a BOTA #1030–1036, más hilos #1040+). | Notas: **PEZ, PARAGUAS, LLAVE, COMETA, TAZA, BOTA, ENGRANAJE, PATO, CAMIÓN, IMÁN, RUEDA, BICI, TETERA** (iconos negros lineales sobre papel crema). Subtítulos: «a juntar» #1030, «ideas» #1042 |
| #1050–1099 | 35,00–36,63 | Acercamiento con desplazamiento hacia abajo por el corcho. | «que nunca» #1056, «juntaría» #1073, «estando» #1088, «despierto.» #1099 |
| #1100–1117 | 36,67–37,23 | Una nota nueva y grande aparece con «pop» en el centro: dibujo de un invento (camión verde con grúa y un imán rojo en U colgando) con «!!» rojos. Leve acercamiento. | «!!»; texto pequeño bajo el camión, no legible con seguridad |
| #1117–1122 | 37,23–37,40 | **Transición:** fundido encadenado a un **ascensor**: pared de madera oscura, marco dorado con ventana, indicador semicircular de planta arriba, botonera a la derecha y alfombra roja. El personaje está dentro, dormido. Tras el cristal se ve una planta morada con el cartel «HIPNAGOGIA» y la nota del invento. | «Normalmente,» #1119; cartel tras el cristal **«HIPNAGOGIA»** |
| #1123–1157 | 37,43–38,53 | Plano fijo del ascensor. | «te hundes,» #1143 |
| #1158–1192 | 38,57–39,70 | Lo que se ve tras el cristal se desplaza hacia arriba (el ascensor baja): la planta HIPNAGOGIA sale por arriba (#1158–1172) y aparece una planta azul oscura con estrellas y el rótulo «SUEÑO PROFUNDO» (#1183–1200). La aguja del indicador gira y la luz pasa de cálida a fría y morada (#1189+). | «lo pasas» #1167, «de largo» #1179, «y se te» #1193; rótulo tras el cristal **«SUEÑO PROFUNDO»** |
| #1193–1230 | 39,77–41,00 | Ascensor en la planta de sueño profundo; el personaje está dormido. | «olvida» #1203, «todo.» #1214, «Pero» #1226 |
| #1231–1250 | 41,03–41,63 | Las bolas caen a los platos con arcos de impacto (#1238–1250) y los ojos se abren de par en par. | «el golpe» #1231, «te saca» #1245 |
| #1251–1256 | 41,67–41,83 | **Desenfoque de movimiento vertical** fuerte (el ascensor sube de golpe; el marco no cambia de sitio, así que es un efecto dentro del plano) y vuelve la luz cálida. | — |
| #1257–1302 | 41,87–43,40 | Planta «HIPNAGOGIA» con la nota del invento tras el cristal. Cara sobresaltada; desde #1287, sonrisa amplia. | «de un tirón» #1257, «justo» #1278, «en mitad.» #1287 |
| #1303–1309 | 43,43–43,63 | **Transición:** fundido encadenado a la habitación inicial. El personaje ríe (ojos ^^, boca abierta) mientras la nota del invento sube girando de abajo-derecha a arriba-derecha (#1306–1320) y queda como cartel detrás. | «Así que» #1306 |
| #1310–1353 | 43,67–45,07 | Plano medio, risa sostenida. | «te despiertas» #1315, «agarrando» #1336, «la idea,» #1350 |
| #1354–1374 | 45,13–45,80 | La expresión cambia a una sonrisa forzada que enseña los dientes, con ojos entornados. | «en vez» #1367 (el subtítulo sube a la altura de la cara) |
| #1375–1390 | 45,83–46,30 | **Alejamiento** a plano general. | «de las bolas.» #1376 (se queda hasta el final) |
| #1388–1400 | 46,23–46,63 | Destellos de 4 puntas sobre las bolas. | — |
| #1400–1428 | 46,67–47,57 | Plano general sostenido con sonrisa satisfecha. Audio en silencio. Termina sin fundido ni cartela. | «de las bolas.» |

---

## 3. Cortes, transiciones y cámara

### 3.1 Cortes y transiciones

**Criterio:** corte = cambio de plano completo entre dos cuadros consecutivos; transición = paso de escena repartido en varios cuadros. No cuento los parpadeos de luz, el barrido del escáner, el oscurecimiento tipo párpado, el desenfoque del ascensor ni el desplazamiento del fondo tras el cristal: son efectos dentro de un mismo plano.

| # | Cuadros | Tiempo | Tipo | Entre |
|---|---|---|---|---|
| T1 | #130–135 | 4,30–4,47 s | Fundido encadenado | Plano medio con bombilla → plano general frontal |
| T2 | #360–365 | 12,00–12,17 s | Fundido encadenado | Primer plano de la cara → detalle de manos y bolas |
| T3 | #391–396 | 13,00–13,17 s | Fundido encadenado | Detalle de manos → plano general picado |
| T4 | #619–621 | 20,60–20,67 s | Desenfoque fuerte | Radiografía → personaje normal |
| T5 | #691–696 | 23,00–23,17 s | Fundido encadenado | Habitación → biblioteca (segundo personaje) |
| T6 | #775–781 | 25,80–26,00 s | Fundido encadenado | Biblioteca → infografía del sueño |
| T7 | #1012–1018 | 33,73–33,93 s | Fundido encadenado | Primer plano «HIPNAGOGIA» → corcho |
| T8 | #1117–1122 | 37,23–37,40 s | Fundido encadenado | Corcho → ascensor |
| T9 | #1303–1309 | 43,43–43,63 s | Fundido encadenado | Ascensor → habitación inicial |

- **Cortes secos: 0.**
- **Transiciones: 9.**

### 3.2 Movimientos de cámara

| # | Cuadros | Tiempo | Duración | Tipo y dirección | Estado |
|---|---|---|---|---|---|
| C1 | #1–~64 | 0,00–2,10 s | ≈ 2,1 s | Alejamiento rápido que desacelera (de primer plano a general), con cambio de perspectiva del suelo | [Obs]; la elevación o inclinación es [Inf] |
| C2 | #~95–130 | 3,13–4,30 s | ≈ 1,2 s | Acercamiento a plano medio | [Obs] |
| C3 | #319–361 | 10,60–12,00 s | ≈ 1,4 s | Acercamiento a primer plano (≈ +17 %) | Medido |
| C4 | #364–391 | 12,10–13,00 s | ≈ 0,9 s | Acercamiento leve al detalle de manos (≈ +5 %) | Confianza media (el oscurecimiento dificulta la medida) |
| C5 | #427–568 | 14,20–18,90 s | ≈ 4,7 s | Acercamiento lento y continuo durante la radiografía (≈ +15–19 %) | Medido |
| C6 | #589–619 | 19,60–20,63 s | ≈ 1,0 s | Inclinación hacia arriba con acercamiento a la cabeza | [Obs] |
| C7 | #625–691 | 20,80–23,00 s | ≈ 2,2 s | Acercamiento continuo al personaje enfadado | [Obs] |
| C8 | #696–~757 | 23,17–25,20 s | ≈ 2,0 s | Alejamiento del primer plano del segundo personaje a plano general | [Obs] |
| C9 | #784–~900 | 26,10–29,97 s | ≈ 3,9 s | Acercamiento con descenso vertical siguiendo al personaje que se hunde | [Obs] (cuadrícula #781→#901) |
| C10 | #919–924 | 30,60–30,77 s | 0,2 s | Subida rápida a la superficie | [Obs] |
| C11 | #938–950 | 31,23–31,63 s | 0,4 s | Bajada rápida a «SUEÑO PROFUNDO» | [Obs] |
| C12 | #961–972 | 32,00–32,37 s | 0,4 s | Subida de vuelta a la franja morada | [Obs] |
| C13 | #972–~1000 | 32,37–33,30 s | ≈ 0,9 s | Acercamiento rápido al personaje | [Obs] |
| C14 | #~1029–1050 | 34,27–35,00 s | ≈ 0,7 s | Alejamiento rápido en el corcho (la nota «LLAVE» se reduce a ~⅓ de su ancho) | [Obs] |
| C15 | #1050–~1100 | 35,00–36,63 s | ≈ 1,7 s | Acercamiento con desplazamiento descendente por el corcho | [Obs] |
| C16 | #1198–1249 | 39,90–41,63 s | ≈ 1,7 s | Acercamiento leve (≈ +4 %) en el ascensor | Medido y verificado con cuadrícula |
| C17 | #1357–~1390 | 45,20–46,30 s | ≈ 1,1 s | Alejamiento a plano general | [Obs] |
| (C?) | #178–216 | 5,90–7,17 s | — | Posible acercamiento muy leve (≈ 1 %) | Confianza baja; **no contado** |

- **Tramos fijos:** #130–178, #271–328, #394–439, #556–598, #745–778, #1123–1197 (salvo efectos dentro del plano), #1255–1354 y #1390–1428.
- C10–C12 son movimientos verticales que ilustran literalmente «ni despierto / ni dormido». Como la infografía es más alta que el cuadro, el desplazamiento equivale a una inclinación o a un travelling vertical. No se puede distinguir cuál.

### 3.3 Totales

| Concepto | Total |
|---|---|
| Cuadros inspeccionados | **1428 / 1428** |
| Cortes entre planos | **0** |
| Transiciones | **9** (8 fundidos encadenados y 1 transición por desenfoque) |
| Movimientos de cámara | **17** contados, más 1 posible no contado |

**Límites:** en los tramos con expresiones cambiantes o con oscurecimiento, la métrica de escala es ruidosa. Por eso solo cuento movimientos confirmados visualmente o con cuadrícula. «Zoom», «dolly» e «inclinación» son descripciones del efecto en pantalla, no del parámetro real de la cámara.

---

## 4. Ritmo y guía de estilo

### 4.1 Ritmo y sincronía

- **Densidad:** 10 escenarios o planos en 47,6 s (uno cada ~5 s). Dentro de cada plano hay cambios de expresión o de objeto cada 1–2 s.
- **Sincronía [Obs]:**
  - impacto y parpadeo de luz en «te despiertes» (#79–91);
  - bombilla de idea en «un genio» (#117);
  - platos que se vuelven metálicos en «de metal»;
  - bolas que vuelan a las manos en «coges una bola de acero»;
  - escáner justo tras «lo raro» (#421);
  - caída de la bola en «se estampan» (#529);
  - rayo al cerebro en «te despierta de un bote»;
  - cambio de personaje en «pero dicen que»;
  - cámara arriba en «ni despierto» y abajo en «ni dormido»;
  - título en «hipnagogia»;
  - invento en «estando despierto»;
  - descenso del ascensor en «lo pasas de largo»;
  - subida brusca en «te saca de un tirón»;
  - destellos en «de las bolas».
- **Pausas:** la mayor pausa de voz (0,36 s, 37,2 s) cae en la transición al ascensor. El cierre deja ~1 s de silencio con la imagen sostenida.
- **Cambios de ritmo:**
  - un pico de energía en el gancho (impacto con parpadeo);
  - una calma en las instrucciones;
  - aceleración en «lo raro» (radiografía, rayo);
  - movimientos de cámara rápidos y repetidos en la infografía (C10–C13: tres en 1,8 s);
  - calma final.

### 4.2 Rasgos que pueden inspirar una pieza original

No son para copiar.

- **Animación:**
  - personaje simple con una cabeza muy expresiva (las expresiones llevan el humor);
  - transformaciones de objetos al nombrarlos;
  - cambio de «modo visual» (radiografía) para pasar de lo anecdótico a lo explicativo;
  - impactos con líneas radiales y parpadeo de luz.
- **Composición:**
  - el personaje centrado y los subtítulos sobre su cuerpo;
  - una infografía vertical que aprovecha el formato 9:16 como eje de profundidad;
  - el corcho como «mapa mental».
- **Color y luz:**
  - un decorado oscuro con un cono de luz cálido como firma visual;
  - cada concepto en su propio color (turquesa = ligero, morado = estado intermedio, azul marino = profundo);
  - la luz cálida o fría indica el estado del personaje.
- **Tipografía:** subtítulos de 1–2 palabras en negrita y títulos de concepto en mayúsculas con brillo.
- **Cámara:**
  - alejamientos para revelar y acercamientos para enfatizar;
  - movimientos verticales que «traducen» el texto a espacio.
- **Estructura:** premisa absurda → instrucciones → «lo raro» → autoridad → explicación con metáfora espacial → segunda metáfora (ascensor) → cierre en espejo.

---

## 5. Límites y resumen

### 5.1 Qué no se pudo verificar

- **Audio:** si hay efectos sonoros (zonas en ~3,9–4,45 s y ~19,95–20,45 s) o música muy baja (confianza baja-media).
- **Texto pequeño:** el que hay bajo el dibujo del invento no es legible con seguridad.
- **Afirmaciones de la narración:** la referencia a Thomas Edison es un contenido que no verifico; el informe solo describe.
- **Cámara:** no se puede comprobar el tipo real de movimiento (zoom, avance o inclinación); C4 es de confianza media.
- **Producción:** no se puede saber desde el archivo con qué herramienta se hizo.

### 5.2 Síntesis para un guion y storyboard originales

1. Abre con una premisa sorprendente y muéstrala en acción en 3–4 s (con impacto incluido).
2. Da instrucciones en pasos breves, con un objeto que aparece o se transforma por paso.
3. Anuncia el giro («y ahora viene lo raro») y cambia de lenguaje visual (rayos X, esquema).
4. Aporta un dato de autoridad con un cambio de decorado.
5. Explica el concepto con una metáfora espacial vertical que la cámara recorre.
6. Refuerza con una segunda metáfora del mismo eje (subir/bajar).
7. Cierra volviendo a la escena inicial con un remate verbal en espejo.

Duración de referencia: unos 45 s con unas 155 palabras.
