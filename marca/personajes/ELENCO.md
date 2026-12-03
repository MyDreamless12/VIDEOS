# El elenco de Farmacias 24 Horas

La protagonista y narradora sigue siendo la **Doctora Ania** (voz DULA PRO). Este es su elenco de apoyo para los próximos anuncios, renovado el 3 de diciembre de 2026 a pedido del cliente.

- Todos están en el estilo plano de Ania: contorno `#3A3A3A` y sombras planas.
- Tienen brazos y piernas articulados, expresiones y boca para hablar sincronizada con su voz.
- Ficha: `elenco-ficha.png` (se genera con `elenco-ficha.html`).
- Muestras de voz: `voces/` (un archivo por personaje).
- **No hay videos de prueba de este elenco:** el cliente pidió solo el diseño. Se usará en los próximos anuncios.

| Personaje | Quién es | Voz de Fish Audio | Id de la voz | Modelo |
|---|---|---|---|---|
| **Señor Rodrigo**, unos 62 años | Futbolero, terco y bonachón; ya aprendió que al doctor se va a tiempo. Playera amarilla con azul marino, o pijama con gorro de dormir. | **Rick** (Jesús Ramírez) | `e15fe59a9c8040fd89538acf75d93702` | `drama-3` |
| **Doña Lupita**, unos 67 años | Esposa del señor Rodrigo. Abuelita cariñosa y mandona: «¡ve al doctor, viejo terco!». Chongo canoso, lentes redondos, suéter morado y vestido de flores. | **Señora then** (Ale González) | `83d6dc7ca1764655a4bcbd79438c4a1c` | `drama-3` |
| **Beto**, 27 años | Joven deportista, alegre y seguro de sí mismo; entrena diario y le gusta cuidarse. Pelo hacia atrás, bigote delgado y piocha, tatuajes en los dos brazos, playera henley blanca, pants y tenis negros. | **Chico entrenador** (Noah Sanchez) | `c9d3c81cc94c43668ec79c94aa599129` | `drama-3` |
| **Camila**, unos 30 años | Mamá joven, cariñosa y práctica, siempre con su bebé en brazos. Pelo largo ondulado, suéter coral, mezclilla y tenis blancos. | **Mujer** (Juan Meza) | `5e816f5a0658460b960881a24733c418` | `drama-3` |
| **Abraham**, 6 años | Curioso e inquieto: quiere ser doctor como la doctora Ania. Pelo negro con remolino, playera roja con estrella, shorts azul marino y tenis azules. | **Niño** (Sandy Navarrete Aravena) | `0ceefea94f784627b6aa3925c4efa87a` | `drama-3` |
| **Daniela**, 6 años | Alegre y platicadora; le encanta dibujar gatitos y su favorita es la doctora Ania. Dos coletas con moños, vestido rosa de lunares, calcetas blancas y zapatos rojos. | **niña** (MANUE RIQUELME) | `2162dc7e8297481284a13b20290fbe34` | `drama-3` |

- **El señor Rodrigo** antes se llamaba «don Rodrigo Durán» («tío Rigo»). Desde el 3 de diciembre de 2026 se llama solo **«señor Rodrigo»**, sin apellido, y conserva su voz. Los anuncios anteriores (INAPAM, a domicilio, nocturno) lo nombran como antes.
- **Beto** se diseñó con las dos fotos de referencia que mandó el cliente: pelo negro peinado hacia atrás, bigote delgado y piocha, piel morena clara, brazos marcados, tatuajes, playera henley blanca, pants negros con cordón y tenis negros.
  - **Tatuajes:** brazo izquierdo de la pantalla (su derecho), manga en el antebrazo y un corazón arriba; brazo derecho de la pantalla, un planeta con cráteres arriba y trazos en el antebrazo.
  - Las fotos **no** se guardaron en el repositorio.
- **Personajes descartados** (pedido del cliente): el Beto anterior (sobrino hipocondriaco), Marisol (la de la farmacia) y don Chema. Quedan en `Persona.DESCARTADOS` solo para que sigan funcionando las pruebas `elenco/` e `interaccion/`; no se usan en anuncios nuevos.

## Cómo se eligieron las voces

Claude no puede escuchar audio. Las voces se eligieron midiendo con `herramientas/escuchar_voz.py` y Whisper:

- **Misma voz:** cada toma se parece a la muestra de su voz en Fish Audio.
- **Que se distingan:** qué tanto se parece cada voz a la de Ania y a las de los demás. Se compara contra la locución real de Ania en el anuncio nocturno (DULA PRO, `drama-3`).
- **Tono:** el tono medio de cada voz (en Hz).
- **Texto completo:** Whisper transcribió cada muestra y dijo su texto completo.
- **Acento:** se buscaron voces con etiqueta latinoamericana o mexicana y se descartaron las que imitan personajes famosos o a personas reales.

