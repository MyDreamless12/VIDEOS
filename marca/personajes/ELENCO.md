# El elenco de Farmacias 24 Horas

La protagonista y narradora sigue siendo la **Doctora Ania** (voz DULA PRO). Este es su elenco de apoyo, creado el 3 de diciembre de 2026 para los próximos anuncios.

- Todos están en el estilo plano de Ania y don Rodrigo.
- Tienen brazos y piernas articulados, expresiones y boca para hablar sincronizada con su voz.
- Ficha: `elenco-ficha.png`.
- Presentación en video: `elenco/pruebas/elenco-personajes-{16x9,9x16}-v1.mp4`.

| Personaje | Quién es | Voz de Fish Audio | Id de la voz |
|---|---|---|---|
| **Don Rodrigo Durán («tío Rigo»)**, unos 62 años | El de la chilena y los borreguitos. Futbolero, terco y bonachón; ya aprendió que al doctor se va a tiempo. | **Rick** (autor: Jesús Ramírez) | `e15fe59a9c8040fd89538acf75d93702` |
| **Doña Lupita**, unos 67 años | Su esposa. Abuelita cariñosa y mandona: «¡ve al doctor, viejo terco!». Chongo canoso, lentes redondos, suéter morado y vestido de flores. | **Señora then** (Ale González) | `83d6dc7ca1764655a4bcbd79438c4a1c` |
| **Beto**, 24 años | El sobrino hipocondriaco: todo lo busca en internet y siempre cree que es grave. Sudadera, mezclilla y el celular en la mano. | **Mexicano** (Zss Ss) | `64442e2752c2426382fed81d2611ba37` |
| **Marisol**, unos 32 años | La de la farmacia: amable, rápida y paciente. Resuelve dudas sobre cómo tomar los medicamentos. Cola de caballo y uniforme azul con gafete. | **Mexicana** (Mary Burg) | `bd1f6e82a75b4281b79d8a2e446086a5` |
| **Don Chema**, unos 70 años | El compadre gruñón: «yo nunca me enfermo… bueno, casi nunca». Sombrero de palma, guayabera y candado blanco. | **ABUELO** (Arturo Mancilla) | `b431bbbc11af4de78486cc7cf4060269` |

## Cómo se eligieron las voces

- **Don Rodrigo:** el cliente pidió la voz «Rick», que tiene en sus «me gusta» de Fish Audio.
  - La herramienta de Fish Audio no permite ver esa lista. Hay varias «Rick» en español; se tomó la más popular («Rick», de Jesús Ramírez: 202 «me gusta» y unos 78 mil usos).
  - Otras en español: «Rick» de Josue Mollinedo (`912af4479158491aaf9a386d5ebb9685`), «Rick sanchez» (`f75ae6efbe9945c19be01e233e045d0e`) y «Rick prime» (`4db04419c23d4c208afb3d03ad6e817a`).
  - **Pendiente:** que el cliente confirme cuál es la de sus «me gusta».
- **Las demás:** voces públicas en español con etiqueta de acento mexicano o de la edad del personaje. Se revisaron con `herramientas/escuchar_voz.py` (Claude no puede escuchar):

| Toma | Parecido con la muestra de su propia voz | Tono medio |
|---|---|---|
| Don Rodrigo (Rick) | 0.93 | 323 Hz (rasposa y aguda, de caricatura) |
| Doña Lupita (Señora then) | 0.97 | 307 Hz |
| Beto (Mexicano) | 0.96 | 179 Hz |
| Marisol (Mexicana) | 0.96 | 192 Hz |
| Don Chema (ABUELO) | 0.98 | 144 Hz (grave) |
| Ania (DULA PRO), para comparar | 0.94 | 289 Hz |

