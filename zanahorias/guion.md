# Las zanahorias y la vista: una mentira de guerra. Lo explica la Doctora Ania

Video de mito o verdad del 8 de diciembre de 2026, en dos versiones y **sin texto legal en pantalla** (pedido del cliente). Las dos terminan con el **calendario de la campaña visual** durante 30 s.

| Versión | Formato | Duración | Para qué |
|---|---|---|---|
| `redes/` | 9:16 | 88.4 s (58 s de video + 30 s de calendario) | redes sociales |
| `sala/` | 16:9 | 155.1 s (124.7 s de video + 30 s de calendario) | pantallas de las salas de espera, más detallada |

Videos vigentes: `pruebas/zanahorias-redes-9x16-v5.mp4` y `pruebas/zanahorias-sala-16x9-v4.mp4` (18 dic: farmacia nueva y piso corregido; mismo audio).

**Corta v4 y larga v3 (8 de diciembre de 2026):**
- **Ania con lentes** en las dos versiones, solo en este video, por el contexto de la campaña visual.
  - Sigue el modelo de `marca/annia/referencias/lentes/`: armazón rectangular grueso en el rojo de la marca y micas transparentes.
  - Se activa con la opción nueva `Ania(svg, { lentes: true })` de `marca/annia/ania.js`; los demás videos no cambian.
- **Calendario sin las fechas anteriores al martes 8 de diciembre de 2026** (pedido del cliente).
  - Quedan 23 sucursales, de Plutarco (8 de diciembre) a Oaxaca (6 de marzo de 2027), en 3 páginas de 10 s (8, 8 y 7).
  - `comun/calendario.js` conserva el calendario completo; el filtro está en `anuncio.js`.

**Corta v3 (8 de diciembre de 2026), gancho nuevo:**
- **Pedido del cliente:** cambiar el gancho de la versión para redes por «algo que llame más la atención».
- **Primer cuadro:** un expediente «EXPEDIENTE 1940» con la foto de la zanahoria piloto («SUJETO: Z.») y el sello rojo «ULTRASECRETO», que cae con sacudida y golpe desde el cuadro 0, con la sirena.
- **Voz:**
  - Ania: «¡Tu abuelita cayó en un engaño de guerra!», y en «engaño» cae el sello «¡ENGAÑO!»;
  - doña Lupita: «¡Cómete tus zanahorias, Rodrigo, para que veas bien!»;
  - de vuelta al expediente, Ania: «Esa idea se hizo famosa hace más de 80 años… para esconder un secreto militar», con el letrero «Hace más de 80 años» y el sello «SECRETO MILITAR».
  - De ahí en adelante, igual que la v2.
- **Por qué «se hizo famosa» y no «se inventó»:** la propaganda de guerra popularizó la idea; no está documentado que la inventara.
- **Audio:**
  - solo se grabaron las dos frases nuevas de Ania (`comun/tomas/ania-redes-gancho-v3.mp3`, 198 créditos);
  - el resto sale de la toma original, cortada después de «…te la repitió»;
  - se arma en `redes/dialogo.json` → `locucion-dialogo-v3.wav`, `tiempos-dialogo-v3.json` y `mezcla-v3.wav`.
- **La versión larga** no cambió.

**v2 (8 de diciembre de 2026):**
- **El problema:** el cliente notó que el señor Rodrigo se veía sentado en el respaldo del sillón.
- **La causa:** se colocaba con la cadera muy arriba, y el frente del sillón se dibujaba encima de él.
- **La corrección:**
  - el sillón ahora se dibuja en capas: respaldo, cojín, el señor Rodrigo y los descansabrazos (`TrDib.sillonCojin` y `TrDib.sillonBrazos`);
  - la cadera queda sobre el cojín;
  - el sillón se agrandó para que tenga la proporción del personaje.
- **Subtítulos:** en vertical, durante la sala, van arriba para no tapar las caras.

## Pedido del cliente

Tema 8 de la lista de mito o verdad:

> «Las zanahorias y la vista: una mentira de guerra. Gancho: "Esta mentira la inventó un ejército hace 80 años… y tu abuelita te la repitió". Liga: "si no ves bien, revísate". En la liga puedes decir que en Farmacias 24 Horas contamos con campaña visual, revisar fecha y sucursal que hay (dejar el calendario que te adjunté al final del video por unos 30 segundos).»

Adjuntó `Campaña_visual_26-27.pdf`: 29 sucursales, cada una con su fecha y dirección, de 10:00 am a 3:30 pm, del 14 de noviembre de 2026 al 6 de marzo de 2027. Los datos están en `comun/calendario.js`, tal como vienen en el PDF.

## Ajuste al gancho

El gancho dice «Esta mentira **la inventó un gobierno en plena guerra, hace más de 80 años**… y tu abuelita te la repitió».
- **Por qué no «un ejército»:** la historia la difundieron el gobierno británico y su Ministerio del Aire (la fuente no siempre nombra el mismo ministerio), no un ejército.
- **Por qué «más de 80»:** fue en 1940, hace 86 años.

