# Referencias de animación, segunda tanda (2 de diciembre de 2026)

El cliente envió 4 videos explicativos verticales como **referencia para las animaciones de fondo**. **Ania sigue siendo la protagonista y la que explica todo**: de estos videos solo se toman técnicas para ilustrar el tema detrás de ella, no personajes, textos, marcas ni diseños concretos.

## Método

- **Revisión visual:** hojas de contacto de 1 cuadro por segundo de los 4 videos completos, y tiras de 8 cuadros (cada 0.05 s) alrededor de cada cambio brusco para ver cómo es cada transición.
- **Cambios bruscos:** se detectaron midiendo la diferencia entre cuadros consecutivos en los 6,162 cuadros.
- **Voz:** transcripción local con marcas de tiempo por palabra (faster-whisper, modelo *medium*) y niveles de audio.

Los 4 videos no están en el repositorio; los tiene el cliente.

## Los 4 videos

| # | Tema | Formato | Duración | Voz | Estilo visual |
|---|---|---|---|---|---|
| R5 | «¿Por qué el gancho del metro está suelto?» | 9:16, 720×1280 | 30.7 s | 107 palabras, ~245 ppm al hablar | 3D realista sobre fondo negro con viñeta cálida; un solo objeto protagonista |
| R6 | «El AirTag es un detective en tu bolsillo» | 9:16 | 57.4 s | 205 palabras, ~240 ppm | Ilustración plana sobria con fondo oscuro, personajes simples, maquetas de teléfono y datos grandes |
| R7 | «La viróloga que se curó inyectándose un virus» | 9:16 | 63.4 s | 205 palabras, ~220 ppm | Caricatura plana morada con células con ojos, partículas brillantes y una científica ilustrada |
| R8 | «¿Por qué el fentanilo sienta tan bien?» | 9:16 | 54.3 s | 163 palabras, ~215 ppm | Caricatura plana muy colorida: emociones como personajes (dolor = erizo azul, placer = bola naranja), órganos con cara y una niña |

## Estructura común (la fórmula)

1. **Gancho de 1 a 4 s:** una pregunta o una afirmación imposible, mostrada ya en acción.
   - R5: «¿Por qué el gancho del metro está suelto?», con el gancho en primer plano.
   - R6: «Ahora mismo hay un detective en tu bolsillo trabajando para un desconocido».
   - R7: «Esta viróloga se inyectó en su propio tumor…», con la jeringa entrando a las células.
   - R8: «¿Por qué el fentanilo sienta tan bien?», con la niña que pasa de estar sentada a volar de euforia.
2. **Giro o corrección:** «No, no está roto», «el AirTag no sabe dónde está».
3. **Explicación en 3 a 6 pasos.** Cada paso es una imagen o metáfora: el niño perdido que grita «¡estoy aquí!», la llave y la cerradura, la célula que revienta como palomita.
4. **Dato duro con número grande:** «1.000.000.000», «−90 %», «×100», «45 meses sin volver», «2 mg», casi siempre con la fuente en letra chica (SITA, Apple, Forčić et al. 2024).
5. **Remate que resume el «por qué»:** «está suelto, pero a propósito», «sienta tan bien por lo mismo que mata».
6. **Llamada a compartir:** «Envíaselo a ese amigo que…». Se ve como una mini escena de un teléfono: el dedo toca un contacto y luego «Enviar».

## Ritmo

- **Voz:** rápida, 215 a 245 palabras por minuto al hablar, con pausas muy cortas. Es más rápida que DULA en nuestros anuncios (~170 ppm); para un video divulgativo con Ania conviene acercarse a ~200 ppm.
- **Densidad visual:** cambia algo en pantalla **cada 1 o 2 segundos** (un elemento entra, una etiqueta aparece, un número sube) y **cambia de escena cada 3 a 8 segundos**. Nunca hay un plano fijo.
- **Música:** no se distingue una base musical continua bajo la voz; la mezcla es voz más efectos suaves. En R8 hay silencios muy bajos entre frases.

## Subtítulos

- Arriba y al centro, **una línea corta** (2 a 6 palabras) que va apareciendo palabra por palabra.
- La palabra que se dice va en **blanco y negrita**; las anteriores, en gris más tenue.
- La **palabra clave** de cada frase va resaltada con un **recuadro de selección**, como texto seleccionado en una computadora (azul claro con «agarraderas» en las esquinas): «está», «mueve», «cero», «Bluetooth», «sarampión», «placer», «mata».
- A veces un emoji o icono pequeño acompaña a la palabra («🐱 gato»).

## Transiciones (cuadro por cuadro)

Casi no hay cortes secos: cada escena **se transforma** en la siguiente.

