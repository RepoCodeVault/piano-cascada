# Arquitectura: cómo está hecha

## Decisiones de partida
- El motor y el estudio viven en `index.html`. La portada usa `home.css`, `home.js` y `piano-art.js`. El repertorio procede de BUILTIN. La navegación alterna la visibilidad de las vistas y suspende el dibujo del estudio al salir. No requiere compilación.
- El sonido se sintetiza con Web Audio y funciona sin conexión.
- **Canvas 2D** para las notas y el teclado: un único lienzo que ocupa todo el área de juego.
- **Estado en un objeto global `S`** y funciones pequeñas; sin frameworks.

## Estructura del archivo
El HTML tiene dos bloques `<script>`:

| Bloque | Contenido |
|---|---|
| `<script id="core">` | Lógica pura, sin DOM: nombres de nota, lectores de partitura (texto, MIDI, MusicXML, `.mxl`), generador de escalas y arpegios, detector de tono YIN. |
| `<script id="app">` | Todo lo demás: estado, canciones incluidas, teclas, audio, entradas, bucle de juego, dibujo, almacenamiento, ventana de partitura, PWA. |

Separar el núcleo permite probarlo desde las pruebas (`buildExercise`, `parseText`, `yin`… son accesibles como globales) y mantiene el DOM fuera de la lógica musical.

## Modelo de datos
Una canción es `{name, notes, tracks, dur, q2s, bars, endQ, barQ}`. Cada nota tiene, entre otras cosas, `m` (número MIDI, 21–108), `s` (inicio en segundos), `d` (duración en segundos), `hand` (0 derecha, 1 izquierda), `q`/`qd` (posición y duración en negras) y los marcadores de juego `hit`/`miss`. `q2s` convierte negras a segundos con la tabla de tempos; `bars` son los inicios de compás.

### Lectores de partitura
- **Texto** (`parseText`): una línea por pista; `MD:`/`MI:` fijan la mano. Admite nombres en solfeo o cifrado, alteraciones, acordes con `+`, silencios `R:` y cambios de compás.
- **MIDI** (`parseMidi`): formatos 0 y 1; lee tempos y compases; ignora pedal y velocidad.
- **MusicXML** (`parseMusicXML`, `parseMxl`): score-partwise; `.mxl` es un zip que se abre con `DecompressionStream`; no desenrolla repeticiones.
- Todos terminan en `finishSong`, que ordena las notas, calcula duración y compases; `assignHands` reparte manos (si hay una sola pista, por encima/debajo del Do central).

## Teclado y vistas
`computeKeys()` reparte siempre las 52 teclas blancas a lo ancho del escenario (`wk = W/52`). Las vistas no cambian ese cálculo: ensanchan el escenario con una variable CSS (`--zoom`) dentro de un contenedor con `overflow-x:auto`. Para 49 teclas (29 blancas) el factor es 52/29; para 61 (36 blancas), 52/36. `applyZoom()` coloca el desplazamiento para que Do2 quede en el borde izquierdo. `VIEWS` guarda, por vista, la nota más grave y la más aguda.

Como el lienzo cubre todo el contenedor y tiene `touch-action:none` (para poder tocar varias teclas a la vez), el navegador no desplaza con el dedo por sí solo. La 2.1 lo resuelve con un arrastre propio: en `pointerdown`, si el toque cae por encima de las teclas y el contenedor es desplazable, se guarda el punto de partida y `pointermove` ajusta `scrollLeft`.

## Bucle principal
`frame()` corre con `requestAnimationFrame`: llama a `update(dt)` (avanza el tiempo `S.t`) y dibuja solo si hay algo que cambie (`S.playing`, teclas pulsadas, destellos, punteros o `dirtyUntil`). `kick()` prolonga el dibujo unos 600 ms tras cualquier interacción; en reposo no se redibuja nada.

