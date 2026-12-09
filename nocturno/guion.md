# Servicio nocturno: los borreguitos del señor Rodrigo

Anuncio del **servicio médico nocturno** y la **farmacia 24 horas**, con la Doctora Ania como narradora y don Rodrigo como apoyo cómico.

## Datos que dio el cliente (3 de diciembre de 2026)

- Consulta normal: **$50**.
- De **11:50 p.m. a 8:30 a.m.**: **$100** (servicio nocturno).
- El medicamento **no cambia de precio** en el horario nocturno.
- «Servicios médicos sujetos a cambio de precio dependiendo el horario».
- Gancho con comedia (lo más importante) y voz DULA PRO con tono feliz y emocionado, que no suene robótica.
- **Dos versiones de distinta duración:**
  - vertical (9:16), corta, para redes sociales;
  - horizontal (16:9), más larga, explicativa y entretenida, para las pantallas de las salas de espera de los consultorios.

El horario de $50 que se muestra (8:30 a.m. a 11:50 p.m.) es el resto del día, deducido de los datos de arriba.

## Versión corta v2 (4 de diciembre de 2026): «señor Rodrigo» y sin recuadro legal

- **Pedido:** solo la versión vertical, con las correcciones: dice «y el señor Rodrigo sigue sin poder dormir» (antes «don Rodrigo») y ya no lleva el recuadro legal de abajo.
- **Voz:** toma nueva de DULA PRO (`drama-3`), con las mismas indicaciones que la v1 (`redes/audio/toma-dulapro-v2.mp3`, 36.3 s).
  - Se ajustó con `herramientas/ajustar_voz.py --pausa 0.35 --tempo 1.07`: 31.4 s (`locucion-dulapro-v2.mp3`).
  - Whisper la transcribió completa.
- **Sonido:** `python3 nocturno/comun/sonido.py redes v2` → `mezcla-v2.wav`.
- **Video:** `pruebas/nocturno-redes-9x16-v2.mp4`, de 32.2 s, igual que la v1.
- **Datos:** precios y horarios: los mismos del cliente, pendientes de confirmar por escrito (ver «Pendientes»).
- **La versión larga** (`sala/`, 16:9) se corrigió el 9 de diciembre (ver abajo).

## Versión larga v2 (9 de diciembre de 2026): «señor Rodrigo» y sin recuadro legal

- **Pedido del cliente:** las versiones para pantallas «con los últimos ajustes».
- **Voz:** toma nueva de DULA PRO (`drama-3`, 1,559 créditos), con el mismo texto y las mismas indicaciones de la v1, pero con «el señor Rodrigo» en las cuatro menciones (`sala/audio/toma-dulapro-v2.mp3`, 109.8 s).
  - Se ajustó con `--pausa 0.35 --tempo 1.06`: 96.9 s (`locucion-dulapro-v2.mp3`).
  - Whisper la transcribió completa.
- **Letrero del borreguito:** «¡YA, SEÑOR RODRIGO, VAYA AL DOCTOR!».
- **Sin recuadro legal.** El aviso de que los precios pueden cambiar según el horario se conserva en la voz y en su tarjeta.
- **Video:** `pruebas/nocturno-sala-16x9-v2.mp4`, de 97.6 s.

## Gancho

Don Rodrigo, en pijama, con gorro de dormir y ojeras, no puede dormir por la tos y cuenta borreguitos.

- **Remate:** el borreguito 348 se frena frente a la cerca, lo mira fijo y le saca un letrero: «¡YA VAYA AL DOCTOR!».
- **Giro:** «¿A estas horas?» → el despertador marca las 2:47 a.m. y cambia a «24 H» con «¡Claro que sí!» (o «¡Nosotros!» en la versión larga).
- **Se entiende sin sonido:** el contador de borreguitos, el letrero y el despertador cuentan la historia.
- **Por qué es nuevo:** el anuncio de consulta 24 h ya usó «3 de la mañana y todo cerrado» y Bronkitose el estornudo.

## Versión corta para redes (`redes/`, 9:16, 32.2 s)

