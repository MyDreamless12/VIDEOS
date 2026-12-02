# Análisis de referencia: «Tu revisión es ¡GRATIS!» (spot de marca con personaje)

**Archivo:** `38c57a62-Al_comprar_al_menos_un_medicamento_de_tu_receta_m_dica_tu_revisi_n_es_gratis.__Ahorro_en_tu_ate.mp4`
**Propósito:** referencia para planear un video animado original. Este informe describe; no propone copiar el personaje, los textos, el logotipo ni los diseños.

---

## 0. Método y convenciones

| Aspecto | Detalle |
|---|---|
| Lectura y metadatos | `ffprobe` / `ffmpeg`. |
| Extracción de cuadros | **Todos** los cuadros a la frecuencia original: 426 extraídos = 426 declarados. Intervalo constante de 0,0333 s (verificado en todos los PTS). |
| Inspección visual | Revisión en orden de los **426 cuadros** en 15 hojas de contacto de 30 cuadros, más cuadros completos y recortes ampliados (gafete, iconos). Interpretación visual directa, sin OCR externo. |
| Métricas por cuadro | Diferencia de luminancia, cambio de histograma, brillo medio y movimiento global, en los 426 cuadros. |
| Cámara | Trayectoria cada 15 cuadros; comparaciones del fondo en franjas libres del personaje. |
| Transcripción | faster-whisper 1.2.1, modelo *medium*, local, español, marcas por palabra. |
| Numeración | **Cuadro 1 = 0,000 s**; inicio del cuadro n = (n − 1) / 30. |
| Etiquetas | **[Obs]** observado · **[Inf]** inferido · confianza alta / media / baja. |

---

## 1. Datos y narración

### 1.1 Datos técnicos

| Dato | Valor |
|---|---|
| Duración | 14,32 s (contenedor); video 14,20 s |
| Resolución | 1280 × 720 (horizontal 16:9) |
| Frecuencia de cuadros | 30 fps constantes |
| Cuadros | 426 |
| Códecs | H.264 · AAC estéreo 44,1 kHz |
| Bitrate total | ≈ 997 kb/s |

### 1.2 Transcripción con marcas de tiempo

Una voz narradora, en tono de anuncio, sobre música.

| Inicio–fin (s) | Narración |
|---|---|
| 0,00–4,68 | Recuerda que comprando hasta un solo medicamento de la receta prescrita por el médico, |
| 4,90–7,06 | tu revisión es totalmente gratuita. |
| 7,24–10,06 | Solo válido presentando tu ticket y tu receta. |
| 10,34–13,14 | En Farmacias 24 Horas estamos contigo. |

Marcas por palabra: «Recuerda» 0,00 · «comprando» 1,02 · «medicamento» 2,10 · «receta» 3,14 · «médico» 4,38 · «revisión» 4,98 · «gratuita» 6,20 · «Solo» 7,24 · «ticket» 8,80 · «receta» 9,64 · «Farmacias» 10,44 · «contigo» 12,52 s.

**Palabras dudosas:** «estamos» (p = 0,63), «Farmacias» y «Horas» (0,82). Son coherentes con el logotipo final. La frase «comprando **hasta** un solo medicamento» tiene alta confianza en el modelo, pero el sentido esperado sería «al menos» (como dice el nombre del archivo) o «desde» (como dice el rótulo). No puedo saber si la locución dice exactamente «hasta» o si es un error de reconocimiento [confianza media].

**Diferencias entre voz y rótulo [Obs]:**

| La voz dice | El rótulo dice |
|---|---|
| «comprando hasta un solo medicamento de la receta prescrita por el médico» | «Al comprar desde un medicamento de tu receta médica» |
| «tu revisión es totalmente gratuita» | «Tu revisión es ¡GRATIS!» |

**Ritmo de habla:** 33 palabras en 13,1 s, unas 2,5 palabras/s (≈ 150 ppm). Pausas entre frases de 0,18–0,28 s.

### 1.3 Voz, música y efectos

