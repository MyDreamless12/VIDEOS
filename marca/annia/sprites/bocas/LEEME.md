# Bocas de Ania sacadas de sus videos originales

Estas bocas (con **colmillos** y **lengua**) se extrajeron cuadro por cuadro de 4 videos originales de la Doctora Ania que envió el cliente el 2 de diciembre de 2026:

1. «¿Cómo fue tu experiencia hoy?»
2. «Venta de antibióticos»
3. «Lentes · campaña visual»
4. «Tu salud merece atención personalizada»

Del 2 al 3 de diciembre fueron las bocas de los videos nuevos de Ania.

> **Desde el 3 de diciembre de 2026 la Ania articulada (`marca/annia/ania.js`) usa una boca vectorial articulada calcada de estas 11 bocas.** Estas imágenes quedan como **referencia** del estilo (forma de la línea, colmillos, lengua y proporciones), y la boca articulada las reproduce por nombre: `boca: 'lengua-2'` sigue funcionando. Comparación lado a lado en `marca/annia/hoja-bocas.png`. Lo que agrega la boca articulada:
>
> - 17 sonidos en lugar de 11 formas: labios apretados en m, b, p; dientes sobre el labio en f; trompita en u; e abierta a lo ancho; i estirada; lengua arriba en l, n, t; entre los dientes en la d suave; la punta que aletea en r y rr; lengua al fondo en k, g, j; ch, y, ll, ñ; y la toma de aire en las pausas cortas;
> - posiciones intermedias (la boca pasa poco a poco de un sonido al siguiente y se adelanta al que viene);
> - la sílaba tónica y la voz fuerte abren más; dos sonidos iguales seguidos no quedan idénticos;
> - `sonrisa` (−1 seria … 1 sonriente), barbilla que baja con la mandíbula y bigotes que se mueven con las mejillas.
>
> Las poses fijas antiguas (`Bronkitose`, consulta 24 h, INAPAM) no usan estas bocas ni la articulada.

## Cómo se obtuvieron

- **Seguimiento de la cara:** un rastreador siguió la nariz de Ania en los 2,020 cuadros de los 4 videos, en posición, tamaño y giro, usando como modelo el dibujo original de su cabeza. Encontró su cara en 1,583 cuadros.
- **Recorte normalizado:** de cada cuadro se recortó la boca y se llevó a la misma escala y posición que la cabeza de `pose3-cabeza-*.png`.
- **Agrupación:** las bocas se agruparon por parecido en 16 formas. Se descartaron las que estaban en un fundido o repetidas, y de cada forma se tomó el cuadro más nítido.
- **Ajuste a la cabeza:**
  - alineación fina con la nariz;
  - color del pelaje igualado;
  - borde suavizado;
  - se quitaron los lentes rojos que asomaban en los cuadros del video 3.
- **Origen de cada boca:** video, segundo, escala y ajuste aplicado están en `origen.json`.

## Las 11 bocas

| Boca | Cómo es | Uso típico |
|---|---|---|
| `cerrada` | Sonrisa cerrada original | Pausas y silencios |
| `dientes`, `dientes-2` | Sonrisa con la fila de dientes blancos y colmillos | «e», «i»; sonreír al hablar |
| `dientes-chica` | Dientes apenas asomados, al centro | «s», «f», «z» |
| `o` | Boca chica, redonda y oscura | «o», «u» |
| `lengua-1`, `lengua-2`, `lengua-3` | Abierta con colmillos; la lengua sube y cambia de lado | «l», «t», «n», «d», «r» (la lengua se mueve) |
| `abierta`, `abierta-2` | Media luna abierta, colmillos arriba y lengua abajo | «a»; la más usada al hablar |
| `muy-abierta` | Redonda y grande, con colmillos y lengua | Énfasis, «o» fuerte, voz alta |

Las imágenes miden 360 × 220 y van en la caja (600, 440)–(960, 660) de la cabeza, encima de la cara con la boca cerrada original.

## Cómo se mueve la boca en los originales

Medido en los cuadros donde Ania habla (archivo `movimiento-original.json`):

- **Ritmo:** cambia de forma unas **10 veces por segundo**. Cada forma dura casi siempre **2 cuadros** (a 30 cuadros por segundo) y a veces 3 o 4. En las pausas se queda cerrada.
- **Reparto al hablar:**

| Forma | % del tiempo |
|---|---|
| abierta | 33 |
| lengua | 19 |
| muy abierta | 14 |
| dientes | 13 |
| cerrada | 10 |
| o | 7 |
| dientes chica | 3 |

- **No sigue letra por letra:** la animación original no es fonética. Alterna sobre todo «abierta ↔ lengua ↔ muy abierta», con toques de dientes y «o».
  - La relación más clara es la **«l», que saca la lengua** (42 % de las veces).
  - La «u» tiende a la «o».
- **Transiciones más comunes:**
  - lengua → abierta (52 %)
  - o → abierta (49 %)
  - abierta → lengua (34 %)
  - dientes → abierta (35 %)
  - muy abierta → dientes (27 %)

## Cómo se usa

- **Boca sincronizada con la voz (desde el 3 de diciembre de 2026):**
  - `herramientas/visemas.py` alinea cada letra del guion con la voz (wav2vec2 en español). Escribe `fonemas`, que la boca articulada usa sonido por sonido (ver `marca/annia/ania.md`), y también `visemas`: la boca de esta lista para cada cuadro, que solo usan los anuncios hechos antes de la boca articulada:

| Sonido | Boca |
|---|---|
| m, b, p, v | `cerrada` (la boca se cierra un poco antes de la p y la b, como en la realidad) |
| l, t, d, n, ñ, r | `lengua-1`, `-2` o `-3` (la `-2` con voz fuerte); la rr hace vibrar la lengua entre las tres |
| o, u | `o`; la o fuerte, `muy-abierta` |
| e | `dientes` o `dientes-2` (voz fuerte) |
| i | `dientes` |
| s, z, c suave, f, ch, y, ll, x | `dientes-chica` |
| k, g, j | la forma de la vocal que sigue (por fuera no se ven) |
| a | `abierta`, `abierta-2` o `muy-abierta`, según la fuerza de la voz |
| pausas | `cerrada` |

  - La boca va unos 40 ms adelantada al sonido, como en la animación tradicional.
  - `preparar_locucion.sh` lo hace solo y `bocaAt(t)` usa esas bocas. Detalle en `CONTEXTO-PROYECTO.md`, sección 6.4.
- **Si la locución no tiene visemas** (anuncios anteriores, o sin torch y transformers), el motor (`herramientas/motor.js`) reproduce el ritmo de los originales con `bocaAt(t)`:
  - sigue las probabilidades de transición de los originales;
  - da preferencia a la forma de la letra que se dice;
  - usa la energía de la voz de DULA (voz baja, bocas chicas; voz alta, más abiertas);
  - va moviendo la lengua entre sus 3 posiciones.
- **En una escena con Ania:** `ania.pose({ t, ojos: eyesAt(t), boca: bocaAt(t) })`.
- **Para fijar una boca:** `boca: 'muy-abierta'`.
- **Compatibilidad:** un número 0–4 sigue funcionando (0 cerrada, 1 lengua, 2 abierta, 3 abierta grande, 4 muy abierta).
