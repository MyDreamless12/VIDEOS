# Análisis de referencia: «Feliz día del Niño» (spot de marca)

**Archivo:** `edf2894e-Hoy_celebramos_la_alegr_a_la_inocencia_y_la_imaginaci_n_de_todos_los_ni_os.Gracias_por_llenar_e.mp4`
**Propósito:** referencia para planear un video animado original. Este informe describe; no propone copiar planos, personajes, textos, logotipos ni diseños.

---

## 0. Método y convenciones

| Aspecto | Detalle |
|---|---|
| Lectura y metadatos | `ffprobe` / `ffmpeg`. |
| Extracción de cuadros | **Todos** los cuadros a la frecuencia original: 394 extraídos = 394 declarados. Intervalo constante de 0,0333 s (verificado en todos los PTS). |
| Inspección visual | Revisión en orden de los **394 cuadros** en 14 hojas de contacto de 30 cuadros, más cuadros completos. Interpretación visual directa, sin OCR externo. |
| Métricas por cuadro | Diferencia de luminancia, cambio de histograma, brillo medio y movimiento global, en los 394 cuadros. |
| Cámara | Comparación de escala y desplazamiento entre cuadros separados (trayectoria cada 15 cuadros y pares #60→#147, #150→#228, #270→#394). |
| Transcripción | faster-whisper 1.2.1, modelo *medium*, local, español, marcas por palabra. |
| Numeración | **Cuadro 1 = 0,000 s**; inicio del cuadro n = (n − 1) / 30. |
| Etiquetas | **[Obs]** observado · **[Inf]** inferido · confianza alta / media / baja. |

---

## 1. Datos y narración

### 1.1 Datos técnicos

| Dato | Valor |
|---|---|
| Duración | 13,26 s (contenedor); video 13,13 s |
| Resolución | 1280 × 720 (horizontal 16:9) |
| Frecuencia de cuadros | 30 fps constantes |
| Cuadros | 394 |
| Códecs | H.264 · AAC estéreo 44,1 kHz |
| Bitrate total | ≈ 669 kb/s |

### 1.2 Transcripción con marcas de tiempo

Una voz narradora, cálida y pausada, sobre música de fondo.

| Inicio–fin (s) | Narración |
|---|---|
| 0,00–4,58 | Hoy celebramos risas, juegos y pequeños momentos que lo son todo. |
| 5,06–7,56 | Cuidarlos es acompañar cada sonrisa. |
| 7,88–10,90 | Farmacias 24 horas te desea un feliz día del niño. |
| 11,06–12,20 | ¡Estamos contigo! |

Marcas por palabra relevantes: «risas» 1,18 s · «juegos» 1,92 s · «momentos» 3,20 s · «Cuidarlos» 5,06 s · «Farmacias» 7,88 s · «feliz» 9,96 s · «día» 10,16 s · «niño» 10,64 s · «¡Estamos» 11,06 s · «contigo!» 11,62 s.

**Palabras dudosas:** «horas» (p = 0,69), «desea» (0,76) y «¡Estamos» (0,78). Las tres son coherentes con el logotipo en pantalla («Farmacias / 24 horas / Contigo») y con el sentido de la frase. Nota: el nombre del archivo empieza con otra frase («Hoy celebramos la alegría, la inocencia y la imaginación de todos los niños…»); parece el texto de la publicación, no la narración.

**Ritmo de habla:** 28 palabras en 12,2 s, unas 2,3 palabras/s (≈ 138 ppm). Es pausado. Hay pausas entre frases de 0,48 s (4,58–5,06), 0,32 s (7,56–7,88) y 0,16 s.

### 1.3 Voz, música y efectos

- **Voz [Obs]:** 0,00–12,20 s.
- **Música [Obs en espectrograma, confianza alta en su presencia]:** base musical continua durante todo el spot. Se ven tonos sostenidos (líneas horizontales en ~1–3 kHz) y pulsos regulares en los graves. La música sigue sola tras la voz (12,20–13,26 s), a unos −23 dBFS; en las pausas de la voz también se mantiene a −23 dBFS. No puedo determinar el género, los instrumentos ni el tempo con fiabilidad.
- **Efectos [Inf, confianza baja]:** no identifico efectos aislados. La aparición de letras y el destello del texto no tienen un sonido distinguible en el espectrograma.

### 1.4 Estructura narrativa

| Bloque | Tiempo | Función | Visual asociado |
|---|---|---|---|
| Apertura y celebración | 0,00–4,58 | Enumera valores emocionales (risas, juegos, momentos). | Entran los personajes (niña leyendo y dos niños) y se escriben letra a letra «Risas / Juegos / Momentos». |
| Mensaje de marca | 5,06–7,56 | Vincula a la marca con el cuidado. | Texto blanco revelado con destello: «Cuidarlos es acompañar cada sonrisa.» |
| Saludo y firma | 7,88–12,20 | Felicitación de la marca y lema. | Se escribe «Feliz día del Niño»; el logotipo está presente desde el principio. |
| Cola | 12,20–13,13 | Imagen sostenida con música. | Sin cambios. |

Un solo plano sostiene todo el mensaje. La progresión la llevan únicamente los textos.

---

## 2. Registro visual cuadro por cuadro

### 2.1 Rasgos constantes [Obs]

- **Fondo:** azul liso con degradado radial (más claro hacia el centro-derecha).
- **Logotipo:** blanco, arriba a la izquierda, fijo durante todo el video. Es un icono de pin o gota con una cruz y el texto «Farmacias / 24 horas / Contigo».
- **Personajes:** ilustración vectorial plana de estilo «stock», con contornos de color, sin trazo negro, mejillas rosadas y ojos grandes con gafas.
  - Niña central: pelo azul y morado con dos moños, gafas redondas, camiseta blanca; lee un libro azul abierto sentada sobre una pila de libros de colores.
  - Niño pelirrojo a la izquierda: camiseta verde agua, pantalón naranja, saludando con el brazo en alto.
  - Niño de pelo azul marino a la derecha: gafas, jersey azul marino, brazo en alto.
- **Texto «recortado»:** letras negras sobre tiras de papel blanco de bordes rasgados, ligeramente inclinadas, en estilo collage o nota de recortes. Ocupa la mitad izquierda; los personajes, la derecha.
- **Duplicados:** 131 de 394 cuadros son prácticamente idénticos al anterior (diferencia < 0,3). La animación de los personajes es cíclica y con pausas.

### 2.2 Registro por tramos

| Cuadros | Tiempo (s) | Escena, acción y movimiento | Texto en pantalla (literal, ubicación, aparición) |
|---|---|---|---|
| #1–8 | 0,00–0,23 | Fondo azul solo con el logotipo. | Logotipo «Farmacias / 24 horas / Contigo», arriba a la izquierda (todo el video) |
| #9–19 | 0,27–0,60 | La niña sube desde el borde inferior hasta su posición con un leve rebote; la pila de libros aparece debajo (#19–28). | — |
| #19–42 | 0,60–1,37 | Empieza la escritura letra a letra en la mitad izquierda: cada letra aparece sobre su tira de papel. | «R» #19 → «Ri» #29 → «Ris» #38 · «J» #29 → «Ju» #37 |
| #43–60 | 1,40–1,97 | Los dos niños aparecen detrás de la niña: crecen desde pequeños y se desplazan a los lados (izquierda y derecha) hasta su posición (~#55–60). | «Jue» #44 · «Risa» #47 · «M» #46 · «Jueg» #52 · «Mo» #52 · «Risas» #56 · «Mom» #58 · «Juego» #60 |
| #61–86 | 2,00–2,83 | Continúa la escritura; los personajes inician su animación cíclica (brazos que saludan, parpadeos, leve balanceo). | «Mome» #64 · «Juegos» #67 · «Momen» #69 · «Moment» #75 · «Momento» #81 · «Momentos» #86 |
| #87–147 | 2,87–4,87 | Plano sostenido con animación cíclica. | **«Risas / Juegos / Momentos»** (3 tiras, mitad izquierda) |
| #148 | 4,90 | El bloque de texto desaparece de golpe en 1 cuadro. Fondo y personajes no cambian, así que es un cambio de texto, no un corte. | — |
| #149–151 | 4,93–5,00 | Mitad izquierda vacía. | — |
| #152–165 | 5,03–5,47 | Texto nuevo en blanco, sans en negrita, alineado a la izquierda. Se revela de izquierda a derecha con un destello de partículas brillantes. | **«Cuidarlos es / acompañar / cada sonrisa.»** completo en #165 |
| #166–220 | 5,50–7,30 | Plano sostenido con animación cíclica. | Igual |
| #221–229 | 7,33–7,60 | El texto blanco pierde opacidad hasta desaparecer (#229–230). | — |
| #230–240 | 7,63–7,97 | Nueva escritura letra a letra con tiras de papel. | «F» #230 · «Fe» #232 · «Fel» #235 · «Feli» #238 · «Feliz» #240 |
| #245–258 | 8,13–8,57 | Sigue la escritura. | «d» #245 · «dí» #247 · «día» #249 · «día d» #254 · «día de» #256 · «día del» #258 |
| #265–272 | 8,80–9,03 | Sigue la escritura. | «N» #265 · «Ni» #268 · «Niñ» #270 · «Niño» #272 |
| #272–394 | 9,03–13,10 | Plano final sostenido con animación cíclica. Termina sin fundido. | **«Feliz / día del / Niño»** |

---

## 3. Cortes, transiciones y cámara

### 3.1 Cortes y transiciones

- **Cortes: 0.** El único pico de diferencia del video (#148) es la desaparición instantánea del texto, con el mismo fondo y los mismos personajes.
- **Transiciones entre planos: 0.** Todo el spot es un solo plano.
- **Cambios de bloque de texto (no son transiciones de plano):**
  1. #148: desaparición instantánea;
  2. #152–165: aparición con destello;
  3. #221–229: desvanecimiento;
  4. #230–272: escritura con recortes.

### 3.2 Movimientos de cámara

- **0 eventos.** Cámara fija durante todo el video.
- La comparación de los pares #60→#147, #150→#228 y #270→#394 da escala 1,000 y desplazamiento 0. Los movimientos medidos en #1–60 corresponden a la entrada de los personajes, no al encuadre [Obs].

### 3.3 Totales

| Concepto | Total |
|---|---|
| Cuadros inspeccionados | **394 / 394** |
| Cortes | **0** |
| Transiciones | **0** |
| Movimientos de cámara | **0** |

**Criterio:** no cuento como corte ni como transición los cambios de texto sobre un fondo y unos personajes que no cambian.

---

## 4. Ritmo y guía de estilo

### 4.1 Ritmo y sincronía

- **Tres «tarjetas» de texto sobre el mismo plano:** 0,6–4,9 s, 5,0–7,6 s y 7,6–13,1 s.
- **Sincronía:**
  - La primera tarjeta se escribe (0,6–2,9 s) a la vez que la voz enumera «risas, juegos y pequeños momentos» (1,18–3,20 s). El texto va ligeramente por delante de la voz.
  - La segunda tarjeta aparece justo al empezar «Cuidarlos» (5,03 s frente a 5,06 s): sincronía exacta.
  - La tercera («Feliz día del Niño») se escribe entre 7,6 y 9,0 s, mientras la voz dice «Farmacias 24 horas te desea…». El texto se anticipa ~1,5–2 s a «feliz día del niño» (9,96–10,64 s).
- **Pausas:** la mayor pausa de voz (0,48 s) coincide con el cambio de la primera a la segunda tarjeta.
- **Final:** ~3 s de imagen fija con «¡Estamos contigo!» y la cola musical. El cierre de la marca es solo hablado; no hay cartela final distinta.

### 4.2 Rasgos que pueden inspirar una pieza original

No son para copiar.

- **Animación:**
  - entrada de personajes desde abajo y desde atrás con escala y rebote;
  - luego, bucles suaves (saludo, parpadeo) que mantienen la vida sin distraer del texto.
- **Composición:**
  - división en mitades: texto a la izquierda y personajes a la derecha;
  - logotipo de marca fijo en la esquina superior.
- **Color:**
  - un fondo de color corporativo único con degradado radial;
  - personajes de colores complementarios (naranja, verde agua, rosa) que destacan sobre el azul.
- **Tipografía:**
  - dos registros: recortes de papel escritos letra a letra (lúdico, infantil) para las palabras emocionales;
  - sans blanca en negrita con destello (institucional) para el mensaje de marca.
- **Cámara:** fija; toda la dinámica es tipográfica.

---

## 5. Límites y resumen

### 5.1 Qué no se pudo verificar

- **Música:** el género, los instrumentos y el tempo; las mediciones de periodicidad no fueron concluyentes.
- **Efectos sonoros:** si existen, quedan por debajo de la música.
- **Origen de las ilustraciones:** si son originales o de banco de imágenes no es verificable (el estilo recuerda al de banco [Inf, confianza baja]).
- **Texto del archivo:** la frase del nombre del archivo no aparece en el video. La transcripción la reemplaza.

### 5.2 Síntesis para un guion y storyboard originales

- **Formato:** spot de marca de unos 13 s con una sola composición fija.
- **Estructura:** valores emocionales (3 palabras) → mensaje de cuidado → felicitación y lema.
- **Recursos clave:**
  - escribir las palabras emocionales una letra tras otra con un estilo lúdico;
  - cambiar a una tipografía institucional para el mensaje de marca;
  - mantener a los personajes en un bucle suave.
- **Para una versión original:**
  - diseñar personajes y un fondo propios;
  - elegir otro recurso tipográfico con personalidad (por ejemplo, otra textura distinta del papel recortado);
  - cuidar que el texto no se adelante demasiado a la voz.