## Datos y su respaldo

- **Los cazas nocturnos y el radar:**
  - en 1940, durante los bombardeos nocturnos sobre Londres, la Real Fuerza Aérea británica empezó a usar un radar nuevo y secreto, tan pequeño que iba dentro del avión;
  - John Cunningham fue el primer piloto en derribar un avión enemigo con ese radar (19 de noviembre de 1940), y terminó la guerra con 20 victorias, 19 de noche;
  - la prensa lo apodó «Cat's Eyes», «Ojos de gato».
  - Fuentes: *Smithsonian Magazine* y *Air & Space*.
- **La historia de las zanahorias:**
  - para explicar tanto éxito sin revelar el radar, a los periódicos se les dijo que esos pilotos veían de noche por comer muchas zanahorias;
  - el propio Cunningham contó que el Ministerio del Aire sentía que tenía que explicar su buena vista nocturna.
  - Algunos historiadores dudan de que eso engañara a los alemanes. Por eso el guion dice «**según se cuenta**».
- **Faltaba comida y sobraba zanahoria:**
  - con el racionamiento (desde 1940), el Ministerio de Alimentación promovió la zanahoria con recetas y carteles;
  - inventó al personaje «Doctor Carrot», con un maletín que decía «Vit A»;
  - también decía que la zanahoria ayudaba a ver mejor durante los apagones.
  - Fuentes: Museo de Gales, *Country Life* y *Smithsonian*.
  - Nuestro Doctor Zanahoria es un dibujo propio y no copia el original.
- **Lo que sí es cierto:** la zanahoria tiene betacaroteno, que el cuerpo convierte en vitamina A. La vitamina A es necesaria para las células de la retina que ven con poca luz, y si falta, una de las primeras señales es la ceguera nocturna (Manual MSD).
- **Lo que no:** comer más zanahorias no mejora la vista de quien ya está bien alimentado; no da «supervista» (*The Ophthalmologist*, 2026).
- **La piel anaranjada** (versión larga): comer demasiadas zanahorias puede poner la piel amarilla o anaranjada (carotenemia). Es temporal y no es peligrosa (Cleveland Clinic, Británica).
  - No se dijo: si los ojos se ponen amarillos, o si pasa en bebés, hay que ir al médico, porque puede ser otra cosa.
- **Cuándo revisarse la vista** (versión larga): ver borroso, alejar el celular para leer, dolor de ojos o de cabeza al leer, ver mal de noche. Son señales generales, no un diagnóstico.

## Versión corta (redes, 9:16)

| Escena | Quién | Texto |
|---|---|---|
| gancho | Ania | Esta mentira la inventó un gobierno en plena guerra, hace más de 80 años… |
| sala | Doña Lupita | ¡Cómete tus zanahorias, Rodrigo, para que veas bien! |
| sala | Ania | …y tu abuelita te la repitió. |
| guerra | Ania | En la Segunda Guerra Mundial, los pilotos ingleses derribaban aviones enemigos en plena noche. ¿Su secreto? Un radar nuevo. |
| mentira | Ania | Pero, según se cuenta, para que nadie sospechara, dijeron que veían en la oscuridad… ¡por comer zanahorias! |
| verdad | Ania | ¿Y es cierto? La zanahoria tiene vitamina A, y sí la necesitas para ver con poca luz. Pero comer de más no te da supervista. |
| sala | Señor Rodrigo | ¡Ya me comí 10 zanahorias… y sigo sin ver las letras! |
| arregla | Ania | Eso no se arregla con zanahorias, señor Rodrigo. |
| campaña | Ania | Si no ves bien, revísate: en Farmacias 24 Horas tenemos campaña visual. Revisa la fecha y la sucursal que te queda. |
| cierre | Ania | ¡Estamos contigo! |
| calendario | — | 30 s, en 4 páginas de 7.5 s (8, 7, 7 y 7 sucursales), con el horario arriba y una barra que marca cuánto falta para cambiar de página. |

**Imágenes:**
- **Gancho, desde el primer cuadro:**
  - cielo de guerra de noche con reflectores y un avión;
  - una zanahoria con goggles de piloto;
  - el sello «¿MENTIRA?»;
  - «Hace más de 80 años».
- **Sala:**
  - doña Lupita le ofrece un plato de zanahorias al señor Rodrigo, que lee el periódico;
  - después, él ya se comió «×10» y estira el brazo con el periódico, entrecerrando los ojos.
- **Guerra:** bombarderos, un caza que derriba a uno («¡BUM!») y la pantalla de radar con el sello «SECRETO».
- **Mentira:** el periódico «¡Ven de noche por comer zanahorias!».
- **Verdad:**
  - la zanahoria lleva a la vitamina A y luego al ojo;
  - la pantalla se oscurece, la pupila se abre y se prenden los bastones de la retina;
  - «¿SUPERVISTA?» con un tache.
