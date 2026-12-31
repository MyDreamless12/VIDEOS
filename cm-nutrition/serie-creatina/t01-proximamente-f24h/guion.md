# T01 · Teaser «Próximamente en Farmacias 24 Horas» (redes, 9:16)

**Pedido (29 dic 2026):** un video solo para redes que presente la creatina como «próximamente»: «espérala muy pronto en Farmacias 24 Horas». De seis ideas de ViralLab, el cliente eligió la **1, el hueco en el anaquel**. No hay fecha de llegada (se dice «muy pronto», sin fecha) y el precio es **$250**.

- **Formato:** 9:16 (1080 × 1920, 30 fps, −14 LUFS), **15.7 s**, en loop. Reels, TikTok y Shorts.
- **Voz:** «Esqueleto voz» de Fish Audio (`a335d470fff248e8890dce6550a2874b`, s3-pro). 234 créditos (tarea `27f38ec57c214c3fb57bc42457bd28ed`). Los tiempos de cada palabra son los que dio Fish Audio al generarla (`audio/tiempos-esqueleto.json`).
- **Sin personaje** y sin imágenes ni clips de IA: motion graphics, el frasco 3D girando y el logo de Farmacias 24 Horas (`marca/logos/logo-1-color-recortado.png`, en placa blanca, el mismo de los videos para pantallas).
- **Por qué funciona (ViralLab):** el hueco vacío con el letrero «APARTADO» es una pregunta visual (¿qué va ahí?) que se contesta a los 3.6 s; el titular del gancho sale completo en 1.2 s para quien ve sin sonido; el precio se guarda como «$???» hasta que la voz lo dice; el cierre pide guardar el video, y el último medio segundo se funde con el primer cuadro (loop).

**Otra versión con voz DULA PRO** (pedido del cliente, 31 dic 2026; excepción a la regla de la marca): `../t01-proximamente-f24h-dula/`, misma animación, 17.5 s.

## Guion (locución)

| # | Tiempo | Locución | Lo que se ve |
|---|---|---|---|
| 1 | 0–3.3 s | Este lugar en Farmacias 24 Horas… ya tiene dueño. | Un anaquel con la cabecera de Farmacias 24 Horas (placa blanca con el logo; su aro lima late en «Farmacias») y productos genéricos sin marca ni texto. En la repisa de en medio, un hueco con contorno punteado lima, un haz de luz y un letrero «APARTADO» que brinca en «dueño». Arriba: «ESTE LUGAR / YA TIENE **DUEÑO**». |
| 2 | 3.2–3.8 s | | El frasco cae girando desde arriba, aterriza en el hueco con golpe, polvo y chispas, y el letrero «APARTADO» sale volando. |
| 3 | 3.6–9.6 s | Creatina monohidratada CM Nutrition: sesenta porciones, por doscientos cincuenta pesos. | El frasco gira en su lugar y la cámara se acerca. Arriba: «CREATINA / MONOHIDRATADA». De la repisa baja una etiqueta de precio: «CM NUTRITION · 300 g · SIN SABOR»; «60 porciones de 5 g cada una» en «sesenta»; «$???» parpadea hasta que cae «**$250**» con golpe y chispas en «doscientos cincuenta». Desde aquí, la leyenda de suplemento. |
| 4 | 9.9–12.6 s | Espérala muy pronto en Farmacias 24 Horas. | La cámara se aleja y se ve otra vez la cabecera. Arriba: «ESPÉRALA / MUY **PRONTO**». Un letrero lima «PRÓXIMAMENTE» sale de la repisa y se columpia; el aro del logo de Farmacias 24 Horas late en «Farmacias». |
| 5 | 12.9–15.7 s | Guárdalo para cuando llegue. | Botón lima «GUÁRDALO · PARA CUANDO LLEGUE». El último medio segundo se funde con el primer cuadro (el hueco vacío). |

## Archivos

- `video/creatina-t01-proximamente-f24h-9x16.mp4`: el teaser con música;
- `video/creatina-t01-proximamente-f24h-9x16-sin-musica.mp4`: voz y efectos, para ponerle un sonido en tendencia desde la app;
- `video/portada-t01.jpg`: portada (cuadro del gancho acomodado al recorte 3:4 del perfil).
- Se produce con el motor de la serie: `bash cm-nutrition/serie-creatina/comun/producir.sh t01-proximamente-f24h` y `comun/portadas.sh t01-proximamente-f24h`. La animación está en `animacion/video.js`: todo el anaquel es una capa fija (`M.fijo`) con su propia cámara; las escenas del motor («gancho» y «final») solo marcan las secciones de la música. Estilo de música `t01` en `comun/sonido.py`.

## Datos y pendientes

- **Precio:** $250, dato del cliente (29 dic 2026). **Ojo:** los cinco videos para pantallas (`../../farmacias-24h/`) dicen **$225**, que era el precio en Farmacias 24 Horas que dio el cliente el 21 dic. Hay que confirmar cuál queda y, si es $250, rehacer el cierre de esos cinco; el cliente pidió no cambiarlos todavía: él avisa (31 dic 2026). No se agregaron vigencia ni condiciones.
- **Fecha de llegada:** no hay; si el cliente la da, se puede cambiar «muy pronto» por la fecha.
- Permiso de publicidad de COFEPRIS: **pendiente**, como en toda la marca (sin el aviso en pantalla, por indicación del cliente).
- No se ha escuchado la voz para revisar cómo pronuncia «CM Nutrition» y «veinticuatro».
- Los productos del anaquel son siluetas genéricas, sin marca ni texto; el anaquel es una ilustración, no una foto de una sucursal.
