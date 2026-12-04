# Presentación de la Doctora Ania (primer video de la cuenta nueva)

Video vertical (9:16) de **20.8 s** del 4 de diciembre de 2026. Es el primero que se subirá a la cuenta nueva de redes; el video no menciona ninguna red social. Archivo: `pruebas/presentacion-ania-9x16-v1.mp4`.

## Pedido del cliente

> «Crea un video, este solo será en formato vertical. Crearemos una cuenta nueva (no mencionar la red social). Este será el primer video que se subirá (video de presentación). Y queremos que Ania se presente, y de manera rápida diga los servicios que manejan en las farmacias: consulta 24 horas (consultar disponibilidad en sucursal), laboratorio de análisis clínicos, servicio a domicilio. Recuerda el gancho es lo más importante, y considera la duración porque es para redes sociales.»

## Guion

| Momento | Texto (DULA PRO, `drama-3`) | Imagen |
|---|---|---|
| Gancho (0–3 s) | ¿Una gata… doctora? ¡Así es! | Ania grande, al centro, con estetoscopio: «¿Una gata» y luego «doctora?» con signos de interrogación; en «¡Así es!» levanta los brazos y sale confeti |
| Nombre (3–9 s) | Soy la Doctora Ania, de Farmacias 24 Horas, y te cuento rapidito lo que tenemos para ti: | Tarjeta «Doctora Ania» con el logo; Ania baja a medio cuerpo, saluda y guiña; «¡Rapidito!» |
| Servicios (9.8–16 s) | consulta médica las 24 horas, laboratorio de análisis clínicos… ¡y servicio a domicilio! | Tres tarjetas, una por una, con su ícono. En «a domicilio», Ania cruza la pantalla en su motoneta |
| Cierre (16.6–20.8 s) | Sígueme para más consejos de salud. ¡Estamos contigo! | Logo, «Sígueme para más consejos de salud» y «¡Estamos contigo!»; Ania se despide |

Las tres tarjetas dicen:
- **Consulta médica 24 horas\***, con la nota: «\*Consulta disponibilidad en tu sucursal» (la condición que pidió el cliente);
- **Laboratorio de análisis clínicos**;
- **Servicio a domicilio**.

## Decisiones

- **Gancho:** la sorpresa de ver a una gata doctora, en forma de pregunta, con respuesta inmediata y confeti. Ania aparece desde el primer cuadro, para que funcione también como miniatura.
- **Duración:** 20.8 s. La voz se aceleró 10 % con `herramientas/ajustar_voz.py` (25.3 s → 20.0 s).
- **Voz:** sigue siendo DULA PRO (0.98 de parecido con su muestra) y Whisper confirmó que dice todo el texto. Costó 448 créditos de Fish Audio.
- **Sin texto legal en pantalla,** como en los dos videos anteriores. La condición de la consulta 24 horas va en su tarjeta.
- **Sin datos inventados:** no se mencionan horarios, precios ni costos del domicilio ni del laboratorio.
- **Llamado a la acción:** «Sígueme para más consejos de salud», sin nombrar la red social.

## Sonido

`sonido.py`: la música de marimba y los efectos de `genericos/comun/sonido.py`, con:
- un golpe y una campanita en «doctora» y «¡Así es!»;
- un «whoosh» con campanita en cada tarjeta;
- el motor y el claxon de la motoneta;
- campanitas al final.

## Pendientes

- **Que el cliente escuche la voz.**
- **Laboratorio:** confirmar en qué sucursales hay laboratorio de análisis clínicos. Si no es en todas, agregar «en sucursales participantes» a su tarjeta.
- **Domicilio:** confirmar si el servicio a domicilio aplica en todas las sucursales.

## Cómo regenerar

```bash
python3 herramientas/ajustar_voz.py presentacion/audio/toma-drama3.mp3 presentacion/audio/locucion-dulapro-v1.mp3 --pausa 0.25 --tempo 1.1
PYTHON=<python con faster-whisper, torch y transformers> herramientas/preparar_locucion.sh presentacion
python3 presentacion/sonido.py
FORMATOS=9x16 herramientas/generar_videos.sh presentacion presentacion/pruebas presentacion-ania 20.8 v1 presentacion/audio/mezcla-v1.wav
```