- **Voz [Obs]:** 0,00–13,14 s.
- **Música [Obs en espectrograma, confianza alta en su presencia]:** base continua con graves marcados (fuera de la voz, el 28 % de la energía está en 30–120 Hz) y textura rítmica fina visible como estrías verticales. Sigue sola tras la voz (13,14–14,32 s) a unos −30 dBFS. No puedo determinar el género ni el tempo con fiabilidad.
- **Efectos [Inf, confianza baja]:** no identifico efectos aislados; si existen, quedan bajo la música.

### 1.4 Estructura narrativa

| Bloque | Tiempo | Función | Visual |
|---|---|---|---|
| Llamada de atención | 0,00–1,0 | «¡RECUERDA!» como titular. | La gata-doctora presenta el titular. |
| Condición | 1,0–4,7 | Qué hay que hacer (comprar un medicamento de la receta). | Texto azul de 3 líneas. |
| Beneficio | 4,9–7,1 | Revisión gratuita. | Corte y «Tu revisión es ¡GRATIS!». |
| Requisitos | 7,2–10,1 | Ticket y receta. | Corte, iconos y rótulos. |
| Firma | 10,3–14,2 | Marca y lema. | Logotipo grande con la gata presentándolo. |

---

## 2. Registro visual cuadro por cuadro

### 2.1 Rasgos constantes [Obs]

- **Personaje:**
  - gata gris antropomorfa con bata blanca, uniforme azul y estetoscopio negro;
  - ojos verdes grandes con brillo y mejillas rosadas;
  - en la bata, un gafete con un pin rojo y azul con cruz y un texto pequeño que parece «Dra. Anie» (no legible con seguridad).
- **Animación del personaje:** rig de piezas (cut-out). Boca sincronizada con la voz, parpadeos, guiños frecuentes y gestos de mano (señalar, dedo índice arriba, palma abierta presentando).
- **Fondo:** **video real en blanco y negro**, muy aclarado y desaturado, de bajo contraste. Muestra ambientes médicos y de farmacia y tiene movimiento propio.
- **Logotipo:** arriba a la izquierda en tres secciones; pin rojo y azul con cruz blanca y el texto azul «Farmacias / 24 horas / Contigo».
- **Tipografía:** sans geométrica en negrita. Titulares en rosa-rojo y texto secundario en azul. Los textos se revelan con un barrido de izquierda a derecha.
- **Duplicados:** 21 de 426 cuadros prácticamente idénticos al anterior.

### 2.2 Registro por tramos

