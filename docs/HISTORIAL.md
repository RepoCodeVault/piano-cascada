# Historial: cómo se fue construyendo

La app se hizo por capas, pidiendo cada paso sobre la anterior. Este resumen sigue el orden real.

1. **Versión 1 — notas que caen.** Piano de 88 teclas en un lienzo; las notas de una partitura bajan de arriba abajo con color distinto según mano o pista, como en el Tetris, y suenan solas.
2. **Versión 2 — practicar.** La pieza se detiene y espera a que se toque la nota correcta (con teclado en pantalla, del ordenador, MIDI o micrófono) y entonces baja la siguiente.
3. **Instrumentos y PWA.** Piano mejorado y otros instrumentos de la familia del teclado (piano eléctrico, órgano, clavecín, celesta), todos sintetizados. Conversión a app instalable: manifest, iconos y service worker.
4. **Ventana de partitura.** Un pequeño pentagrama con la línea que se está tocando, que luego se hizo flotante y arrastrable. Primeras escalas y arpegios incorporados.
5. **Versión 2.0.** Tras un análisis de mejoras: modo «a tempo» con puntuación de ritmo, bucle A–B, metrónomo y cuenta atrás, velocidad progresiva, biblioteca e historial en IndexedDB, planificador de audio con anticipación y aviso de actualización del service worker.
6. **Canciones por estilos.** Piezas de arranque agrupadas por estilo (infantil y popular, clásico, y piezas didácticas originales de blues, pop y latino).
7. **Repositorio y publicación.** El proyecto pasó a un repositorio de GitHub y se activó GitHub Pages (gratuito para repositorios públicos).
8. **Vistas de teclado.** Primero 66 teclas; se corrigió a **61** (Do2–Do7), que es el tamaño real de ese teclado, y después se añadió la de **49** (Do2–Do6) porque en tablet las teclas seguían viéndose pequeñas.
9. **Revisión de calidad.** Lectura completa del código, ejecución de las pruebas y mediciones puntuales (véase `PRUEBAS.md`). Detectó el bloqueo del desplazamiento táctil, siete piezas fuera del rango de 49 teclas y varios defectos menores.
10. **Versión 2.1 (tablet).** Arrastre con el dedo, ejercicios adaptados al rango de la vista, selector de teclado siempre visible y las correcciones menores.

## Cómo se trabajó
- Código en un único archivo, probado con Chrome automatizado (Playwright) en cada paso.
- Cada versión nueva subió el nombre de caché del service worker para forzar la descarga.
- Lo que no se pudo comprobar se dejó anotado como límite conocido en lugar de darlo por hecho.

## 3.0 · Portada y estudio
Portada adaptable con repertorio, guía y apertura de archivos. Se corrigieron la selección inicial, la liberación de teclas y los permisos pendientes. El estudio se pausa al salir y la caché incluye todos los recursos de portada.
