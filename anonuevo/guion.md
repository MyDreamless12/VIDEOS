# «¡Feliz Año Nuevo!»: cuenta regresiva con la Doctora Ania

Video del 31 de diciembre de 2026, **solo con Ania** y sin texto legal en pantalla. Las dos versiones tienen el mismo texto:

| Versión | Formato | Duración | Para qué |
|---|---|---|---|
| `redes/` | 9:16 | 28.4 s | redes sociales |
| `sala/` | 16:9 | 28.4 s | pantallas de las salas de espera |

Videos: `pruebas/anonuevo-redes-9x16-v1.mp4` y `pruebas/anonuevo-sala-16x9-v1.mp4`.

## Pedido del cliente

Pidió ideas para un video «SOLO de Ania deseando feliz año nuevo». De seis ideas eligió la 1, la cuenta regresiva con las patitas.

## Guion

| Escena | Texto (Ania) | En pantalla |
|---|---|---|
| gancho | ¡Ey! ¿Ya tienes tus uvas? ¡Porque el 2027 ya viene! | Ania con gorrito saluda; aparece un plato con 12 uvas («¿Ya tienes tus uvas?»); la tarjeta «2026» cae y aparece «2027» dorado con destellos |
| cuenta | Cuenta conmigo: ¡10, 9, 8, 7, 6, 5, 4, 3, 2, 1! | Número gigante en cada palabra, con un anillo de 10 luces que se van apagando; Ania cuenta con los dedos (las dos manos del 10 al 6, una del 5 al 1) |
| feliz | ¡Feliz Año Nuevo! Que este año venga con mucha salud. | Explosión de confeti, «¡Feliz Año Nuevo!» y «2027» dorado, globos que suben y «¡Mucha salud!»; Ania celebra con los ojos cerrados |
| cierre | Farmacias 24 Horas: ¡estamos contigo! | Logo, «¡Estamos contigo!» y «¡Feliz 2027!» con lluvia de confeti; Ania se despide con la mano |

## Producción

- **Voz:** DULA PRO, modelo `drama-3`, una sola toma (`comun/tomas/ania.mp3`, 373 créditos). La cuenta va con `<slow>` y puntos suspensivos para que salga un número por segundo.
- **Ajuste:** pausa máxima 0.45 s y tempo 1.05.
- **Fondo de fiesta:** noche morada con estrellas que titilan, foquitos que parpadean y serpentinas. No hay cohetes: el proyecto no anima a usar pirotecnia.
- **Gorrito de Ania:** opción nueva `Ania(svg, { gorro: true })` en `marca/annia/ania.js`. El kit la recibe con `K.armado({ aniaOpts: { gorro: true } })`.
- **Escenas:** `comun/anuncio.js`, con `herramientas/kit_mitos.js`, sin la sala del sillón.
- **Dibujos:** `comun/dibujos.js` (fondo, foquitos, serpentina, plato de uvas, tarjeta del año, confeti, globo y destello).
- **Sonido:** `comun/sonido.py`, con `herramientas/sonido_mitos.py`. Cada número lleva un tic que sube de tono; en «¡Feliz Año Nuevo!» suenan un estallido, campanas y confeti.