| Técnica | Cómo se ve | Dónde |
|---|---|---|
| **Zoom a través de un objeto** | La cámara se acerca hasta que un detalle llena la pantalla y se vuelve el fondo de la escena siguiente (el centro de la neurona se vuelve la cerradura) | R8 8.2 s, R7 1.5 s (de las células a la científica que se inyecta) |
| **Acercamiento con desenfoque** | La escena se agranda y se desenfoca mientras la nueva aparece nítida al centro | R7 5.2 s, 11.6 s, 23.2 s, 28.6 s, 52.7 s |
| **Barrido rápido con desenfoque de movimiento** | La escena se va hacia arriba o abajo muy rápido, borrosa, y entra la siguiente | R7 38.7 s, R6 39.8 s |
| **Destello de color** | Un círculo de luz o una explosión de color cubre todo y revela la escena nueva | R7 19.6 s (la célula revienta en blanco), R8 27.6 s (explosión naranja) |
| **Pantalla dividida que se desliza** | Diagonal que separa dos ideas (dolor / placer) y luego se cierra | R8 5–7 s |
| **Cambio de iluminación** | De fondo oscuro a blanco o al revés, marcando un giro («o sea…») | R6 49 s |
| **El objeto viaja a la siguiente escena** | El mismo objeto cambia de contexto: el gancho pasa de la tabla a la pared, el AirTag del bolsillo al vagón del metro | R5 7.5 s, 12 s, 17 s; R6 6.7 s |
| **Cambio de material o color para el error** | El gancho «apretado» se vuelve rojo para mostrar lo que sale mal | R5 20 s |
| **Teléfono que se encoge** | Para el cierre, la escena se encoge dentro de la pantalla de un celular | R5 26 s, R6 53.5 s, R7 59 s |

## Recursos visuales reutilizables

- **Metáforas con personaje:**
  - emociones o sensaciones con cara (dolor = erizo azul enojado, placer = bola naranja feliz);
  - órganos con ojos (pulmones, cerebro);
  - células con ojos y núcleo rosa;
  - el objeto que «habla» con un globo («¡Estoy aquí!»).
- **Llave y cerradura** para explicar cómo actúa algo en el cuerpo (receptor, medicamento).
- **Ondas que se expanden** alrededor de un objeto para «señal», «aviso» o «efecto».
- **Etiquetas pequeñas** tipo píldora para nombrar partes («receptor opioide», «Célula de cáncer de mama», «CD46»).
- **Contadores que suben** y números gigantes con su fuente debajo en letra chica.
- **Línea de tiempo** con puntos por año y arcos entre ellos (cuándo volvió una enfermedad, meses sin volver).
- **Calendario** que se va marcando (dosis cada 3 o 4 días durante 3 semanas).
- **Antes y después a escala:** el tumor que se encoge con su medida (2.47 → 0.91 cm³).
- **Cuadrícula de iconos** para cantidades (maletas perdidas que desaparecen, aerolíneas que se suman).
- **Guía de medición:** plano translúcido de color con el «0», para mostrar exactamente dónde empieza algo.
- **Partículas brillantes de fondo** y fondo con viñeta para que nada se vea vacío.

## Cómo se aplica con Ania

- **Ania al frente y la explicación detrás:**
  - Ania queda a un lado (o abajo, en vertical) y habla con sus bocas originales.
  - Detrás de ella, o en una «ventana» junto a ella, va la explicación animada con estas técnicas.
  - Ania la señala, reacciona (sorpresa, guiño, ojos cerrados de gusto) y a veces «entra» a la escena con un zoom a través de un objeto.
- **Para temas de salud,** el lenguaje de R7 y R8 encaja con la marca: células, órganos con cara, llave y cerradura, y emociones como personajes. Usamos la **paleta de la marca** (azul marino, azul claro, rojo, blanco) con acentos de color, no el morado de R7 ni el naranja de R8.
- **Transiciones preferidas:**
  - zoom a través de un objeto;
  - acercamiento con desenfoque;
  - destello de color;
  - el objeto que viaja a la siguiente escena.
- **Subtítulos:** se pueden pasar al estilo de estas referencias (palabra actual en blanco, anteriores en gris, palabra clave con recuadro de selección). Si se elige ese estilo, hay que hacerlo en el motor.
- **Datos con fuente** en letra chica bajo el número, como pide también la normatividad de salud.
- **Cierre:** en lugar de «envíaselo a…», el cierre de marca de siempre: logo y «Farmacias 24 Horas: ¡estamos contigo!». Una llamada a compartir se puede agregar en la versión de redes.
- **Respetar la normatividad** (sección 9 de `CONTEXTO-PROYECTO.md`):
  - nada de testimonios de autotratamiento ni de «inyectarse» algo;
  - en temas de medicamentos, solo información general y «consulte a su médico».
  - R7 y R8 tratan temas que en un anuncio de farmacia requerirían mucho cuidado; de ellos se toma solo la técnica.
