# Análisis de referencia: «¿Por qué te suenan las tripas?»

**Archivo:** `fb1140c5-Ya_sabes_porque_te_suenan_las_tripasSi_quieres_hacer_v_deos_como_estos_m_tete_en_mi_perfil.mp4`
**Propósito:** referencia para planear un video animado original. Este informe describe; no propone copiar planos, personajes, textos ni diseños.

---

## 0. Método y convenciones

| Aspecto | Detalle |
|---|---|
| Lectura y metadatos | `ffprobe` / `ffmpeg` (instalados en el sistema). |
| Extracción de cuadros | Se extrajeron **todos** los cuadros a la frecuencia original (`-fps_mode passthrough`): 956 extraídos = 956 declarados. Intervalo entre cuadros constante de 0,0333 s (verificado sobre los PTS de todos los cuadros). |
| Inspección visual | Revisión en orden de **los 956 cuadros**, en 32 hojas de contacto de 30 cuadros cada una (1 s por hoja), más cuadros a resolución completa y recortes ampliados para leer texto pequeño. La interpretación visual la hice yo directamente sobre las imágenes, sin OCR externo. |
| Métricas por cuadro (los 956) | Diferencia media absoluta de luminancia frente al cuadro anterior, cambio del histograma de color (para detectar cortes), brillo medio (para fundidos) y movimiento global por correlación de fase en bloques. |
| Cámara | Trayectoria de escala y desplazamiento entre cuadros separados 15 cuadros (precisión ≈0,25 % de escala), comprobada con cuadrículas superpuestas y con franjas del fondo. |
| Transcripción | faster-whisper 1.2.1, modelo *medium*, en local, idioma español, con marcas de tiempo por palabra. El audio no salió del contenedor. |
| Audio | Espectrograma completo y ampliaciones, niveles RMS dentro y fuera de la voz. |
| Numeración | **Cuadro 1 = 0,000 s**; tiempo de inicio de un cuadro = (n − 1) / 30. Se usa «#n» para el cuadro n. |
| Etiquetas | **[Obs]** observación directa · **[Inf]** inferencia · confianza alta / media / baja cuando hay ambigüedad. |

---

## 1. Datos y narración

### 1.1 Datos técnicos

| Dato | Valor |
|---|---|
| Duración | 31,90 s (contenedor); video 31,87 s; audio 31,90 s |
| Resolución | 720 × 1280 (vertical 9:16) |
| Frecuencia de cuadros | 30 fps constantes |
| Cuadros | 956 |
| Códecs | H.264 (video) · AAC estéreo 44,1 kHz (audio) |
| Bitrate total | ≈ 952 kb/s |

### 1.2 Transcripción con marcas de tiempo

Una sola voz narradora en segunda persona, tono cercano y coloquial (español de España: «tripas», «fregadero», «coges»). La palabra entre corchetes es dudosa.

| Inicio–fin (s) | Narración |
|---|---|
| 0,00–2,26 | ¿Por qué te suenan las tripas cuando tienes hambre? |
| 2,38–5,24 | Pues no te están pidiendo comida, están limpiando. |
| 5,36–8,44 | Dentro tienes un tubo de unos **[seis]** metros, todo enrollado. |
| 8,58–11,80 | Con comida dentro, la va moviendo despacito y casi no se oye. |
| 11,94–16,30 | Pero cuando se queda vacío, cada hora y media o dos, lo aprieta entero de arriba abajo, |
| 16,42–18,96 | como una escoba, y saca los restos y las bacterias. |
| 19,12–22,78 | Y como ya no queda comida que tape el ruido, se oye el aire y el líquido, |
| 22,88–24,28 | como el fregadero cuando se vacía. |
| 24,42–27,96 | Así que ese ruido no es hambre, es tu tripa haciendo limpieza. |
| 27,96–31,68 | Sígueme y envíaselo a ese amigo al que siempre le suenan las tripas en clase. |

**Palabras dudosas:** «seis» (Whisper escribió «6» con probabilidad 0,56; el subtítulo y el rótulo «6 METROS» lo confirman). Con probabilidad algo menor de 0,85, pero coherentes con los subtítulos quemados: «¿Por» (0,0 s), «no» (2,74 s), «dentro» (9,0 s), «abajo» (15,92 s), «ese» (24,9 s). Los subtítulos en pantalla coinciden palabra por palabra con la transcripción.