| Escena | Texto (subtítulos) | Imagen |
|---|---|---|
| gancho | ¡Borreguito 347!… y don Rodrigo sigue sin poder dormir. | Recámara de noche; los borreguitos saltan la cerca en su nube de pensamiento; el contador sube a 347; don Rodrigo tose («¡COF!»). Ania narra desde una ventanita. |
| borrego | Hasta el borreguito le dijo: ¡ya vaya al doctor! | El 348 se frena, sale de la nube y levanta su letrero; don Rodrigo se espanta («!?»). |
| hora | ¿A estas horas? ¡Claro que sí! | Acercamiento al despertador: 2:47 a.m. → «24 H». |
| servicio | En Farmacias 24 Horas hay médico y farmacia toda la noche. | Sucursal de noche con «ABIERTO 24 H»; don Rodrigo llega en pantuflas con dos borreguitos; insignias «Médico 24 h» y «Farmacia 24 h». |
| precios | La consulta cuesta 50 pesos. De 11:50 de la noche a 8:30 de la mañana, 100. | Tarjetas: Consulta $50 (8:30 a.m. a 11:50 p.m.) y Servicio nocturno $100 (11:50 p.m. a 8:30 a.m.) con sello «NOCHE». |
| medicinas | ¿Y las medicinas? ¡Cuestan lo mismo de día que de noche! | Caja de medicamento genérica y etiqueta «Mismo precio de día y de noche»; detrás gira el día y la noche. |
| cierre | Farmacias 24 Horas: ¡estamos contigo! | Logo, «¡Estamos contigo!» y «Médico y farmacia 24 horas»; don Rodrigo sale con su bolsa y sus borreguitos. |

**Texto que se envió a DULA PRO** (modelo `drama-3`; las indicaciones entre corchetes no se pronuncian):

> [natural conversational voice, warm and cheerful, relaxed pace] ¡Borreguito trescientos cuarenta y siete!… y don Rodrigo sigue sin poder dormir. [amused] Hasta el borreguito le dijo: [chuckling] ¡ya vaya al doctor! [playful] ¿A estas horas? [happy] ¡Claro que sí! [warm, friendly] En Farmacias veinticuatro Horas hay médico y farmacia toda la noche. La consulta cuesta cincuenta pesos. De once cincuenta de la noche a ocho treinta de la mañana, cien. [playful] ¿Y las medicinas? [happy] ¡Cuestan lo mismo de día que de noche! [warm, smiling] Farmacias veinticuatro Horas: ¡estamos contigo!

## Versión larga para salas de espera (`sala/`, 16:9, 101.4 s)

| Escena | Texto (subtítulos) | Imagen |
|---|---|---|
| gancho | ¡Borreguito 347!… Don Rodrigo lleva horas contando borreguitos… y nada: esa tos no lo deja dormir. | Igual que la corta, con termómetro; el borreguito 347 se queda dormido sobre la cerca y con la tos se cae. |
| borrego | Hasta que el borreguito 348 se detuvo… lo miró… y le dijo: ¡ya, don Rodrigo, vaya al doctor! | El 348 se frena, se voltea a verlo (los dos se quedan mirando) y saca el letrero. |
| hora | ¿A estas horas? ¿Quién atiende a las 2:47 de la mañana? | Acercamiento al despertador. |
| servicio | ¡Nosotros! En Farmacias 24 Horas hay médico a cualquier hora: de día, de noche… ¡y hasta de madrugada! Y la farmacia también abre las 24 horas. | El reloj cambia a «24 H»; Ania entra de un brinco frente a la sucursal; el cielo pasa por día, noche y madrugada; insignias de médico y farmacia. |
| llegada | Así que don Rodrigo se puso sus pantuflas… y llegó con todo y borreguitos. | Acercamiento a las pantuflas («¡Pantuflas!»); llega con tres borreguitos y el último trae su letrero. |
| precios | Así funcionan nuestros precios: de 8:30 de la mañana a 11:50 de la noche, la consulta cuesta 50 pesos. Y en el servicio nocturno, de 11:50 de la noche a 8:30 de la mañana, cuesta 100 pesos. | Reloj de 24 horas: la manecilla recorre el tramo amarillo ($50) y luego el azul ($100); tarjetas de los dos precios. |
| medicinas | ¿Y las medicinas? Esas no se desvelan: ¡cuestan lo mismo de día que de noche! Ni un peso más. | La caja y su etiqueta no cambian mientras gira el día y la noche; don Rodrigo la revisa con lupa y hace pulgar arriba; «¡Ni un peso más!». |
| aviso | Toma en cuenta que el precio de los servicios médicos puede cambiar según el horario. Y si es una emergencia grave, llama al 9-1-1. | Dos avisos: precios según el horario y «¿Emergencia grave? Llama al 9-1-1». |
| final | Don Rodrigo ya pasó a consulta, ya tiene su medicina… y por fin, ¡a dormir! Los borreguitos también. | Sale de la sucursal con su bolsa; en casa se acuesta, se apaga la luz y los borreguitos se duermen con él. |
| cierre | Farmacias 24 Horas: médico y farmacia las 24 horas. ¡Estamos contigo, de día y de noche! | Logo, «Médico y farmacia 24 horas» y «¡Estamos contigo, de día y de noche!»; Ania se despide. |

