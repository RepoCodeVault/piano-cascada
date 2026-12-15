# Pruebas

Son pruebas de comportamiento con Playwright sobre Chrome de escritorio. No sustituyen una prueba en tablet, con teclado MIDI o con micrófono reales.

## Ejecutarlas
```
cd tests
npm install
npm run serve        # terminal 1: sirve la carpeta raíz en http://localhost:8765
npm test             # terminal 2
```
Variables opcionales: `BASE_URL` (por defecto `http://localhost:8765/index.html`) y `CHROME_PATH` (ruta de Chrome o Chromium; si no se da, se usa el canal `chrome`).

## Qué cubre cada archivo
| Archivo | Cubre |
|---|---|
| `portada.mjs` | Portada, selección, regreso en pausa, navegación, móvil, uso offline e importación MIDI. |
| `entradas.mjs` | Cambio de octava, pérdida de foco y permisos tardíos simulados. |
| `modos-y-estudio.mjs` | Los tres modos, a tempo (perfecto/bien/fallada, racha), bucle A–B y velocidad progresiva, metrónomo y cuenta atrás, guardado de sesiones e historial, biblioteca, y que en reposo no se redibuja nada. Termina con «TODO OK» si pasa todo. |
| `canciones.mjs` | Que todas las piezas incluidas cargan, con el mismo número de compases por mano, y los grupos de estilo. |
| `tablet-v21.mjs` | Novedades de la 2.1: selector de teclado visible, arrastre que desplaza (y que no lo hace sobre las teclas), Espacio sobre casillas, ejercicios dentro del rango de 49 y 61 teclas, y que en 88 teclas no cambian. |
| `vista-49.mjs`, `vista-61.mjs` | Ancho del escenario, desplazamiento inicial, persistencia tras recargar y vuelta a 88 teclas. |

Todas comprueban además que no hay errores de consola ni de página.

## Mediciones puntuales de la revisión
Hechas en un Chrome de escritorio, no en una tablet; son orientativas.
- Reproduciendo con sonido y la ventana de partitura abierta, con la CPU limitada ×1, ×4 y ×6: unos 60, 57,6 y 49,4 fotogramas por segundo.
- Coste de una llamada al detector YIN (ventana de 4096 muestras a 48 kHz): unos 2,65 ms para 55 Hz, 1,06 ms para 110 Hz, 0,49 ms para 220 Hz, 0,27 ms para 440 Hz y 0,06 ms para 1760 Hz. A 25 llamadas por segundo no es un cuello de botella.
- Rango de las 24 piezas probadas frente a las vistas: 7 se salen de la de 49 teclas (la prueba de rango y 6 ejercicios, que ahora se adaptan); solo la prueba de rango se sale de la de 61.

## Lo que no se ha probado
- Gestos táctiles reales (los simulados con el protocolo de Chrome no llegaron a desplazar ni en el control). El arrastre se probó con ratón.
- Latencia de audio real, teclado MIDI real y micrófono real.
- Safari/iOS y Firefox.
