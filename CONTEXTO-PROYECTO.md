# Contexto del proyecto: anuncios animados de Farmacias 24 Horas con la Doctora Ania

Este archivo reúne todo lo que se decidió, se investigó y se produjo en la conversación de trabajo con Claude (del 30 de noviembre al 2 de diciembre de 2026). Sirve para que cualquier persona del equipo, o una nueva sesión de Claude, pueda seguir haciendo videos con los mismos recursos, reglas y herramientas.

- **Repositorio:** `MyDreamless12/VIDEOS` en GitHub, rama `claude/laughing-thompson-bkp0ww`. Todo lo de este archivo está en esa rama; todavía no está unido a `main`.
- **Idioma de trabajo:** español de México.
- **Si trabajan con Claude Code:** el archivo `CLAUDE.md` de la raíz le indica que lea este documento al empezar.

---

## Índice

1. [Resumen en un minuto](#1-resumen-en-un-minuto)
2. [La marca y los personajes](#2-la-marca-y-los-personajes)
3. [Reglas y decisiones que no se deben cambiar](#3-reglas-y-decisiones-que-no-se-deben-cambiar)
4. [Mapa del repositorio](#4-mapa-del-repositorio)
5. [Anuncios producidos](#5-anuncios-producidos)
6. [Cómo hacer un video nuevo, paso a paso](#6-cómo-hacer-un-video-nuevo-paso-a-paso)
7. [Referencia técnica](#7-referencia-técnica)
8. [Estilo visual y de animación](#8-estilo-visual-y-de-animación)
9. [Normatividad mexicana que aplica](#9-normatividad-mexicana-que-aplica)
10. [Pendientes y mejoras abiertas](#10-pendientes-y-mejoras-abiertas)
11. [Historial de la conversación](#11-historial-de-la-conversación)
12. [Cuentas, costos y enlaces](#12-cuentas-costos-y-enlaces)
13. [CM Nutrition: otra marca del cliente](#13-cm-nutrition-otra-marca-del-cliente)

---

## 1. Resumen en un minuto

- Hacemos **anuncios animados cortos** para **Farmacias 24 Horas** (farmacia con servicio médico). La protagonista y narradora es la mascota, la **Doctora Ania**, una gata gris con bata.
- **Cada anuncio se entrega en dos versiones:** horizontal **16:9** (1920×1080, pantallas de las salas de espera de las sucursales) y vertical **9:16** (1080×1920, redes sociales).
  - Desde el anuncio del servicio nocturno (3 dic), el cliente pide que la vertical sea **más corta** (para redes) y la horizontal puede ser **más larga**, más explicativa y entretenida (salas de espera). Cada una lleva su propio guion y su propia voz.
- **La voz** es la voz clonada **DULA PRO** en Fish Audio (desde el 3 de diciembre de 2026). Los anuncios anteriores usan la primera versión, «DULA».
- **Lo más importante es el gancho** (los primeros 2 a 6 segundos). Los anuncios deben ser entretenidos y durar menos de 3 minutos; hasta ahora duran entre 34 y 80 s.
- **La animación se hace con código:** cada anuncio es una página HTML/SVG que se captura cuadro por cuadro con Chromium (Playwright) y se convierte en MP4 con ffmpeg. No se usa After Effects.
- **Hay nueve videos de prueba:** Bronkitose, consulta médica 24 h, consulta INAPAM a mitad de precio, la chilena de don Rodrigo (servicio a domicilio), las cápsulas de gel Progela, el servicio nocturno (los borreguitos de don Rodrigo), «¿genérico o de patente?» el video para redes «¿tronarte los dedos da artritis?» y la presentación de Ania para la cuenta nueva de redes. Hay además dos demostraciones de Ania. Todos tienen datos legales pendientes antes de publicarse (sección 10).
- **Ania ya es un personaje articulado en 2D** (`marca/annia/ania.js`) que camina, gesticula, habla, mueve las orejas y brinca con movimientos naturales. Es la versión que se usa de aquí en adelante.
- **Otra marca del cliente: CM Nutrition** (creatina). Va separada de Ania: no usa a Ania ni ningún personaje, ni la voz DULA PRO (solo es de Ania); usa «Esqueleto voz». Sus reglas y el flujo para publicar con Metricool están en `cm-nutrition/CLAUDE.md`. Ver la sección 13.

---

## 2. La marca y los personajes

### Farmacias 24 Horas

- Cadena mexicana de farmacias con medicamento y servicio médico (consulta). Lema del logo: «Farmacias 24 horas Contigo». Cierre hablado que usamos: «Farmacias 24 Horas: ¡estamos contigo!».
- **Logo elegido para los videos:** `marca/logos/logo-1-color-recortado.png` (a color, sobre fondo blanco). Los demás logos están en `marca/logos/` (blanco con azules, rojo con blanco, gris). En `bronkitose/comparativa-logos.jpg` se ven comparados.
- **Paleta usada:** azul marino `#245AA8`, azul oscuro `#17295A`, rojo `#FD4E57`, azul claro `#4680CF`, amarillo de acento `#FFD43B`/`#FFD93D`, fondo claro `#F3F6FB`/`#EAF2FB`.

### Doctora Ania

- Gata gris de ojos verdes, con bata blanca y gafete «Dra. Ania» (pin rojo con cruz blanca), filipina azul, pantalón azul y tenis rojos. Tiene cola larga y orejas con interior durazno.
- **Nombre:** el cliente la escribió «Annia» al principio. En los videos usamos «Ania», como dice su gafete en los dibujos. **Falta confirmar la ortografía oficial.**
- **Dibujos originales del diseñador:** `marca/annia/poses-annia-Abril.ai` (Illustrator) y sus 6 poses sin fondo en `marca/annia/poses-sin-fondo/` (PNG y SVG):
  1. en el mostrador saludando
  2. con teléfono, guiñando
  3. de pie saludando
  4. en motoneta de reparto
  5. en escritorio escribiendo
  6. de pie pensativa
- **Proporciones del original** (medidas en la pose 6): cabeza grande, hombros angostos, cintura marcada, cadera y muslos anchos que se afinan hasta tobillos finos, tenis redondeados.
- **Versión articulada (la vigente):** `marca/annia/ania.js`.
  - Usa la cabeza original del diseñador (4 estados de ojos × 5 aperturas de boca) sobre un cuerpo vectorial animable redibujado con sus colores y proporciones.
  - Guía de uso: `marca/annia/ania.md`. Ficha de posturas: `marca/annia/ania-ficha.png`.
- **Motoneta de reparto articulada:** `marca/annia/moto.js`, dibujada en el estilo de la pose 4, con las mismas medidas que Ania (ella se sienta en el asiento).
- **Poses fijas antiguas** (`marca/annia/sprites/`): poses 1, 3 y 6 con parpadeo, guiño y 5 bocas. Las usan los anuncios de Bronkitose, consulta 24 h e INAPAM, hechos antes de la versión articulada.

### Señor Rodrigo (antes «don Rodrigo Durán»)

- **Nombre:** desde el 3 de diciembre de 2026 se llama solo **«señor Rodrigo»**, sin «don» ni apellido (pedido del cliente). Conserva su voz y su diseño. Los anuncios anteriores lo nombran «don Rodrigo» o «don Rodrigo Durán».
- Personaje creado para estos anuncios: señor de unos 60 años, canoso, con bigote, playera amarilla con detalles azul marino (los colores del Club América **sin escudo ni patrocinadores**), pantalón caqui y zapatos cafés.
- **Habla desde el 3 de diciembre de 2026** con la voz «Rick» de Fish Audio (pedido del cliente: «al tío Rigo ponle la de Rick»). En los anuncios anteriores no hablaba. Tiene bocas para hablar (`habla: 0..4`) y pijama con gorro de dormir.
- **Archivo:** `marca/personajes/rodrigo.js`. Ficha: `marca/personajes/rodrigo-ficha.png`. Puede celebrar, alzar la credencial INAPAM, hacer pulgar arriba, saludar, dar una chilena, caer, sentarse y poner cara de dolor o de mareo. También puede llevar bolsa de hielo, curita en el bigote y gota de sudor.
- Si «Rodrigo Durán» es una persona real, hace falta su permiso por escrito para usar su nombre (aplica al anuncio INAPAM, que lo dice).

### El elenco de apoyo (renovado el 3 dic)

Personajes para los próximos anuncios, cada uno con su voz de Fish Audio (modelo `drama-3`). Guía completa en `marca/personajes/ELENCO.md`, ficha en `marca/personajes/elenco-ficha.png` y muestras de voz en `marca/personajes/voces/`. El cliente pidió solo el diseño, sin videos de prueba.

- **Señor Rodrigo:** voz «Rick».
- **Doña Lupita:** su esposa, abuelita mandona y cariñosa; voz «Señora then».
- **Beto (27):** joven deportista, diseñado con las fotos de referencia del cliente (pelo hacia atrás, bigote y piocha, tatuajes, henley blanca, pants y tenis negros); voz «Chico entrenador».
- **Camila (unos 30):** mamá joven con su bebé en brazos; voz «Mujer», siempre con indicación de tono grave y cálido para distinguirla de Ania.
- **Abraham (6):** niño curioso que quiere ser doctor; voz «Niño» (Sandy Navarrete Aravena).
- **Daniela (6):** niña platicadora con coletas; voz «niña».
- **Descartados** por el cliente: el Beto anterior (hipocondriaco), Marisol y don Chema. Siguen en `Persona.DESCARTADOS` solo para las pruebas `elenco/` e `interaccion/`.
- **Niños:** salen en anuncios de servicios, siempre con un adulto, y nunca piden ni toman medicamentos (ver `ELENCO.md`).

Todos se dibujan con `marca/personajes/persona.js` (salvo el señor Rodrigo, `rodrigo.js`), en el mismo estilo y con la misma estructura. La Doctora Ania sigue siendo la protagonista y la narradora.

---

## 3. Reglas y decisiones que no se deben cambiar

Estas son instrucciones explícitas del cliente durante la conversación:

1. **Ania es la protagonista y narradora** de todos los videos y da las explicaciones.
2. **Las transiciones y la animación explicativa** se toman de los videos de referencia (pops elásticos, subtítulos palabra por palabra, transformaciones de forma, iris, zooms y movimientos de cámara verticales).
3. **El gancho del inicio es lo más importante.** Los anuncios deben ser muy entretenidos y durar menos de 3 minutos.
4. **Siempre dos versiones:** 16:9 para las sucursales y 9:16 para redes.
5. **Voz: DULA PRO** (Fish Audio) en todos los videos desde el 3 de diciembre de 2026. Antes se usaba «DULA»; esa voz ya no se usa para videos nuevos.
6. **Respetar todas las normas** de publicidad y salud. En anuncios con datos de salud, poner las fuentes al final para que la gente sepa de dónde viene la información.
7. **Ania solo en 2D y de frente** (decisión del 1 de diciembre de 2026). Se probaron y **descartaron** un modelo 3D y las vistas de perfil y de espaldas. No volver a proponerlos salvo que el cliente los pida.
8. **Movimientos naturales, no de títere:** brazos y piernas que se doblan en curva, inercia, respiración y peso.
9. **El cuerpo de Ania sigue las proporciones de los dibujos originales:** piernas anchas arriba y cintura marcada, con acabado de serie animada.
10. **Los anuncios cómicos son bienvenidos.** Por ejemplo, el de la chilena: el cliente da la idea general y pide que se mejore y complete.
11. **Instalar herramientas y subir videos:**
    - Al inicio el cliente pidió autorización previa para instalar herramientas y no subir sus videos a servicios externos o de pago.
    - Después autorizó instalar lo necesario («lo puedes instalar»).
    - Los 4 videos de referencia **no** están en el repositorio por esa razón.
12. **No empezar la producción hasta tener la voz lista** (indicación del primer anuncio).
13. **Bocas de Ania:** se usan las de sus videos originales, con colmillos y la lengua que se mueve (2 de diciembre de 2026). Detalle: `marca/annia/sprites/bocas/LEEME.md`.
    - El 3 de diciembre se probó una boca vectorial articulada (más sonidos, posiciones intermedias, sonrisa, barbilla y bigotes que se mueven). **El cliente la descartó:** se queda con las 11 bocas originales sincronizadas con la voz. No volver a proponerla salvo que la pida. El código quedó en el historial de git (commit `444aa18`).
14. **Ania con lentes:** cuando se pida, seguir el modelo de `marca/annia/referencias/lentes/`: lentes rectangulares grandes, en el rojo de la marca. En la Ania articulada: `Ania(svg, { lentes: true })`. Solo en los videos donde lo pida el cliente; por ahora, el de las zanahorias (campaña visual).
15. **Animación de fondo:** para las escenas explicativas detrás de Ania, tomar como referencia los videos de animación que envió el cliente (sección 8). Ania sigue siendo la protagonista que explica todo.
16. **Duración por versión** (3 de diciembre de 2026): la vertical 9:16 es la corta, para redes sociales; la horizontal 16:9, para las salas de espera, puede durar lo que haga falta para ser más explicativa y entretenida.
17. **Tono de la voz:** feliz, con emoción y que no suene automatizada. Con DULA PRO se usa el modelo `drama-3` de Fish Audio, con indicaciones naturales (sección 6.3).
18. **Elenco de los videos de mitos de salud** (13 de diciembre de 2026): solo Ania, que explica; como apoyo pueden salir el señor Rodrigo y doña Lupita, su esposa. No se usan los demás personajes del elenco (Abraham, Daniela, Camila, Beto) en estos videos.
19. **Sin «viejo» ni «vieja»** (14 de diciembre de 2026): el señor Rodrigo y doña Lupita ya no se dicen «viejo» ni «vieja»; se llaman por su nombre («¡Lupita!», «¡Ay, Rodrigo!»). Aplica de aquí en adelante. Los videos anteriores que sí lo dicen (tronar dedos larga, presión, antibióticos) no se han cambiado.

---

## 4. Mapa del repositorio

```
CONTEXTO-PROYECTO.md          ← este archivo
CLAUDE.md                     ← indicación para Claude Code: leer este archivo
herramientas/                 ← herramientas comunes para todos los anuncios
  motor.js                    ← motor de animación (subtítulos, logo, texto legal, voz → boca, utilidades)
  render_video.js             ← captura la página cuadro por cuadro → MP4 (o fotos fijas para revisar)
  generar_videos.sh           ← renderiza 16:9 y 9:16 y les pone el audio
  transcribir.py              ← transcribe la locución con tiempos por palabra (faster-whisper)
  alinear_locucion.py         ← alinea el guion con la transcripción y calcula la apertura de boca
  preparar_locucion.sh        ← todo lo anterior en un paso: audio → tiempos → datos.js
  ajustar_voz.py              ← acorta las pausas largas de la voz y la acelera un poco sin cambiar el tono
  armar_dialogo.py            ← une parlamentos de varias voces (volumen parejo, pausas) y anota los turnos para mover la boca de quien habla
  escuchar_voz.py             ← «oído por medición»: compara tomas con la voz de referencia (misma voz, entonación, pausas) y las dibuja
marca/
  logos/                      ← logotipos de Farmacias 24 Horas
  annia/
    poses-annia-Abril.ai      ← archivo original del diseñador
    poses-sin-fondo/          ← las 6 poses originales en PNG y SVG
    sprites/                  ← poses 1, 3 y 6 con ojos y bocas (y la cabeza que usa ania.js)
    sprites/bocas/            ← 11 bocas sacadas de los videos originales de Ania (colmillos y lengua) y su ritmo
    referencias/lentes/       ← modelo de Ania con lentes rojos
    ania.js · ania.md         ← Ania articulada y su guía de uso
    ania-ficha.html/.png      ← ficha de posturas
    hoja-de-modelo.html/.png  ← hoja de modelo: poses originales, versión articulada, expresiones, paleta y reglas
    hoja-manos.html/.png      ← manos articuladas: formas, mano derecha, bolsa y posiciones intermedias
    ejemplo.html              ← ejemplo autónomo que se abre en el navegador
    KIT-LEEME.md              ← instrucciones del kit de la mascota (ZIP para usar en un chat de Claude)
    moto.js                   ← motoneta de reparto articulada
  personajes/
    rodrigo.js                ← el señor Rodrigo (también en pijama, con gorro de dormir)
    rodrigo-ficha.html/.png
    persona.js                ← doña Lupita, Beto, Camila con su bebé, Abraham y Daniela (el elenco de apoyo)
    ELENCO.md · elenco-ficha.html/.png ← guía y ficha del elenco con la voz de cada uno
  redes/
    perfil.html · perfil-ania-1080.png ← foto de perfil de la cuenta de redes (Ania saludando y el logo; cabe en el recorte circular)
    voces/                    ← una muestra de voz por personaje (descartadas/: las que se cambiaron)
referencias/analisis/         ← análisis de los videos de referencia (00–04: primera tanda; 05: segunda tanda de animación)
guia-visual/index.html        ← guía visual de las técnicas de las referencias (abrir en el navegador)
bronkitose/                   ← anuncio 1: jarabe Bronkitose
consulta-24h/                 ← anuncio 2: consulta médica 24 horas
inapam/                       ← anuncio 3: consulta a $25 con credencial INAPAM
domicilio/                    ← anuncio 4: la chilena de don Rodrigo (servicio a domicilio)
progela/                      ← anuncio 5: cómo funcionan las cápsulas de gel (Progela), explicativo para redes
elenco/                       ← presentación del elenco anterior (con Beto hipocondriaco, Marisol y don Chema; ya descartados)
interaccion/                  ← prueba de interacción con el elenco anterior: Ania con doña Lupita, don Rodrigo y Marisol (diálogo de cuatro voces)
nocturno/                     ← anuncio 6: servicio nocturno; redes/ (9:16 corta) y sala/ (16:9 larga) con dibujos y sonido comunes en comun/
genericos/                    ← anuncio 7: ¿genérico o de patente?; redes/ (9:16 corta) y sala/ (16:9 larga); comun/ con dibujos, escenas y sonido
campana-tiktok/plan.md        ← plan de la campaña de TikTok «La doctora gata de Ecatepec» (pilares, calendario, ganchos, métricas, pendientes)
presentacion/                 ← video 9: presentación de Ania para la cuenta nueva de redes (solo 9:16, 25 s)
curita/                       ← video 17: la curita se inventó por amor (historia + primeros auxilios de cortes y quemaduras; curaciones con el médico); redes/, sala/ y comun/
ulcera/                       ← video 16: el doctor que se tomó un vaso de bacterias (¿el chile da úlcera?); redes/, sala/ y comun/
sello/                        ← video 15: ese sellito existe por 7 muertes (Chicago, 1982); redes/, sala/ y comun/
herramientas/kit_mitos.js · herramientas/sonido_mitos.py ← kit común de escenas (sala con sillón, letreros, armado) y de sonido para los videos de mitos e historias (desde el 15)
banqueta/                     ← video 14: «tu salud no es tianguis» (humor ácido contra las tomas de banqueta, con la cartulina real); redes/, sala/ y comun/
antibioticos/                 ← video 13: ¿antibiótico para la gripa? (mito o verdad, con doña Lupita y el señor Rodrigo): solo con receta; redes/, sala/ y comun/
presion/                      ← video 12: «¡se me bajó la presión!» (mito o verdad, con doña Lupita y el señor Rodrigo) + toma de presión $20/$30; redes/, sala/ y comun/
zanahorias/                   ← video 11: las zanahorias y la vista, una mentira de guerra (mito o verdad) + calendario de la campaña visual; redes/, sala/ y comun/
diabetes/                     ← video 10: ¿un susto te puede dar diabetes? (mito o verdad, con doña Lupita y el señor Rodrigo); redes/, sala/ y comun/
truenos/                      ← video 8: ¿tronarte los dedos da artritis? (viral, con doña Lupita y el señor Rodrigo); redes/, sala/ y comun/
ania-demo/ · ania-prueba/     ← demostraciones de Ania articulada
```

Cada carpeta de anuncio tiene la misma estructura:

```
<anuncio>/
  guion.json                  ← texto por escena, tal como sale en subtítulos (entrada para la alineación)
  guion.md                    ← guion, gancho, escenas y pendientes legales
  audio/locucion-dulapro-v1.mp3  ← voz de DULA PRO (los anuncios anteriores tienen locucion-dula-v1.mp3)
  audio/tiempos-dulapro-v1.json  ← tiempos por palabra y apertura de boca por cuadro
  animacion/index.html        ← las escenas (se abre con ?fmt=16x9 o ?fmt=9x16)
  animacion/datos.js          ← tiempos + datos de los sprites (se genera)
  pruebas/                    ← videos renderizados
```

---

## 5. Anuncios producidos

| # | Carpeta | Tema | Duración | Versión vigente | Ania |
|---|---|---|---|---|---|
| 1 | `bronkitose/` | Jarabe herbolario Bronkitose Mielimón-Saz | 80 s | `pruebas/bronkitose-ania-*-v1.mp4` | poses fijas |
| 2 | `consulta-24h/` | Consulta médica las 24 horas | 34 s | `pruebas/consulta-24h-ania-*-v1.mp4` | poses fijas |
| 3 | `inapam/` | Consulta a $25 (antes $50) con credencial INAPAM | 38 s | `pruebas/inapam-rodrigo-*-v1.mp4` | poses fijas |
| 4 | `domicilio/` | La chilena del señor Rodrigo: servicio a domicilio sin costo extra, 10 a.m. a 10 p.m. | 45.6 s (9:16) y 43 s (16:9) | `pruebas/domicilio-chilena-9x16-v3.mp4` (voz DULA PRO, «señor Rodrigo», sin recuadro legal); en 16:9 sigue la v2 | **articulada**, voz DULA PRO (`drama-3`) en la v3 |
| 5 | `progela/` | Cómo funcionan las cápsulas de gel blando y sus ventajas (laboratorio Progela); explicativo para redes al estilo de las referencias R5–R8 | 44.5 s | `pruebas/progela-capsulas-gel-*-v4.mp4` (boca sincronizada, manos articuladas) | **articulada**, voz DULA PRO |
| 6 | `nocturno/` | Servicio médico nocturno y farmacia 24 h: consulta $50; de 11:50 p.m. a 8:30 a.m., $100; medicinas al mismo precio. Gancho: los borreguitos del señor Rodrigo | 32 s (9:16) y 97.6 s (16:9) | `pruebas/nocturno-redes-9x16-v2.mp4` y `pruebas/nocturno-sala-16x9-v2.mp4` (las dos con «señor Rodrigo» y sin recuadro legal) | **articulada**, voz DULA PRO (`drama-3`) |
| 7 | `genericos/` | ¿Genérico o de patente? Por qué el genérico cuesta menos (patente, pruebas, lo de fuera) y en Farmacias 24 Horas hay medicamento genérico. Basado en un video de referencia de otra farmacia, con guion y dibujos propios | 37.6 s (9:16) y 119.6 s (16:9) | `pruebas/genericos-redes-9x16-v2.mp4` y `pruebas/genericos-sala-16x9-v2.mp4` (sin recuadro legal) | **articulada**, voz DULA PRO (`drama-3`) |
| 8 | `truenos/` | ¿Tronarte los dedos da artritis? Video para hacerse viral: el doctor que se tronó una sola mano 60 años, qué es el «crack» (burbuja de gas), cuándo ir al médico y médico 24 h. Gancho: sketch de doña Lupita y el señor Rodrigo. Sin texto legal | 37.3 s (9:16) y 119.8 s (16:9) | `pruebas/truenos-redes-9x16-v2.mp4` y `pruebas/truenos-sala-16x9-v3.mp4` (el señor Rodrigo sentado en el cojín; farmacia nueva, 18 dic) | **articulada**, DULA PRO + «Señora then» + «Rick» (`drama-3`) |
| 9 | `presentacion/` | Presentación de Ania para la cuenta nueva de redes (primer video; no menciona la red social). Gancho: «¿Una gata… doctora? ¡Así es!». Todas las sucursales están en Ecatepec de Morelos. Servicios: consulta 24 h (disponibilidad según sucursal), laboratorio de análisis clínicos y servicio a domicilio (Ania en su motoneta). Sin texto legal | 25.0 s (solo 9:16) | `pruebas/presentacion-ania-9x16-v2.mp4` (con Ecatepec de Morelos) | **articulada**, voz DULA PRO (`drama-3`) |
| 10 | `diabetes/` | ¿Un susto te puede dar diabetes? Mito o verdad: el susto no la causa, pero muchas veces la descubre; casi 1 de cada 3 adultos con diabetes en México no lo sabe (ENSANUT 2022). Gancho: doña Lupita cuenta que al compadre Chuy le dio diabetes del susto que le dio el perro del vecino. Cierra con los estudios de chequeo, el laboratorio de análisis clínicos, el médico y la toma de presión ($20; turno nocturno, $30). Sin texto legal | 56.7 s (9:16) y 187 s (16:9) | `pruebas/diabetes-redes-9x16-v3.mp4` y `pruebas/diabetes-sala-16x9-v4.mp4` (el señor Rodrigo sentado en el cojín; farmacia nueva, 18 dic) | **articulada**, DULA PRO + «Señora then» + «Rick» (`drama-3`) |
| 11 | `zanahorias/` | Las zanahorias y la vista: una mentira de guerra. En 1940, el radar secreto de los cazas nocturnos británicos se habría ocultado diciendo que los pilotos comían zanahorias. La vitamina A sí sirve para ver con poca luz, pero comer más no da supervista. Cierra con la campaña visual y su calendario (29 sucursales) durante 30 s. Sin texto legal | 88.4 s (9:16) y 155.1 s (16:9), con 30 s de calendario | `pruebas/zanahorias-redes-9x16-v5.mp4` (gancho «¡Tu abuelita cayó en un engaño de guerra!») y `pruebas/zanahorias-sala-16x9-v4.mp4` (farmacia nueva, 18 dic); las dos con Ania con lentes y el calendario desde el 8 de diciembre | **articulada con lentes**, DULA PRO + «Señora then» + «Rick» (`drama-3`) |
| 12 | `presion/` | «¡Se me bajó la presión!» Mito o verdad: un mareo no siempre es presión baja (puede ser presión alta, azúcar baja, falta de agua…), la sal y el refresco le hacen daño a quien tiene presión alta o diabetes, y casi la mitad de quienes tienen presión alta en México no lo sabe (ENSANUT 2022). Remate: doña Lupita le mide la presión al señor Rodrigo: 150/95. Toma de presión $20; turno nocturno, $30. Sin texto legal | 50.8 s (9:16) y 139 s (16:9) | `pruebas/presion-redes-9x16-v2.mp4` y `pruebas/presion-sala-16x9-v2.mp4` (farmacia nueva, 18 dic) | articulada, DULA PRO + «Señora then» + «Rick» (`drama-3`) |
| 13 | `antibioticos/` | ¿Antibiótico para la gripa? Mito o verdad: la gripa y el resfriado los causan virus y el antibiótico solo mata bacterias («como echarle insecticida a un ratón»); tomarlo sin necesidad crea superbacterias. En Farmacias 24 Horas los antibióticos solo se venden con receta, y hay médico para revisarte. Gancho: el señor Rodrigo estornuda y presume las pastillas que le sobraron al compadre. Sin texto legal | 64.6 s (9:16) y 154.6 s (16:9) | `pruebas/antibioticos-redes-9x16-v2.mp4` y `pruebas/antibioticos-sala-16x9-v2.mp4` (farmacia nueva, 18 dic) | articulada, DULA PRO + «Señora then» + «Rick» (`drama-3`) |
| 14 | `banqueta/` | «Tu salud no es tianguis»: humor ácido contra las tomas de glucosa y presión en la banqueta (cartulina real recortada, sin personas). El señor Rodrigo presume que se ahorró 5 pesos; Ania revisa la medición con las reglas para medir bien. En el consultorio las hace el médico: presión $20, glucosa $30; 24 h en sucursales con médico. Sin texto legal | 71.2 s (9:16) y 125.2 s (16:9) | `pruebas/banqueta-redes-9x16-v3.mp4` y `pruebas/banqueta-sala-16x9-v3.mp4` (sin «viejo/vieja», consultorio nuevo; farmacia nueva, 18 dic) | articulada, DULA PRO + «Señora then» + «Rick» (`drama-3`) |
| 15 | `sello/` | «Ese sellito existe por 7 muertes»: el envenenamiento de cápsulas para el dolor en Chicago (1982), el culpable que nunca se encontró y por qué desde entonces las medicinas traen sellos de seguridad. Gancho: el señor Rodrigo pelea con el sellito. Cierre: medicinas selladas y con registro sanitario (sala: y médico para revisarte). Sin marcas ni texto legal | 52.8 s (9:16) y 111.5 s (16:9) | `pruebas/sello-redes-9x16-v2.mp4` y `pruebas/sello-sala-16x9-v2.mp4` (farmacia nueva) | articulada, DULA PRO + «Señora then» + «Rick» (`drama-3`) |
| 16 | `ulcera/` | «El doctor que se tomó un vaso de bacterias»: ¿el chile da úlcera? Warren y Marshall, la *H. pylori* y el Nobel de 2005; hoy las causas más comunes son esa bacteria y los antiinflamatorios. Gancho: doña Lupita regaña al señor Rodrigo por el chile. Cierre: «que te revise un médico» y «tenemos médico para revisarte». Sin texto legal | 62.2 s (9:16) y 138.7 s (16:9) | `pruebas/ulcera-redes-9x16-v2.mp4` y `pruebas/ulcera-sala-16x9-v2.mp4` (farmacia nueva) | articulada, DULA PRO + «Señora then» + «Rick» (`drama-3`) |
| 17 | `curita/` | «La curita se inventó por amor»: Earle Dickson y su esposa Josephine (hace más de cien años), y primeros auxilios de cortes y quemaduras (NHS). Gancho: doña Lupita se corta y el señor Rodrigo promete «inventarle algo». Cierre: el médico hace la curación de cortes, heridas y quemaduras, 24 h en sucursales con médico. Sin marcas ni texto legal | 67.2 s (9:16) y 126.5 s (16:9) | `pruebas/curita-redes-9x16-v2.mp4` y `pruebas/curita-sala-16x9-v2.mp4` (farmacia nueva) | articulada, DULA PRO + «Señora then» + «Rick» (`drama-3`) |
| — | `ania-demo/` | Demostración: Ania camina, saluda, explica, señala, celebra | 14 s | `pruebas/ania-articulada-demo-*-v2.mp4` | articulada |
| — | `ania-prueba/` | Prueba: orejas, brinco, nuevo cuerpo | 13 s | `pruebas/ania-mejorada-prueba-*-v2.mp4` | articulada (vigente) |

Todos son **pruebas**: ninguno está listo para publicarse hasta completar los datos legales de la sección 10.

El texto exacto que se envió a DULA va abajo de cada anuncio. Los números se escriben con letra para que se pronuncien bien; en `guion.json` van con número porque así salen en los subtítulos.

### 5.1 Bronkitose Mielimón-Saz (`bronkitose/`)

- **Producto:** jarabe herbolario de CMD, frasco de 240 ml. Mezcla de eucalipto, gordolobo, saúco y bugambilia. Indicación literal de la caja: «Auxiliar para el alivio de los síntomas del resfriado común como: tos, flemas, flujo nasal».
- **Público:** adultos con síntomas de resfriado. No se dirige a niños.
- **Gancho:** Ania estornuda («¡Achú!»), la pantalla se «salpica» y pregunta: «¿Sabías que tu cuerpo fabrica cerca de un litro de moco al día?».
- **Escenas:**
  1. gancho
  2. giro «el moco es tu escudo»
  3. dentro de la nariz
  4. bajada al pecho (flema)
  5. así se siente el resfriado
  6. producto
  7. uso responsable
  8. cierre
  9. fuentes
- **Guion completo, investigación, leyendas obligatorias y fuentes:** `bronkitose/guion.md` (copia del documento original).
- **Locución enviada a DULA:**

> [excited] ¡Achú!… [pause] ¿Sabías que tu cuerpo fabrica cerca de un litro de moco al día? Y cuando te resfrías, tu cuerpo se pone en modo turbo. Pero ojo: el moco no es tu enemigo… [emphasis] ¡es tu escudo! [pause] Más de doscientos virus pueden causarte un resfriado. Cuando entran, tu nariz los atrapa en el moco… y fabrica más y más para sacarlos. Por eso la nariz no para. [pause] Más abajo, en el pecho, se forma la flema: un moco más espeso, porque está ayudando a combatir la infección. ¿Y cómo la saca tu cuerpo? [excited] ¡Con tos! [pause] Por eso el resfriado se siente así: tos, flemas y flujo nasal. ¡Y un adulto se resfría, en promedio, de dos a tres veces al año! [pause] Para esas molestias, en Farmacias veinticuatro Horas tenemos Bronkitose Mielimón-Saz: un jarabe herbolario, mezcla de eucalipto, gordolobo, saúco y bugambilia, auxiliar para el alivio de los síntomas del resfriado común como tos, flemas y flujo nasal. [pause] Tómalo como indica la etiqueta. Y si los síntomas duran más de diez días, la fiebre más de cuatro, o te cuesta respirar, ve al médico. [pause] ¡Achú!… Bronkitose, en Farmacias veinticuatro Horas. [excited] ¡Estamos contigo! Consulte a su médico.

- **Recurso:** `bronkitose/recursos/caja-bronkitose-frente.png`, recortada de una foto del cliente (se ve algo borrosa; conviene un render limpio de la caja).
- **Técnica:** este anuncio tiene su propio motor dentro de `animacion/index.html`, anterior al motor común. Sus herramientas específicas están en `bronkitose/herramientas/`:
  - `annia_sprites.py`: generó los sprites de las poses 1, 3 y 6.
  - `annia_rig.py` y `prueba_gancho.py`: primeras pruebas.

### 5.2 Consulta médica 24 horas (`consulta-24h/`)

- **Gancho:** de noche, un reloj marca 3:07 a.m. y el letrero de la puerta dice «CERRADO». Con «¡Aquí no!», Ania saluda, el letrero gira a «ABIERTO 24 HORAS» y la farmacia se ilumina.
- **Escenas:**
  1. noche
  2. reloj de 24 horas con fiebre, tos y dolor
  3. sucursal de día, de noche y de madrugada
  4. tres pasos: llegas, te atiende un médico, la farmacia ahí mismo
  5. cierre «La salud no tiene horario. Nosotros tampoco.»
- **Detalle y pendientes:** `consulta-24h/guion.md`.
- **Locución:**

> Son las tres de la mañana… te sientes muy mal… y todo está cerrado. [pause] ¿Todo? [excited] ¡Aquí no! [pause] Porque la fiebre, la tos o un dolor no esperan a que amanezca. [pause] En Farmacias veinticuatro Horas tienes consulta médica las veinticuatro horas del día: de día, de noche y de madrugada. [pause] Llegas, te atiende un médico, y si necesitas medicamento, la farmacia está ahí mismo. [pause] La salud no tiene horario. [emphasis] Nosotros tampoco. [pause] Farmacias veinticuatro Horas: [excited] ¡estamos contigo!

### 5.3 Consulta a mitad de precio con credencial INAPAM (`inapam/`)

- **Idea del cliente:** con la credencial INAPAM la consulta pasa de $50 a $25. El protagonista es don Rodrigo Durán, con playera estilo Club América.
- **Gancho:** narración de futbol. Estadio, confeti y «¡GOOOL!». Ania narra desde una ventana «EN VIVO»; el marcador pasa de «? : ?» a «$50 → $25» y don Rodrigo alza su credencial como tarjeta de árbitro.
- **Escenas:**
  1. estadio
  2. «ya cumplió sus 60», con la credencial saliendo de la cartera
  3. la credencial parte la etiqueta de $50 y aparece la de $25
  4. en el mostrador
  5. cierre «Cuida tu salud… y tu bolsillo»
- **Detalle y pendientes:** `inapam/guion.md`.
- **Locución:**

> [excited] ¡Goooool! ¡Golazo de don Rodrigo Durán! [pause] ¿Ganó su equipo? [pause] No… [excited] ¡pagó su consulta a mitad de precio! [pause] Don Rodrigo ya cumplió sus sesenta… y en su cartera nunca falta su credencial del INAPAM. [pause] En Farmacias veinticuatro Horas, la consulta médica cuesta cincuenta pesos. Pero si presentas tu credencial INAPAM… [excited] ¡pagas solo veinticinco! [pause] Solo muéstrala al pedir tu consulta. Así de fácil: misma consulta, [emphasis] mitad de precio. [pause] Cuida tu salud… y tu bolsillo. Farmacias veinticuatro Horas: [excited] ¡estamos contigo!

### 5.4 La chilena del señor Rodrigo: servicio a domicilio (`domicilio/`)

- **Idea del cliente** (cómica): don Rodrigo está en un estadio, le dan un pase, mete un gol de chilena pero se lesiona; la caída debe verse muy graciosa, con sonido de multitud de estadio. En su casa quiere ir por medicamento para el dolor y no puede. Ahí entra el comercial: servicio a domicilio sin costo extra, de 10 de la mañana a 10 de la noche.
- **Lo que se agregó a la idea:**
  - Ania narra «EN VIVO».
  - En el aire, don Rodrigo se queda flotando de cabeza, feliz, antes de caer.
  - La caída lleva «¡CRAC!», rebote, estrellitas, ojos de espiral, el «¡uuuy!» del público y el silbatazo.
  - En casa: bolsa de hielo, una curita en el bigote, el periódico que dice «¡GOLAZO!» y «¡Ay, mi espalda!».
  - Ania llega en motoneta y suena el timbre («¡DING DONG!»).
  - Se agregó «si el dolor no se quita, consulta a tu médico».
- **Versión 2:** usa la Ania articulada en todas sus apariciones: narración, sala, motoneta, puerta y cierre.
- **Versión 3 (vigente, solo 9:16, 4 dic):**
  - voz nueva de DULA PRO (`drama-3`) en cuatro partes, que dice «el señor Rodrigo»;
  - sin recuadro legal;
  - 45.6 s.
  - Los tiempos de la animación y de los efectos ahora salen de las palabras (`TC`, `TG`, `TI`, `CR`), así que se acomodan solos si se regraba la voz.
  - La voz se arma con `domicilio/audio/armar_v3.py`.
  - Hay que corregir a mano tres tiempos que la alineación ubica tarde (ver `domicilio/guion.md`).
  - Lo de abajo (sonido v1, partes y texto enviado) es de la v1.
- **Sonido:** voz más multitud del estadio y efectos, mezclados con `domicilio/audio/mezclar.py` en `domicilio/audio/mezcla-v1.wav`.
- **Detalle y pendientes:** `domicilio/guion.md`.
- **Locución:** se grabó **en 4 partes** para dejar tiempo a la chilena y a la caída. Se unen con pausas en `locucion-dula-v1.wav`; la parte 1 empieza en 0.30 s, la 2 en 7.55 s, la 3 en 12.35 s y la 4 en 21.05 s.

> 1. [excited] ¡Atención! Don Rodrigo recibe el pase… se acomoda… y… [excited] ¡chilena! [pause] ¡Goooool!
> 2. Y… [pause] ¡ay! [pause] Eso sí dolió.
> 3. Ya en casa… a don Rodrigo le duele hasta el bigote. Quiere ir por algo para el dolor… pero no puede ni levantarse.
> 4. ¡Tranquilo, don Rodrigo! En Farmacias veinticuatro Horas tenemos servicio a domicilio… [excited] ¡sin costo extra! [pause] De diez de la mañana a diez de la noche, te llevamos tu pedido hasta la puerta de tu casa. [pause] Y si el dolor no se quita, consulta a tu médico. [pause] Farmacias veinticuatro Horas: [excited] ¡estamos contigo!

### 5.5 Demostraciones de Ania

- **`ania-demo/`:** Ania camina, saluda, explica con las patitas, señala un letrero y celebra. La v2 tiene ya los movimientos naturales.

> [excited] ¡Hola! Soy la Doctora Ania. [pause] Ahora ya puedo caminar… [pause] saludarte… [pause] explicarte todo con mis patitas… [pause] señalar lo más importante… [pause] [excited] ¡y celebrar contigo! [pause] ¡Nos vemos en el próximo video!

- **`ania-prueba/`:** orejas que se mueven, brinco con estirar y aplastar, y gestos al hablar. La v2 tiene el cuerpo con las proporciones originales. Es la versión de Ania que hay que usar de aquí en adelante.

> [excited] ¡Hola otra vez! [pause] ¿Notas algo diferente? [pause] Ahora camino con más estilo… [pause] muevo mis orejitas… [pause] y cuando algo me emociona… [excited] ¡brinco de alegría! [pause] ¡Nos vemos muy pronto!

### 5.6 Cápsulas de gel Progela (`progela/`)

- **Tema:** cómo funcionan las cápsulas de gel blando y sus ventajas frente a las tabletas comprimidas. Se comparan formas farmacéuticas en general, nunca otras marcas. Progela es un laboratorio mexicano especializado en cápsulas de gel blando.
- **Estilo:** el primero hecho con la segunda tanda de referencias (R5–R8):
  - Ania al frente y la explicación detrás: a un lado en 16:9 y arriba en 9:16, con Ania de medio cuerpo;
  - transiciones que transforman una escena en otra: zoom a través de la cápsula, acercamiento con desenfoque, barrido, destello de color, objeto que viaja y cambio de iluminación;
  - dato con número grande y fuente en letra chica;
  - efectos suaves sintetizados, sin música.
- **Voz:** DULA PRO. Se recortaron las pausas largas y se aceleró 5 % para acercarla al ritmo de las referencias (de 44.5 s a 42 s).
- **Detalle:** guion, escenas, respaldo de cada afirmación con sus fuentes y pendientes en `progela/guion.md`.
- **v2:** la boca y la lengua siguen la voz sonido por sonido (`herramientas/visemas.py`). La prueba de cerca de la cara está en `pruebas/progela-prueba-boca-16x9-v1.mp4`.
- **v3 (descartada):** prueba con la boca vectorial articulada; el cliente prefirió la boca de la v2. Su prueba de cerca es `pruebas/progela-prueba-boca-16x9-v2.mp4`.
- **v4 (vigente):** la boca de la v2 con las manos articuladas, y Ania cuenta con los dedos «aire, humedad, sabor».

> ¿Por qué algunas medicinas vienen en burbujitas de gel? [pause] No, no es por bonitas. Por dentro no hay polvo: el ingrediente ya viene disuelto y sellado. Una tableta primero tiene que deshacerse en tu estómago. La de gel se abre… [excited] ¡y listo! En un estudio, un analgésico en cápsula líquida llegó a su máximo en sangre en menos de la mitad del tiempo que en tableta. Además, su capa sellada lo cuida del aire y la humedad, esconde el sabor… y es tan lisita que se traga fácil. Eso es lo que hace Progela: un laboratorio mexicano experto en cápsulas de gel. Pregunta por ellas en Farmacias veinticuatro Horas. [excited] ¡Estamos contigo! Consulta a tu médico.

### 5.7 Servicio nocturno: los borreguitos del señor Rodrigo (`nocturno/`)

- **Datos del cliente:**
  - consulta $50; de 11:50 p.m. a 8:30 a.m., $100 (servicio nocturno);
  - el medicamento no cambia de precio de noche;
  - servicios médicos sujetos a cambio de precio según el horario.
- **Gancho:** don Rodrigo, en pijama y con tos, cuenta borreguitos sin poder dormir; el 347 salta, y el 348 se frena, lo mira y le saca un letrero: «¡YA VAYA AL DOCTOR!». «¿A estas horas?» → el despertador de las 2:47 cambia a «24 H».
- **Dos versiones con guion propio:**
  - `redes/`: vertical, 32 s;
  - `sala/`: horizontal, 101 s, con más gags (pantuflas, borreguitos que lo acompañan, lupa), reloj de 24 horas con los dos precios, aviso de que el precio puede cambiar según el horario, «emergencia grave: 9-1-1», y don Rodrigo que por fin se duerme con sus borreguitos.
- **Voz:** DULA PRO con el modelo `drama-3` (más expresivo), elegida midiendo tres tomas. Detalle en `nocturno/guion.md`.
- **Pendiente:** que el cliente confirme que sigue sonando a DULA PRO.
- **Sonido:** cajita de música de cuna original, grillos, tic-tac y efectos, todo sintetizado salvo el tic-tac (`nocturno/comun/sonido.py`).
- **Corta v2 (vigente, 4 dic):**
  - toma nueva de DULA PRO que dice «y el señor Rodrigo sigue sin poder dormir»;
  - sin recuadro legal;
  - 32.2 s;
  - sonido con `sonido.py redes v2`.
  - La larga (`sala/`) v2, del 9 de diciembre: también con «señor Rodrigo» y sin recuadro legal, con voz nueva.
- **Detalle, textos enviados a la voz y pendientes:** `nocturno/guion.md`.

### 5.8 ¿Genérico o de patente? (`genericos/`)

- **Pedido del cliente:** un video «muy similar» a uno de referencia, pero explicado por Ania, en los dos formatos.
  - El de referencia es de otra farmacia (TikTok @farmaciadelosangeles_).
  - La vertical, más corta; la de las pantallas, más larga y detallada.
  - Agregar que en Farmacias 24 Horas hay medicamento genérico.
- **Qué se tomó:** la idea, el orden y las metáforas visuales (balanza, vitrina con candado, brazos de laboratorio, arco de pruebas, tubos de sangre, pastillas que cambian por fuera).
- **Qué es propio:** el guion y los dibujos, y el remate «la misma medicina… sin pagar el apellido». El video de referencia no se guardó en el repositorio.
- **Gancho:** «¿Mismo medicamento… y cuesta mucho menos? ¿Dónde está el truco?» y luego «Spoiler: no hay truco».
- **Versión larga:**
  - suma al señor Rodrigo, que actúa sin hablar: se lleva la caja cara «por si acaso» y al final se anima con el genérico;
  - explica las pruebas en sangre y el registro sanitario;
  - avisa sobre alergias y que no se cambie un tratamiento sin el médico.
- **Datos:** genérico intercambiable según el Reglamento de Insumos para la Salud (art. 2, fr. XIV) y la NOM-177-SSA1; patente de 20 años (LFPPI).
- **Detalle, fuentes, voz, sonido y pendientes:** `genericos/guion.md`.

### 5.9 ¿Tronarte los dedos da artritis? (`truenos/`)

- **Pedido del cliente:** un video viral explicado por Ania, de un tema médico interesante, con el gancho como lo más importante. En dos versiones, ambas sin aviso legal.
- **Tema elegido por Claude:** el mito de que tronarse los dedos da artritis.
- **Gancho:** sketch sin Ania. El señor Rodrigo se truena los dedos («¡CRACK!» desde el primer cuadro) y doña Lupita lo regaña con su voz.
- **Historia:** el doctor Donald Unger se tronó solo la mano izquierda unos 60 años y ninguna mano tuvo artritis (premio Ig Nobel de Medicina 2009).
- **Ciencia:**
  - un estudio con radiografías de más de 200 personas tampoco encontró relación;
  - el «crack» es una burbuja de gas que se forma en el líquido sinovial (resonancia magnética, 2015);
  - hay que esperar unos 20 minutos para volver a tronar.
- **Cierre:** si duele, se hincha, se pone roja o se traba, ve al médico. En Farmacias 24 Horas hay médico a cualquier hora.
- **Versión larga:** el señor Rodrigo contesta con su voz («¡Ay, vieja! ¡Eso es puro cuento!») y doña Lupita remata: «¡pues nomás que no lo haga en la mesa!».
- **Detalle, fuentes y pendientes:** `truenos/guion.md`.

### 5.10 ¿Un susto te puede dar diabetes? (`diabetes/`)

- **Pedido del cliente:** de una lista de temas de mito o verdad, eligió el 1, en las dos versiones y sin avisos legales.
- **Gancho:** sketch sin Ania. Desde el primer cuadro, una nube con el perro del vecino que ladra («¡GUAU!») y el compadre Chuy espantado. Doña Lupita, con su celular: «¡Al compadre Chuy le dio diabetes… del susto que le dio el perro del vecino!». El señor Rodrigo brinca: «¡¿Del susto?!».
- **Respuesta de Ania:** un susto no causa diabetes, pero puede destaparla. La tipo 2 se forma durante años sin avisar; el susto sube el azúcar un rato (adrenalina) y, después, mucha gente por fin va al médico y ahí la descubren.
- **Datos:** casi 1 de cada 3 adultos con diabetes en México no lo sabe (ENSANUT 2022: 5.8 % no diagnosticada de 18.4 % en total).
- **Versión larga:** la insulina como llave, el estrés de mucho tiempo como factor de riesgo, seis señales, revisarse desde los 20 años al menos cada 3 (NOM-015), el semáforo de la glucosa en ayunas, la prediabetes y el regreso a la sala con el pan dulce del señor Rodrigo.
- **Cierre (v2):** lo mejor es hacerse estudios de chequeo para asegurarse de que todo esté bien; laboratorio de análisis clínicos y médico (sin decir «24 horas»); toma de presión en $20, y en turno nocturno, $30.
- **Pendientes:**
  - confirmar que el laboratorio hace el análisis de glucosa;
  - el horario del turno nocturno de la toma de presión.
- **Detalle, fuentes y pendientes:** `diabetes/guion.md`.

### 5.11 Las zanahorias y la vista: una mentira de guerra (`zanahorias/`)

- **Pedido del cliente:** el tema 8 de la lista, en las dos versiones, sin avisos legales. Al final, la campaña visual, con el calendario que mandó (PDF) durante unos 30 s.
- **Gancho:** Ania, desde el primer cuadro, en un cielo de guerra con reflectores y una zanahoria con goggles de piloto: «Esta mentira la inventó un gobierno en plena guerra, hace más de 80 años…». Doña Lupita: «¡Cómete tus zanahorias, Rodrigo, para que veas bien!». Ania: «…y tu abuelita te la repitió».
  - Se cambió «un ejército» por «un gobierno»: fue el gobierno británico, en 1940.
- **Remate:** el señor Rodrigo: «¡Ya me comí 10 zanahorias… y sigo sin ver las letras!». Ania: «Eso no se arregla con zanahorias»; si no ves bien, revísate; campaña visual.
- **Calendario:** `zanahorias/comun/calendario.js` (reutilizable), 4 páginas de 7.5 s.
- **Pendientes:**
  - qué incluye la campaña visual y su costo;
  - las posibles erratas del PDF;
  - las 7 fechas que ya pasaron.
- **Detalle, fuentes y pendientes:** `zanahorias/guion.md`.

### 5.12 ¡Se me bajó la presión! (`presion/`)

- **Pedido del cliente:** el tema 2 de la segunda lista de mitos, en las dos versiones, sin avisos legales y solo con Ania (que explica), el señor Rodrigo y doña Lupita.
- **Gancho:** el señor Rodrigo, mareado en el sillón (ojos en espiral, estrellitas, el cuarto que da vueltas): «¡Ay, vieja… se me bajó la presión!». Doña Lupita, con la charola: «¡Ahorita te traigo un refresco bien frío y tu sal!». Ania, con un letrero de ¡ALTO!: «¿Y si no es la presión baja?».
- **Respuesta de Ania:** un mareo puede ser presión baja, pero también presión alta, azúcar baja o falta de agua; la sal y el refresco le hacen daño a quien tiene presión alta o diabetes; la presión alta casi nunca avisa. No adivines: mídela.
- **Remate:** doña Lupita le mide la presión: 150/95. «¡Se acabó la sal!».
- **Datos:** ENSANUT 2022: 29.4 % de los adultos tiene presión alta (140/90 o más, criterio JNC-8) y 43.9 % de ellos no lo sabía.
- **Versión larga:** qué es la presión y sus dos números, las cifras (120/80, 140/90, 90/60), qué hacer si te mareas, las señales de alarma (9-1-1), los órganos que daña, cómo medirla bien (AHA) y los tacos de canasta del señor Rodrigo; «lo mejor es que lo revise un médico».
- **Liga:** toma de presión $20; en turno nocturno, $30.
- **Pendientes:**
  - visto bueno médico de los datos y de los consejos;
  - el horario del turno nocturno de la toma de presión.
- **Detalle, fuentes y pendientes:** `presion/guion.md`.

### 5.13 ¿Antibiótico para la gripa? (`antibioticos/`)

- **Pedido del cliente:** el tema 2 de la lista de gripa y resfriado, en las dos versiones, sin avisos legales y solo con Ania, el señor Rodrigo y doña Lupita. Dato del cliente: en Farmacias 24 Horas los antibióticos solo se venden con receta.
- **Gancho:** el señor Rodrigo, con gripa (gorro, nariz roja), estornuda «¡Achú!» y presume «las pastillas que le sobraron al compadre». Doña Lupita: «¡Son antibióticos… esos curan todo!». Ania, con un letrero de ¡ALTO!: «Para la gripa, el antibiótico no sirve».
- **Respuesta de Ania:** la gripa y el resfriado los causan virus; el antibiótico solo mata bacterias («como echarle insecticida a un ratón: ¡ni cosquillas le hace!»); tomarlo sin necesidad crea bacterias resistentes.
- **Remate:** caldito de pollo y a la cama; las pastillas, de regreso al compadre.
- **Versión larga:** bacteria contra virus, la pared de la bacteria, los daños de tomarlo sin necesidad, las superbacterias, Fleming (1945), más de un millón de muertes en 2019 (*The Lancet*, 2022), la ley de 2010, cómo tomarlo si te lo recetan, qué hacer con la gripa y cuándo ir al médico (CDC).
- **Liga:** los antibióticos solo se venden con receta, y hay médico para revisarte (sin decir «24 horas»).
- **Detalle, fuentes y pendientes:** `antibioticos/guion.md`.

### 5.14 «Tu salud no es tianguis»: tomas de banqueta (`banqueta/`)

- **Pedido del cliente:** afuera de una sucursal, personas ajenas pusieron un letrero de tomas de glucosa ($30) y presión ($15). Pidió humor ácido que se burle de eso y resalte que en el consultorio las hace el médico. Eligió juntar «¡me ahorré cinco pesos!» y el banquito contra las reglas para medir bien, con la imagen real de la cartulina.
- **Cuidados:** solo el letrero recortado (`banqueta/comun/img/cartulina.jpg`), sin personas ni calle; preguntas en lugar de acusaciones; la foto completa no se guardó.
- **Liga:** en el consultorio, con el médico: presión $20 (nocturno $30), glucosa $30; las 24 horas en sucursales con médico.
- **Detalle y pendientes:** `banqueta/guion.md`.

### 5.15 «Ese sellito existe por 7 muertes» (`sello/`)

- **Pedido del cliente:** la primera de las 7 ideas «más interesantes» (18 dic).
- **Historia:** Chicago, 1982: alguien envenenó cápsulas para el dolor en las tiendas; 7 muertes (la más pequeña, de 12 años); nunca se encontró al culpable. Después vinieron el retiro de frascos, los sellos de seguridad y la ley de 1983.
- **Liga:** «En Farmacias 24 Horas, todas tus medicinas llegan selladas y con registro sanitario» (frase aprobada por el cliente); en la larga, «revisa 3 cosas» y «tenemos médico para revisarte».
- **Detalle y fuentes:** `sello/guion.md`.

### 5.16 «El doctor que se tomó un vaso de bacterias» (`ulcera/`)

- **Pedido del cliente:** la segunda idea. Cierre pedido por el cliente: solo «que te revise un médico»; sin la prueba de laboratorio.
- **Historia:** Warren ve la bacteria en espiral; Marshall la cultiva por accidente en Semana Santa de 1982 y en 1984 se toma un vaso; Nobel 2005. Hoy: *H. pylori* y antiinflamatorios (NIDDK); la comida no causa úlceras. En la larga, además, las señales de alarma.
- **Cuidados:** Warren y Marshall solo como silueta, sin rasgos; no se usa el estrés como causa.
- **Detalle y fuentes:** `ulcera/guion.md`.

### 5.17 «La curita se inventó por amor» (`curita/`)

- **Pedido del cliente:** la tercera idea.
- **Datos del cliente:**
  - curaciones de cortes, heridas y quemaduras, hechas por el médico, las 24 horas, en sucursales con médico;
  - no se venden pastilleros.
- **Historia:** Earle Dickson armó la primera curita para su esposa Josephine (la empresa dice 1920; otras fuentes, 1921; el guion dice «hace más de cien años»). Las primeras tiras medían casi medio metro.
- **Primeros auxilios** (NHS): cortes (presionar, lavar, tapar; cuándo ir al médico; tétanos) y quemaduras (agua corriendo 20 minutos; nada de hielo, mantequilla ni cremas).
- **Detalle y fuentes:** `curita/guion.md`.

---

## 6. Cómo hacer un video nuevo, paso a paso

### 6.1 Instalar lo necesario (una sola vez)

- **Node.js** 18 o más reciente y **Playwright con Chromium**, en la raíz del repositorio:

```bash
npm init -y && npm install playwright && npx playwright install chromium
```

- **ffmpeg** (en Ubuntu: `sudo apt install ffmpeg`; en Mac: `brew install ffmpeg`).
- **Python 3.10 o más reciente** con numpy, faster-whisper y Pillow (Pillow solo hace falta para regenerar sprites). Conviene un entorno virtual:

```bash
python3 -m venv .venv && .venv/bin/pip install numpy faster-whisper pillow
```

- **Para la boca sincronizada sonido por sonido** (recomendado), en el mismo entorno: PyTorch para CPU y transformers. La primera vez se descarga el modelo de alineación en español `jonatasgrosman/wav2vec2-large-xlsr-53-spanish` (~1.3 GB; es el que usa WhisperX). Sin esto, el video se hace igual, pero la boca sigue un ritmo aproximado en lugar de la voz.

```bash
.venv/bin/pip install torch --index-url https://download.pytorch.org/whl/cpu && .venv/bin/pip install transformers
```

- **Fish Audio:** acceso a la cuenta donde está la voz DULA PRO (sección 12).

### 6.2 Escribir el guion y el gancho

Fórmula que funcionó en los cuatro anuncios:

1. **Gancho de 2 a 6 s:** una situación sorprendente o graciosa que ya está en acción (un estornudo, las 3 de la mañana con todo cerrado, un gol narrado, una chilena). Remátala con un giro («¿Todo? ¡Aquí no!», «¿Ganó su equipo? No… ¡pagó su consulta a mitad de precio!»).
2. **El problema o la explicación:** cada idea, una imagen que llega justo con su palabra.
3. **El servicio o producto:** dicho claro y con un sello o rótulo que lo refuerce.
4. **Cómo se usa o se pide:** en tres pasos como máximo.
5. **Cierre de marca:** logo y «Farmacias 24 Horas: ¡estamos contigo!».
6. **Leyendas legales y fuentes** (sección 9).

Guarda el texto por escena en `<anuncio>/guion.json`, tal como debe salir en subtítulos:

```json
{"escenas": [
 ["gancho", "Son las 3 de la mañana… te sientes muy mal… y todo está cerrado. ¿Todo? ¡Aquí no!"],
 ["cierre", "La salud no tiene horario. Nosotros tampoco. Farmacias 24 Horas: ¡estamos contigo!"]
]}
```

### 6.3 Generar la voz de DULA PRO (Fish Audio)

- **Voz:** **DULA PRO**, id `d98ebd0dc1b24d758655e27fdaaba7bf`. **Modelo:** `s2.1-pro`. (La voz anterior, «DULA», `d5874cae210847d8929e853c57baf23d`, ya no se usa.)
- **Modelo para que no suene robótica:** `drama-3` (mismo precio). Acepta indicaciones libres entre corchetes, en inglés, que no se pronuncian: `[natural conversational voice, warm and cheerful, relaxed pace]`, `[amused]`, `[chuckling]`, `[playful]`, `[happy]`, `[warm, friendly]`, `[calm, caring]`.
  - Evita indicaciones exageradas («bursting with joy»): suben mucho el tono y la voz se aleja de DULA.
  - **Claude no puede escuchar** (no tiene oído; solo lee texto e imágenes), así que revisa la voz «por medición»:
    - `herramientas/escuchar_voz.py <referencia> <tomas…> --png salida.png` dice si cada toma sigue siendo la misma voz (verificación de hablante con WavLM; arriba de ~0.86 es la misma persona), mide la entonación y las pausas, y dibuja la curva de entonación;
    - la referencia de DULA PRO es su muestra en Fish Audio (`get_voice`);
    - además, transcribe con Whisper para revisar que se dijo todo;
    - ejemplo y resultados en `nocturno/guion.md`, sección «Voz».
  - Lo que no detecta: pronunciación sutil, ritmo cómico y balance de la mezcla. Eso lo tiene que oír una persona.
- **Escribe los números con letra:** «veinticuatro», «diez de la mañana». Así los pronuncia bien.
- **Etiquetas que funcionan:** `[excited]`, `[pause]`, `[emphasis]`, `[soft]`, `[laughing]`, `[sighing]`, `[whispering]`, `[long pause]`.
- **Si hay gags o acción sin voz** (como la chilena), genera la voz en partes y únelas con pausas usando ffmpeg (`adelay` + `amix`), como en `domicilio/`.
- **Costo:** 1 crédito por byte de texto (un anuncio de 30 a 40 s cuesta unos 600 créditos). Un efecto de sonido generado cuesta 5,000; la biblioteca de efectos es gratuita.
- **Archivo:** descarga el MP3 a `<anuncio>/audio/locucion-dulapro-v1.mp3`.
- **Ritmo:** `python3 herramientas/ajustar_voz.py toma.mp3 audio/locucion-dulapro-v1.mp3 --pausa .32 --tempo 1.07` acorta las pausas largas y acelera sin cambiar el tono. Para redes conviene 5–7 % más rápido; para salas de espera, 0–3 %.
- **Escúchala siempre:** nombres de marca y onomatopeyas pueden salir mal («Bronkitose Mielimón-Saz» y «¡Achú!» están por confirmar).

### 6.4 Preparar la locución para la animación

Un solo comando transcribe la voz, la alinea con el guion y escribe `audio/tiempos-dulapro-v1.json` y `animacion/datos.js`:

```bash
PYTHON=.venv/bin/python herramientas/preparar_locucion.sh <anuncio>
```

- La primera vez descarga el modelo de reconocimiento de voz (~1.5 GB).
- Imprime cada escena con su tiempo: revisa que las palabras coincidan con el guion.
- `datos.js` deja disponibles los tiempos de cada palabra (`window.TIEMPOS`), que el motor usa para los subtítulos, la boca y la sincronía de cada animación.
- **Boca sincronizada** (`herramientas/visemas.py`, se corre solo si están torch y transformers):
  - alinea cada letra del guion con la voz y la convierte en sonidos del español;
  - elige una de las 11 bocas originales para cada cuadro: m, b, p → cerrada; l, t, d, n, r → lengua; o, u → o; e, i → dientes; s, f, ch → dientes chica; a → abierta o muy abierta según la fuerza de la voz;
  - escribe `fonemas` y `visemas` en el JSON de tiempos, y `bocaAt(t)` los usa.
- **Revisar la sincronía de cerca:** `progela/animacion/boca.html` muestra la cara de Ania con la palabra, el sonido y la boca de cada momento. Copia esa página a la carpeta `animacion/` de otro anuncio para revisarlo igual.

### 6.5 Animar

- **Copia como punto de partida** `ania-prueba/animacion/index.html` (anuncio sencillo con Ania articulada) o `domicilio/animacion/index.html` (anuncio completo con varias escenas, don Rodrigo, motoneta y transiciones).
- La página carga, en este orden: `datos.js`, los personajes (`marca/annia/ania.js`, `moto.js`, `marca/personajes/rodrigo.js`), `window.CONFIG` y `herramientas/motor.js`.
- Después llama a `arrancar(M => ({ build() {...}, frame(t) {...} }))`:
  - `build()` dibuja las escenas una vez.
  - `frame(t)` coloca todo en el segundo `t` y devuelve `{ shake, logo, legal, subs }`.
- **Sincroniza todo con la voz:** `T('escena', 'palabra')` da el segundo en que se dice una palabra; para la segunda aparición, `T('escena', 'palabra', 2)`.
- **Ania habla sola** si le pasas `ojos: eyesAt(t), boca: bocaAt(t), t` en cada cuadro: cambia de boca unas 10 veces por segundo, con colmillos y lengua, como en sus videos originales. (`mouthAt(t)` da 0–4 y es para las poses fijas antiguas.)
- **Diseña las dos versiones a la vez:** `F(valor16x9, valor9x16)` elige el valor según el formato.
- Detalle de todas las funciones: sección 7.

### 6.6 Revisar con fotos fijas

```bash
node herramientas/render_video.js <anuncio>/animacion/index.html 16x9 fijas /tmp/revision 1.0 5.5 12.3
node herramientas/render_video.js <anuncio>/animacion/index.html 9x16 fijas /tmp/revision 1.0 5.5 12.3
```

- Genera una foto por cada segundo indicado, con un reloj en la esquina.
- Revisa sobre todo el gancho, cada transición (que no se vean dos escenas o dos Anias a la vez) y que nada tape los subtítulos, el logo o el texto legal.
- También puedes abrir `index.html?fmt=9x16&t=5.5` en el navegador para ver un instante.

### 6.7 Sonido (opcional, recomendado para anuncios cómicos)

`domicilio/audio/mezclar.py` es el ejemplo:

- carga la voz;
- coloca la multitud y los efectos en segundos exactos;
- sintetiza golpes, «boing», silbatazo, «crac», claxon y timbre;
- escribe `mezcla-v1.wav`.

Copia el script y ajusta los tiempos. Los efectos de estadio vienen de la biblioteca gratuita de Fish Audio.

### 6.8 Render final

```bash
herramientas/generar_videos.sh <anuncio> <anuncio>/pruebas <nombre> <duración_s> v1 [audio]
```

- Renderiza 16:9 y 9:16 en paralelo, normaliza el volumen (−16 LUFS) y escribe `<nombre>-16x9-v1.mp4` y `<nombre>-9x16-v1.mp4`.
- **Un solo formato:** `FORMATOS=9x16 herramientas/generar_videos.sh …` (cuando la vertical y la horizontal son guiones distintos, como en `nocturno/`).
- Si no indicas `[audio]`, usa `audio/locucion-dulapro-v1.mp3` (o `locucion-dula-v1.mp3` en los anuncios anteriores). Para anuncios con efectos, pasa la mezcla.
- Tarda unos 3 a 4 minutos por cada 40 s de video.

### 6.9 Lista de revisión antes de entregar

- [ ] El gancho se entiende sin sonido y en los primeros 3 segundos.
- [ ] Cada imagen llega con su palabra; los subtítulos coinciden con la voz.
- [ ] Ania aparece una sola vez a la vez, sin saltos entre escenas.
- [ ] Nada tapa los subtítulos, el logo ni el texto legal, en las dos versiones.
- [ ] La voz se escuchó completa: nombres, números y onomatopeyas bien pronunciados.
- [ ] Leyendas legales, condiciones de la promoción y fuentes, según la sección 9.
- [ ] Datos sin confirmar marcados como «pendiente» en el texto legal, nunca inventados.

---

## 7. Referencia técnica

### 7.1 Motor común (`herramientas/motor.js`)

- **`window.CONFIG`:**
  - `sprites`: ruta a `marca/annia/sprites/`;
  - `legal`: texto legal fijo abajo;
  - `precargar`: imágenes a cargar antes de empezar. Con Ania articulada, agrega `...Ania.imagenes(ruta)`.
- **Utilidades que recibe `arrancar`** (objeto `M`):
  - Medidas y formato: `W`, `H`, `V` (true en vertical), `F(a, b)`.
  - Colores de la marca: `COL`.
  - Curvas de movimiento: `lerp`, `prog`, `eOut`, `eIn`, `eIO`, `eBack`; `pop(t, t0, d)` para aparecer con rebote y `out(t, t1)` para desaparecer.
  - Dibujo SVG: `G(padre, html)`, `tr(el, x, y, escala, giro)`, `op(el, opacidad)`, `txt(...)`, `pill(...)` para rótulos con fondo; `scene()` crea una escena con capa de fondo y de frente, y `show(escena, opacidad, transformación)` la muestra.
  - Voz: `T`, `inicio`, `fin`, `eyesAt(t)`, `mouthAt(t)`, `bocaAt(t)`. `bocaAt` da la boca de Ania en cada cuadro: sigue la voz sonido por sonido si `datos.js` trae `visemas`; si no, imita el ritmo de sus videos originales.
  - Números aleatorios repetibles: `setSeed`, `rnd`.
  - Poses fijas antiguas: `actor('pose3')` y `NOSE`/`FOOT1` como puntos de anclaje.
- **Lo que devuelve `frame(t)`:** `logo` (opacidad de la placa del logo), `legal` (opacidad del texto legal), `subs` (false para ocultar subtítulos) y `shake` (temblor de cámara en píxeles).
- **Posiciones fijas:**

| Elemento | 16:9 | 9:16 |
|---|---|---|
| Subtítulos | arriba en y=818, ancho 1500 (x=210), letra 58 | arriba en y=1215, ancho 980, letra 64 |
| Texto legal | pegado abajo, ancho 1620 | arriba en y=1458, ancho 960 |
| Logo | esquina superior izquierda (44, 34) | (56, 150) |

  La palabra que se está diciendo sale en amarillo `#FFD93D`, con contorno azul oscuro.

### 7.2 Ania articulada (`marca/annia/ania.js`)

Guía completa en `marca/annia/ania.md`. Lo básico:

```js
const a = Ania(svgPadre, { sprites: '../../marca/annia/sprites/' });
a.pose({ t, ojos: eyesAt(t), boca: mouthAt(t), izq: 'saludo', der: 'bolsa' }).place(x, yPies, escala);
```

- **Escala:** ~0.37–0.41 en 16:9 y ~0.42–0.48 en 9:16. `(x, y)` es el punto entre los pies.
- **Diseño (3 dic):** patitas en el estilo de los dibujos originales (dedos redondeados, uñitas, almohadilla, nudillos y contorno fino), cuello corto (la cabeza va 50 unidades más abajo que antes) y bata que siempre cubre la cadera, también al caminar.
- **Brazos** (`izq`, `der`): `abajo`, `saludo`, `explica`, `presenta`, `senalar`, `pulgar`, `cadera`, `celebra`, `bolsa`, `pensar`, o `[hombro°, codo°, mano, ángulo°]`. Las manos son `abierta`, `suave` (mano natural al hablar), `relajada`, `puno`, `senala` (o `uno`), `dos`, `tres`, `cuatro`, `pulgar` y `bolsa`. Son articuladas: al cambiar de mano los dedos se doblan y se estiran poco a poco, y la mano se queda un poco atrás cuando el brazo gira rápido. Ficha: `marca/annia/hoja-manos.png`. `wigI`/`wigD` suman un balanceo para saludar.
- **Piernas** (`pIzq`, `pDer`): `de_pie`, `paso`, `sentado`, `cuclillas`, `cruzada`, o `[cadera°, rodilla°, escala del muslo]`. `piernas: false` las oculta (sentada en la motoneta).
- **Caminar:** `Ania.caminar(fase)` da piernas, brazos, rebote y vaivén para un paso.
- **Expresión:**
  - `ojos`: `abiertos`, `medio`, `cerrados`, `guino`.
  - `boca`: una de las 11 bocas sacadas de los videos originales de Ania, con colmillos y lengua (`Ania.BOCAS`). Con el motor, `bocaAt(t)` la hace hablar con el ritmo de sus videos (detalle en `marca/annia/sprites/bocas/LEEME.md`). Un número 0–4 sigue funcionando.
  - `tilt`: ladeo de la cabeza.
  - `enfasis` (0–1): asiente para remarcar una palabra.
  - `orejas`: grados, o `[izq, der]`.
  - `estira`: estirar o aplastar.
- **Movimiento natural automático** si pasas `t` en cada cuadro: inercia, respiración, peso, tics de orejas, cabeza con retraso, bata y cola con vuelo.
- **Accesorios:** `estetoscopio`, `gafete`, `sombra`.
- **Puntos útiles:** `a.mano(i, x, y)` y `a.cabeza()` dan coordenadas en pantalla, para que un objeto salga de su mano.

### 7.3 Motoneta (`marca/annia/moto.js`)

```js
const m = Ania.moto(gDetras, gDelante);   // gDetras se dibuja antes que Ania y gDelante después
m.place(x, piso + 280 * escala, escala, distanciaRecorrida, t, opacidad);
ania.pose({ piernas: false, der: [41, 64, 'puno', 100], ... }).place(x, piso + 280 * escala, escala);
```

Con el mismo `(x, y, escala)`, Ania queda sentada con una pata en el manubrio. Las ruedas giran según la distancia; hay humo, líneas de velocidad y una bandera que ondea.

### 7.4 Señor Rodrigo (`marca/personajes/rodrigo.js`)

```js
const r = Rodrigo(svgPadre);
r.pose({ izq: 'gol', der: 'tarjeta', ojos: 'feliz', cejas: 'alegre', boca: 'grito' }).place(x, yPies, escala);
```

- **Brazos:** `abajo`, `gol`, `tarjeta` (credencial arriba), `pulgar`, `mostrar`, `saludo`, `cadera`, o `[hombro, codo, mano, ángulo]`.
- **Piernas** (`pIzq`, `pDer`): `de_pie`, `sentado`, `cuclillas`, `aire`, `patada`, `recogida`.
- **Expresión:**
  - `ojos`: `abiertos`, `medio`, `cerrados`, `feliz`, `guino`, `mareado` (con `giro`), `dolor`, `sorpresa`.
  - `cejas`: `normal`, `dolor`, `arriba`, `alegre`, `duda`, `serio`.
  - `boca`: `cerrada`, `sonrisa`, `o`, `grito`, `dolor`, `ondulada`.
- **Accesorios:** `hielo`, `curita`, `sudor`, `sombra`, `gorro` (de dormir), `ojeras`, `termometro`.
- **Ropa:** `Rodrigo(svg, { ropa: 'pijama' })` lo viste con pijama azul cielo y pantuflas moradas; sin opción, con su playera amarilla.
- **Colocar:** `place` usa los pies como referencia; `placeC` usa la cadera, para giros en el aire.
- **Puntos útiles:** `mano(i, x, y)`, `cabeza()`, `pie(i)`.
- **Credencial genérica:** `Rodrigo.credencial(ancho)`. Es un dibujo propio; no usa el logo oficial del INAPAM.
- **La chilena completa,** cuadro por cuadro, está en `domicilio/animacion/index.html` (funciones `centroR`, `rotR`, `poseR`).

### 7.4 b Elenco de apoyo (`marca/personajes/persona.js`)

```js
const p = Persona(svgPadre, 'camila');   // 'lupita' | 'beto' | 'camila' | 'abraham' | 'daniela'
p.pose({ bebe: 'risa', ojos: 'feliz', habla: mouthAt(t) }).place(x, yPies, escala);
```

- **Misma API que el señor Rodrigo:** `pose`, `place`, `placeC`, `mano` y `cabeza`. La estatura de cada personaje ya va en la escala.
- **Hablar:** `habla` (0–4) mueve la boca y tiene prioridad sobre `boca`. Con el motor: `habla: mouthAt(t)` solo durante el turno de ese personaje. También funciona en el señor Rodrigo.
- **Opciones nuevas:** Camila carga a su bebé (`bebe: 'dormido' | 'despierto' | 'risa' | 'llora'`); Beto saca músculo (`musculo`), pone los puños al frente (`punos`) y puede llevar playera sin mangas (`Persona(svg, 'beto', { manga: 'sin' })`).
- **Detalle de expresiones, brazos y voces:** `marca/personajes/ELENCO.md`.

### 7.5 Captura y render

- `render_video.js` abre la página en Chromium a 1920×1080 o 1080×1920. Espera a que `window.READY` sea verdadero, llama a `renderFrame(t)` en cada cuadro a 30 fps y manda las capturas a ffmpeg (H.264, crf 18).
- **Tipografía:** Inter si está instalada; si no, la sans-serif del sistema. Es provisional: conviene definir la tipografía oficial de la marca.

### 7.6 Herramientas de sprites (solo si hay que regenerarlos)

- Los sprites ya están hechos en `marca/annia/sprites/`.
- Para regenerarlos:
  1. Exporta las poses de `poses-sin-fondo/*.svg` a PNG con Chromium (al doble, y la pose 3 al cuádruple), quitando antes el círculo rosa de fondo: un grupo con máscara de opacidad 0.3.
  2. Corre `bronkitose/herramientas/annia_sprites.py`.
- La Ania articulada solo usa las cabezas de la pose 3 (`pose3-cabeza-*.png`).

---

## 8. Estilo visual y de animación

Lo que se tomó de los videos de referencia (análisis completo en `referencias/analisis/` y guía visual en `guia-visual/index.html`).

**Los 4 videos de referencia:**

| Clave | Video | Formato | Uso |
|---|---|---|---|
| A | «Ya sabes por qué te suenan las tripas» | 9:16, 32 s | explicativo: técnica de animación |
| B | «Bolas de acero» (hipnagogia) | 9:16, 48 s | explicativo: técnica de animación |
| C | Spot de Ania «Día del Niño» | 16:9, 13 s | marca: aspecto de Ania y logo |
| D | Spot de Ania «Revisión gratis» | 16:9, 14 s | marca: aspecto de Ania y logo |

Los videos no están en el repositorio; los tiene el cliente.

**Segunda tanda de referencias de animación** (2 de diciembre de 2026; análisis completo en `referencias/analisis/05-referencias-animacion-2.md`):

| Clave | Video | Formato | Uso |
|---|---|---|---|
| R5 | «¿Por qué el gancho del metro está suelto?» | 9:16, 31 s | animación de fondo: un objeto que viaja entre escenas |
| R6 | «El AirTag es un detective en tu bolsillo» | 9:16, 57 s | animación de fondo: metáforas y datos grandes |
| R7 | «La viróloga que se curó con un virus» | 9:16, 63 s | animación de fondo: células, línea de tiempo y antes/después |
| R8 | «¿Por qué el fentanilo sienta tan bien?» | 9:16, 54 s | animación de fondo: emociones y órganos con cara, llave y cerradura |

De estas referencias se toma la técnica para ilustrar el tema **detrás de Ania**, que sigue siendo la protagonista que explica:

- **Fórmula:** gancho con pregunta o afirmación imposible, giro, de 3 a 6 pasos con una metáfora cada uno, dato grande con su fuente, remate y cierre.
- **Ritmo:** cambia algo cada 1 o 2 s y la escena cada 3 a 8 s; voz de ~200 ppm.
- **Transiciones sin cortes:** zoom a través de un objeto, acercamiento con desenfoque, destello de color, barrido con desenfoque de movimiento, y el objeto que viaja a la siguiente escena.
- **Recursos visuales:** órganos, células y emociones con cara; llave y cerradura; ondas de señal; etiquetas tipo píldora; contadores; líneas de tiempo; calendario; antes y después a escala.
- **Subtítulos de esas referencias:** palabra actual en blanco, anteriores en gris y palabra clave con recuadro de selección. Hoy el motor usa el amarillo; se puede cambiar si el cliente lo prefiere.

**Principios que usamos:**

- **Texto sincronizado con la voz:** subtítulos palabra por palabra y cada gráfico llega con la palabra que lo nombra.
- **Ningún plano quieto:** parpadeos, guiños, respiración, balanceos, cola y orejas.
- **Entradas y salidas:** aparecer con pop elástico (`pop`) y salir encogiéndose.
- **Pocos cortes secos:** enlazar con iris, zooms hacia dentro o fuera, deslizamientos de cámara, cortinillas (como la deportiva con el logo) y transformaciones de forma.
- **Una idea, un objeto visual:** reloj, sello, etiqueta de precio partida, marcador, credencial.
- **Cierre en la marca:** logo grande, lema, el servicio en un recuadro rojo y Ania despidiéndose con un guiño.
- **Rasgos propios:** de las referencias solo se toman principios (ritmo, sincronía, jerarquía), no personajes, planos ni textos.

**La sucursal** (`Noche.sucursal` en `nocturno/comun/noche.js`, desde el 18 de diciembre de 2026): es la misma fachada en todos los videos donde sale la farmacia, así que cualquier cambio se ve en todos. Tiene:
- letrero blanco con marco azul, franja roja y el logo;
- toldo de gajos rojos y blancos con su sombra;
- placas «FARMACIA» y «CONSULTORIO» y el neón «ABIERTO 24 H»;
- aparadores de vidrio con reflejos: anaqueles de medicinas a la izquierda; camilla, cortina y cartel con cruz del consultorio a la derecha;
- puerta de vidrio con jaladeras, dos lámparas, zócalo, macetas en las esquinas y banqueta con juntas.

El piso gris de esa escena mide 4000 de ancho y 1400 de alto, para que en vertical llegue hasta abajo y en horizontal cubra el lado de Ania.

---

## 9. Normatividad mexicana que aplica

Lo que se investigó y se aplicó en los guiones. Antes de publicar, el área regulatoria del cliente debe confirmar cada punto.

### 9.1 Remedios herbolarios y medicamentos (Bronkitose)

Reglamento de la Ley General de Salud en materia de Publicidad (RLGSMP):

- **«Consulte a su médico»** (art. 43): en voz y en pantalla.
- **Leyenda precautoria** (art. 45): la que fije COFEPRIS. Si no fijó ninguna: «Este producto no ha demostrado científicamente tener propiedades preventivas ni curativas».
- **Forma de las leyendas** (art. 10): al menos la cuarta parte de la duración, horizontales, en colores contrastantes; la hablada, al mismo ritmo y volumen que el anuncio.
- **Qué se puede decir** (arts. 44 y 45): solo el efecto sintomático de la etiqueta, sin «cura», sin usos ni dosis distintos de los autorizados, sin testimonios engañosos, sin promociones y sin caricaturas que induzcan a menores. Por eso Ania le habla a adultos.
- **Permiso** (art. 79, fr. IV): la publicidad al público requiere permiso de publicidad de COFEPRIS.
- **Mascota caricaturizada:** usar a Ania en publicidad de un remedio herbolario no tiene regla específica, pero roza el art. 44 (fracciones VI y VII). Debe aprobarlo el área regulatoria.
- Tabla completa con enlaces: `bronkitose/guion.md`, sección «Leyendas y requisitos».

### 9.2 Servicios médicos (consulta 24 h, INAPAM)

- **Médico responsable** (LGS art. 83 y RLGSMP art. 19): la publicidad de servicios médicos debe mostrar el nombre del médico, la institución que expidió su título y su número de cédula profesional.
- **Contenido** (RLGSMP arts. 6, 9, 16 y 18):
  - describir el servicio y cómo se accede;
  - sin exagerar ni prometer resultados (diagnóstico, curación);
  - las afirmaciones categóricas deben poder comprobarse (art. 87, fr. VI).
- **Permiso o aviso:** falta confirmar con COFEPRIS si este tipo de anuncio necesita permiso (art. 79, fr. I) o solo aviso (art. 86, fr. I).
- **Afirmaciones que hay que confirmar con la empresa:**
  - que el servicio existe en todas las sucursales donde se mostrará el video (si no, agregar «en sucursales participantes»);
  - que la farmacia está en el mismo lugar que el consultorio;
  - los precios vigentes.

### 9.3 Promociones (INAPAM a $25, domicilio sin costo extra)

- **Condiciones** (Ley Federal de Protección al Consumidor, arts. 46 a 48): indicar las condiciones, la vigencia y dónde aplica. Si no se dice la vigencia, se presume indefinida.
- **Domicilio:** además, días, zona de cobertura, monto mínimo y cómo se pide (teléfono o WhatsApp).
- **Credencial INAPAM:** es para personas de 60 años o más. Confirmar si la empresa tiene convenio con el INAPAM.

### 9.4 Marcas y personas

- **Club América:** usamos sus colores pero no el escudo, el uniforme oficial ni el nombre. Usarlos requiere autorización del club.
- **INAPAM:** no se usa su logotipo oficial; la credencial del video es un dibujo genérico.
- **Personas reales:** si el nombre de un personaje es de una persona real, hace falta su autorización por escrito.
- **Progela:** su nombre se escribe en texto simple, sin imitar su logotipo, hasta tener el logo oficial y su autorización.
- **Medicamentos sin cara:** en anuncios de medicamentos, las cápsulas y tabletas no llevan cara, para que el anuncio no se vea dirigido a niños. Los órganos sí pueden tenerla, como en las referencias.

### 9.5 Cómo se marca lo pendiente

El texto legal de cada anuncio (`legal` en `CONFIG`) dice «pendiente» en lo que falta. **Nunca inventar** números de cédula, permisos, precios ni condiciones.

Textos legales actuales:

- **Consulta 24 h:** «Médico responsable: nombre, institución que expidió el título y cédula profesional (pendientes) · Aviso de publicidad COFEPRIS: pendiente».
- **INAPAM:** «Consulta médica: $50. Con credencial INAPAM vigente: $25. Vigencia y sucursales participantes: pendientes · Médico responsable: … (pendientes) · Aviso de publicidad COFEPRIS: pendiente».
- **Domicilio:** «Servicio a domicilio sin costo extra, de 10:00 a.m. a 10:00 p.m. Días, zona de cobertura, monto mínimo y sucursales participantes: pendientes · Teléfono para pedidos: pendiente · Los medicamentos de venta con receta requieren receta médica · Aviso de publicidad COFEPRIS: pendiente».
- **Servicio nocturno:** «Consulta médica $50 (8:30 a.m. a 11:50 p.m.) · Servicio nocturno, de 11:50 p.m. a 8:30 a.m.: $100 · Precios de servicios médicos sujetos a cambio según el horario · Los medicamentos tienen el mismo precio en horario nocturno · Médico responsable, institución y cédula profesional: pendientes · Sucursales participantes: pendiente · Aviso de publicidad COFEPRIS: pendiente».
- **Progela:** «Consulte a su médico · Información general sobre cápsulas de gel blando; el efecto depende de cada medicamento · Aviso/permiso de publicidad COFEPRIS: pendiente · Disponibilidad de productos Progela en Farmacias 24 Horas: pendiente de confirmar».

---

## 10. Pendientes y mejoras abiertas

### Datos que ya dio el cliente

- **Ubicación:** todas las sucursales están en Ecatepec de Morelos (4 de diciembre de 2026).
- **Toma de presión:** $20; en turno nocturno, $30 (7 de diciembre de 2026). Se usa en los videos de diabetes y de la presión. Falta el horario del turno nocturno.
- **Curaciones y pastilleros** (18 de diciembre de 2026): sí hacen curaciones de quemaduras; no venden pastilleros.
- **Tomas en el consultorio** (14 de diciembre de 2026): glucosa $30 y presión $20; las hace el médico; las 24 horas en sucursales con médico. No se dice el nombre ni la cédula del médico.
- **Antibióticos:** en Farmacias 24 Horas solo se venden con receta, «por ley COFEPRIS» (14 de diciembre de 2026). Es el acuerdo publicado en el DOF el 27 de mayo de 2010.
- **Campaña visual:** calendario 2026-2027 de 29 sucursales, de 10:00 am a 3:30 pm, del 14 de noviembre de 2026 al 6 de marzo de 2027 (8 de diciembre de 2026). Está en `zanahorias/comun/calendario.js`. Falta: qué incluye y si tiene costo.

### Datos que debe dar el cliente (bloquean la publicación)

| Anuncio | Falta |
|---|---|
| Todos | Ortografía oficial: «Ania» o «Annia». Permiso o aviso de publicidad de COFEPRIS y su número. |
| Bronkitose | Etiqueta trasera: dosis por edad, edad mínima, contraindicaciones y si dice «sin azúcar». Leyenda precautoria de COFEPRIS. Quién tramita el permiso (CMD o Farmacias 24 Horas). Visto bueno para usar a Ania en un remedio herbolario. Render o foto limpia de la caja y el frasco. Escuchar la pronunciación de «Bronkitose Mielimón-Saz» y «¡Achú!». |
| Consulta 24 h | Médico responsable: nombre, institución del título y cédula. Confirmar que todas las sucursales tienen consulta 24 h y que la farmacia está en el mismo lugar. |
| INAPAM | Precio regular vigente ($50) y precio con credencial ($25 total). Vigencia y sucursales. Convenio con el INAPAM. Médico responsable. Permiso para usar el nombre «Rodrigo Durán» si es real. |
| Domicilio | Días, zona de cobertura, monto mínimo y sucursales. Teléfono, WhatsApp o app para pedidos (conviene que Ania también lo diga). Cómo se maneja la receta en el reparto. |
| Elenco | Confirmar cuál «Rick» es la de los «me gusta» del cliente. Derechos de uso comercial de las voces públicas de Fish Audio (sobre todo «Rick», que imita a un personaje y a su actor de doblaje); alternativa: voces originales diseñadas en Fish Audio, que requieren que el cliente confirme los derechos. Autorización por escrito de la persona de las fotos en que se basa Beto, si se le reconoce. Visto bueno regulatorio a cada guion con Abraham o Daniela. |
| Servicio nocturno | Médico responsable y cédula. Confirmar precios, horarios (¿$50 de 8:30 a.m. a 11:50 p.m.?), que todas las sucursales tienen servicio nocturno y farmacia ahí mismo, y si el descuento INAPAM aplica de noche. Visto bueno a la mención del 9-1-1 (versión larga). Escuchar la voz (`drama-3`) y confirmar que suena a DULA PRO. |
| Progela | Autorización de Progela para usar su nombre y su logotipo oficial. Confirmar que sus productos se venden en Farmacias 24 Horas. Pronunciación de «Progela». Revisión médica y regulatoria de las frases comparativas («menos de la mitad del tiempo», «se traga fácil», «lo cuida del aire y la humedad»). |
| Genéricos | Confirmar con el área regulatoria si basta con «Consulta a tu médico» en voz y en el cierre, porque el cliente pidió quitar el recuadro legal. Confirmar que todas las sucursales tienen medicamento genérico (si no, «en sucursales participantes»). Aviso de publicidad COFEPRIS. Revisión médica y regulatoria de las frases comparativas («la misma sustancia, en la misma cantidad», «la misma medicina… sin pagar el apellido», «se comporta igual en tu cuerpo»). Escuchar la voz acelerada. |
| Tronarse los dedos | Visto bueno médico de los datos y de los avisos de salud (no lleva texto legal en pantalla, por decisión del cliente). Escuchar las voces de Ania, doña Lupita y el señor Rodrigo. |
| Banqueta | Precio de la glucosa en el turno nocturno. Revisión del uso de la cartulina real. Confirmar que la lanceta se abre frente al paciente. |
| Antibióticos | Visto bueno médico de los datos y de cuándo ir al médico. Escuchar el estornudo del señor Rodrigo. |
| Presión | Visto bueno médico de los datos y de los consejos (qué hacer si te mareas, señales de alarma y 9-1-1). Horario del turno nocturno de la toma de presión y si todas las sucursales la ofrecen. Escuchar las voces. |
| Presentación | Confirmar en qué sucursales hay laboratorio de análisis clínicos y servicio a domicilio (si no es en todas, agregar «en sucursales participantes»). Escuchar la voz. |

### Mejoras de producción sugeridas

- **Pasar a la Ania articulada** los anuncios de Bronkitose, consulta 24 h e INAPAM, que aún usan las poses fijas.
- **Regenerar con las manos articuladas** los anuncios que ya usan la Ania articulada (chilena, demostraciones): siguen funcionando, pero sus videos se hicieron con las manos anteriores.
- **Música de fondo:** ningún anuncio la tiene. El de la chilena tiene efectos y multitud.
- **Revisar la mezcla de la chilena de oído.** Claude no puede escuchar el audio: los niveles se ajustaron por medición.
- **Tipografía oficial de la marca** en lugar de Inter o sans-serif.
- **INAPAM:**
  - en vertical, el texto legal ocupa 4 renglones;
  - hacia el segundo 32, el corazón se cruza un instante con el logo.
- **Unir esta rama a `main`** en GitHub cuando el equipo lo apruebe.

---

## 11. Historial de la conversación

Resumen cronológico de lo que pidió el cliente y lo que se entregó.

1. **Análisis de 4 videos de referencia** (30 nov):
   - Pidió analizarlos cuadro por cuadro para planear un video animado original.
   - Condiciones: no inventar detalles, no instalar ni subir videos a servicios externos sin autorización, no escribir guion todavía. Se eligió el modelo *medium* de Whisper para transcribir.
   - **Entregado:** 4 informes y un comparativo (`referencias/analisis/`).
2. **Guía visual** del análisis: publicada como página y copiada en `guia-visual/index.html`.
3. **Primer guion:**
   - Con la foto de la caja de Bronkitose, explicó que Ania es la mascota de la empresa: protagonista y narradora, con su propia animación. Las transiciones y la animación explicativa se toman de los videos explicativos.
   - Pidió investigar el producto y el público, un gran gancho, menos de 3 minutos y muy entretenido.
   - **Entregado:** el guion de Bronkitose (`bronkitose/guion.md`).
4. **Normas, fuentes y formatos:** pidió respetar todas las normas, poner las fuentes al final y hacer versión 16:9 (sucursales) y 9:16 (redes).
5. **Recursos de marca:** envió los 5 logos, las 6 poses de Ania y el archivo `.ai`; luego pidió clonar el repositorio. Antes preguntó si Ania iba a caminar y mover manos y ojos, y si podíamos diseñar sus movimientos sin el diseñador.
6. **Voz:**
   - Pidió esperar a que la voz estuviera lista y canceló una acción que se adelantó.
   - Luego indicó usar su voz clonada **DULA** en Fish Audio.
   - **Entregado:** el anuncio de Bronkitose en 16:9 y 9:16 (v1, 80 s).
7. **Consulta médica 24 horas:** pidió un segundo anuncio de prueba, con buen gancho y voz de DULA. **Entregado:** `consulta-24h/` (v1).
8. **INAPAM:** pidió el anuncio de la consulta de $50 a $25 con credencial INAPAM, con un avatar nuevo, don Rodrigo Durán (unos 60 años, bigote, canoso, playera del Club América). **Entregado:** `inapam/` (v1) y el personaje.
9. **La chilena:** dio la idea cómica del estadio, la chilena, la lesión y el servicio a domicilio de 10 a 22 h, con sonido de estadio, y pidió mejorarla y completarla. Mandó la imagen de Ania en moto como apoyo. **Entregado:** `domicilio/` (v1).
10. **Ania articulada:** pidió diseñar a Ania para que pudiera moverse, caminar, sonreír y mover las manos. **Entregado:** `marca/annia/ania.js` y la demostración `ania-demo/`.
11. **Movimientos naturales, perfiles, espalda y 3D:**
    - Pidió movimientos más naturales (no de títere), Ania de perfil y de espaldas, y una versión 3D.
    - Se instaló Blender y se entregaron las tres cosas.
12. **Descarte (1 dic):** pidió descartar el 3D, los perfiles y la espalda, y seguir solo con Ania 2D de frente con las articulaciones naturales. Se borraron del repositorio; siguen en el historial de git.
13. **Prueba de Ania mejorada:** pidió una prueba de Ania 2D mejorada por Claude. **Entregado:** `ania-prueba/` con orejas que se mueven, estirar y aplastar, cabeza con retraso, bata con vuelo y gestos al hablar.
14. **Proporciones del cuerpo:** pidió piernas más anchas arriba y cintura marcada, como en los dibujos originales, con diseño de serie animada. **Entregado:** el cuerpo nuevo y la prueba v2.
15. **Chilena v2:** pidió el video de la chilena con esta versión de Ania y la voz de DULA. **Entregado:** `domicilio/pruebas/*-v2.mp4`.
16. **Este archivo** (2 dic): para que el equipo genere videos con los recursos.
17. **Kit de la mascota** (2 dic): un ZIP con los diseños de Ania para usarlos en un chat de Claude (`marca/annia/kit-doctora-ania.zip`).
18. **Bocas y lentes** (2 dic):
    - Envió 4 videos originales de Ania y pidió extraer el movimiento de la boca, los colmillos y la lengua para los videos futuros. **Entregado:** 11 bocas y su ritmo (`marca/annia/sprites/bocas/`).
    - También pidió guardar el modelo con lentes como referencia. **Entregado:** `marca/annia/referencias/lentes/`.
19. **Más referencias de animación** (2 dic): envió 4 videos explicativos (metros, AirTag, virus que cura, placer) como referencia para las animaciones de fondo; Ania sigue siendo la protagonista que explica.
20. **Últimos ajustes de diseño y voz nueva** (3 dic): pidió mejorar las manos (en algunas tomas no se veían naturales), acortar el cuello, que la bata quede encima de la cadera, y usar la nueva voz **DULA PRO** de ahora en adelante en todos los videos. **Entregado:** patitas redibujadas en el estilo del original, cuello más corto, bata que cubre la cadera, y la prueba `ania-prueba/pruebas/*-v4.mp4` con DULA PRO.
21. **Cápsulas de gel Progela** (3 dic): pidió un video corto de prueba para redes, con las últimas referencias de animación, en el que Ania explique cómo funcionan las cápsulas de gel de Progela, sus beneficios y sus ventajas frente a las tabletas comprimidas y otras cápsulas, con un gancho fuerte. **Entregado:** `progela/` (v1, 44.5 s, DULA PRO), con las fuentes en `progela/guion.md`.
22. **Boca sincronizada** (3 dic): pidió que la boca y la lengua se sincronicen más con la voz. **Entregado:**
    - `herramientas/visemas.py`: alinea cada letra con la voz y elige la boca de cada cuadro;
    - integrado en `preparar_locucion.sh` y en `bocaAt` del motor;
    - Progela v2 y una prueba de cerca de la cara (`progela/pruebas/progela-prueba-boca-16x9-v1.mp4`).
23. **Más gestos de boca y manos con posiciones intermedias** (3 dic):
    - Preguntó si se podían diseñar más gestos de boca y lengua para que se vea más natural, y pidió también posiciones intermedias para las manos.
    - Se hizo una boca vectorial articulada (Progela v3). **El cliente la descartó y se queda con la boca anterior** (las 11 bocas originales sincronizadas).
    - **Aprobó las manos articuladas:** los dedos se doblan poco a poco y hay manos nuevas (`suave`, `dos`, `tres`, `cuatro`). Hoja: `marca/annia/hoja-manos.png`.
    - **Entregado:** Progela v4 con la boca anterior y las manos nuevas.
24. **Servicio médico nocturno y farmacia 24 horas** (3 dic):
    - **Pedido:** un anuncio con gancho cómico; consulta $50, de 11:50 p.m. a 8:30 a.m. $100, el medicamento al mismo precio de noche y servicios médicos sujetos a cambio de precio según el horario.
    - **Voz:** DULA PRO feliz y emocionada, que no suene robótica.
    - **Versiones:** la vertical más corta para redes y la horizontal más larga y explicativa para las salas de espera. Don Rodrigo, como apoyo, a criterio de Claude.
    - **Entregado:** `nocturno/` con los borreguitos de don Rodrigo; vertical de 32 s y horizontal de 101 s, voz con el modelo `drama-3`.
25. **Oído por medición** (3 dic): preguntó si Claude podía descargar una herramienta para escuchar el audio.
    - No existe: Claude no tiene oído.
    - **Entregado:** `herramientas/escuchar_voz.py`, que verifica si es la misma voz (WavLM), mide la entonación y dibuja la curva de entonación.
    - Se descartó un detector de emociones por poco confiable. El calificador de naturalidad UTMOS quedó bloqueado por permisos, porque ejecuta código descargado de GitHub.
26. **Elenco con voces** (3 dic):
    - **Pedido:** crear personajes para los próximos videos, cada uno con una voz de Fish Audio; al «tío Ligo» (se entendió tío Rigo, don Rodrigo) la voz «Rick» de sus «me gusta». Los demás, a criterio de Claude.
    - **Entregado:** doña Lupita, Beto, Marisol y don Chema (`persona.js`), y don Rodrigo con bocas para hablar; guía `marca/personajes/ELENCO.md`, ficha y video de presentación `elenco/`.
27. **Prueba de interacción** (3 dic): pidió ver cómo interactúan los personajes con Ania.
    - **Entregado:** `interaccion/` (16:9, 48 s). Doña Lupita lleva a don Rodrigo empujándolo; Ania lo ausculta con el estetoscopio; Marisol le pasa la bolsa; risas, miradas y reacciones.
    - Se agregó `herramientas/armar_dialogo.py` para anuncios con diálogo.
28. **Elenco nuevo** (3 dic): «don Rodrigo» pasa a llamarse solo «señor Rodrigo» y conserva su voz; doña Lupita se queda igual; se descartan Beto (hipocondriaco), Marisol y don Chema.
    - **Pedido:** diseñar a Abraham (6), Daniela (6), Camila (unos 30, con bebé en brazos) y Beto (27, deportista, con dos fotos de referencia). Sin videos de prueba, solo el diseño para los próximos anuncios. Las voces, a criterio de Claude.
    - **Entregado:** los cuatro en `persona.js` (bebé con cuatro estados, poses `musculo`, `punos`, `cargar` y `abrazar`, playera sin mangas para Beto), ficha nueva `elenco-ficha.png`, muestras en `marca/personajes/voces/` y guía `ELENCO.md`.
    - **Voces:** elegidas por medición. A Camila se le cambió la voz «Mexicana» por «Mujer», porque la descripción de la primera en Fish Audio parece de un anuncio engañoso. A Abraham se le cambió por una que no se parece a Ania ni a Daniela.
    - Las fotos de referencia de Beto no se guardaron en el repositorio.

29. **¿Genérico o de patente?** (3 dic): mandó un video de otra farmacia y pidió uno «muy similar» explicado por Ania, en los dos formatos: la vertical más corta y la de pantallas más larga y detallada. También pidió agregar que en Farmacias 24 Horas hay medicamento genérico.
    - **Entregado:** `genericos/`, con la vertical de 37.6 s y la horizontal de 119.6 s.
    - Se tomaron la idea y las metáforas visuales; el guion y los dibujos son propios.
    - La primera toma de la versión corta duró 52.8 s; se recortó el texto y se volvió a generar.
30. **Genéricos sin recuadro legal** (4 dic): pidió quitar de las dos versiones el recuadro blanco del texto legal («Consulte a su médico…»). Hecho en los videos `v2`; «Consulta a tu médico» se conserva en la voz y en el cierre.
31. **Video viral: «¿Tronarte los dedos da artritis?»** (4 dic): pidió un video viral de un tema médico interesante, explicado por Ania, con buen gancho, en las dos versiones y sin aviso legal. El tema lo eligió Claude.
    - **Entregado:** `truenos/`, con la vertical de 37.3 s y la horizontal de 119.8 s, y diálogo de tres voces.
    - Datos verificados: Unger, el Ig Nobel 2009, el estudio de más de 200 personas, la resonancia magnética de 2015 y los unos 20 minutos para volver a tronar.
32. **Presentación para la cuenta nueva** (4 dic): pidió un video solo vertical, el primero de una cuenta nueva de redes (sin nombrar la red social). Ania se presenta y dice rápido los servicios: consulta 24 horas (consultar disponibilidad en sucursal), laboratorio de análisis clínicos y servicio a domicilio.
    - **Entregado:** `presentacion/`, de 20.8 s, sin texto legal. La condición de la consulta va en su tarjeta.
    - **Gancho:** «¿Una gata… doctora? ¡Así es!».
33. **Foto de perfil** (4 dic): pidió una imagen para el perfil de la red social con el logo y Ania. **Entregado:** `marca/redes/perfil-ania-1080.png` (1080 × 1080), Ania de medio cuerpo saludando con estetoscopio y el logo en una placa blanca; todo cabe en el círculo central.
34. **Ecatepec de Morelos** (4 dic): pidió agregar al principio de la presentación que todas las sucursales están en Ecatepec de Morelos. Hecho en la v2 (25 s): etiqueta con un pin desde el primer cuadro y Ania lo dice justo después del gancho.
35. **Campaña de TikTok** (4 dic): pidió una campaña de marketing para TikTok. **Entregado:** `campana-tiktok/plan.md`, con la idea («La doctora gata de Ecatepec», #AniaTeLoExplica), los 4 pilares de contenido, un calendario de 4 semanas desde el 7 de diciembre (con los videos ya hechos y los nuevos), el banco de ideas, la comunidad, la pauta, las métricas, los cuidados legales y los datos que faltan del cliente.
36. **Chilena y borreguitos corregidos, solo verticales** (4 dic): pidió las dos con las correcciones que se le habían propuesto, pero solo en 9:16.
    - **Correcciones:**
      - dicen «señor Rodrigo» en lugar de «don Rodrigo»;
      - ya no llevan el recuadro legal.
    - **Entregado:**
      - `domicilio/pruebas/domicilio-chilena-9x16-v3.mp4`, de 45.6 s, con voz nueva de DULA PRO en lugar de la DULA anterior;
      - `nocturno/pruebas/nocturno-redes-9x16-v2.mp4`, de 32.2 s.
    - Los datos del servicio siguen como los dio el cliente, pendientes de confirmar.
37. **Descripción para publicar los borreguitos** (7 dic): pidió descripción y hashtags. Se le dio el texto con gancho, precios, «📍 Ecatepec de Morelos», «Consulta disponibilidad en tu sucursal» y 5 hashtags (#AniaTeLoExplica #Ecatepec #Edomex #FarmaciaDeNoche #ConsultaMedica). Se le recordó que los precios están pendientes de confirmar por escrito.
38. **Temas de mito o verdad** (7 dic): pidió temas para videos virales que se liguen con Farmacias 24 Horas. Se le dieron 10, distintos de los del plan de la campaña:
    - el susto y la diabetes;
    - el chile y las úlceras;
    - la pasta de dientes en las quemaduras;
    - «me dio un aire»;
    - el refresco para la diarrea;
    - el sangrado de nariz;
    - la regla de los 5 segundos;
    - las zanahorias y la vista;
    - las medicinas caducas;
    - el bistec en el ojo morado.
    - **Serie propuesta:** «Lo que decía doña Lupita».
39. **¿Un susto te puede dar diabetes?** (7 dic): eligió el tema 1, en las dos versiones y sin avisos legales. **Entregado:** `diabetes/`, con la vertical de 46.5 s y la horizontal de 174 s, y diálogo de tres voces.
40. **Diabetes con chequeo y toma de presión** (7 dic): «Están perfectos, solo agrega al final que también contamos con toma de presión en $20 (turno nocturno en $30)», resaltando que lo mejor es hacerse estudios de chequeo, en las dos versiones.
    - **Entregado:** la v2, de 56.7 s y 187 s.
    - Solo se volvió a grabar el final de Ania.
    - **Dato nuevo del cliente:** toma de presión a $20, y a $30 en turno nocturno.
41. **Descripción para publicar el video de la diabetes** (8 dic): pidió descripción y hashtags. Se le dio el texto con el gancho, el dato de ENSANUT 2022, la invitación a los estudios de chequeo, la toma de presión ($20; turno nocturno, $30), «📍 Ecatepec de Morelos» y 5 hashtags (#AniaTeLoExplica #MitoOVerdad #Diabetes #Ecatepec #Edomex).
42. **Las zanahorias y la vista** (8 dic): pidió el tema 8 en las dos versiones, con la campaña visual en la liga y el calendario que adjuntó (PDF) al final por unos 30 segundos. **Entregado:** `zanahorias/`, con la vertical de 85.8 s y la horizontal de 155.1 s, las dos con 30 s de calendario.
43. **El señor Rodrigo en el respaldo** (8 dic): el cliente notó que el señor Rodrigo se veía sentado en el respaldo del sillón.
    - **Corrección en la v2 de las zanahorias:**
      - el sillón se dibuja en capas (respaldo, cojín, personaje, descansabrazos), con `TrDib.sillonCojin` y `sillonBrazos`;
      - la cadera va sobre el cojín;
      - el sillón quedó en proporción;
      - en vertical, los subtítulos van arriba durante la sala.
    - Los videos largos de los dedos y de la diabetes se corrigieron el 9 de diciembre (las cortas, todavía no).
44. **Gancho nuevo para la corta de las zanahorias** (8 dic): pidió «algo que llame más la atención».
    - **Entregado:** la v3 vertical:
      - expediente «ULTRASECRETO» desde el primer cuadro;
      - «¡Tu abuelita cayó en un engaño de guerra!», con el sello «¡ENGAÑO!»;
      - «Esa idea se hizo famosa hace más de 80 años… para esconder un secreto militar».
    - Solo se grabaron las dos frases nuevas (198 créditos).
45. **Ania con lentes y calendario recortado** (8 dic): pidió los 2 videos de las zanahorias con Ania con lentes («solo para estos videos debido al contexto») y quitar del calendario las fechas anteriores al martes 8 de diciembre.
    - **Entregado:** corta v4 y larga v3.
    - Se agregó la opción `lentes: true` a `marca/annia/ania.js`.
    - El calendario quedó con 23 sucursales en 3 páginas.
46. **Descripción para publicar el video de las zanahorias** (8 dic): pidió descripción y hashtags. Se le dio el texto con el gancho, la historia del radar (con «según se cuenta»), la vitamina A, la campaña visual de 10:00 a.m. a 3:30 p.m., la invitación a ver el calendario al final, «📍 Ecatepec de Morelos» y 5 hashtags (#AniaTeLoExplica #MitoOVerdad #SaludVisual #Ecatepec #Edomex). No se dijo si la campaña tiene costo, porque está pendiente.
47. **Versiones para pantallas con los últimos ajustes** (9 dic): pidió solo las horizontales de genéricos, dedos, borreguitos, diabetes y zanahorias.
    - **Genéricos v2 y zanahorias v3:** ya tenían todo; se volvieron a mandar.
    - **Borreguitos v2:** voz nueva con «señor Rodrigo» (1,559 créditos), sin recuadro legal, y el letrero «¡YA, SEÑOR RODRIGO…!».
    - **Dedos v2 y diabetes v3:** el señor Rodrigo sentado en el cojín.
48. **Más ideas de mitos de salud** (13 dic): se le propusieron 8 temas nuevos:
    - los bizcos;
    - «se me bajó la presión», con la toma de presión a $20/$30;
    - el piso frío y los riñones;
    - el agua oxigenada;
    - el jugo de toronja con medicinas;
    - «me vacuné y me dio gripa»;
    - el agua con limón para «desintoxicar»;
    - la vitamina C y la gripa.
    - **Elenco:** pidió que en los mitos solo salgan Ania (que explica), el señor Rodrigo y doña Lupita (regla 18). Los favoritos propuestos son la presión, los bizcos y el piso frío.
49. **«¡Se me bajó la presión!»** (13 dic): eligió el tema 2, en las dos versiones, sin avisos legales y solo con Ania, el señor Rodrigo y doña Lupita.
    - **Gancho:** el señor Rodrigo, mareado, pide su refresco y su sal; Ania: «¡Alto, doña Lupita! ¿Y si no es la presión baja?». Remate: doña Lupita le mide la presión, sale 150/95 y le quita la sal.
    - **Liga:** toma de presión $20; turno nocturno, $30. En la larga, también «tenemos médico para revisarte».
    - **Entregado:** `presion/pruebas/presion-redes-9x16-v1.mp4` (50.8 s) y `presion-sala-16x9-v1.mp4` (139 s). 2,810 créditos de voz.
50. **Descripción para publicar el video de la presión** (13 dic): pidió descripción y hashtags. Se le dio el texto con el gancho («¡Alto! Antes del refresco y la sal…»), las causas del mareo, «casi la mitad no lo sabe» (ENSANUT 2022), «¡mídela!», la toma de presión $20 y $30 en turno nocturno, el aviso del 9-1-1, una invitación a etiquetar, «📍 Ecatepec de Morelos» y 5 hashtags (#AniaTeLoExplica #MitoOVerdad #PresiónArterial #Ecatepec #Edomex). No se dio el horario del turno nocturno, porque está pendiente.
51. **Ideas de mitos sobre gripa y resfriado** (14 dic): se le propusieron 8 temas, todos con Ania, el señor Rodrigo y doña Lupita:
    - el pelo mojado o el chiflón;
    - el antibiótico para la gripa;
    - sudar la calentura con tres cobijas;
    - los mocos verdes;
    - juntar dos antigripales (paracetamol repetido);
    - «nomás es una gripita» (gripa contra influenza y señales de alarma);
    - el caldo de pollo;
    - la vitamina C y «me vacuné y me dio gripa» (ya estaban en la lista anterior).
    - Los favoritos propuestos: el antibiótico, las tres cobijas y los mocos verdes. Falta confirmar si las sucursales aplican la vacuna contra la influenza.
52. **¿Antibiótico para la gripa?** (14 dic): eligió el tema 2 y confirmó que en Farmacias 24 Horas los antibióticos solo se venden con receta («por ley COFEPRIS»).
    - **Gancho:** el señor Rodrigo estornuda y presume las pastillas que le sobraron al compadre; doña Lupita: «¡esos curan todo!»; Ania: «¡Alto ahí!».
    - **Entregado:** `antibioticos/pruebas/antibioticos-redes-9x16-v1.mp4` (64.6 s) y `antibioticos-sala-16x9-v1.mp4` (154.6 s). 3,532 créditos de voz.
53. **Descripción para publicar el video de los antibióticos** (14 dic): pidió descripción y hashtags. Se le dio el texto con el gancho del estornudo, «virus contra bacterias», el insecticida y el ratón, las superbacterias, «nunca te tomes los que le sobraron a otro», «solo con receta» y «médico para revisarte» (sin decir «24 horas»), una invitación a etiquetar, «📍 Ecatepec de Morelos» y 5 hashtags (#AniaTeLoExplica #MitoOVerdad #Antibióticos #Ecatepec #Edomex).
54. **Puesto de banqueta con tomas de glucosa y presión** (14 dic): mandó una foto de un letrero afuera de una sucursal («Tomas de glucosa $30 · Presión $15 · Lunes a viernes»), de personas ajenas a la farmacia. Pidió opciones de video con humor ácido que hagan burla de eso y resalten que en el consultorio esos servicios los hace un profesional de la salud con cédula.
    - **Opciones propuestas:** «¡Me ahorré cinco pesos!»; la toma en banquito contra las reglas para medir bien (espalda apoyada, pies en el piso, sin hablar); el documental del «consultorio de banqueta»; el infomercial «glucosa con vista a la calle»; «¿quién te picó el dedo?» (lanceta nueva y su desecho).
    - **Cuidados:** no mostrar la foto, la sucursal ni a esas personas; burlarse de la práctica, no de alguien; no afirmar que hacen algo ilegal o sucio, sino preguntar; no competir por precio (su presión cuesta $15 y la nuestra $20).
    - **Pendiente del cliente:** precio y horario de la toma de glucosa en el consultorio, quién hace las tomas y, si el anuncio lo pide, nombre y cédula del profesional. La foto no se guardó en el repositorio.
55. **Video «Tu salud no es tianguis»** (14 dic): eligió juntar las opciones 1 y 2, con la imagen real de la cartulina. Datos: glucosa $30, presión $20, 24 horas en sucursales con médico, las hace el médico, sin nombre ni cédula en el anuncio.
    - **Entregado:** `banqueta/pruebas/banqueta-redes-9x16-v1.mp4` (71.2 s) y `banqueta-sala-16x9-v1.mp4` (125.2 s). 2,930 créditos de voz.
56. **Correcciones del video de la banqueta (v2)** (14 dic):
    - el señor Rodrigo ya no tiene la credencial INAPAM en la mano (era la mano «tarjeta»; ahora sostiene la moneda);
    - el banquito queda detrás del señor Rodrigo, más ancho que su cadera, y él con las manos en las rodillas;
    - consultorio nuevo: camilla, bata colgada, diplomas, reloj, repisa, escritorio con computadora, silla con respaldo y contenedor rojo para lancetas;
    - **regla nueva (19):** sin «viejo» ni «vieja». Se volvieron a grabar «¡Lupita! Me tomaron la presión…» y «¡Ay, Rodrigo! Te ahorraste 5 pesos…» (274 créditos).
    - **Entregado:** `banqueta/pruebas/banqueta-redes-9x16-v2.mp4` y `banqueta-sala-16x9-v2.mp4`.
57. **Descripción para publicar el video de la banqueta** (14 dic): pidió descripción y hashtags. Se le dio el texto con el «¿te ahorraste 5 pesos?», las preguntas (¿cédula?, ¿espalda apoyada?, ¿ya habías comido?), «tu salud no es tianguis», las tomas con el médico en el consultorio (presión $20, nocturno $30; glucosa $30; 24 h en sucursales con médico), una invitación a etiquetar, «📍 Ecatepec de Morelos» y 5 hashtags (#AniaTeLoExplica #TuSaludNoEsTianguis #PresiónArterial #Ecatepec #Edomex). Sin señalar a nadie.
58. **Ideas con la skill ViralLab** (18 dic): pidió ideas para otros videos de Ania siguiendo la skill «virallab». Se propusieron 8, cada una con un formato distinto, todas con Ania, el señor Rodrigo y doña Lupita (sin «viejo/vieja»):
    - «¿Pasta de dientes en una quemadura?» (cohetes y cocina de Año Nuevo), mito;
    - serie «Doña Lupita vs. Ania: calificamos remedios de la abuela», con remedios que pide la gente en comentarios;
    - «Una sola toma de presión no dice nada», opinión fuerte que sigue a la banqueta;
    - «POV: 24 de diciembre, tercer plato de romeritos», situacional, con toma de glucosa y presión;
    - «La noche que el señor Rodrigo se tomó las pastillas de Lupita», historia;
    - «Tu botiquín: antes y después», revisión de fin de año;
    - «3 cosas que haces con tus medicinas en diciembre», lista;
    - «¿El menudo cura la cruda?», mito, si el cliente acepta tocar el alcohol.
    - Prioridades: la quemadura, la serie de remedios y la de una sola toma de presión. Todos los datos se verifican antes del guion.
59. **Ideas más interesantes** (18 dic): las 8 anteriores no lo convencieron. Se propusieron 7 con historia o dato sorprendente:
    - el sello de seguridad de las medicinas y los envenenamientos de 1982;
    - el médico que se tomó un vaso de bacterias (úlcera: no era el chile ni los corajes);
    - la curita, inventada para una esposa que se cortaba en la cocina (liga: curaciones);
    - el señor que tuvo hipo 68 años;
    - «¿planchar y mojarte te tuerce la cara?» (las señales reales de una embolia);
    - el «mal del puerco» después del pozole (liga: toma de glucosa);
    - «¿tu sangre es azul?», video corto en bucle.
    - Sin marcas comerciales. Los datos se verifican antes del guion.
60. **Los tres primeros videos de las ideas nuevas** (18 dic): pidió «los primeros 3». Antes del guion se le preguntó lo necesario y contestó:
    - sí se hacen curaciones de cortes, heridas y quemaduras, las 24 horas, y las hace el médico;
    - el de la úlcera cierra con «que te revise un médico»;
    - el de la úlcera solo dice que hay médico para revisarte;
    - la frase «todas tus medicinas llegan selladas y con registro sanitario» está bien.
61. **Kit común para los videos de mitos e historias** (18 dic): `herramientas/kit_mitos.js` reúne las medidas, letreros, apariciones, la sala con el sillón en capas y el armado de escenas; `herramientas/sonido_mitos.py`, la mezcla de diálogo, marimba y efectos. Cada video nuevo solo escribe sus dibujos, sus escenas y sus efectos.
62. **Entregados** (18 dic), los tres en 9:16 y 16:9, sin texto legal y sin «viejo/vieja»:
    - `sello/pruebas/sello-redes-9x16-v1.mp4` (52.8 s) y `sello-sala-16x9-v1.mp4` (111.5 s);
    - `ulcera/pruebas/ulcera-redes-9x16-v1.mp4` (62.2 s) y `ulcera-sala-16x9-v1.mp4` (138.7 s);
    - `curita/pruebas/curita-redes-9x16-v1.mp4` (67.2 s) y `curita-sala-16x9-v1.mp4` (126.5 s).
    - **Arreglo de paso:** en la sucursal de los videos verticales el piso gris no llegaba hasta abajo (se veía cielo detrás de Ania). Se corrigió en el sello, la úlcera y la curita.
63. **Piso corregido y farmacia nueva** (18 dic): pidió corregir el piso en los verticales anteriores y, mientras se renderizaban, «Mejora el diseño de la farmacia».
    - **Farmacia nueva:** `Noche.sucursal` se rediseñó (ver la sección 8): letrero con marco, toldo de gajos, aparadores de vidrio con farmacia y consultorio, puerta de vidrio, placas, lámparas y macetas. Se probó y se quitó una cruz luminosa de bandera porque se encimaba con los letreros.
    - **Piso:** llega hasta abajo en vertical y cubre la orilla izquierda en horizontal.
    - **Se volvieron a renderizar, con el mismo audio,** los 9 videos donde sale la sucursal, en sus dos versiones: sello, úlcera y curita (v2), presión y antibióticos (v2), truenos (9:16 v2, 16:9 v3), diabetes (9:16 v3, 16:9 v4), zanahorias (9:16 v5, 16:9 v4) y banqueta (v3).
    - **De paso:** en los verticales de diabetes y truenos el señor Rodrigo ahora sale sentado en el cojín, como en las pantallas.
    - **Lección:** en una cola de renders hecha con `while read`, `ffmpeg` necesita `-nostdin` (y `node`, `< /dev/null`); si no, se come la siguiente línea de la lista y la mitad de los trabajos falla.
64. **Descripción para TikTok del video del sello** (18 dic): pidió descripción y hashtags «del video del seguro» (se entendió el del sellito de seguridad). Se le dio el texto con el gancho («¿Te desespera el sellito…? Existe por 7 muertes»), el caso de Chicago 1982 sin marcas, «si el sello está roto, no te la lleves», «no compres medicinas en el tianguis», la frase aprobada de medicinas selladas y con registro sanitario, una pregunta para comentarios, «📍 Ecatepec de Morelos» y 5 hashtags (#AniaTeLoExplica #SelloDeSeguridad #DatoCurioso #Ecatepec #Edomex).
65. **Portada para redes del video del sello** (18 dic): pidió la imagen de portada. **Entregado:** `sello/redes/portada/portada-sello-9x16.png` (1080 × 1920), hecha con `sello/redes/portada/index.html`: título «ESE SELLITO EXISTE POR 7 MUERTES», el frasco con el sello resaltado, la etiqueta «Historia real · Chicago, 1982», el logo y Ania sorprendida señalando hacia arriba. Lo importante queda dentro del recorte 3:4 de la cuadrícula del perfil (y de 240 a 1680) y lejos de los botones de la derecha. Para otro video se copia esa página y se cambian el título y el dibujo.
66. **CM Nutrition separada de Ania y publicación en redes** (17 dic): mandó un CLAUDE.md para CM Nutrition (marca, reglas de contenido, flujo con Metricool, datos por completar). Aclaró que la voz DULA solo es para Ania y que CM Nutrition usa «Esqueleto voz»; Ania solo sale en sus videos. Se guardó corregido en `cm-nutrition/CLAUDE.md` y se unieron las ramas de las dos marcas. Preguntó cómo subir y programar los videos en las cuatro redes a la vez sin conectores de paga (ver sección 13).
67. **Colaboración CM Nutrition × Farmacias 24 Horas** (21 dic): pidió tomar cinco videos de CM Nutrition (presentación, abuelita, V15, V05 y V02) tal cual, con «Esqueleto voz», agregar el logo de Farmacias 24 Horas y cerrar diciendo que se encuentra en Farmacias 24 Horas a $225 y cuántas porciones trae; **solo en horizontal, para las pantallas**. Se hicieron en `cm-nutrition/farmacias-24h/` (ver sección 13): el video vertical al centro, paneles de las dos marcas a los lados y un cierre nuevo a pantalla completa. Primero se entregaron sin la invitación de redes; el cliente pidió regresarla, así que cada video sigue hasta después de «Etiqueta…», «Guárdalo…» o «Mándaselo…». 228 créditos de voz.
68. **Teaser «Próximamente en Farmacias 24 Horas»** (29 dic): pidió un video solo para redes que presente la creatina como «próximamente: espérala muy pronto en Farmacias 24 Horas». Primero pidió ideas (seis, con la skill ViralLab) y eligió la del hueco «APARTADO» en un anaquel de Farmacias 24 Horas; sin fecha de llegada y con precio de **$250**. Se hizo con el motor de la serie en `cm-nutrition/serie-creatina/t01-proximamente-f24h/` (15.7 s, 234 créditos de voz). Queda por confirmar el precio, porque los cinco videos para pantallas dicen $225.
69. **Teaser con voz DULA PRO** (31 dic): pidió no cambiar todavía el precio de los cinco videos para pantallas (él avisa) y una versión del teaser con la voz DULA PRO. Es una excepción a la regla de CM Nutrition («Esqueleto voz»; DULA PRO es de Ania): se hizo aparte en `cm-nutrition/serie-creatina/t01-proximamente-f24h-dula/` con la misma animación (DULA PRO con `drama-3`, ritmo ajustado, 18.1 s) y la versión con «Esqueleto voz» se queda. Al verla pidió que «Nutrition» se pronuncie en inglés («CM» estaba bien): se regrabó solo la frase del producto con «Nutríshon» escrito así y se empalmó (431 créditos en total).

---

## 12. Cuentas, costos y enlaces

- **Fish Audio:**
  - Cuenta del cliente («My Team», plan Plus, ciclo hasta el 1 de enero de 2027) con la voz clonada **DULA PRO** (`d98ebd0dc1b24d758655e27fdaaba7bf`), la oficial desde el 3 de diciembre de 2026. La anterior, DULA (`d5874cae210847d8929e853c57baf23d`), ya no se usa.
  - El equipo necesita acceso a esa cuenta, o a su API, para generar voz con DULA PRO.
  - Saldo al 2 de diciembre de 2026: **241,513 créditos**.
  - Gasto aproximado: unos 3,500 créditos de voz en todos los anuncios y demostraciones, y 5,000 de un efecto de sonido generado («¡uuuy!» del público).
  - Progela (3 dic): 685 créditos de voz con DULA PRO.
  - Servicio nocturno (3 dic): 3,362 créditos de voz (tres tomas de prueba de la corta y la larga). Saldo después: unos 237,200.
  - Elenco, prueba de interacción y elenco nuevo (3 dic): unos 5,800 créditos de voz, sobre todo en pruebas para elegir voces. El diseño de voces originales (`design_voice`) fue gratis por promoción. Saldo después: 231,383.
  - ¿Genérico o de patente? (3 dic): 3,466 créditos de voz. Saldo después: 227,917.
  - ¿Tronarte los dedos da artritis? (4 dic): 2,621 créditos de voz. Saldo después: 225,296.
  - Presentación (4 dic): 448 créditos de voz. Saldo después: 224,848.
  - Presentación v2, con Ecatepec (4 dic): 505 créditos de voz. Saldo después: 224,343.
  - Chilena v3 y borreguitos v2 (4 dic): 1,389 créditos de voz. Saldo después: unos 222,954.
  - ¿Un susto te puede dar diabetes? (7 dic): 4,186 créditos de voz, contando una toma descartada. Saldo después: 218,768.
  - Diabetes v2, con chequeo y toma de presión (7 dic): 788 créditos de voz. Saldo después: 217,980.
  - Las zanahorias y la vista (8 dic): 2,867 créditos de voz. Saldo después: 215,113.
  - Gancho nuevo de la corta de las zanahorias (8 dic): 198 créditos. Saldo después: 214,915.
  - Voz nueva de los borreguitos largos (9 dic): 1,559 créditos. Saldo después: 213,356.
  - «¡Se me bajó la presión!» (13 dic): 2,810 créditos de voz. Saldo calculado después: unos 210,546, sin contar otros usos de la cuenta.
  - ¿Antibiótico para la gripa? (14 dic): 3,532 créditos de voz. **Saldo real al 14 de diciembre de 2026: 171,713 créditos.** La diferencia con el saldo calculado viene de otros audios generados en la misma cuenta (por ejemplo, del 10 y 11 de diciembre), que no son de este proyecto.
  - Sello, úlcera y curita (18 dic): unos 9,000 créditos de voz (las 6 tomas de Ania y las 8 del señor Rodrigo y doña Lupita). **Saldo real al 18 de diciembre de 2026: 145,687 créditos.** Desde el saldo anterior (171,713) bajó 26,026: unos 3,200 fueron de la banqueta (con su v2) y unos 9,000 de estos tres videos; el resto no salió de este proyecto (conviene revisar el historial de Fish Audio).
- **GitHub:** repositorio privado `MyDreamless12/VIDEOS`, rama `claude/laughing-thompson-bkp0ww`. Los videos de prueba están dentro del repositorio.
- **Páginas creadas en la cuenta de Claude del cliente** (privadas; el equipo solo las ve si el cliente las comparte):
  - Guía visual del análisis: https://claude.ai/artifact/PHAJ7KTvoUCE3pexPUUsXZ (copia en `guia-visual/index.html`).
  - Guion de Bronkitose: https://claude.ai/artifact/KiynninbsazmJKMsRHYgn8 (copia en `bronkitose/guion.md`).
- **Fuera del repositorio** (los tiene el cliente):
  - los 4 videos de referencia;
  - la foto original de la caja de Bronkitose.

---

## 13. CM Nutrition: otra marca del cliente

Desde el 10 de diciembre de 2026 el cliente también pide videos de **CM Nutrition**, su marca de suplementos. Todo está en `cm-nutrition/`. Las reglas de la marca, el flujo para publicar con Metricool y los datos por completar están en **`cm-nutrition/CLAUDE.md`** (lo mandó el cliente el 17 dic 2026, corregido con sus respuestas).

**Ania y CM Nutrition van separadas** (cliente, 17 dic 2026): «La voz de DULA solo es para los videos de Ania, los de CM Nutrition es con la voz de "Esqueleto voz"». Ania solo sale en sus videos (Farmacias 24 Horas); CM Nutrition no lleva personaje.

Hasta el 17 dic, CM Nutrition vivía en la rama `claude/happy-cray-o899od` y lo de Farmacias posterior al 9 dic (presión, antibióticos, banqueta) en `claude/laughing-thompson-bkp0ww`; las dos se unieron en `claude/eager-thompson-8ss62p`.

### Producto y marca

- **Creatina monohidratada CM Nutrition, 300 g:** 60 porciones de 5 g, un solo ingrediente, pureza 99.5 % por HPLC según el certificado de análisis (COA) de cada lote, sin sabor. Lema de la etiqueta: «Para quienes entrenan».
- Los diseños salieron de un chat del cliente en claude.ai («CM nutrition»), que no se puede leer desde Claude Code. Sus páginas sí: «Etiqueta creatina 300 g (v2)» (https://claude.ai/artifact/MZ5uHhQd7fwf9KWpxa3jQs) y la hoja de costos.
- `cm-nutrition/marca/`:
  - `etiqueta-plata-espejo.html`: copia fiel de la etiqueta **plata espejo**, la que eligió el cliente para la animación (`?lado=frente|reverso`; con `&textura=1` solo la tinta, para el 3D);
  - `etiqueta-frente/reverso-plata-espejo.png` (2080 × 1510) y `tinta-frente/reverso-plata-espejo.png`;
  - `logo-cm-nutrition.svg`, `qr-coa.svg` y `fuentes/` (Barlow Condensed e Inter);
  - `frasco3d.js`: el frasco 3D (Three.js) igual al envase real, con plata metálico real que refleja un estudio fotográfico, piso brillante y sombra. Se usa como módulo ES; `herramientas/render_video.js` ya abre Chromium con `--allow-file-access-from-files` para eso. Three.js r187 está en `herramientas/vendor/three/`.
- **Envase real** (foto y medidas del cliente, 11 dic 2026): bote **negro mate** de 10 cm de alto sin la tapa, tapa de rosca **negra brillante y lisa** de 1.5 cm, circunferencia de 29.5 cm en los dos (9.39 cm de diámetro). **Dos etiquetas** de 8 × 11 cm, frente y reverso, centradas en el alto; entre ellas se ve el bote negro (dos franjas de 3.75 cm). Las etiquetas son de **BOPP metalizado con acabado brillante** (dato del cliente): en el 3D el plata es metal casi espejo (rugosidad 0.10) con una capa brillante encima.
- **Cuando sale el frasco en un video, debe verse girando** para que se aprecie la etiqueta (pedido del cliente).
- **No decir que CM Nutrition vende un solo producto:** la creatina es el primero, pero la marca venderá más suplementos (pedido del cliente, 11 dic 2026).

### Reglas del cliente para CM Nutrition

- **No se usa la voz DULA PRO** (es exclusiva de Ania). Se usa una voz pública popular de Fish Audio en español latino neutro, sin acento marcado: **«Esqueleto voz»** (`a335d470fff248e8890dce6550a2874b`, modelo s3-pro). Se eligió entre Esqueleto, Verity y Adam por claridad, ritmo y variedad de tono (`escuchar_voz.py`); **el cliente la confirmó el 17 dic 2026**.
- **Animación más realista y detallada que la de Ania.**
- **Lo más importante es el gancho.** Los videos de redes van solo en 9:16; la presentación del producto para juntas va en 16:9.
- **Sin personaje:** Ania es solo de Farmacias 24 Horas.
- **Precio de venta planeado:** $250 MXN (dato del cliente, 17 dic 2026). Ningún video lo menciona todavía.
- **Afirmaciones de salud:** el cliente pide evitar claims de salud o médicos (curar, quemar grasa, aumentar un porcentaje de fuerza) porque las plataformas los restringen en suplementos. Antes de publicar los 20 videos conviene revisar las frases de beneficio contra esta regla, sobre todo memoria y cerebro (abuelita, V02, V04), fuerza y repeticiones (lanzamiento) y después de los 40 (V18).
- **Color de acento por confirmar:** los videos usan lima `#D4FF3F`; el archivo del cliente dice `#78E813`.
- Las imágenes y los clips con IA se generan con Fish Audio (nano-banana-2-1 a 2K, 680 créditos por foto; minimax-sol-h3 a 1080P y 5 s, 1,900 por clip), **siempre con la aprobación del cliente del gasto antes de generar**.

### Video 1: «¿Qué tienen en común un fisicoculturista y tu abuelita?» (`cm-nutrition/creatina-redes/`)

- **Guion, normatividad, fuentes y pendientes:** `guion.md`. Locución: `locucion.txt` y `audio/locucion-esqueleto-v2.mp3` (75.9 s).
- **Versiones:** v1 (10 dic, 62.5 s). **v2 (11 dic, 77.7 s):** frasco con las medidas reales y girando; escena nueva del cerebro (por qué la creatina le sirve: gasta ~20 % de la energía y usa creatina para recargarla; memoria en adultos mayores); sin el aviso «Permiso de publicidad COFEPRIS: pendiente» en pantalla, a petición del cliente (la leyenda de suplemento sí se queda).
- **v3 (18 dic, 62.8 s, paquete ViralLab):** sin la escena del cerebro (13 s menos; la voz se recortó de la v2 con `serie-creatina/comun/editar_voz.py`, sin grabar de nuevo → `audio/locucion-esqueleto-v3.mp3` y `tiempos-esqueleto-v3.json`); las etiquetas «FISICOCULTURISTA» y «TU ABUELITA» salen en el primer segundo; loop al final (el último medio segundo se funde con el primer cuadro); versión **sin música** (`video/creatina-redes-9x16-v3-sin-musica.mp4`, voz y efectos, para poner un sonido en tendencia en la app) y portada 3:4 (`video/portada-abuelita.jpg`). El código de la escena del cerebro se queda en `anuncio.js` y `sonido.py`: vuelve sola si la voz trae esa escena. La v2 queda en el repositorio.
- **Gancho:** pantalla partida desde el primer cuadro: el fisicoculturista flexionando en el escenario y la abuelita flexionando en su cocina (clips de IA), con «¿QUÉ TIENEN EN COMÚN?». Broma falsa: «No, no es que los dos coman cada tres horas» (sello «NO ES ESO»). Respuesta: el enemigo es perder músculo.
- **Fotos y clips de IA:** `ia/` (lista y object_key de Fish en `ia/generaciones.md`). Los personajes son consistentes porque las fotos se hicieron con la foto base como referencia.
- **Cómo se renderiza:**
  1. `bash cm-nutrition/creatina-redes/preparar.sh` (extrae los cuadros de los clips a `animacion/cuadros/`, que no va en git);
  2. `node herramientas/render_video.js cm-nutrition/creatina-redes/animacion/index.html 9x16 video cm-nutrition/creatina-redes/video/mudo-9x16-v3.mp4 0 62.79` (unos 15 min; `animacion/datos.js` apunta a los tiempos de la v3);
  3. `.venv/bin/python cm-nutrition/creatina-redes/sonido.py v3` (música original de gimnasio sintetizada + efectos → `audio/mezcla-v3.wav` y `mezcla-sin-musica-v3.wav`);
  4. `bash cm-nutrition/creatina-redes/unir.sh video/mudo-9x16-v3.mp4 audio/mezcla-v3.wav video/creatina-redes-9x16-v3.mp4 audio/mezcla-sin-musica-v3.wav` (normalizado a −14 LUFS, con loop; deja también la versión sin música).
- **Normatividad (RLGSMP):** la publicidad de suplementos necesita permiso de COFEPRIS (art. 79 fr. II) y la leyenda que fije el permiso (art. 28): **pendientes**. Mientras, el video lleva la leyenda de la etiqueta desde el producto hasta el final (más de ¼ del anuncio). Desde la v2, por indicación del cliente, ya no se muestra «Permiso de publicidad COFEPRIS: pendiente» en pantalla; el permiso sigue pendiente. Sin afirmaciones de curar o prevenir; los datos llevan fuente y palabras modestas; el fisicoculturista nunca aparece tomando el producto.
- **Pendientes:** permiso y leyenda de COFEPRIS; revisión regulatoria de las frases de beneficio (adultos mayores, rendimiento y, la más delicada, la memoria); código de barras real (el de la etiqueta parece de ejemplo); pronunciación de la marca; derechos de uso comercial de la voz pública; precio y liga de compra (el video no los menciona).
- **Créditos de Fish Audio:** 10 dic: voz, 1,434 (3 pruebas de 143 y la locución de 1,005); imágenes y clips, 12,500 (10 fotos y 3 clips, aprobados por el cliente). 11 dic (v2): voz, 268 (la frase del cerebro); imágenes y clip, 4,620 (4 fotos y 1 clip, aprobados por el cliente).

### Video 2: lanzamiento «Si vas a tomar un suplemento… empieza por este» (`cm-nutrition/lanzamiento-redes/`)

- **Para qué:** presentar la creatina como producto nuevo de una marca nueva. **No decir que es el único producto**: la marca venderá más suplementos (pedido del cliente; la v1 decía «solo vendemos uno» y se quitó en la v2). Misma voz («Esqueleto voz»), mismo frasco 3D (`marca/frasco3d.js`; en la v2 solo se hizo más brillante el plata, porque la etiqueta es BOPP metalizado brillante) y sin el aviso de COFEPRIS en pantalla, a petición del cliente (la leyenda de suplemento sí va).
- **Guion, investigación del estilo, normatividad, fuentes y pendientes:** `guion.md`. Locución: `locucion.txt` y `audio/locucion-esqueleto-v2.mp3` (57.8 s: el gancho nuevo grabado aparte y pegado a la locución de la v1). Video: 59.6 s, solo 9:16 (`video/lanzamiento-redes-9x16-v2.mp4`; la v1 con la plaza queda como referencia).
- **v3 (18 dic, 59.6 s, paquete ViralLab):** misma voz; los tres renglones del gancho están completos a los 0.8 s (antes 1.5 s); loop al final; versión sin música (`video/lanzamiento-redes-9x16-v3-sin-musica.mp4`) y portada 3:4 (`video/portada-presentacion.jpg`).
- **Estilo (investigado):** CGI realista sobre video real («FOOH»), el formato de lanzamiento más viral: un frasco gigante de CM Nutrition cae en un **gimnasio industrial minimalista** (nave clara de concreto con vigas de acero negro y ventanales; clip de IA con cámara fija + frasco 3D con la luz de la nave, sombra suave, reflejo en el concreto pulido, polvo y desenfoque de movimiento). El frasco se ve desde el cuadro 1 y aterriza a los 0.4 s; texto «SI VAS A TOMAR UN SUPLEMENTO PARA ENTRENAR… EMPIEZA POR ↑ESTE↑». En la v1 el fondo era una plaza colonial; el cliente lo quiso más moderno y minimalista (se probó una explanada de concreto y se descartó por el gimnasio).
- **Contenido:** más de 500 publicaciones (Antonio 2021); la ISSN la llama el suplemento más efectivo para el ejercicio de alta intensidad (cita de Kreider 2017, resaltada); segura y bien tolerada en personas sanas en estudios de hasta 5 años; no es un esteroide, el cuerpo la produce; beneficios para quien entrena (más repeticiones, fuerza, potencia y, con el entrenamiento, músculo); producto (1 ingrediente, 99.5 % de pureza, certificado de análisis por lote); modo de uso y advertencia; cierre en el gimnasio con «Etiqueta a quien entrena contigo».
- **No se dice «el más seguro» ni «el más estudiado»** como superlativos: no hay fuente que los respalde. Se usan los datos verificados de arriba.
- **Cómo se renderiza:**
  1. `bash cm-nutrition/lanzamiento-redes/preparar.sh` (unos 6 min: interpola el gimnasio y el polvo a 30 cuadros/s);
  2. `node herramientas/render_video.js cm-nutrition/lanzamiento-redes/animacion/index.html 9x16 video cm-nutrition/lanzamiento-redes/video/mudo-9x16-v3.mp4 0 59.55`;
  3. `python3 cm-nutrition/lanzamiento-redes/sonido.py v3` (beat original en Re menor a 112 por minuto que arranca cuando el frasco toca el piso → `audio/mezcla-v3.wav` y `mezcla-sin-musica-v3.wav`);
  4. `bash cm-nutrition/lanzamiento-redes/unir.sh video/mudo-9x16-v3.mp4 audio/mezcla-v3.wav video/lanzamiento-redes-9x16-v3.mp4 audio/mezcla-sin-musica-v3.wav`.
- **Pendientes:** permiso y leyenda de COFEPRIS; revisión regulatoria de las frases de beneficio; ~~confirmar que el QR de la etiqueta abre el certificado de análisis~~ (comprobado el 20 dic: abre la ficha y el certificado; el video de lanzamiento sigue sin decir «escanéalo», pero ya se podría); precio, liga de compra y usuario de redes (no se inventaron).
- **Créditos de Fish Audio (11 dic):** voz, 919 + 80 (gancho nuevo); imágenes y clips, 10,320 en la v1 (4 fotos y 4 clips) + 5,160 en la v2 (explanada descartada y gimnasio: 2 fotos y 2 clips), todo aprobado por el cliente.


### Serie de videos de creatina (`cm-nutrition/serie-creatina/`, 18 videos y 5 POV)

- **Pedido (14 dic):** 14 videos que promocionan la creatina CM Nutrition, cada uno basado en una de las 14 referencias que mandó el cliente (`cm-nutrition/referencias/`, no se suben al repositorio). Animación «más detallada y profesional», **sin el estilo realista del video de la abuelita** (sin fotos ni clips de IA, así que no gastan créditos de imagen o video), con los colores de la marca, el frasco 3D y los datos del producto; se permiten datos extra con fuente. Solo 9:16 y **sin el aviso de COFEPRIS** (la leyenda de suplemento sí va en la escena del producto).
- **Todo está en** `cm-nutrition/serie-creatina/README.md`: lista de videos, cómo se producen (`comun/producir.sh`) y el **orden de publicación recomendado** de 24 videos (la serie sin V14, la presentación, el de la abuelita y los 5 POV), cinco por semana durante cinco semanas. Cada video tiene su `guion.md` con la locución y las fuentes.
- **Motor propio** en `comun/`: escenas con transiciones, titulares que salen palabra por palabra con la voz, subtítulos, ilustraciones de neón (cuerpo, cerebro, músculo, riñones, atleta, carro, cabeza), gráficas, tarjetas de estudios, el frasco 3D y una música original por video con efectos sincronizados.
- **Voz:** «Esqueleto voz», unos 10,600 créditos de Fish Audio para las 14 primeras locuciones.
- **Segunda tanda (16 dic): V15–V18**, temas que eligió el cliente entre los propuestos, con las mismas reglas: mujeres («¿te hace ver más grande o te hincha?», revisión de Smith-Ryan 2021 y Vandenberghe 1997), vegetarianos (Burke 2003 y Benton 2011), otros deportes con sprints repetidos (fut, básquet, crossfit; Mujika 2000, y dice claro que no mejora la resistencia) y después de los 40 (Devries y Phillips 2014; **no dice que prevenga ni trate nada** y manda al médico a quien toma medicamentos o tiene algo de riñón). Unos 3,050 créditos de voz. Se agregaron la silueta de mujer y de hombre (`silueta` en `comun/ilustra.js`) y los íconos de balón, básquet, kettlebell, bolsa, escalera, silla, corredor, mujer y hombre.
- **Paquete ViralLab (18 dic):** el cliente pidió aplicar a los 20 videos las reglas de la skill de contenido viral (ViralLab, plugin del cliente) y aprobó los paquetes A (sin créditos) y B (310 créditos de voz):
  - cierres más cortos: la frase del producto se recortó a lo esencial (los datos siguen en los chips) y la cola después de la última palabra bajó de 2.2 a 1.2 s. La voz **no se volvió a grabar**: `comun/editar_voz.py` recorta la grabación original (se guarda en `audio/locucion-original.mp3` y `tiempos-original.json`) y empalma las frases nuevas (`audio/frase-*.mp3`);
  - paquete B: gancho nuevo de V01 («4 cosas que tienes que saber antes de tu primera cucharada de creatina») y llamadas a la acción nuevas en V01, V04, V10, V14 y V18 (comentar o mandar en vez de «síguenos»);
  - V04 abre con «tu cerebro pesa el 2 % de tu cuerpo, pero gasta el 20 % de tu energía»; V07 ya no tiene la escena de los riñones (el tema tiene su video, V13);
  - el titular del gancho sale completo en 1.2 s aunque la voz siga hablando; loop al final; chips, subtítulos y leyenda fuera de la franja derecha de los botones de la app (x > 960); etiqueta «MITO 1/3, 2/3, 3/3» en V12, V15 y V13;
  - cada video tiene también una versión **sin música** (`-sin-musica.mp4`) y una **portada** (`video/portada-vNN.jpg`, `comun/portadas.sh`) acomodada al recorte 3:4 de la cuadrícula de Instagram;
  - correcciones de calidad encontradas al revisar: margen de 0.1 em entre palabras del subtítulo (la palabra agrandada se pegaba a la vecina: «YMONOHIDRATADA»), un renglón de V08 que se cortaba en el borde, el «VS» de V03 encimado a un ícono y los medidores de V04 rozando el titular. Antes de entregar un video nuevo de la serie conviene medir con el navegador que ningún titular visible pase de x = 1060 y que el hueco entre palabras del subtítulo sea de 14 px o más.
- **V14 fuera del calendario y 5 POV (18 dic):** el cliente aceptó las dos recomendaciones que siguieron al paquete ViralLab:
  - **V14** (minuto a minuto) ya no está en el orden de publicación porque resume lo que cuentan V05, V06 y V08; queda terminado como reserva;
  - **5 videos POV** (`p01-…` a `p05-…`), de 18 a 19 s, **solo texto en pantalla, sin voz y sin créditos**: la mamá que cree que son esteroides, 3 días y ya te checas en el espejo, el compa que cree que es proteína, se te olvidó ayer y la tía que pregunta por los riñones. Cada uno repite en broma un dato de un video con voz (V03, V10, V08, V09, V11, V06 y V13) y no agrega afirmaciones nuevas;
  - el calendario quedó en cinco publicaciones por semana: los cuatro de la serie (lunes, miércoles, viernes y domingo) y el POV el sábado;
  - los textos y tiempos van en el `video.js` de cada POV (`tiempos()` de `comun/pov.js`), con el mismo motor, el cierre con el frasco y la leyenda de suplemento. `comun/pov.js` tiene el encabezado «POV» fijo arriba, un chat genérico sin marca de ninguna app, globos de diálogo y tarjetas de dato; el motor ganó `M.fijo()` (capa encima de las escenas) y `sonido.py` mezcla solo música y efectos cuando no hay locución.
- **Pendientes:** permiso de publicidad de COFEPRIS; precio, liga de compra y usuario de redes.

### Colaboración con Farmacias 24 Horas (`cm-nutrition/farmacias-24h/`, 16:9 para pantallas)

- **Pedido (21 dic):** cinco videos de CM Nutrition **tal cual**, con «Esqueleto voz», el logo de Farmacias 24 Horas y un cierre que diga que la creatina se encuentra en Farmacias 24 Horas a **$225** (precio del cliente para Farmacias 24 Horas; el planeado de la marca era $250) y cuántas porciones trae. **Solo horizontal (16:9), para las pantallas de las sucursales.** Videos: presentación (lanzamiento v3), abuelita (v3), V15 mujeres, V05 el viaje y V02 cerebro.
- **Cómo quedó:** el video vertical tal cual al centro (608 × 1080), con su invitación de redes («Etiqueta…», «Guárdalo…», «Mándaselo…»: se propuso quitarla y el cliente pidió dejarla), hasta medio segundo antes del final; a la izquierda, el logotipo de CM Nutrition y el frasco 3D girando; a la derecha, «Disponible en» con el logo a color de Farmacias 24 Horas en una placa blanca y tres datos de la etiqueta. En el corte el último cuadro se aleja y entra el cierre a pantalla completa con la voz: «Encuentra la creatina CM Nutrition en Farmacias veinticuatro Horas: sesenta porciones, por solo doscientos veinticinco pesos» (nombra el producto porque después de «Etiqueta a la amiga…» un «encuéntrala» parecería hablar de la amiga), con «60 porciones de 5 g», «Por solo $225» y la leyenda de suplemento.
- **Sonido:** cada mezcla se rehace con su propio mezclador (misma música y efectos); la música se alarga hasta el final del cierre. −14 LUFS.
- **Porciones:** el cliente dijo «servicios»; se usa «porciones», como en la etiqueta.
- **Todo** (cortes, cómo se produce, pendientes) en `cm-nutrition/farmacias-24h/LEEME.md`; los MP4 en `cm-nutrition/farmacias-24h/video/`.
- **Teaser para redes (29 dic, 9:16):** «Próximamente en Farmacias 24 Horas», en `cm-nutrition/serie-creatina/t01-proximamente-f24h/` (detalle en su `guion.md`). Idea elegida por el cliente: un anaquel de Farmacias 24 Horas con un hueco «APARTADO» («Este lugar en Farmacias 24 Horas ya tiene dueño»); cae el frasco girando, baja una etiqueta de precio con 60 porciones y **$250**, y cierra con «Espérala muy pronto en Farmacias 24 Horas» y «Guárdalo para cuando llegue». Sin fecha de llegada. **Por confirmar:** el precio ($250 en el teaser, $225 en los cinco videos para pantallas; no se cambian hasta que el cliente avise).
- **Versión con voz DULA PRO (31 dic):** excepción pedida por el cliente a la regla de la marca; misma animación en `cm-nutrition/serie-creatina/t01-proximamente-f24h-dula/` (DULA PRO con `drama-3`, ritmo ajustado con `ajustar.py`, 18.1 s). La de «Esqueleto voz» se queda. «Nutrition» va en inglés: la frase del producto se regrabó con «Nutríshon» y se empalmó.

### Video de presentación del producto (`cm-nutrition/presentacion-producto/`, 16:9)

- **Pedido (20 dic):** video **horizontal** de presentación de la creatina para una junta o presentación presencial (no es para redes), con el frasco 3D, que explique **qué información sale al escanear el QR** y el proceso de envasado. La duración no importa: quedó en unos 4 min 36 s con el certificado ampliado. Narra **«Esqueleto voz»** en dos tomas (2,325 + 2,217 créditos); `pausas.py` las une y agrega silencios entre escenas para que respire.
- **Lo que dio el cliente** (detalle y fuentes en `guion.md`):
  - proceso: la creatina llega en bolsa con el certificado de análisis del proveedor; frascos (PEAD), tapas (PP), sellos y scoops se lavan con detergente para trastes y escurren en rejillas de acero inoxidable; ya secos se sanitizan con **Citrus 21 Total** (igual que todo el equipo); cada frasco se llena y se pesa en báscula con bata, cofia, cubrebocas y guantes; adentro va un scoop de 5 g blanco translúcido; se pone el sello de inducción de aluminio liso y la tapa, y se sella con una selladora de inducción de mano; al final van las dos etiquetas;
  - material: el video del llenado y pesado, el del sellado, la foto del equipo de inducción y la de las rejillas (en `apoyo/`, sin audio); las fichas del Citrus 21 Total y el COA y la ficha técnica del proveedor de la creatina (lote de origen 202603-15).
- **El QR ya está comprobado:** abre en Google Drive un PDF de 6 páginas (ficha, etiqueta en grande, uso y precauciones, trazabilidad y el certificado de análisis en dos páginas); está en `apoyo/ficha-y-certificado-qr.pdf`. En el video la página 3 sale con el renglón de contacto tapado.
- **No lleva** (pedido del cliente): correo, teléfono, precio, condiciones de venta, aviso de COFEPRIS ni el nombre del proveedor de la creatina («el proveedor de la materia prima»). Tampoco dice que el Citrus 21 Total esté certificado: su ficha trae logos, pero no vinieron los certificados. La leyenda «Suplemento alimenticio…» sí va en el producto, las etiquetas y el cierre.
- **Certificado ampliado (21 dic):** el cliente pidió «indagar más en el certificado de análisis del proveedor de la creatina, como si hubiera dudas de su calidad». La parte del certificado ahora plantea la duda («Supongamos que alguien duda de la calidad de esta creatina») y la responde en **8 preguntas**: identidad, pureza, agua, impurezas, metales pesados, microbiología, solubilidad y respaldo. Cada una lleva el recorte real del certificado con el renglón resaltado, un veredicto y una infografía; arriba va una barra con las 8 preguntas. Las 29 pruebas del certificado cumplen y así se dice. El video no dice que el certificado sea independiente: es del propio proveedor.
  - **Caducidad de origen tapada:** la creatina del lote de origen caduca el 14 MAR 2028 y la etiqueta dice «CAD: 06 AGO 2028». El cliente eligió no mostrar la caducidad de origen: está tapada en la copia de la página 5 que usa el video (`animacion/img/pag-5.jpg`); el PDF real del QR sigue igual. **Pendiente:** que el cliente corrija la caducidad de la etiqueta o la justifique con un estudio de estabilidad.
  - **Pendiente:** la ficha técnica del proveedor pide cianuro y coliformes totales, pero el certificado no los reporta; conviene pedirlos. Sugerencia para el cliente: un análisis de un laboratorio independiente de un lote de CM Nutrition.
- **Cómo está hecho:** motor horizontal propio (`animacion/motor16.js`), piezas 3D nuevas sobre el frasco de siempre (`animacion/extras3d.js`: frasco abierto con el polvo, sello de aluminio que se calienta con la inducción, medidor, tapa que se enrosca y etiquetas que se van pegando), una línea fija de los 7 pasos del proceso y un teléfono genérico sin marca de ninguna app para el QR. Todo se rehace con `producir.sh`; el MP4 queda en `video/cm-nutrition-creatina-presentacion-16x9.mp4`.