- **Doña Lupita** tenía primero la voz «Abuela» (`0baf4054bf624d388ad755ed3da939fc`). Se cambió porque se parecía demasiado a la de Ania: 0.93 de parecido y casi el mismo tono. «Señora then» es la que más se distingue de Ania (0.61–0.72) y suena más rasposa. La toma descartada está en `elenco/audio/tomas/lupita-voz-abuela-descartada.mp3`.
- Todas las tomas se transcribieron con Whisper: dijeron su texto completo.

## Cómo usarlos

```html
<script src="../../marca/personajes/rodrigo.js"></script>
<script src="../../marca/personajes/persona.js"></script>
```

```js
const lupita = Persona(capa, 'lupita');          // 'lupita' | 'beto' | 'marisol' | 'chema'
lupita.pose({ der: 'cadera', ojos: 'molesto', cejas: 'serio', habla: mouthAt(t) }).place(x, yPies, .45);
const rodrigo = Rodrigo(capa);                   // o Rodrigo(capa, { ropa: 'pijama' })
rodrigo.pose({ izq: 'saludo', habla: mouthAt(t) }).place(x, yPies, .45);
```

- **Escala:** `place(x, y, escala)` usa el punto entre los pies. La estatura de cada uno ya va incluida (Lupita 0.9, Marisol 0.96, Beto 1.02, Chema 1.06), así que con la misma escala quedan en proporción con don Rodrigo.
- **Hablar:** `habla` va de 0 a 4 (apertura de la boca) y tiene prioridad sobre `boca`.
  - Con el motor común, `habla: mouthAt(t)` mientras ese personaje tiene el turno, y 0 cuando no.
  - Los turnos salen de cómo se armó el audio (ver `elenco/animacion/index.html`, constante `TURNOS`).
- **Ojos:** `abiertos`, `medio`, `cerrados`, `feliz`, `sorpresa`, `dolor`, `molesto`, `guino`.
- **Cejas:** `normal`, `dolor`, `arriba`, `alegre`, `duda`, `serio`.
- **Bocas:** `cerrada`, `sonrisa`, `o`, `dolor`, `ondulada`, `grito`, `molesta`.
- **Brazos** (`izq`, `der`): `abajo`, `saludo`, `pulgar`, `cadera`, `telefono` (celular en la mano), `mostrar`, `jarra`, `explica`, o `[hombro°, codo°, mano, ángulo°]`. Manos: `abierta`, `puno`, `pulgar`, `telefono`.
- **Piernas** (`pIzq`, `pDer`): `de_pie`, `sentado`, `cuclillas`, `aire`, `paso`.
- **Puntos útiles:** `mano(i, x, y)` y `cabeza()`, como en don Rodrigo.
- **Datos de cada personaje** (descripción, voz y colores): `Persona.ELENCO`.

## Generar su voz

- **Modelo:** `drama-3`, con indicaciones entre corchetes en inglés: `[warm, sassy grandmother]`, `[nervous, fast, comedic]`, `[grumpy, deadpan old man]`, `[friendly, warm, smiling]`, `[excited, raspy, funny]`.
- **Si en un anuncio hablan varios:**
  - genera cada parlamento por separado;
  - únelos con `herramientas/armar_dialogo.py`, que iguala el volumen, pone las pausas y escribe `turnos.js` con el turno de cada uno;
  - ejemplo completo en `interaccion/` (Ania con doña Lupita, don Rodrigo y Marisol).
- **Revisa cada toma** con `herramientas/escuchar_voz.py <muestra de la voz> <toma>`. La muestra se obtiene con `get_voice` de Fish Audio.

## Pendientes

- **Uso comercial de las voces públicas:** confirmarlo con los términos de Fish Audio y, si hace falta, con sus autores.
  - **Rick** imita al personaje de una serie animada y, probablemente, la voz de su actor de doblaje. Para publicidad pública conviene confirmar los derechos o usar una voz original.
- **Voz de Rick:** confirmar cuál es la de los «me gusta» del cliente.
- **Nombres:** como con don Rodrigo, si alguno es de una persona real hace falta su autorización por escrito.