- **Reproducir:** `S.t += dt·velocidad`.
- **Practicar:** la pieza se agrupa en *pasos* (`buildSteps`: notas que empiezan con menos de 40 ms de diferencia forman un acorde). El tiempo se detiene al llegar al paso actual (`S.waiting`) y `judge()` lo da por bueno cuando se han tocado todas sus notas.
- **A tempo:** el tiempo no se detiene. `judgeTempo()` busca la nota más cercana dentro de la ventana de ±0,25 s (corregida por la latencia configurada) y puntúa «perfecto» (≤ 0,10 s) o «bien»; `judgeMisses()` marca como falladas las que se pasan.
- **Bucle A–B:** cuando el tiempo llega a B, `loopWrap()` evalúa la vuelta, sube la velocidad si procede y vuelve a A con `seekTo`.

## Audio
- **Cadena:** bus → (seco + reverb de convolución con respuesta generada con ruido decreciente) → ganancia maestra → compresor → salida.
- **Instrumentos** (`startVoice`): piano, piano eléctrico, órgano, clavecín y celesta, hechos con osciladores (a veces con `PeriodicWave`), filtros y un ruido de percusión. No son muestras: suenan a «instrumento sintetizado».
- **Pedal de sostenido:** las notas que se sueltan con el pedal puesto se guardan en `AUD.sust` y se liberan al soltarlo (no en órgano ni clavecín).
- **Planificador con anticipación** (`schedule()`): en cada frame programa, con el reloj de audio, las notas y clics del metrónomo que ocurrirán en los próximos 0,12 s (`AHEAD`). Así el ritmo no depende de la irregularidad del frame.

## Entradas
- **Pantalla:** `keyAt(x,y)` resuelve la tecla (negras primero); se admiten varios punteros a la vez en `ptrs`.
- **Ordenador:** tabla `KMAP` de letras a semitonos y octava base ajustable.
- **MIDI:** `navigator.requestMIDIAccess`; `onMidi` traduce note on/off y CC64.
- **Micrófono:** `AnalyserNode` (FFT 4096) y un temporizador de 40 ms; se aplica una puerta de ruido por RMS, detección de ataque y el detector **YIN** (`yin()`), que devuelve la frecuencia fundamental; se necesitan 3 lecturas iguales seguidas para aceptar la nota. Solo monofónico.

## Almacenamiento
- **IndexedDB** `piano-cascada`: almacén `songs` (biblioteca) y `sessions` (historial).
- **localStorage:** `pc-prefs` (latencia, metrónomo, velocidad progresiva, panel de ajustes, vista de teclado) y `pc-score` (posición y tamaño de la ventana de partitura). Todo va en `try/catch` porque puede estar bloqueado.

## Ventana de partitura
Un segundo lienzo flotante (`drawScore`) dibuja el pentagrama de los compases en curso: calcula la distribución por compás, agrupa notas (`scGroups`), asigna figuras (`durClass`) y marca la nota actual. Se arrastra por la cabecera y se redimensiona por la esquina, con límites para que no salga de la pantalla.

## Ejercicios
`buildExercise(cfg, rng)` genera escalas y arpegios: `TONICS` (nombre, letra y alteración), `SCALES`/`ARPS` (grados y semitonos), `seqDefs`/`chromSeq` (secuencias), `spellEx` (ortografía correcta de cada nota). Con el parámetro `rng` (rango de la vista) busca la tónica más cercana a la posición habitual cuyo ejercicio, en ambas manos, cae dentro del rango; si no cabe, reduce octavas, y si aun así no cabe, avisa.

## PWA
- `manifest.webmanifest`: nombre, iconos 192/512/maskable, `display: standalone`.
- `sw.js` (caché `piano-cascada-v30`): precarga el esqueleto; **navegaciones** primero red (con límite de 4 s) y caché de reserva; **recursos** primero caché. `skipWaiting` y `clients.claim` activan la versión nueva de inmediato; la app avisa de la actualización.
- **Wake lock** para que la pantalla no se apague al tocar; se vuelve a pedir al volver a la pestaña.
- **Importante:** al cambiar `index.html`, hay que subir el nombre de la caché (`CACHE` en `sw.js`) para que los clientes lo descarguen.

## Qué no hace (todavía)
Piano muestreado, repeticiones de MusicXML, digitación, micrófono polifónico y gráfica de progreso. Véase la hoja de ruta del README.
