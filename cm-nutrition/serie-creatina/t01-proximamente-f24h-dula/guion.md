# T01 · Teaser «Próximamente en Farmacias 24 Horas», versión con voz DULA PRO (redes, 9:16)

**Pedido (31 dic 2026):** el mismo teaser de `../t01-proximamente-f24h/` (el hueco «APARTADO» en el anaquel), pero con la voz **DULA PRO**. Es una **excepción** pedida por el cliente: en CM Nutrition la voz es «Esqueleto voz» y DULA PRO es de Ania (`../../CLAUDE.md`). La versión con «Esqueleto voz» se queda; esta es otra opción. Sigue sin Ania ni ningún personaje: solo cambia la voz.

- **Formato:** 9:16 (1080 × 1920, 30 fps, −14 LUFS), **18.1 s** (la de «Esqueleto voz» dura 15.7 s), en loop.
- **Voz:** DULA PRO (`d98ebd0dc1b24d758655e27fdaaba7bf`) con el modelo `drama-3` e indicaciones naturales, como en los anuncios recientes de Ania: `[natural conversational voice, playful, intriguing]`, `[warm, upbeat]`, `[warm, friendly]` y `[playful]`. 328 créditos (tarea `98f9ba65cb204944bea8a55343c842b3`). El texto es el mismo (`locucion.txt`).
- **«Nutrition» en inglés (31 dic 2026):** al verla, el cliente pidió que «Nutrition» suene en inglés («CM» estaba bien). Se regrabó solo la frase del producto, escribiendo «Nutríshon» para que DULA PRO lo diga en inglés (`audio/frase-producto-nutrishon.mp3`, 103 créditos, tarea `300010aba40445de9f4d557a7e8205e5`), y `ajustar.py` la empalma en lugar de la original, cortando a la mitad de las pausas de antes y después y con el mismo volumen (`audio/toma-dulapro-empalmada.mp3`). **Falta oírla** para confirmar que ahora sí suena en inglés.
- **Ritmo:** la toma empalmada duraba 19.3 s. `ajustar.py` acorta los silencios de más de 0.35 s y la acelera 6 % sin cambiar el tono (como `herramientas/ajustar_voz.py`), y lleva a la toma ajustada los tiempos por palabra que dio Fish Audio: escribe `audio/locucion-dulapro.mp3`, `audio/tiempos-dulapro.json` y `animacion/datos.js`. Se comprobó contra los silencios de la toma ajustada (diferencias de 0.12 s o menos).
- **Animación:** la misma. `animacion/index.html` carga `../../t01-proximamente-f24h/animacion/video.js` y `t01.css`; todo se sincroniza con las palabras, así que se acomodó solo a los tiempos de DULA PRO.

## Archivos

- `video/creatina-t01-proximamente-f24h-dula-9x16.mp4`: con música;
- `video/creatina-t01-proximamente-f24h-dula-9x16-sin-musica.mp4`: voz y efectos, para un sonido en tendencia;
- la portada es la misma de la otra versión (`../t01-proximamente-f24h/video/portada-t01.jpg`): no tiene voz.
- Se produce con `python3 cm-nutrition/serie-creatina/t01-proximamente-f24h-dula/ajustar.py` y `bash cm-nutrition/serie-creatina/comun/producir.sh t01-proximamente-f24h-dula`.

## Pendientes

- Los mismos de la otra versión (precio por confirmar, sin fecha, permiso de COFEPRIS): ver `../t01-proximamente-f24h/guion.md`.
- Falta oír la frase nueva («CM Nutríshon») y «veinticuatro», y que el tono de las indicaciones no se aleje de DULA. El gancho quedó unos 2 dB más suave que el resto (−15.3 LUFS contra −13 a −15 en lo demás), por la forma de decirlo.
