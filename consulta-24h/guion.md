# Consulta médica las 24 horas — anuncio de prueba con la Doctora Ania

Voz: DULA (Fish Audio, voz clonada), locución de 31.5 s. Video: 34 s, en 16:9 (pantallas de sucursal) y 9:16 (redes).

## Gancho

Una calle de noche, un reloj marca **3:07 a.m.** y el letrero de la puerta dice **CERRADO**. A los 5.7 s, con «¡Aquí no!», Ania aparece, el letrero gira a **ABIERTO 24 HORAS** y la farmacia se ilumina.

## Guion y escenas

| Tiempo | Locución | Lo que se ve |
|---|---|---|
| 0.0–6.5 s | «Son las 3 de la mañana… te sientes muy mal… y todo está cerrado. ¿Todo? ¡Aquí no!» | Noche, reloj 3:06 → 3:07, termómetro, acercamiento al letrero «CERRADO». Ania entra pensativa (pose 6) y saluda (pose 3) cuando el letrero gira a «ABIERTO 24 HORAS». |
| 7.0–10.9 s | «Porque la fiebre, la tos o un dolor no esperan a que amanezca.» | Transición en iris desde el letrero. Reloj de 24 horas con las manecillas girando; aparecen fiebre, tos y dolor; el sol sube hacia las 06 en «amanezca». |
| 11.7–18.5 s | «En Farmacias 24 Horas tienes consulta médica las 24 horas del día: de día, de noche y de madrugada.» | Sucursal con el logo; etiqueta «Consulta médica las 24 horas», sello «24 h»; el cielo cambia de día a noche y a madrugada con sus etiquetas. |
| 19.2–24.3 s | «Llegas, te atiende un médico, y si necesitas medicamento, la farmacia está ahí mismo.» | Tres pasos: Llegas → Te atiende un médico → La farmacia, ahí mismo. Ania aparece en el mostrador (pose 1) en el paso 3. |
| 25.0–34.0 s | «La salud no tiene horario. Nosotros tampoco. Farmacias 24 Horas: ¡estamos contigo!» | «La salud no tiene horario.», «Nosotros tampoco.» con sello «24 H» y guiño de Ania; cierre con el logo grande y «Consulta médica las 24 horas». |

## Pendientes antes de publicar

- **Médico responsable** (LGS art. 83 y RLGSMP art. 19): nombre, institución que expidió el título y número de cédula profesional. En el video aparece como «pendientes».
- **COFEPRIS**: confirmar si este anuncio de servicios requiere aviso o permiso de publicidad y poner el número. En el video aparece como «pendiente».
- **Confirmar con la empresa**:
  - Que la consulta 24 horas existe en todas las sucursales donde se mostrará el video (si no, agregar «en sucursales participantes»).
  - Que la farmacia está en el mismo lugar que el consultorio («la farmacia está ahí mismo»).
- Sin precios, sin «gratis» y sin promesas de diagnóstico o curación, para no caer en afirmaciones que haya que comprobar (RLGSMP arts. 6, 9 y 18).

## Archivos

- `guion.json`: texto por escena (entrada para la alineación).
- `audio/locucion-dula-v1.mp3` y `audio/tiempos-dula-v1.json`: locución y tiempos por palabra.
- `animacion/index.html` + `animacion/datos.js`: escenas, sobre el motor común `herramientas/motor.js`.
- `pruebas/`: videos de prueba.

Para volver a generar los videos:

```bash
herramientas/generar_videos.sh consulta-24h consulta-24h/pruebas consulta-24h-ania 34 v2
```