| Cuadros | Tiempo (s) | Escena, acción y movimiento | Texto en pantalla (literal, ubicación, aparición) |
|---|---|---|---|
| #1 | 0,00 | La gata aparece más grande, a la derecha. Sin logotipo. Fondo: manos de un médico con bolígrafo y portapapeles, un frasco. | **«¡RECUERDA!»** (rosa, mayúsculas, negrita), centro-izquierda |
| #1→#2 | 0,00–0,03 | Salto de composición: la gata cambia de tamaño y posición. Sin cambio de histograma [Obs]. Probablemente es un cuadro residual o de portada [Inf, confianza media]; no lo cuento como corte. | — |
| #2–19 | 0,03–0,60 | La gata se reacomoda con rebote (escala y posición) y el logotipo aparece por fundido (#2–16). El encuadre del fondo cambia en estos cuadros (posible alejamiento o movimiento del metraje [Inf, confianza baja]). | Logotipo arriba a la izquierda desde ~#2 (opaco ~#16) |
| #19–43 | 0,60–1,40 | La gata habla con gesto de mano abierta y parpadea (#23–25). El fondo de video se mueve: manos que pasan algo, pastillas. | «¡RECUERDA!» |
| #44–52 | 1,43–1,73 | Aparece texto azul en 3 líneas, revelado de izquierda a derecha. La gata levanta el índice (#44+). | **«Al comprar desde / un medicamento / de tu receta médica»** (azul, bajo el titular) |
| #53–142 | 1,77–4,70 | Plano sostenido. La gata habla, guiña (#66–68, #106–110), señala y gesticula; el fondo de video se mueve despacio. | Titular y texto azul |
| #143–144 | 4,73–4,77 | El texto azul desaparece (#143) y luego «¡RECUERDA!» (#144). La gata hace gesto de pulgar. | — |
| **#145** | **4,80** | **CORTE.** Nuevo fondo de video (consulta o mostrador con un profesional de bata de espaldas). La gata salta a la mitad izquierda y señala hacia la derecha. | — |
| #151–158 | 5,00–5,23 | Revelado de izquierda a derecha de la primera línea. | **«Tu revisión es»** (azul), centro-derecha |
| #158–166 | 5,23–5,50 | Revelado de izquierda a derecha de la segunda línea, grande. | **«¡GRATIS!»** (rosa, mayúsculas, gran tamaño) |
| #166–204 | 5,53–6,77 | Sostenido. La gata habla, guiña (#183–185) y señala el texto. | «Tu revisión es ¡GRATIS!» |
| #204–205 | 6,77–6,80 | El texto desaparece de golpe. | — |
| **#206** | **6,83** | **CORTE.** Nuevo fondo (mujer joven en una farmacia con estanterías, video en B/N). La gata salta a la derecha y señala hacia arriba. | — |
| #209–218 | 6,93–7,23 | Aparecen con «pop» dos iconos lineales (contorno negro con acentos verde turquesa): un datáfono o ticket con «$» y una hoja de receta con cruz. Debajo, sus rótulos revelados de izquierda a derecha (#211–218). | **«Ticket / de compra»** y **«Receta / médica»** (rosa), mitad izquierda bajo cada icono |
| #219–299 | 7,30–9,93 | Los iconos se balancean en bucle con leve rotación. Pequeños «$» verdes parpadean junto al ticket (#241–266). La gata señala los iconos, habla y guiña (#231–233, #266–270). | Iguales |
| #300–304 | 9,97–10,10 | Los iconos, los rótulos y el logotipo pequeño se desvanecen. | — |
| #305–312 | 10,13–10,37 | **Transición:** el fondo pasa por fundido encadenado de la mujer a unas estanterías de farmacia desenfocadas. La gata entra desde abajo a la derecha (sube #305–311) y el logotipo grande aparece por fundido en el centro-izquierda (#306–313). | Logotipo grande en aparición |
| #313–426 | 10,40–14,17 | Plano final. La gata presenta el logotipo con la palma abierta, habla, guiña (#316–318, #345–347, #379–382) y parpadea. El fondo desenfocado se acerca lentamente (≈ +1,5 % entre #315 y #425; confianza media). Termina sin fundido. | **Logotipo grande «Farmacias / 24 horas / Contigo»**, centro-izquierda |

---

## 3. Cortes, transiciones y cámara

### 3.1 Cortes y transiciones

**Criterio:** corte = cambio simultáneo y completo de fondo y de posición del personaje entre dos cuadros consecutivos. Los cambios de texto no se cuentan.

| # | Cuadro / tramo | Tiempo | Tipo |
|---|---|---|---|
| K1 | #145 | 4,80 s | Corte seco (fondo nuevo; la gata pasa de la derecha a la izquierda) |
| K2 | #206 | 6,83 s | Corte seco (fondo nuevo; la gata pasa de la izquierda a la derecha) |
| T1 | #305–312 | 10,13–10,40 s | Fundido encadenado del fondo con entrada del personaje desde abajo |

- **Cortes: 2.**
- **Transiciones: 1.**
- **No contado:** el salto #1→#2 (probable cuadro residual).
- **Cortes internos del fondo:** dentro de cada clip de fondo no detecté cortes (sin picos en las métricas). Por el bajo contraste del metraje, la confianza es media: un fundido muy suave dentro del metraje podría pasar inadvertido.

### 3.2 Movimientos de cámara

- **Capa animada (personaje, textos, logotipo): 0 movimientos de cámara.** La composición gráfica no se desplaza ni cambia de escala; los cambios de tamaño del personaje son animación del propio personaje.
- **Fondo de video real:** los 4 clips de fondo tienen movimiento propio (cámara en mano o desplazamientos lentos) [Obs]. Por el bajo contraste y el personaje en primer plano, no puedo descomponerlo en eventos fiables. El único que medí es:

