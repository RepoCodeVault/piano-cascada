# Cómo funciona Piano Cascada (guía de uso)

## Primeros pasos
Pulsa **Empezar a tocar** para abrir el estudio con el Himno a la Alegría. También puedes escoger una tarjeta del repertorio, pulsar **Ver todas** o arrastrar un MIDI, MusicXML o MXL a la portada. Elige un modo y pulsa el botón de reproducción.

**Inicio** detiene la música y desconecta MIDI y micrófono. **Volver al estudio** recupera la pieza en pausa durante esa sesión. Al recargar se reinicia la posición. En pantallas pequeñas abre **Ajustes** para ver el bucle y el metrónomo. Arrastra la zona de notas para ver otras octavas.

## La idea
Una partitura se convierte en rectángulos que caen de arriba abajo sobre un teclado de piano. Cuando un rectángulo llega a la tecla, esa es la nota que hay que tocar. Es el mismo principio que los juegos de ritmo y que Synthesia.

## Los tres modos
| Modo | Qué hace |
|---|---|
| **Reproducir** | Las notas caen solas y suenan. Sirve para escuchar la pieza y ver cómo se toca. |
| **Practicar** | La pieza se detiene en cada nota o acorde y espera a que toques lo correcto; entonces avanza. Un fallo se cuenta, pero no se pierde nada. Con la casilla «cualquier octava» basta con acertar el nombre de la nota. |
| **A tempo** | La música no espera. Cada nota se puntúa por su ritmo: «perfecto» (±0,10 s), «bien» (±0,25 s) o «fallada», con racha de aciertos. El control de latencia compensa el retardo entre tocar y oír. |

## Entradas
- **Teclado en pantalla:** se toca con ratón o dedo (admite varios dedos).
- **Teclado del ordenador:** filas A S D F… (blancas) y W E T… (negras); Z/X cambian de octava; Espacio = reproducir/pausa; Mayús = pedal; `[` y `]` marcan el bucle.
- **Teclado MIDI (Web MIDI):** se activa con la casilla MIDI. Necesita Chrome/Edge (en Android o escritorio); Safari/iOS no lo soporta. Se lee el pedal de sostenido (CC64).
- **Micrófono:** detecta una nota cada vez (no acordes) y tarda unos 120 ms. El sonido de la app se silencia mientras está activo para que no se oiga a sí misma.

## Vistas de teclado
El selector «Teclado» ofrece 88 teclas completas, 61 (Do2–Do7), 49 (Do2–Do6) y ampliaciones ×1,5, ×2 y ×3. Las vistas reducidas hacen las teclas más grandes, útiles en tablet. Si la pieza se sale del rango, se desplaza el teclado arrastrando con el dedo (o el ratón) sobre la zona de notas, o con la barra de desplazamiento. La elección se recuerda.

## Piezas y ejercicios
- **Canciones incluidas** agrupadas por estilo: infantil y popular, clásico, blues, pop y latino (estas tres últimas, piezas didácticas originales) y una prueba de las 88 teclas.
- **Escalas y arpegios** ya preparados y un **generador** (tonalidad, tipo, octavas, manos, duración, tempo, dirección). Con la vista de 49 o 61 teclas el generador coloca el ejercicio dentro del rango y, si no cabe, reduce las octavas y lo avisa.
- **Abrir archivo:** `.mid`/`.midi`, `.musicxml`/`.xml` y `.mxl`.
- **Biblioteca:** lo que abres se guarda en el navegador (IndexedDB) y puedes volver a cargarlo.

## Herramientas de estudio
- **Bucle A–B:** repite un tramo de compases. Con «velocidad progresiva», cada vuelta con ≥ 90 % de aciertos sube la velocidad un 5 % hasta el 100 %.
- **Metrónomo:** «Apagado», «Solo cuenta atrás» (opción por defecto) o «Siempre». La **cuenta atrás** dura un compás (como mínimo 1,6 s) antes de la primera nota.
- **Velocidad** del 25 al 150 %.
- **Historial:** al terminar (o al reiniciar con al menos 8 notas juzgadas) se guarda la sesión con modo, aciertos y fallos.
- **Ventana de partitura:** pentagrama flotante con los compases en curso; se arrastra por la cabecera y se redimensiona por la esquina.

## Formato de partitura en texto
Una línea por mano o pista, con prefijo `MD:` (derecha) o `MI:` (izquierda). Cada nota es `NOTA:PULSOS`, por ejemplo `E4:1` o `Mi4:0.5`. Acorde: `C4+E4+G4:2`. Silencio: `R:1`. Las barras `|` se ignoran. Alteraciones con `#` o `b`. Para otro compás, una línea `COMPÁS: 3/4`.

```
COMPÁS: 3/4
MD: D5:1 G4:.5 A4:.5 B4:.5 C5:.5 | D5:1 G4:1 G4:1
MI: G3:3 | G3:3
```

## Instalación como app
En Chrome (escritorio o Android): menú → «Instalar app». En iPad/iPhone: Compartir → «Añadir a pantalla de inicio». Una vez instalada funciona sin conexión.

## Limitaciones
Véase la sección «Límites conocidos» del README.
