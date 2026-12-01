# Consulta a mitad de precio con credencial INAPAM — anuncio de prueba

Voz: DULA (Fish Audio), locución de 35.3 s. Video: 38 s, en 16:9 (pantallas de sucursal) y 9:16 (redes).
Personajes: la Doctora Ania (narradora) y don Rodrigo Durán (avatar nuevo, sin voz).

## Gancho

Narración de futbol. Abre en un estadio de noche, con confeti y un «¡GOOOL!» gigante; don Rodrigo celebra con los brazos arriba y Ania narra desde una ventana «EN VIVO».

> «¡Goooool! ¡Golazo de don Rodrigo Durán! ¿Ganó su equipo? No… ¡pagó su consulta a mitad de precio!»

En «¿Ganó su equipo?» baja un marcador con «? : ?». En «No…» don Rodrigo niega con la mano. En «¡pagó su consulta…!» alza su credencial como tarjeta de árbitro y el marcador cambia a «CONSULTA MÉDICA $50 → $25».

## Guion y escenas

| Tiempo | Locución | Lo que se ve |
|---|---|---|
| 0.0–7.5 s | «¡Goooool! ¡Golazo de don Rodrigo Durán! ¿Ganó su equipo? No… ¡pagó su consulta a mitad de precio!» | Estadio, confeti, rótulo de TV «DON RODRIGO DURÁN · Aficionado de corazón», marcador, Ania narrando «EN VIVO». |
| 7.9–13.4 s | «Don Rodrigo ya cumplió sus 60… y en su cartera nunca falta su credencial del INAPAM.» | Cortinilla deportiva con el logo. Don Rodrigo saluda; sello «60 años»; su cartera se abre y sale la credencial con brillo; etiqueta «Credencial INAPAM». |
| 14.0–22.5 s | «En Farmacias 24 Horas, la consulta médica cuesta 50 pesos. Pero si presentas tu credencial INAPAM… ¡pagas solo $25!» | La cámara sube. Etiqueta de precio «$50»; don Rodrigo alza la credencial, que sale volando y parte la etiqueta en dos; aparece la etiqueta amarilla «$25», «¡Mitad de precio!» y «Antes $50». |
| 23.1–29.1 s | «Solo muéstrala al pedir tu consulta. Así de fácil: misma consulta, mitad de precio.» | Mostrador: don Rodrigo muestra la credencial a Ania; palomita verde; «✓ Misma consulta» y «✓ Mitad de precio». |
| 29.1–38.0 s | «Cuida tu salud… y tu bolsillo. Farmacias 24 Horas: ¡estamos contigo!» | Corazón (salud) y monedas (bolsillo); cierre con logo, recuadro «Consulta médica $25 con credencial INAPAM · Precio regular: $50», don Rodrigo saluda y Ania guiña. |

## Don Rodrigo Durán

- Señor de unos 60 años, canoso, con bigote, playera amarilla con detalles azul marino y pantalón caqui.
- Dibujado en el mismo estilo plano que Ania y animable: brazos (gol, credencial arriba, pulgar arriba, mostrar la credencial, saludo), ojos (abiertos, parpadeo, felices, guiño), cejas y boca.
- Archivos: `marca/personajes/rodrigo.js` (personaje) y `marca/personajes/rodrigo-ficha.png` (posturas).
- La playera **no lleva el escudo ni patrocinadores del Club América**, y la locución no menciona al club: usar el escudo, la marca o el uniforme oficial en publicidad requiere autorización del club.

## Pendientes antes de publicar

- **Condiciones de la promoción** (Ley Federal de Protección al Consumidor, arts. 46 a 48): poner la vigencia y las sucursales participantes. En el video aparecen como «pendientes».
- **Precios**: confirmar que $50 es el precio regular vigente y que $25 es el precio total que paga el cliente.
- **Médico responsable** (LGS art. 83 y RLGSMP art. 19): nombre, institución que expidió el título y cédula profesional (pendientes).
- **COFEPRIS**: confirmar si se requiere aviso o permiso de publicidad y poner su número (pendiente).
- **INAPAM**: confirmar si la empresa tiene convenio con el INAPAM y si eso cambia cómo se puede mencionar. El video no usa el logotipo oficial del INAPAM; la credencial que se ve es un dibujo genérico.
- Si «Rodrigo Durán» es una persona real, conviene tener su autorización por escrito para usar su nombre.

## Archivos

- `guion.json`: texto por escena (entrada para la alineación).
- `audio/locucion-dula-v1.mp3` y `audio/tiempos-dula-v1.json`: locución y tiempos por palabra.
- `animacion/index.html` + `animacion/datos.js`: escenas, sobre el motor común `herramientas/motor.js`.
- `pruebas/`: videos de prueba.

Para volver a generar los videos:

```bash
herramientas/generar_videos.sh inapam inapam/pruebas inapam-rodrigo 38 v2
```