| Voz | Tono medio | Parecido con Ania (1 = igual) | Observación |
|---|---|---|---|
| Ania (DULA PRO), referencia | 297 Hz | 1.00 | |
| Señor Rodrigo (Rick) | 332 Hz | 0.47 | rasposa, de caricatura |
| Doña Lupita (Señora then) | 309 Hz | 0.73 | |
| Beto (Chico entrenador) | 132 Hz | 0.43 | grave; acento latinoamericano confirmado (seseo) |
| Camila (Mujer) | 216 Hz | 0.91 | ver nota |
| Abraham (Niño) | 363 Hz | 0.65 | 0.90 de parecido con su propia muestra |
| Daniela (niña) | 444 Hz | 0.78 | la más aguda |

- **Camila:** se probaron más de 10 voces femeninas en español, públicas y diseñadas, y todas miden entre 0.87 y 0.96 de parecido con Ania. Esa medida no basta para separarlas.
  - Lo que la distingue es el **registro**: 216 Hz contra 297 Hz de Ania, unos 5.6 semitonos más grave.
  - **Úsala siempre con la indicación** `[calm, low and warm voice, relaxed young mom, gentle smile]`. Sin ella sube a unos 250 Hz.
- **Abraham y Daniela** se distinguen mucho entre sí (0.33).
- **Abraham y doña Lupita** se parecen (0.86). Si salen en la misma escena, dale a doña Lupita su indicación de abuelita rasposa y revisa la toma con `escuchar_voz.py`.
- **Cambios del 3 de diciembre en la tarde:**
  - **Camila** tenía primero la voz «Mexicana» (chinito, `561fe660218349598b7570bab1c8148b`). Se cambió porque su descripción en Fish Audio parece de un anuncio engañoso («el número que sale en el flyer solo es para depósito… luego te doy mi WhatsApp personal»). No conviene asociar la marca a esa voz.
  - **Abraham** tenía la voz «Niño» de Reposteria1 (`541dad35db004c03a11e33c439fad693`). Medía casi igual que Ania: 0.86 de parecido y el mismo tono, 297 Hz. También se parecía mucho a Daniela (0.88).
  - Las tomas descartadas están en `voces/descartadas/`.
- **Voz del señor Rodrigo:** el cliente pidió «Rick», de sus «me gusta» en Fish Audio. La herramienta no permite ver esa lista. Se tomó la «Rick» en español más popular (Jesús Ramírez). Otras «Rick» en español:
  - Josue Mollinedo: `912af4479158491aaf9a386d5ebb9685`
  - «Rick sanchez»: `f75ae6efbe9945c19be01e233e045d0e`
  - «Rick prime»: `4db04419c23d4c208afb3d03ad6e817a`
- **Doña Lupita** tenía antes la voz «Abuela» y se cambió porque se parecía demasiado a Ania. Ver `elenco/audio/tomas/lupita-voz-abuela-descartada.mp3`.

## Cómo usarlos

```html
<script src="../../marca/personajes/rodrigo.js"></script>
<script src="../../marca/personajes/persona.js"></script>
```

```js
const camila = Persona(capa, 'camila');          // 'lupita' | 'beto' | 'camila' | 'abraham' | 'daniela'
camila.pose({ bebe: 'risa', habla: mouthAt(t), cejas: 'alegre' }).place(x, yPies, .45);
const beto = Persona(capa, 'beto');              // o Persona(capa, 'beto', { manga: 'sin' }) para la playera sin mangas
beto.pose({ izq: 'musculo', der: 'pulgar', boca: 'sonrisa' }).place(x, yPies, .45);
const rodrigo = Rodrigo(capa);                   // o Rodrigo(capa, { ropa: 'pijama' })
rodrigo.pose({ izq: 'saludo', habla: mouthAt(t) }).place(x, yPies, .45);
```

- **Escala:** `place(x, y, escala)` usa el punto entre los pies, y la estatura ya va incluida en cada personaje. Con la misma escala quedan en proporción con el señor Rodrigo:

  | Personaje | Estatura |
  |---|---|
  | Doña Lupita | 0.90 |
  | Beto | 1.03 |
  | Camila | 0.95 |
  | Abraham | 0.66 |
  | Daniela | 0.64 |

  Los niños tienen además la cabeza y los ojos más grandes, en proporción de caricatura.
