# Bocas de Ania sacadas de sus videos originales

Estas bocas (con **colmillos** y **lengua**) se extrajeron cuadro por cuadro de 4 videos originales de la Doctora Ania que envió el cliente el 2 de diciembre de 2026:

1. «¿Cómo fue tu experiencia hoy?»
2. «Venta de antibióticos»
3. «Lentes · campaña visual»
4. «Tu salud merece atención personalizada»

Desde ese día son las bocas que se usan en todos los videos nuevos de Ania.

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

- **El motor (`herramientas/motor.js`)** reproduce ese ritmo con `bocaAt(t)`:
  - sigue las probabilidades de transición de los originales;
  - da preferencia a la forma de la letra que se dice;
  - usa la energía de la voz de DULA (voz baja, bocas chicas; voz alta, más abiertas);
  - va moviendo la lengua entre sus 3 posiciones.
- **En una escena con Ania:** `ania.pose({ t, ojos: eyesAt(t), boca: bocaAt(t) })`.
- **Para fijar una boca:** `boca: 'muy-abierta'`.
- **Compatibilidad:** un número 0–4 sigue funcionando (0 cerrada, 1 lengua, 2 abierta, 3 abierta grande, 4 muy abierta).