**Ritmo de habla:** 116 palabras en 31,7 s, es decir, unas 3,7 palabras/s (≈ 220 ppm). Es rápido. Las pausas entre frases son de solo 0,10–0,16 s; no hay silencios largos.

### 1.3 Voz, música y efectos

- **Voz [Obs]:** narración continua del 0,00 al 31,68 s; cubre aproximadamente el 97 % del tiempo.
- **Música [Inf, confianza media]:** no identifico una base musical continua. En el espectrograma, los huecos entre frases caen casi a silencio (bandas oscuras), lo que no encaja con una música de fondo sostenida. La pista tiene mucha energía en graves (por debajo de ~80 Hz) durante la voz; no puedo saber si es procesado de la voz o un sonido grave mezclado debajo (confianza baja).
- **Efectos [Inf, confianza baja]:** no consigo aislar efectos sonoros con certeza. Las onomatopeyas «GRRR» y «GLU GLU» aparecen como texto; no puedo confirmar que suenen.
- El audio termina a la vez que la imagen, sin cola de silencio.

### 1.4 Estructura narrativa

| Bloque | Tiempo | Función | Conexión |
|---|---|---|---|
| Gancho | 0,00–2,26 | Pregunta directa sobre una experiencia universal; imagen inmediata del «interior» del cuerpo con «GRRR» vibrando. | El problema se ve antes de entenderlo. |
| Giro / tesis | 2,38–5,24 | Desmiente la creencia común («no te están pidiendo comida»): la hamburguesa del bocadillo se tacha. Revela la tesis: «están limpiando», con destellos de limpieza. | El tachado es el pivote visual. |
| Contexto / escala | 5,36–8,44 | Dato de tamaño (6 m) convertido en imagen: el intestino se desenrolla sobre una calle con un coche como referencia. | Zoom hacia dentro de la ventana del cuerpo → morph al tubo. |
| Desarrollo (mecanismo) | 8,58–18,96 | Contraste «con comida» frente a «vacío»; frecuencia (reloj); contracción de arriba abajo; metáfora de la escoba. | Todo dentro de un único escenario (interior del tubo), donde se suman elementos. |
| Explicación del sonido | 19,12–24,28 | Sin comida que amortigüe, se oyen el aire y el líquido; analogía del fregadero. | La burbuja se transforma en desagüe y un iris lleva al fregadero (raccord de forma). |
| Conclusión | 24,42–27,96 | Repite la tesis volviendo al plano inicial (estructura circular) con la misma iconografía: GRRR y hamburguesa tachada. | El desagüe se funde con la ventana del torso (raccord de forma) y la cámara se aleja. |
| Llamada a la acción | 27,96–31,87 | «Sígueme» (botón de seguir animado) y «envíaselo a ese amigo…», escenificado como mini-chiste en un aula durante un examen. | Fundido al aula; el remate visual (GRRR del alumno) llega en la última palabra. |

---

## 2. Registro visual cuadro por cuadro

### 2.1 Rasgos constantes [Obs]

- **Estilo:** ilustración vectorial plana 2D con textura o grano suave, sombras y luces en bloques, sin contorno negro. Paleta cálida y saturada: verde azulado (camiseta), rosas y granates (intestino), amarillo dorado, crema y morado nocturno.
- **Subtítulos:** quemados en la parte superior (franja ≈ y 230–300 px de 1280), centrados, texto blanco con sombra o contorno gris oscuro, sans redondeada. Se forman palabra a palabra: la palabra que suena aparece en negrita y las anteriores en regular. Ocupan una o dos líneas y se vacían al terminar la frase. En la escena del aula se colocan sobre la pizarra. En varias palabras se ven finos recuadros o circulitos azules alrededor del texto («no», «aprieta», «seis», «aire», «fregadero», «Sígueme», «tripas») [Obs]. Por su aspecto parecen marcas de selección del editor que quedaron en el render [Inf, confianza media].
- **Duplicados:** solo 6 de 956 cuadros son prácticamente idénticos al anterior. La animación avanza casi en cada cuadro.

### 2.2 Registro por tramos

Agrupo cuadros consecutivos solo donde la imagen y la acción no cambian; cada cambio se fecha en su cuadro.

