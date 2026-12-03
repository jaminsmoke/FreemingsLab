# Archivo del taller

Prototipos anteriores a la vista unificada. **No forman parte del juego ni de la
simulación**; se conservan para comparar decisiones y repetir mediciones. La vista
vigente es [El taller](../index.html).

| HTML | Qué contiene | Cuándo usarlo |
| --- | --- | --- |
| [`colono-preview.html`](colono-preview.html) | Vista fija 3D de tres colonos: andar, cavar y celebrar. Expone `window.__colonoDemo` para inspeccionar el blend y el aterrizaje. | Revisar posturas, transición espalda↔manos y aterrizaje. No mide rendimiento ni silueta. |
| [`pico-preview.html`](pico-preview.html) | Pico KayKit sin escalar (1:1) junto a una referencia de colono de 1,40 unidades; muestra BBox y material. | Revisar el asset, sus dimensiones y el material antes de instanciarlo en el juego a escala 0,5. |
| [`colono-64.html`](colono-64.html) | Render real del colono a 64 × 64 y medición de tinta: 34 × 53 px, 862 píxeles, 21% de la caja. | Comprobar si la silueta se lee a distancia. No sirve para evaluar animación. |
| [`colono-bench.html`](colono-bench.html) | Banco de 100 agentes instanciados con el pico KayKit; mide CPU/render y 3 s de rAF. | Comparar rendimiento e instancing. No incluye el mundo del nivel ni la jugabilidad. |
| [`identidad-preview.html`](identidad-preview.html) | Pantalla estática de menú, HUD y pista con el kit de identidad D1. | Revisar el lenguaje visual de la interfaz. No carga el motor ni la simulación. |

Las cuatro vistas 3D necesitan el servidor de desarrollo (`bun run dev`) porque importan
`/src`, `/assets` y `three`; `identidad-preview.html` es autocontenida. No edites estos
archivos como fuente principal: el taller es la referencia actual.

## Código anterior

[`pueblo-mock-historico.js`](pueblo-mock-historico.js) era el mock interactivo del pueblo
que compartía la escena del juego con el taller. Ya no se importa: el taller trabaja los
assets en escenas de laboratorio y no ejecuta una instancia de la partida.

## Roadmaps anteriores

Los planes por carriles se archivaron el 2026-11-29: [`roadmaps/roadmap.md`](roadmaps/roadmap.md),
[`roadmap-contenido.md`](roadmaps/roadmap-contenido.md), [`roadmap-diseno.md`](roadmaps/roadmap-diseno.md),
[`roadmap-deuda.md`](roadmaps/roadmap-deuda.md) y [`roadmap-vision.md`](roadmaps/roadmap-vision.md).
Ya no son la fuente activa. El alcance vigente vive en
[`plaza.md`](../documentacion/plaza.md), [`recursos.md`](../documentacion/recursos.md) y
[`pueblo.md`](../documentacion/pueblo.md); el resto se anota en la página del elemento que se
esté trabajando.

Los cinco conservan una cabecera **ARCHIVADO / HISTÓRICO** y notas de estado congeladas. No se
reactivan ni se actualizan desde aquí.

## Documentación anterior

[`documentacion/pueblo-prototipo-2026-11-29.md`](documentacion/pueblo-prototipo-2026-11-29.md)
conserva las hipótesis antiguas de hogar, taller, cantera, costes, cupo y niveles de plaza.
Lleva cabecera **ARCHIVADO / HISTÓRICO** y no es el alcance vigente.
