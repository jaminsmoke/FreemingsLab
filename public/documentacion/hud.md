# Freemings — El HUD del pueblo

> Ficha de las piezas que se dibujan sobre la escena del pueblo (2026-11-30). Documenta
> forma, medidas y sitio. El contenido —qué cifras y qué avisos— pertenece a las
> mecánicas. Vista: [El taller · HUD](../index.html#pueblo-hud).

## 1. Qué es

El HUD del pueblo es la capa fija que se lee **encima** de la escena: el inventario, la
cabecera de la plaza y la pista de cámara. No es un menú: mientras el HUD está visible,
la escena sigue respondiendo al ratón.

Las piezas viven en `src/game/pueblo/hud.css` y las usan el juego y el taller. El taller
las monta a tamaño real, así que lo que se documenta es literalmente lo que se ve.

Al empezar, la fila de recursos enseña **solo madera**, a **0**. Piedra y musgo no se
pintan hasta que se descubran; no son chips vacíos escondidos, son recursos que todavía
no existen para el jugador.

## 2. Piezas

| Pieza | Clase | Medidas | Sitio |
|---|---|---|---|
| Fila de recursos | `.pueblo-resources` | Alto mínimo 30 px · separación 6 px | Esquina superior derecha |
| Chip de recurso | `.pueblo-resource` | Relleno 0 · 9 px · muestra 8 × 8 px · corte 7 px | Dentro de la fila |
| Panel de cabecera | `.pueblo-screen-head` | Ancho máx. 360 px · relleno 16 · 18 px · corte 12 px | Esquina inferior izquierda |
| Línea de nivel | `.pueblo-screen-progress` | 700 · 10 px · 0,08 em · musgo `#7c9a5e` | Cierre de la cabecera |
| Pista de cámara | `.pueblo-screen-hint` | 11 px · `#9db0a6` | Pie de la escena |
| Ficha de pieza | `.pueblo-piece` | 96 px mínimo · miniatura 4:3 | «Subir de nivel» |
| Miniatura suelta | `.pueblo-node-thumb` | 34 × 28 px | Resumen y árbol de niveles |
| Pieza retirada | `.pueblo-retired-chip` | 9 px · borde discontinuo | «Subir de nivel» |
| Barra de obra | `.pueblo-build-bar` | Pista de 8 px · relleno musgo | Resumen y «Subir de nivel» |
| Fila de construcción | `.pueblo-build` | 56 px de miniatura · botón de 28 px | «Subir de nivel» |
| Nivel siguiente plegable | `.pueblo-next-step` | `<details>` nativo · se abre al completar | «Subir de nivel» |

### Chip

Es la pieza que más se repite. Etiqueta en mayúsculas a 700 · 10 px con 0,08 em; la cifra
va a 700 · 12 px con cifras tabulares para que no baile al cambiar. La muestra de color
toma el valor del recurso desde `--res`, así que un recurso nuevo no necesita CSS nuevo.

### Cabecera

Tres niveles de lectura: nombre de la pieza (musgo), título (32 px, 800) y una línea de
contexto. Cierra con el nivel y la huella. La esquina cortada en diagonal de 12 px la ata a la
ficha de la plaza, que usa el mismo corte.

### Ficha de selección

En el juego, tocar la plaza abre esta ficha como diálogo centrado
(`.pueblo-select.is-dialog`): cabecera, pestañas y cuerpo, sin mover la escena. En el
taller vive como una tarjeta más del HUD, en la subsección **Selección** (`#hud-select`),
con un bloque de notas al lado; la tarjeta es interactiva y subir de nivel remonta la
vista 3D del taller.

| Pestaña | Contenido |
|---|---|
| **Resumen** | Nivel y variante, huella, barra de obra con lo que queda por construir y el paso siguiente con su coste. |
| **Subir de nivel** | Props del nivel actual con miniatura, cantidad, coste, naturaleza («Nuevo» o «Cambia»), estado («Construida» o «Heredada») y botón de construir; lo que se conserva y lo que no continúa del nivel anterior, y el nivel siguiente plegado, con lo que entra, coste, huella y requisito. El botón de subir solo se activa con la obra completa, la madera del paso y un nivel de destino que no esté en preview. |
| **Niveles** | Árbol de los diez niveles con su estado (hecho, ahora, disponible, preview o bloqueado), cuatro miniaturas de lo que añade cada uno y la fuente de madera. Los Nv. 3–10 son diseños provisionales: salen en preview y su subida está bloqueada. |

Las miniaturas se rellenan después de pintar el cuerpo: el juego y el taller llaman a
`hydratePlazaPanelThumbs()` (`src/game/pueblo/plaza-previews.ts`). Hasta que llega la
imagen, la ficha deja el nombre de la pieza, así que el panel nunca queda vacío.

La **obra** del nivel se cobra y se construye desde esta ficha: cada novedad de ajuar
tiene su tarjeta con coste en madera y su botón; la barra cuenta las construidas y el
paso al nivel siguiente queda cerrado hasta completarlas. Los costes salen de
`src/game/pueblo/plaza-build.ts`; la ficha no los escribe a mano.

La **estructura** cambia con el nivel y no se hereda; los **props** sí. El Nv. 1 empieza con
la hoguera puesta (**1.0**, de serie, no es paso de obra) y el resto del campamento se
construye (1.1–1.6; los taburetes son dos pasos de 1 madera, uno a uno). Al subir, los
props que ya estaban se cuentan como hechos y solo se cobra lo que falta: 2.0 conserva los
muebles de 1.6, incluido el campamento. En la tarjeta
se distinguen «Construida» para lo levantado en el nivel y «Heredada» para lo que se
conserva del anterior, en un tono más apagado. `plazaBuiltThrough()` es la misma unión que usan el juego
y la ficha.

La pestaña **Niveles** es el árbol de la plaza, no los puntos de progreso: los puntos son
una mecánica aparte, todavía sin definir, y no se mezclan con este árbol.

Reglas del árbol:

- El Nv. N + 1 requiere el Nv. N: no hay saltos ni ramas laterales, y su obra de ajuar
  tiene que estar completa antes de subir.
- El Nv. 2 cuesta **30 madera**. Del Nv. 3 en adelante el coste no está decidido y el
  nodo queda bloqueado con «coste por definir»; no se inventan cifras.
- **El desfiladero** es la única entrada de madera decidida: +8 por partida completada.
- La madera de la ficha del taller es de laboratorio: arranca en 24, se puede sumar +8 o
  reiniciar para ver los dos estados del botón. No es una economía.

La ficha se monta en los dos sitios desde `src/game/pueblo/plaza-panel.ts`: taller y
juego comparten cuerpo, notas y árbol, y solo cambia la madera (muestra en el taller,
real en el juego).

## 3. Qué falta

Estos huecos están decididos como sitio, no como pieza:

- Población.
- Día y hora.
- Selección de colono.
- Avisos.
- Objetivos.
- Tiempo.

Cada uno necesita un dato real detrás. Regla de la casa: **el HUD no muestra nada que una
mecánica no necesite**.

La **primera misión** ya usa el contador de madera: los dos drops se recogen solos y el
chip sube de 0 a 1 y a 2. Los dos taburetes aparecen en ghost con su **botón de mundo**
—proyectado sobre cada asiento, con 6 px de aire si la cámara los alinea— y se construyen
**uno a uno**; la ficha sigue teniendo sus propias tarjetas. El hueco de
objetivos narrativos todavía no se pinta. Su diseño vive en la ficha de la plaza §7.

## 4. Fuera de esta ficha

- **Botones de acción** (Expedición, Volver): reutilizan `.menu-button` del menú. Se
  documentan con la UI de menú.
- **Retícula**: solo existe en los niveles de rescate, no en el pueblo.
- **Panel de depuración** (`#hud`): herramienta de desarrollo, no se documenta como asset.

## 5. Pendiente

- Qué cifras lleva cada chip y con qué límites.
- Si el HUD cambia entre plaza, expedición y resultado.
- Comportamiento al plegarse en pantallas estrechas.