**Escena A: torso con «ventana» al intestino (#1–188, 0,00–6,23 s).** Encuadre frontal de un torso con camiseta verde azulado; arriba se ven el cuello y la barbilla. En el centro, una ventana circular con borde beige muestra el intestino delgado (zigzag rosa) dentro de un marco amarillo (intestino grueso) y el estómago naranja arriba a la izquierda. Fondo oscuro granate. Composición centrada y simétrica.

| Cuadros | Tiempo (s) | Cambio observado | Texto en pantalla |
|---|---|---|---|
| #1–51 | 0,00–1,67 | «GRRR» (blanco, contorno oscuro, inclinado) arriba a la derecha de la ventana; líneas curvas de vibración a ambos lados. El torso tiembla levemente. Acercamiento lento (ver §3). | Subtítulo palabra a palabra: «¿Por» #2, «qué» #7, «te» #10, «suenan» #14, «las» #24, «tripas» #29; se vacía #37–39; «cuando» #40, «tienes» #49 |
| #52–57 | 1,70–1,87 | «GRRR» se encoge y desaparece (#52–54); las líneas de vibración desaparecen (~#55). | «hambre?» #56 |
| #58–67 | 1,90–2,20 | Un bocadillo de diálogo blanco con una hamburguesa sale de la parte superior derecha de la ventana con un «pop» de escala. | — |
| #68–83 | 2,23–2,73 | Bocadillo quieto. | Subtítulo vacío #68–69; «Pues» #70; «no» #83 (negrita, con recuadro azul) |
| #84–91 | 2,77–3,00 | Se dibuja una X roja sobre la hamburguesa en dos trazos (#85–87 y #88–90). | «te» #87, «están» #89 |
| #92–120 | 3,03–3,97 | Bocadillo tachado quieto. | «pidiendo» #96, «comida.» #108; el subtítulo desaparece #120 |
| #121–136 | 4,00–4,50 | El bocadillo se encoge y desaparece (#127–130). | «Están» #123, «limpiando.» #133 |
| #137–141 | 4,53–4,67 | Un destello diagonal blanco cruza la ventana de arriba-derecha a abajo-izquierda (~5 cuadros). | — |
| #141–150 | 4,67–4,97 | Aparecen estrellitas blancas de 4 puntas sobre el intestino, que titilan. | — |
| #151–164 | 5,00–5,43 | **Zoom rápido** hacia la ventana hasta que el intestino llena el cuadro. | «Dentro» #158 |
| #164–188 | 5,43–6,23 | Plano cerrado del intestino ondulando, con el borde amarillo arriba. | «tienes» #171, «un» #179, «tubo» #185 |

**Escena B: ciudad nocturna y tubo desenrollado (#189–250, 6,27–8,30 s).**

| Cuadros | Tiempo (s) | Cambio observado | Texto en pantalla |
|---|---|---|---|
| #189–198 | 6,27–6,57 | **Transición** (fundido encadenado con transformación): aparece una ciudad de noche (cielo morado, edificios con ventanas encendidas, calle con línea discontinua, coche azul) y el intestino se desenrolla en un tubo largo. | «de» #192, «unos» #195 |
| #199–206 | 6,60–6,83 | El tubo se estira en una línea horizontal sobre el coche, de izquierda a derecha. | «seis» #205 (recuadro azul) |
| #207–210 | 6,87–6,97 | Una cota de medida (línea con topes) crece desde el centro y aparece el rótulo «6 METROS» (blanco, negrita, mayúsculas) sobre el tubo. | Rótulo: **«6 METROS»**, centro |
| #211–227 | 7,00–7,53 | Plano sostenido. | «metros,» #212; «todo» #228 |
| #228–233 | 7,57–7,73 | El rótulo y la cota se desvanecen. | — |
| #232–247 | 7,70–8,20 | **Transición de fondo:** el tubo se recoge en zigzag compacto, enrollándose hacia la izquierda, y la ciudad se oscurece hasta un fondo morado liso (#234–246). | «enrollado.» #235 |
| #247–250 | 8,20–8,30 | Intestino enrollado aislado sobre fondo oscuro. | — |

**Escena C: interior del tubo (#251–690, 8,33–22,97 s).** Vista vertical del interior: luz granate, paredes rosas onduladas con vellosidades y líneas curvas de movimiento a los lados. Partículas de comida: cuadrados naranjas, cápsulas amarillas, bolitas verdes y óvalos marrones.

| Cuadros | Tiempo (s) | Cambio observado | Texto en pantalla |
|---|---|---|---|
| #251–258 | 8,33–8,57 | **Transición:** zoom de entrada más fundido hacia el interior del tubo. | «Con» #255 |
| #259–329 | 8,60–10,93 | Las partículas casi no se mueven (deriva leve). | «comida» #260, «dentro,» #269, «la» #283, «va» #286, «moviendo» #290, «despacito» #302; desaparece #318; «y» #321, «casi» #326 |
| #330–336 | 10,97–11,17 | Aparece con «pop» un icono de altavoz a la derecha (píldora oscura, altavoz crema, 1 barra de volumen encendida); permanece toda la escena. | «no» #335, «se» #340, «oye.» #345; desaparece #353; «Pero» #356 |
| #362–378 | 12,03–12,57 | Las partículas de comida se deslizan rápido hacia abajo y salen del cuadro; quedan las bacterias (cápsulas verdes con flagelo) y bolitas marrones. | «cuando» #362, «se» #369, «queda» #372, «vacío,» #378; desaparece #391 |
| #394–402 | 13,10–13,37 | Un reloj (esfera crema, manecillas oscuras, aguja roja) aparece con «pop» en el centro, con una etiqueta en píldora crema debajo. | «cada» #394, «hora» #401; etiqueta **«cada 1,5 - 2 h»** (texto negro, negrita), centro |
| #400–436 | 13,30–14,50 | Las manecillas giran rápido sin parar. | «y» #406, «media» #409, «o» #419, «dos,» #421; desaparece #431 |
| #431–438 | 14,33–14,60 | Empieza la contracción arriba: las paredes se estrechan hacia el centro con brillo melocotón. Aparecen flechas blancas hacia abajo a ambos lados (#432+). El reloj y su etiqueta se encogen y desaparecen (#436–438). | «lo» #434, «aprieta» #436 (recuadro azul) |
| #438–450 | 14,60–15,00 | El icono de altavoz pasa de 1 barra a 3 barras más una 4.ª naranja. | «entero» #449 |
| #451–500 | 15,03–16,67 | La contracción baja despacio por el tubo; bacterias y restos se agrupan justo debajo. Hay destellos pequeños cerca del texto (#491+). | desaparece #460; «de» #463, «arriba» #466, «abajo,» #478, «como» #491, «una» #497, «escoba,» #501 |
| #500–505 | 16,63–16,80 | Aparece con «pop» una escoba (cerdas amarillas, banda roja, palo marrón) en el punto de contracción. | — |
| #505–561 | 16,80–18,70 | La escoba barre de izquierda a derecha mientras baja con la contracción hasta el borde inferior. | desaparece #512; «y» #515, «saca» #518, «los» #525, «restos» #530, «y» #543, «las» #546, «bacterias.» #550 (recuadro azul) |
| #562–566 | 18,70–18,83 | La escoba se encoge y desaparece. | Subtítulo vacío ~#567 (dudoso) |
| #567–570 | 18,87–18,97 | Aparecen con «pop» burbujas translúcidas (grande, mediana y pequeña, con brillos) y una mancha ovalada horizontal ocre (líquido) arriba. | «Y» #571 |
| #571–649 | 19,00–21,63 | Tubo con contracciones arriba y abajo en forma de reloj de arena que laten. Flechas blancas hacia abajo en las esquinas inferiores, anillos de onda sonora concéntricos tenues (#617+) y altavoz a 4 barras. Las burbujas oscilan. | «como» #574, «ya» #582, «no» #584, «queda» #587, «comida» #594; desaparece #602; «que» #605, «tape» #609, «el» #617, «ruido,» #621; desaparece #631; «se» #634, «oye» #639, «el» #646, «aire» #650 (recuadro azul) |
| #653–658 | 21,77–21,93 | Una etiqueta en píldora crema **«aire»** aparece con «pop» junto a la burbuja grande. | «y» #663, «el» #666, «líquido.» #669 |
| #672–676 | 22,37–22,50 | Una etiqueta **«líquido»** aparece sobre la mancha ocre. | — |
| #680–687 | 22,63–22,87 | La burbuja grande se transforma en un remolino azul con un tapón de desagüe (círculo oscuro con cruz). Las etiquetas se encogen y desaparecen (#682–685). | desaparece #683; «Como» #685 |
| #686–691 | 22,83–23,00 | **Transición tipo iris:** el círculo del desagüe crece y abre la escena siguiente dentro de él hasta llenar el cuadro. | — |

**Escena D: fregadero cenital (#691–738, 23,00–24,57 s).** Pila gris con borde claro, grifo blanco curvo arriba a la derecha, agua azul girando en remolino hacia el desagüe y fondo crema con viñeta.

| Cuadros | Tiempo (s) | Cambio observado | Texto en pantalla |
|---|---|---|---|
| #691–702 | 23,00–23,37 | «GLU GLU» (blanco, contorno marrón, negrita, inclinado) aparece con «pop» abajo a la derecha (#695–702). | «el» #691, «fregadero» #694 (recuadro azul); desaparece #703 |
| #703–725 | 23,40–24,13 | El remolino gira y la cámara se acerca despacio. | «cuando» #706, «se» #713, «vacía.» #716 |
| #726–730 | 24,17–24,30 | «GLU GLU» se encoge y desaparece. | «Así» #731 |
| #730–738 | 24,30–24,57 | Acercamiento rápido hacia el desagüe hasta que el tapón llena el cuadro. | «que» #738 |

**Escena E: vuelta al torso (#736–838, 24,50–27,90 s).**

| Cuadros | Tiempo (s) | Cambio observado | Texto en pantalla |
|---|---|---|---|
| #736–741 | 24,50–24,67 | **Transición:** fundido encadenado del tapón circular a la ventana circular del torso (raccord de forma). | — |
| #739–756 | 24,60–25,17 | Alejamiento rápido desde el intestino hasta el plano del torso. | «ese» #745, «ruido» #751 |
| #751–762 | 25,00–25,37 | «GRRR» reaparece con «pop» (#751–754) y vuelven las líneas de vibración. | «no» #763 |
| #763–774 | 25,40–25,77 | «GRRR» se encoge (#763–766) y aparece el bocadillo con hamburguesa (#766–774). | «es» #769, «hambre.» #773 |
| #775–781 | 25,80–26,00 | Se dibuja la X roja. | — |
| #782–825 | 26,03–27,47 | Bocadillo tachado; se encoge y desaparece (#792–794). | desaparece #784; «Es» #787, «tu» #792, «tripa» #796, «haciendo» #808, «limpieza.» #822 |
| #826–835 | 27,50–27,80 | Otro destello diagonal cruza la ventana (#826–831) y aparecen estrellitas (#828–835). | — |

**Escena F: aula durante un examen (#836–956, 27,83–31,83 s).** Alumnos vistos de espaldas en pupitres (camisetas azul, morada, amarilla, rosa y verde); en primer plano, un alumno central con camiseta verde azulado. Pizarra verde con marco de madera y el texto «EXAMEN» (blanco, mayúsculas espaciadas). Suelo de madera y pared crema. Picado ligero y composición centrada en la pizarra.

| Cuadros | Tiempo (s) | Cambio observado | Texto en pantalla |
|---|---|---|---|
| #836–843 | 27,83–28,07 | **Transición:** fundido encadenado al aula. | Pizarra: **«EXAMEN»**; subtítulo sobre la pizarra: «Sígueme,» #840 (recuadro azul) |
| #843–852 | 28,07–28,37 | Aparece con «pop» una tarjeta tipo red social (blanca, redondeada) con un logo cuadrado azul «rq», el nombre **«resultaaquee»** y un botón azul **«Seguir»**. | — |
| #853–857 | 28,40–28,53 | Un destello circular de toque y el botón cambia a **«Siguiendo ✓»** (gris). | «y» #854, «envíaselo» #856 |
| #858–866 | 28,57–28,83 | La tarjeta se encoge hacia la izquierda y desaparece. | — |
| #859–881 | 28,60–29,33 | Un avión de papel blanco sale del alumno de la izquierda (abajo a la izquierda) y vuela en curva, con estela punteada, hasta la cabeza del alumno central. | «a» #871, «ese» #873, «amigo» #879; desaparece #885 |
| #880–888 | 29,30–29,57 | La iluminación del aula baja (brillo medio de 134 a 103) con una viñeta más oscura. No es un corte. | «al» #888, «que» #892, «siempre» #898 |
| #882–956 | 29,37–31,83 | El avión queda quieto junto a la cabeza del alumno central. | «le» #910, «suenan» #914 |
| #915–924 | 30,47–30,77 | Aparecen arcos de vibración alrededor del alumno central y «GRRR» con «pop» junto a su cabeza (#918–922), que se queda hasta el final. | «las» #923, «tripas» #928 (recuadro azul), «en» #937, «clase.» #943 |
| #943–956 | 31,40–31,83 | Imagen final con la frase completa en pantalla. Termina sin fundido ni cartela. | «al que siempre le suenan las tripas en clase.» |

---

## 3. Cortes, transiciones y cámara

### 3.1 Cortes y transiciones

**Criterio:** cuento como **corte** un cambio de plano completo entre dos cuadros consecutivos, y como **transición** un paso de escena repartido en varios cuadros (fundido, iris, morph o zoom de entrada con cambio de escenario). No cuento como corte los cambios de luz, la aparición de elementos ni los cambios de subtítulo. Los picos de diferencia y de histograma se revisaron uno a uno.

| # | Cuadros (entrada) | Tiempo | Tipo |
|---|---|---|---|
| T1 | #189–198 | 6,27–6,57 s | Fundido encadenado con morph: plano cerrado del intestino → ciudad nocturna (el intestino se convierte en tubo) |
| T2 | #232–247 | 7,70–8,20 s | Fundido de fondo: ciudad → fondo morado liso; el objeto sigue en pantalla *(caso límite)* |
| T3 | #251–258 | 8,33–8,57 s | Zoom de entrada más fundido hacia el interior del tubo |
| T4 | #680–691 | 22,63–23,00 s | Morph (burbuja → desagüe) más iris circular hacia el fregadero |
| T5 | #736–741 | 24,50–24,67 s | Fundido encadenado con raccord de forma (desagüe → ventana del torso) |
| T6 | #836–843 | 27,83–28,07 s | Fundido encadenado al aula |

- **Cortes secos: 0.**
- **Transiciones: 6** (5 claras y 1 caso límite, T2).

### 3.2 Movimientos de cámara

La métrica cuadro a cuadro tiene una resolución de 1 píxel y no detecta movimientos lentos de menos de 1 px por cuadro. Por eso la cámara se midió entre cuadros separados 15 cuadros y se confirmó con cuadrículas. No hay paneos ni inclinaciones atribuibles a la cámara: los desplazamientos verticales dentro del tubo son de las partículas y de la contracción, no del encuadre (las franjas de pared lateral no se desplazan).

| # | Cuadros | Tiempo | Duración | Tipo y dirección | Estado |
|---|---|---|---|---|---|
| C1 | #1–~105 | 0,00–3,47 s | ≈ 3,5 s | Acercamiento lento constante (≈ +1 % cada 15 cuadros; ≈ +7 % en total) | Medido [Obs] |
| C2 | #133–~165 | 4,40–5,47 s | ≈ 1,1 s | Acercamiento que acelera hasta un zoom rápido dentro de la ventana (fase rápida #151–164) | [Obs] |
| C3 | #691–~718 | 23,00–23,90 s | ≈ 0,9 s | Acercamiento lento sobre el fregadero (≈ +3,5 % cada 15 cuadros) | Medido [Obs] |
| C4 | #718–~738 | 23,90–24,57 s | ≈ 0,7 s | Acercamiento rápido hacia el desagüe | [Obs] |
| C5 | #739–~756 | 24,60–25,17 s | ≈ 0,6 s | Alejamiento rápido desde el intestino al plano del torso | [Obs] |
| C6 | #757–~838 | 25,20–27,90 s | ≈ 2,7 s | Acercamiento lento (≈ +5 %) | Medido [Obs] |
| C7 | #841–~930 | 28,00–30,97 s | ≈ 3,0 s | Acercamiento lento en el aula (≈ +8 %); se detiene hacia #931 | Medido [Obs] |

- **Sin movimiento de cámara:** #106–132, #189–250 (ciudad), #259–690 (interior del tubo) y #931–956.
- **Indeterminado:** #164–188 (plano cerrado del intestino ondulando; las métricas son ambiguas).
- Con la información del video no se puede distinguir un zoom óptico/digital de un avance de cámara (dolly). Los llamo «acercamiento» y «alejamiento».

### 3.3 Totales

| Concepto | Total |
|---|---|
| Cuadros inspeccionados | **956 / 956** |
| Cortes entre planos | **0** |
| Transiciones | **6** (1 caso límite) |
| Movimientos de cámara | **7** (todos de escala: 6 acercamientos y 1 alejamiento) |

**Límites del conteo:** en la animación vectorial, la frontera entre «movimiento de cámara» y «escalado de toda la composición» es convencional. T2 podría considerarse parte de la misma escena.

---

## 4. Ritmo y guía de estilo

### 4.1 Ritmo y sincronía

- **Densidad:** seis escenarios en 32 s. Ocurre un acontecimiento visual nuevo (aparición, transformación o gesto) cada 1–3 s; el único tramo largo con el mismo escenario, el interior del tubo (14,6 s), se mantiene vivo añadiendo elementos (altavoz, reloj, contracción, escoba, burbujas, etiquetas).
- **Sincronía muy ajustada [Obs]:** los gráficos llegan con la palabra que los nombra, con 0–10 cuadros de margen:
  - la X roja en «no te están pidiendo comida» (#83–90);
  - «6 METROS» en «seis» (#205–210);
  - el reloj en «cada hora» (#394–402);
  - la escoba en «escoba» (#500–505);
  - las etiquetas «aire» y «líquido» con esas palabras;
  - el fregadero en «fregadero»;
  - el botón de seguir en «Sígueme»;
  - el avión de papel en «envíaselo a ese amigo»;
  - el GRRR final en «suenan las tripas».
- **Pausas:** apenas existen en la voz. Las respiraciones visuales son la vuelta al plano inicial (#739) y los planos sostenidos breves.
- **Momentos clave:**
  - el tachado de la hamburguesa (giro);
  - el zoom dentro del cuerpo (paso al mecanismo);
  - el morph burbuja → desagüe → fregadero;
  - la vuelta circular al torso;
  - el remate en el aula.

### 4.2 Rasgos que pueden inspirar una pieza original

No son para copiar.

- **Animación:**
  - apariciones con «pop» elástico y desapariciones por encogimiento;
  - dibujado progresivo de trazos (tachados, cotas);
  - metamorfosis entre formas parecidas para enlazar escenas;
  - pequeñas animaciones cíclicas (vibración, latido, giro) para que ningún plano quede estático.
- **Composición:**
  - vertical centrada;
  - el objeto explicativo en el centro óptico;
  - la franja superior reservada para subtítulos;
  - etiquetas cortas en píldoras junto al objeto que nombran.
- **Color:**
  - paleta cálida con un acento frío (azul del agua) que marca el cambio de escena;
  - fondos oscuros y saturados para el «interior», claros para el mundo exterior.
- **Tipografía:**
  - subtítulos que acumulan palabras y resaltan la actual;
  - rótulos de dato en mayúsculas negras o blancas muy breves (cifra + unidad);
  - onomatopeyas como elemento gráfico.
- **Cámara:**
  - acercamientos lentos y constantes como «respiración»;
  - zooms rápidos como transición hacia dentro o hacia fuera;
  - sin paneos.
- **Estructura:**
  - pregunta → desmentido → escala → mecanismo → analogía doméstica → vuelta al inicio → llamada a la acción convertida en mini-escena.

---

## 5. Límites y resumen

### 5.1 Qué no se pudo verificar

- **Capas de audio:** sin pistas separadas, no puedo afirmar si hay música o efectos mezclados bajo la voz. La conclusión «sin base musical continua» tiene confianza media.
- **Recuadros azules en los subtítulos:** que sean marcas de editor es una inferencia.
- **Nombre de la tarjeta social:** «resultaaquee» se lee con claridad, pero no puedo verificar a qué cuenta corresponde ni si es la del autor.
- **Tipo de movimiento de cámara:** no se puede distinguir un zoom de un avance de cámara.
- **Herramienta de producción** (animación manual, plantillas o generación automática): no es verificable desde el archivo.

### 5.2 Síntesis para un guion y storyboard originales

1. Abre con una pregunta cotidiana y una imagen que muestre el «interior oculto» del fenómeno en el primer segundo.
2. Desmiente la creencia común con un gesto gráfico simple (tachar, invertir, apagar).
3. Traduce cada dato a un objeto visual con escala humana (una calle, un reloj, un electrodoméstico).
4. Mantén un escenario central y añádele elementos en lugar de cortar.
5. Enlaza escenas por similitud de forma (círculo con círculo) y con zooms hacia dentro o hacia fuera.
6. Cierra volviendo al plano inicial, ya con la nueva comprensión.
7. Convierte la llamada a la acción en un mini-chiste con personajes.

Duración objetivo similar: unos 30 s con unas 110 palabras.