- **Hablar:** `habla` va de 0 a 4 (apertura de la boca) y tiene prioridad sobre `boca`. Con el motor común, usa `habla: mouthAt(t)` mientras ese personaje tiene el turno y 0 cuando no.
- **Ojos:** `abiertos`, `medio`, `cerrados`, `feliz`, `sorpresa`, `dolor`, `molesto`, `guino`.
- **Cejas:** `normal`, `dolor`, `arriba`, `alegre`, `duda`, `serio`.
- **Bocas:** `cerrada`, `sonrisa`, `o`, `dolor`, `ondulada`, `grito`, `molesta`.
- **Brazos** (`izq`, `der`): `abajo`, `saludo`, `pulgar`, `cadera`, `telefono`, `mostrar`, `jarra`, `explica`, `musculo` (saca músculo), `punos` (puños al frente), `cargar` y `abrazar` (los de Camila con el bebé), o `[hombro°, codo°, mano, ángulo°]`. Manos: `abierta`, `puno`, `pulgar`, `telefono`.
- **Piernas** (`pIzq`, `pDer`): `de_pie`, `sentado`, `cuclillas`, `aire`, `paso`.
- **Camila y su bebé:**
  - Por omisión lo carga con los dos brazos: el izquierdo en `cargar` y el derecho en `abrazar`.
  - Si le cambias un brazo (por ejemplo `der: 'saludo'`), lo sigue sosteniendo con el otro.
  - El bebé tiene cuatro estados: `bebe: 'dormido' | 'despierto' | 'risa' | 'llora'`.
  - Sus antebrazos y manos se dibujan delante del bebé.
- **Beto:**
  - Playera de manga corta por omisión; con `{ manga: 'sin' }` la playera es sin mangas y se ven los hombros, como en la segunda foto de referencia.
  - Los tatuajes se ven en los dos casos.
- **Puntos útiles:** `mano(i, x, y)` y `cabeza()`, como en el señor Rodrigo.
- **Datos de cada personaje:** `Persona.ELENCO` trae descripción, colores y voz (id, modelo e indicación de actuación sugerida).

## Generar su voz

- **Modelo:** `drama-3` para todos, con indicaciones entre corchetes en inglés. Las sugeridas son:

  | Personaje | Indicación |
  |---|---|
  | Doña Lupita | `[warm, sassy grandmother]` |
  | Beto | `[upbeat, confident young athlete]` |
  | Camila | `[calm, low and warm voice, relaxed young mom, gentle smile]` |
  | Abraham | `[excited little boy]` |
  | Daniela | `[cheerful, chatty little girl]` |
  | Señor Rodrigo | `[excited, raspy, funny]` |
- **Si hablan varios:**
  1. Genera cada parlamento por separado.
  2. Únelos con `herramientas/armar_dialogo.py`, que iguala el volumen, pone las pausas y escribe `turnos.js`.
  3. Hay un ejemplo completo en `interaccion/` (con el elenco anterior).
- **Revisa cada toma** con `herramientas/escuchar_voz.py <muestra de la voz> <toma>`. La muestra se obtiene con `get_voice` de Fish Audio.
- **Revisa el texto con Whisper:** en una prueba, Camila dijo «farmacios» en lugar de «Farmacias». Si pasa, genera otra toma.

## Niños en los anuncios (normatividad)

- **Lo investigado** (`CONTEXTO-PROYECTO.md`, sección 9.1): el Reglamento de la Ley General de Salud en materia de Publicidad no permite, en la publicidad de medicamentos y remedios herbolarios, recursos como caricaturas que induzcan a menores. Por eso Ania les habla a adultos.
- **Lo que falta confirmar:** qué tanto aplica esto a niños que salen en anuncios de **servicios**. Mientras no lo confirme el área regulatoria del cliente, se sigue la regla del proyecto de abajo.
- **Regla del proyecto:**
  - Abraham y Daniela aparecen en anuncios de **servicios** (consulta, horarios, atención) y siempre **acompañados por un adulto** (Camila, doña Lupita, el señor Rodrigo o la doctora Ania).
  - **No** recomiendan, piden ni toman medicamentos.
- **Pendiente:** que el área regulatoria del cliente confirme cada guion con niños antes de publicarlo.

## Pendientes

- **Uso comercial de las voces públicas:** confirmarlo con los términos de Fish Audio y, si hace falta, con sus autores.
  - «Rick» imita al personaje de una serie animada y, probablemente, la voz de su actor de doblaje. Para publicidad pública conviene confirmar los derechos o usar una voz original.
  - **Alternativa sin derechos de terceros:** Fish Audio puede **diseñar una voz original** a partir de una descripción (`design_voice`). Se probó para Camila y Abraham, pero no se guardó ninguna: guardarla pide que el cliente confirme los derechos de la voz.
- **Voz de Rick:** confirmar cuál es la de los «me gusta» del cliente.
- **Beto se basa en las fotos de una persona real:** si se reconoce a esa persona, hace falta su autorización por escrito para usar su imagen en publicidad.
- **Nombres:** si alguno es de una persona real, también hace falta su autorización por escrito.
