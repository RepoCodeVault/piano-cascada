# Piano Cascada

Aplicación web (PWA) de piano de 88 teclas con notas que caen como en el Tetris. Un solo `index.html` sin dependencias externas ni muestras de audio: todo el sonido se sintetiza con Web Audio.

## Modos

- **Versión 1 · Reproducir**: las notas bajan con color según mano o pista y suenan solas.
- **Versión 2 · Practicar**: la pieza espera hasta que tocas la nota correcta.
- **A tempo**: puntúa el ritmo (perfecto ±0,10 s, bien ±0,25 s), con racha y compensación de latencia.

## Funciones

- Entradas: teclado en pantalla y del ordenador, teclado MIDI (Web MIDI, con pedal CC64) y micrófono (detección monofónica YIN).
- Instrumentos de la familia del teclado: piano de cola, piano eléctrico, órgano, clavecín y celesta.
- Ventana flotante y arrastrable con el pentagrama de los compases en curso.
- Bucle A–B por compases, velocidad progresiva (+5 % por vuelta con ≥ 90 % de aciertos), metrónomo y cuenta atrás.
- Escalas y arpegios generados, y canciones por estilos (infantil, clásico, blues, pop y latino).
- Biblioteca de partituras e historial de progreso en IndexedDB (archivos MIDI y texto).
- Instalable como app (manifest + service worker, funciona sin conexión).

## Formato de partitura en texto

Una línea por mano o pista, con prefijo `MD:` (derecha) o `MI:` (izquierda). Cada nota es `NOTA:PULSOS`, por ejemplo `E4:1` o `Mi4:0.5`. Acorde: `C4+E4+G4:2`. Silencio: `R:1`. Las barras `|` se ignoran. Para otro compás, una línea `COMPÁS: 3/4`. Alteraciones con `#` o `b`.

```
COMPÁS: 3/4
MD: D5:1 G4:.5 A4:.5 B4:.5 C5:.5 | D5:1 G4:1 G4:1
MI: G3:3 | G3:3
```

## Uso e instalación

Abre `index.html` desde un servidor HTTPS para poder instalarla y usar el micrófono. Con GitHub Pages: Settings → Pages → rama `main`, carpeta raíz. Desde `file://` no funcionan el service worker ni el micrófono.

## Repertorio incluido

Las melodías son de dominio público (Beethoven, Petzold, populares). Los ejemplos de blues, pop y latino son piezas didácticas originales, no canciones comerciales.

## Límites conocidos

- No probada en tablet real ni con micrófono o teclado MIDI reales (solo Chrome de escritorio).
- Safari/iOS no implementa Web MIDI.
- El metrónomo marca negras: compases como 6/8 son aproximados.
- La detección de tono (YIN) corre en el hilo principal.

## Hoja de ruta

2.1 / 2.2: piano con muestras reales, partitura con OSMD, digitación y repeticiones de MusicXML, micrófono polifónico, build modular con tests.

## Licencia

MIT.
