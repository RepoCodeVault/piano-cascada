# Piano Cascada 3.0

Aplicación web instalable de piano de 88 teclas con notas descendentes. Sintetiza el sonido con Web Audio sin dependencias externas.

## Novedades de la 3.0
Abre `index.html` con los archivos de la carpeta juntos. La portada incluye diez piezas, una guía y acceso a partituras locales. Inicio pausa el estudio y conserva la posición hasta que cambies de pieza o recargues. Para entrar directamente al estudio usa `index.html#estudio`.

El teclado libera correctamente las notas si cambias de octava. Al salir se detienen las entradas externas y se descartan permisos tardíos. En móvil el pentagrama empieza cerrado salvo preferencia guardada. Los controles de bucle y metrónomo aparecen al desplegar Ajustes.

**Piano Cascada en GitHub Pages** https://repocodevault.github.io/piano-cascada/

## Modos
- **Reproducir:** las notas bajan con color según mano o pista y suenan solas.
- **Practicar:** la pieza espera hasta que tocas la nota correcta.
- **A tempo:** puntúa el ritmo (perfecto ±0,10 s, bien ±0,25 s), con racha y compensación de latencia.

## Funciones
- Entradas: teclado en pantalla y del ordenador, teclado MIDI (Web MIDI, con pedal CC64) y micrófono (detección monofónica YIN).
- Instrumentos de la familia del teclado: piano de cola, piano eléctrico, órgano, clavecín y celesta.
- Ventana flotante y arrastrable con el pentagrama de los compases en curso.
- Bucle A–B por compases, velocidad progresiva (+5 % por vuelta con ≥ 90 % de aciertos), metrónomo y cuenta atrás.
- Escalas y arpegios generados, y canciones por estilos (infantil, clásico, blues, pop y latino).
- Biblioteca de partituras e historial de progreso en IndexedDB (archivos MIDI, MusicXML y texto).
- Instalable como app (manifest + service worker, funciona sin conexión).

### Novedades de la 2.1 (pensada para tablet)
- **Vistas de teclado:** 88 teclas completas, 61 (Do2–Do7), 49 (Do2–Do6) y ampliaciones ×1,5, ×2 y ×3. El selector «Teclado» está siempre a la vista.
- **Arrastre con el dedo** sobre la zona de notas para desplazar el teclado en las vistas ampliadas.
- **Ejercicios adaptados al rango:** con 49 o 61 teclas, los ejercicios generados se colocan dentro del rango y, si no caben, se reducen las octavas (con aviso).
- Correcciones: la barra espaciadora ya no inicia la reproducción cuando el foco está en una casilla o un deslizador; el título ya no dice «88 teclas» en otras vistas; altura con `100dvh`; el service worker no espera a una red lenta más de 4 s; el bloqueo de pantalla se recupera al volver a la pestaña.

## Documentación
- [`docs/COMO-FUNCIONA.md`](docs/COMO-FUNCIONA.md): guía de uso y formato de partitura.
- [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md): cómo está construida por dentro.
- [`docs/HISTORIAL.md`](docs/HISTORIAL.md): cómo se fue haciendo, versión a versión.
- [`docs/PRUEBAS.md`](docs/PRUEBAS.md): cómo ejecutar las pruebas y qué cubren.

## Uso e instalación
Abre `index.html` desde un servidor HTTPS para poder instalarla y usar el micrófono. Con GitHub Pages: Settings → Pages → rama `main`, carpeta raíz. Desde `file://` no funcionan el service worker ni el micrófono. En local: `python3 -m http.server 8765` y abre `http://localhost:8765/`.

## Pruebas
```
cd tests && npm install && npm run serve   # en una terminal
cd tests && npm test                       # en otra
```
Requieren Chrome (o `CHROME_PATH` apuntando a un Chrome/Chromium).

## Repertorio incluido
Las melodías son de dominio público (Beethoven, Petzold, populares). Los ejemplos de blues, pop y latino son piezas didácticas originales, no canciones comerciales.

## Límites conocidos
- No probada en tablet real ni con micrófono o teclado MIDI reales (solo Chrome de escritorio). El arrastre táctil está probado con ratón, no con un dedo.
- Safari/iOS no implementa Web MIDI.
- El metrónomo marca negras: compases como 6/8 son aproximados.
- La detección de tono (YIN) corre en el hilo principal y solo detecta una nota a la vez.
- El importador MusicXML no desenrolla repeticiones; el de MIDI ignora pedal y dinámica.
- La latencia de audio no se ha medido en ningún dispositivo.

## Hoja de ruta
- Posibles mejoras futuras incluyen muestras reales, repeticiones, digitación, gráfica de progreso e itinerario guiado.
- Quedan pendientes el micrófono polifónico y la integración continua.

## Licencia
MIT.