- **Arregla y campaña:** la zanahoria con tache, la cartilla para la vista, la sucursal, «Campaña visual» y «Revisa fecha y sucursal».

## Versión larga (sala, 16:9)

Agrega, sobre la corta:
- **Guerra:** 1940, los bombardeos de noche sobre Londres.
- **El piloto:** John Cunningham y sus «Ojos de gato», con un guiño de Ania: «¡como yo!».
- **El secreto:** el radar que cabía en el avión, «secreto militar».
- **Los periódicos:** la mentira se publicó en ellos.
- **El racionamiento:** faltaba comida y sobraba zanahoria, y el gobierno hizo recetas, carteles y al Doctor Zanahoria.
- **La ciencia:** el betacaroteno, la vitamina A y la ceguera nocturna.
- **La piel anaranjada:** comer demasiadas zanahorias la pone así; no es peligroso, pero no mejora la vista.
- **Señales:** cuatro señales para revisarse la vista.
- **Horario:** el de la campaña visual (10 a.m. a 3:30 p.m.).

El texto completo está en `sala/guion.json`.

## El calendario al final

- **Datos:** salen de `comun/calendario.js`, que copia el PDF del cliente sin cambios. Se puede reutilizar en otros videos.
- **En vertical:**
  - encabezado con el logo, «Campaña visual», «Calendario 2026-2027» y el horario;
  - tarjetas con sucursal, fecha y dirección;
  - Ania se esconde para que se lea bien.
- **En horizontal:** una tabla de tres columnas a la derecha, y Ania la señala.
- **Pendientes del calendario:**
  - **Fechas pasadas:** desde la corta v4 y la larga v3 ya no se muestran las fechas anteriores al 8 de diciembre de 2026, por pedido del cliente.
  - **Posibles erratas del PDF**, que no se corrigieron: «Cincunvalación» (¿Circunvalación?), «Missohri» (¿Missouri?), «Agustin de Iturbide» y «San Agustin» sin acento, y «Santa Teresa L31» (¿Lt 31?).
  - **Qué incluye la campaña visual** y si tiene costo. El video solo dice «campaña visual».

## Voces

- **Voces y modelo:** todas con `drama-3`.
  - **Ania:** DULA PRO, una toma por versión, cortada en tres partes para meter a doña Lupita y al señor Rodrigo. Se aceleró 12 % en la corta y 8 % en la larga.
  - **Doña Lupita:** «Señora then».
  - **El señor Rodrigo:** «Rick».
- **Revisión:** Whisper transcribió todas las tomas y dicen su texto completo.
- **Créditos de Fish Audio:** 2,867.

## Sonido

`comun/sonido.py redes|sala`:
- **Base:** la música de marimba y los efectos de `genericos/comun/sonido.py`.
- **Sintetizados aquí:**
  - la sirena antiaérea del gancho y de la guerra;
  - el motor de los aviones;
  - la explosión;
  - el crujido de las zanahorias.
- **Calendario:** solo música, con un «whoosh» suave en cada cambio de página.

## Archivos

- **`redes/` y `sala/`:** cada una con:
  - `guion.json` y `dialogo.json`;
  - `audio/`: las tres partes de Ania, la locución, los tiempos, los efectos y la mezcla;
  - `animacion/`: `index.html`, `datos.js` y `turnos.js`.
- **`comun/`:**
  - `tomas/`: las voces originales;
  - `dibujos.js`: zanahorias, aviones, reflectores, ciudad, radar, sellos, piloto, ojos de gato, periódico, Doctor Zanahoria, recetario, cartel, ojo, bastones, cartilla e íconos;
  - `calendario.js`;
  - `anuncio.js`;
  - `sonido.py`.

## Cómo regenerar

```bash
python3 herramientas/armar_dialogo.py zanahorias/redes/dialogo.json
PYTHON=<python con faster-whisper, torch y transformers> herramientas/preparar_locucion.sh zanahorias/redes zanahorias/redes/audio/locucion-dialogo-v3.wav
python3 zanahorias/comun/sonido.py redes
FORMATOS=9x16 herramientas/generar_videos.sh zanahorias/redes zanahorias/pruebas zanahorias-redes 88.4 v3 zanahorias/redes/audio/mezcla-v3.wav
```

- **Versión larga:** lo mismo con `sala`, `FORMATOS=16x9` y 155.1 s.
- **Partes de Ania:** salieron de `comun/tomas/ania-*.mp3`, cortadas en los silencios después de «años…» y de «supervista»/«vista». Luego se ajustaron con `herramientas/ajustar_voz.py`: en la corta con `--pausa 0.3 --tempo 1.12`; en la larga con `--pausa 0.35 --tempo 1.08`.
- **Duración del calendario:** está en `anuncio.js` (`CAL0 = DUR - 30.4`) y en `sonido.py`. Si se cambia la duración, hay que ajustar los dos.