| # | Cuadros | Tiempo | Tipo | Estado |
|---|---|---|---|---|
| F1 | #313–426 | 10,40–14,17 s | Acercamiento lento del fondo desenfocado (≈ +1,5 %) | Medido en una franja inferior libre; confianza media |

### 3.3 Totales

| Concepto | Total |
|---|---|
| Cuadros inspeccionados | **426 / 426** |
| Cortes | **2** |
| Transiciones | **1** |
| Movimientos de cámara | **0** en la capa animada; **1** medido en el fondo real (F1). El resto del movimiento del metraje no se cuantificó. |

---

## 4. Ritmo y guía de estilo

### 4.1 Ritmo y sincronía

- **Cuatro «tarjetas»** de entre 2 y 4,8 s; cada cambio de idea coincide con un cambio de fondo y con el salto del personaje al lado contrario. Esa alternancia izquierda/derecha marca el ritmo.
- **Sincronía [Obs]:** el texto aparece entre 0,1 y 0,3 s antes que la palabra hablada.
  - «Tu revisión es» en 5,00 s frente a «revisión» en 4,98 s;
  - iconos en 6,97 s frente a «Solo válido» en 7,24 s;
  - logotipo en 10,2–10,4 s frente a «Farmacias» en 10,44 s.
  - El texto de la condición (1,43 s) llega mientras la voz dice «comprando hasta un solo medicamento» (1,02–2,10 s).
- **Momento visual clave:** «¡GRATIS!» es el texto más grande del spot y coincide con el beneficio principal.
- **Cola:** ~1 s de logotipo con música tras la voz.

### 4.2 Rasgos que pueden inspirar una pieza original

No son para copiar.

- **Mezcla de capas:**
  - personaje 2D a todo color sobre metraje real en blanco y negro aclarado;
  - el fondo da contexto realista sin competir con el personaje ni con el texto.
- **Personaje mascota:**
  - un animal con un rol profesional, que funciona como presentador;
  - gestos de señalar que dirigen la mirada al texto;
  - guiños y parpadeos frecuentes que lo mantienen vivo.
- **Composición:**
  - el personaje en un tercio lateral y el texto en los otros dos;
  - el personaje cambia de lado en cada corte.
- **Color:**
  - dos colores tipográficos con función fija: rosa para lo emocional o el beneficio, azul para la información;
  - acentos turquesa en los iconos.
- **Tipografía:** sans geométrica en negrita, revelada por barrido; jerarquía con un tamaño muy grande para la palabra beneficio.
- **Iconografía:** iconos lineales sencillos con rótulo debajo para los requisitos y un pequeño bucle de balanceo.

---

## 5. Límites y resumen

### 5.1 Qué no se pudo verificar

- **La palabra «hasta»:** si la voz la dice exactamente o es un error de reconocimiento.
- **El gafete:** el nombre que lleva («Dra. Anie»?) no se lee con seguridad.
- **El metraje de fondo:** su movimiento y la posible existencia de fundidos internos (bajo contraste).
- **El primer cuadro:** si es un cuadro residual o intencionado.
- **El audio:** el género y el tempo de la música, y la presencia de efectos sonoros.

### 5.2 Síntesis para un guion y storyboard originales

- **Formato:** spot informativo de unos 14 s con un presentador mascota.
- **Estructura:** llamada de atención → condición → beneficio destacado → requisitos con iconos → firma.
- **Recursos clave:**
  - un corte por idea, con el personaje alternando de lado;
  - texto que se adelanta a la voz unas décimas;
  - una palabra «beneficio» en tamaño máximo;
  - fondo real desaturado como contexto.
- **Para una pieza original:**
  - crear un presentador propio con un rol claro;
  - definir dos colores tipográficos con significado;
  - redactar el rótulo y la locución con la misma redacción, para evitar discrepancias como «hasta / desde / al menos».