**Texto que se envió a DULA PRO** (`drama-3`):

> [natural conversational voice, warm and cheerful, relaxed pace] ¡Borreguito trescientos cuarenta y siete!… Don Rodrigo lleva horas contando borreguitos… [sighing] y nada: esa tos no lo deja dormir. [amused] Hasta que el borreguito trescientos cuarenta y ocho se detuvo… lo miró… [chuckling] y le dijo: ¡ya, don Rodrigo, vaya al doctor! [playful] ¿A estas horas? ¿Quién atiende a las dos cuarenta y siete de la mañana? [happy] ¡Nosotros! [warm, friendly] En Farmacias veinticuatro Horas hay médico a cualquier hora: de día, de noche… [excited] ¡y hasta de madrugada! Y la farmacia también abre las veinticuatro horas. [amused] Así que don Rodrigo se puso sus pantuflas… y llegó con todo y borreguitos. [clear and friendly, explaining] Así funcionan nuestros precios: de ocho treinta de la mañana a once cincuenta de la noche, la consulta cuesta cincuenta pesos. Y en el servicio nocturno, de once cincuenta de la noche a ocho treinta de la mañana, cuesta cien pesos. [playful] ¿Y las medicinas? Esas no se desvelan: [happy] ¡cuestan lo mismo de día que de noche! Ni un peso más. [calm, caring] Toma en cuenta que el precio de los servicios médicos puede cambiar según el horario. Y si es una emergencia grave, llama al nueve, uno, uno. [warm, amused] Don Rodrigo ya pasó a consulta, ya tiene su medicina… y por fin, ¡a dormir! [chuckling] Los borreguitos también. [warm, smiling] Farmacias veinticuatro Horas: médico y farmacia las veinticuatro horas. [happy] ¡Estamos contigo, de día y de noche!

## Voz: cómo se buscó que no sonara robótica

Claude no puede escuchar el audio, así que comparó tres tomas de la versión corta midiendo la entonación (variación del tono en semitonos), las pausas y si se dijeron bien todas las palabras (transcripción con Whisper):

| Toma | Modelo | Duración | Rango de entonación | Tono medio | Notas |
|---|---|---|---|---|---|
| `toma-s21pro.mp3` | `s2.1-pro` (el de siempre) | 32.3 s | 14.8 semitonos | 264 Hz | Correcta, pero la más plana. |
| `toma-drama3.mp3` | `drama-3` con indicaciones muy alegres | 41.2 s | 19.4 semitonos | 382 Hz | Muy expresiva, pero el tono sube tanto que podría ya no sonar a DULA. |
| `toma-drama3-natural.mp3` | `drama-3` con indicaciones naturales | 36.3 s | 19.0 semitonos | 323 Hz | **La elegida:** casi tan expresiva y con el tono más cerca de DULA (238–264 Hz en anuncios anteriores). |

- `drama-3` es el modelo «de actuación» de Fish Audio: entiende indicaciones libres entre corchetes (`[warm, friendly]`, `[chuckling]`). Cuesta lo mismo.
- Después se acortaron las pausas y se aceleró un poco con `herramientas/ajustar_voz.py`: la corta 7 % (31.6 s) y la larga 3 % (100.7 s).
- **¿Sigue siendo DULA PRO?** Con `herramientas/escuchar_voz.py` se comparó cada toma con la muestra oficial de la voz en Fish Audio, usando un modelo de verificación de hablante (WavLM; arriba de 0.86 se considera la misma persona):

| Audio | Misma voz (0 a 1) |
|---|---|
| Progela, DULA PRO con el modelo de siempre | 0.982 |
| Esta toma con el modelo de siempre (`toma-s21pro.mp3`) | 0.991 |
| `drama-3` exagerada (`toma-drama3.mp3`) | 0.956 |
| **`drama-3` natural, versión corta (la elegida)** | **0.969** |
| **`drama-3` natural, versión larga (la elegida)** | **0.975** |
| La voz anterior, «DULA» (otro clon), para comparar | 0.874 |

  Las tomas con `drama-3` siguen reconociéndose como la misma voz, mucho más cerca de DULA PRO que la voz «DULA» anterior; solo suenan un poco más agudas por la emoción. La imagen `voz-comparacion.png` muestra la curva de entonación de cada toma: la de `drama-3` sube y baja más.
