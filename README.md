# Ulti Coach

App web personal para medir y entrenar la parte física del ultimate: pruebas, músculos, blindaje,
plan semanal, vuelta tras lesión y torneos. Todo corre en el navegador: los datos y videos se quedan en tu celular.

Los lanzamientos (análisis de video del forehand, backhand, etc.) viven en una app aparte: Ulti Coach 2.0.

## Correrla en la Mac

```bash
python3 -m http.server 8765 --directory ulti-coach
```

Luego abre http://localhost:8765

## Medir con video

Movilidad (ángulos) y salto vertical (tiempo de vuelo) se pueden medir con un video del celular,
desde la hoja de cada prueba. La pose se detecta con MediaPipe en el navegador; el video no se guarda.

## Archivos

| Archivo | Qué hace |
|---|---|
| `index.html`, `style.css` | Estructura y diseño |
| `app.js` | Navegación entre pestañas |
| `views/` | Pantallas: Inicio, Plan, Cuerpo/Blindaje, Pruebas, Equipo, Perfil y las hojas de detalle |
| `data/tests.js` | Pruebas físicas, protocolos y metas (base → élite). **Ajusta aquí las metas** |
| `data/muscles.js` | Músculos, importancia en ultimate, pruebas que los califican y ejercicios |
| `data/body-map.js` | Polígonos del mapa corporal (react-body-highlighter, MIT) |
| `scoring.js` | Cálculo de puntajes y prioridades |
| `plan.js`, `views/plan.js` | Plan semanal (fuerza, potencia, blindaje, resistencia) armado con tus datos |
| `data/return.js` | Vuelta tras lesión: 5 etapas, ejercicios por zona. **Ajusta aquí los criterios** (en `plan.js`) |
| `store.js` | Guarda las mediciones en el dispositivo |
| `pose.js`, `metrics.js` | Detección de pose con MediaPipe (movilidad y salto con video) |
| `data/tournament.js` | Torneos: fases, puesta a punto y guía del día |
| `sw.js`, `manifest.json` | Permiten instalarla en el iPhone como app |

## Pruebas automáticas

Con el servidor corriendo, abre http://localhost:8765/tests/ : verifica los ángulos medidos con video,
las fases de torneo y que los catálogos (pruebas, músculos, vuelta tras lesión) estén completos.
Córrelas antes de publicar cambios. `python3 tools/check-sw.py` revisa que la app abra sin internet.

## Cómo se calculan los puntajes

- Cada prueba: 0 = nivel base, 100 = nivel élite (lineal, con tope en 0 y 100).
- Cada músculo: promedio ponderado de las pruebas que lo miden (solo las que tienen datos).
- Cada categoría y el Ulti Score: promedio de sus partes.
- "Tu foco": importancia del músculo en ultimate × lo que le falta para élite.