- **Pendiente:** que el cliente escuche y confirme que sigue sonando a DULA PRO. Si prefiere la toma del modelo de siempre, está en `redes/audio/toma-s21pro.mp3` y se puede rehacer el video con ella.

## Sonido

`comun/sonido.py redes|sala` mezcla la voz con:
- **música:** una canción de cuna original en cajita de música (en la recámara) y la misma melodía más rápida y alegre (en la calle), que baja sola cuando habla Ania;
- **ambiente:** grillos sintetizados y el tic-tac del despertador (biblioteca gratuita de Fish Audio);
- **efectos:** «boing» en los saltos, frenón, golpe del letrero, campanita del «24 H», timbre de la puerta, «pops» y sellos.

Todo se sintetiza, salvo el tic-tac; no se generó ningún efecto de pago.

## Texto legal (en pantalla)

> Consulta médica $50 (8:30 a.m. a 11:50 p.m.) · Servicio nocturno, de 11:50 p.m. a 8:30 a.m.: $100 · Precios de servicios médicos sujetos a cambio según el horario · Los medicamentos tienen el mismo precio en horario nocturno · Médico responsable, institución y cédula profesional: pendientes · Sucursales participantes: pendiente · Aviso de publicidad COFEPRIS: pendiente

- En la corta (sin el horario de $50) aparece los últimos 8.8 s: más de la cuarta parte del anuncio.
- En la larga aparece desde los precios hasta el final: 55.7 s.

## Pendientes

- Médico responsable: nombre, institución que expidió el título y cédula profesional.
- Aviso o permiso de publicidad de COFEPRIS.
- **Sucursales:** confirmar que todas tienen servicio médico nocturno y farmacia en el mismo lugar. Si no, cambiar el texto legal a «en sucursales participantes» con la lista.
- **Precios y horario:** confirmar los vigentes, y si el horario de $50 es todo el resto del día (8:30 a.m. a 11:50 p.m.).
- **INAPAM:** si el descuento aplica también en horario nocturno (no se menciona en este anuncio).
- **9-1-1:** la mención de emergencias en la versión larga la agregó Claude, por responsabilidad, porque el consultorio no es un servicio de urgencias. Se puede quitar si el cliente lo prefiere.
- **Voz:** escuchar las dos versiones y confirmar la voz (sección «Voz»).

## Archivos

- `redes/` y `sala/`: cada una con `guion.json`, `audio/` (tomas, locución ajustada, tiempos, efectos y mezcla) y `animacion/` (`index.html` y `datos.js`).
- `comun/noche.js`: dibujos compartidos (borreguitos, nube, cerca, recámara, reloj, luna, sol, tarjetas, caja, etiqueta y fachada de la sucursal).
- `comun/sonido.py` y `comun/efectos/reloj-tictac.mp3`.
- `pruebas/nocturno-redes-9x16-v2.mp4` (vigente), `pruebas/nocturno-redes-9x16-v1.mp4` y `pruebas/nocturno-sala-16x9-v1.mp4`.
- Don Rodrigo en pijama: `Rodrigo(svg, { ropa: 'pijama' })` con `gorro`, `ojeras` y `termometro` (en `marca/personajes/rodrigo.js`).

## Cómo regenerar

Versión larga vigente (v2):

```bash
python3 herramientas/ajustar_voz.py nocturno/sala/audio/toma-dulapro-v2.mp3 nocturno/sala/audio/locucion-dulapro-v2.mp3 --pausa 0.35 --tempo 1.06
PYTHON=.venv/bin/python herramientas/preparar_locucion.sh nocturno/sala nocturno/sala/audio/locucion-dulapro-v2.mp3
python3 nocturno/comun/sonido.py sala v2
FORMATOS=16x9 herramientas/generar_videos.sh nocturno/sala nocturno/pruebas nocturno-sala 97.6 v2 nocturno/sala/audio/mezcla-v2.wav
```

Versión corta vigente (v2):

```bash
python3 herramientas/ajustar_voz.py nocturno/redes/audio/toma-dulapro-v2.mp3 nocturno/redes/audio/locucion-dulapro-v2.mp3 --pausa 0.35 --tempo 1.07
PYTHON=.venv/bin/python herramientas/preparar_locucion.sh nocturno/redes nocturno/redes/audio/locucion-dulapro-v2.mp3
python3 nocturno/comun/sonido.py redes v2
FORMATOS=9x16 herramientas/generar_videos.sh nocturno/redes nocturno/pruebas nocturno-redes 32.2 v2 nocturno/redes/audio/mezcla-v2.wav
```

Para la versión larga, lo mismo con `sala`, `FORMATOS=16x9` y 101.4 s.
