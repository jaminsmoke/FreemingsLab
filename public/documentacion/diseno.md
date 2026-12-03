# Freemings — diseño de la cáscara y del nivel 1

> Estado: **paso 5 implementado y verificado**; la identidad sigue activa y la rama de
> **contenido · El pueblo** queda abierta. Los niveles de rescate 2+
> siguen congelados. El menú, la máquina de estados, la pausa completa, los ajustes, el
> resultado, el nivel 1 dedicado y el hub 3D del pueblo ya existen. El antiguo mapa de pruebas sigue
> como **patio de pruebas** para tests y desarrollo, fuera del flujo de juego. Las decisiones de
> la sección 18 están cerradas y los checklists de los pasos 2–5 están en las secciones 19–22.
> El alcance vigente del pueblo vive en `plaza.md`, `recursos.md` y `pueblo.md`; no hay
> roadmap central. Este documento conserva la cáscara y el nivel 1, no el diseño del hub.

## 1. Identidad

- **Nombre:** Freemings (en honor a Freebuff).
- **Pueblo:** los Freemings, colonos tercos que abren camino cavando y construyendo.
- **Tono:** ligero y crafty; humor visual, sin violencia. Se pierde por tiempo o por perder
  colonos, no por sangre.
- **Estilo visual:** se mantiene el low-poly de bloques actual (verde, piedra, turquesa).
  Los assets externos entran para piezas concretas: logo, fondo de menú, iconos, sonido y
  algún modelo o prop. No se rehace el mundo.
- **Kit visual (D1):** paleta, tipografía, formas, iconos y silueta A en `identidad.md`.
- **Logo (decidido):** wordmark tipográfico ahora, estilizado en CSS. El logo gráfico llega
  después y ocupa el mismo hueco, sin cambiar el layout del menú.
- **Cámara:** tercera persona detrás del colono y cenital con zoom continuo, como ya está.
- **Idioma:** español en toda la interfaz. La estructura debe permitir otro idioma más
  adelante, pero no se traduce todavía.

## 2. Principios

1. **Un gesto por nivel.** El nivel 1 enseña una sola cosa: poner a cavar y seguir al colono.
2. **Sin reflejos.** Si el jugador necesita reaccionar en menos de dos segundos, el nivel está
   mal diseñado. Se resuelve con pausa inicial, pistas y órdenes encoladas.
3. **Siempre se sabe qué pasa.** Objetivo, cuota, tiempo y estado del colono visibles.
4. **Fallo claro y barato.** Derrota explicada y reinicio inmediato; reintentar no castiga.
5. **Nada de pantallas muertas.** Menú, pausa y resultado se navegan con teclado y ratón.
6. **Placeholders honestos.** Si un asset no existe, se usa un placeholder visual coherente,
   nunca un botón roto ni una opción que no hace nada.

## 3. Flujo de pantallas

```
Carga
  └─> Menú principal (fondo: escena del pueblo)
        ├─ Jugar ──────────────> Hub persistente ──> Expedición ──> Nivel 1 ──> Pausa
        │                           │           ├─ Reanudar
        │                           │           ├─ Reiniciar
        │                           │           ├─ Ajustes
        │                           │           └─ Salir al pueblo (confirmar)
        │                           ├─ Victoria ─> Resultado
        │                           └─ Derrota ──> Resultado
        │                                             ├─ Reintentar
        │                                             └─ Pueblo
        ├─ Cómo jugar (hoja de controles)
        ├─ Ajustes
        └─ Salir
```

Estados internos de la aplicación:

| Estado     | Simulación | Reloj | Cámara        | Entrada                  |
|------------|------------|-------|---------------|--------------------------|
| `menu`     | parada     | —     | orbital lenta sobre el pueblo | menú          |
| `pueblo`   | parada     | —     | orbital sobre la plaza | hub + expedición |
| `playing`  | corre      | corre | jugador       | juego + `Esc`            |
| `paused`   | parada     | parado| congelada     | menú de pausa            |
| `result`   | parada     | parado| congelada     | resultado                |
| `settings` | según de dónde venga | según | según | ajustes           |

`settings` es una capa sobre `menu` o `paused`: al cerrarla se vuelve al estado anterior sin
perder la partida. `menu`, `playing`, `paused` y `result` son los estados base; `settings`
existe como capa desde el paso 3.

> **Pueblo implementado (P0c/P0d).** `pueblo` es el estado base entre `menu` y `playing`: sin
> reloj, sin derrota y con escena propia. La única pieza de pueblo definida es la
> [Plaza principal Nv. 1](plaza.md); el resto de la escena es prototipo y no se presenta como
> mecánica cerrada. El menú no tiene una opción separada: **Jugar** entra en el pueblo. El
> fondo del menú es la escena del juego, no la escena del taller. Alcance:
> [pueblo.md](pueblo.md).

## 4. Menú principal

### Contenido

```
┌──────────────────────────────────────┐
│              FREEMINGS               │
│      pequeños, tercos, libres        │
│                                      │
│            ▶  Jugar                  │
│               Cómo jugar             │
│               Ajustes                │
│               Salir                  │
│                                      │
│  v0.1 · prototipo        ♪  🔊      │
└──────────────────────────────────────┘
```

- **Fondo (decidido):** la escena 3D del pueblo en vivo, con cámara orbital lenta, un velo
  oscuro para que el texto lea bien y el claro crecido según las expediciones completadas
  guardadas. **Jugar** acerca la cámara a la plaza y funde el panel: no hay corte seco.
- **Título:** texto estilizado ahora; logo externo cuando exista.
- **Opciones:**
  - **Jugar** — entra al pueblo, el hub permanente. Desde la hoguera se lanza la expedición
    disponible; el menú no tiene una opción separada de Pueblo.
  - **Cómo jugar** — hoja con controles y objetivo; se cierra con `Esc`.
  - **Ajustes** — volúmenes, pantalla completa, borrar progreso. Disponible desde el paso 3
    (hecho); antes no se mostraba para no dejar una opción muerta.
  - **Salir (decidido)** — se mantiene visible. En navegador muestra durante 3 s “Cierra la
    pestaña para salir” y no intenta `window.close()`. En una envoltura de escritorio cerrará
    la aplicación. Nunca deja la pantalla en un estado raro.
- **Navegación:** `↑/↓` o `W/S`, `Enter` para aceptar, `Esc` para volver. Ratón con hover y
  clic. Foco visible siempre. Sonido de hover/selección cuando exista.

### Primera vez

- Sin guardado: “Jugar” entra al pueblo con la plaza sola.
- Con expediciones completadas: el claro del pueblo es mayor y el rótulo de la plaza muestra
  cuántas van; la expedición sigue lanzándose desde la hoguera. No hay “Continuar” separado.

## 5. Pausa

Se abre con `Esc` durante la partida. El panel está completo desde el paso 3; el atajo `P`
y el botón de pausa en el HUD siguen sin existir.

```
              PAUSA
   ┌──────────────────────────┐
   │  ▶  Reanudar             │
   │  ↻  Reiniciar            │
   │  ⚙  Ajustes              │
   │  ⌂  Salir al menú        │
   └──────────────────────────┘
   Esc para reanudar
```

- **Comportamiento:** la simulación no avanza, el reloj no corre, la cámara no orbita y no se
  aceptan órdenes de juego. El audio baja de volumen (ducking) y la música de nivel sigue
  suave cuando exista audio; hoy no hay pistas y los sliders solo guardan valores.
- **Reanudar:** vuelve exactamente al mismo tick. No reinicia el acumulador con un salto.
- **Reiniciar:** reinicia el nivel al instante, restaura el terreno y devuelve el reloj a 2:00.
  Sin confirmación (el nivel es corto).
- **Salir al menú:** pide confirmación:
  “¿Salir al menú? Perderás el progreso de este nivel.” → `Cancelar` / `Salir`.
- **Ajustes:** se abre encima, desde la pausa o el menú; al cerrar vuelve al lugar de origen.
- `Esc` de nuevo reanuda.

## 6. Resultado

### Victoria

```
        ¡NIVEL SUPERADO!
     Has rescatado 2 de 2 colonos.

     Rescatados 1/1 · Tiempo 0:12 · Bloques 4 · Mejor 0:12

     [ Reintentar ]   [ Menú ]   [ Siguiente (próximamente) ]
```

### Derrota

```
             DERROTA
     Se acabó el tiempo. 0 de 1 rescatados.

     Rescatados 0/1 · Tiempo 2:00 · Bloques 0 · Mejor 0:12

     [ Reintentar ]   [ Menú ]
```

- **Implementado (paso 4):** el panel abre con el foco en Reintentar (acción principal) y
  muestra las estadísticas en una rejilla de cuatro celdas. “Siguiente (próximamente)” solo
  aparece en victoria y está deshabilitado: es un placeholder honesto, no un botón muerto.
- **Motivos de derrota:** tiempo agotado (“Se acabó el tiempo.”) o colono perdido
  (“No queda ningún colono en juego.”); en el nivel 1 no hay caídas letales, así que en la
  práctica solo el tiempo.
- **Atajos:** `R` reintenta, `Enter` acepta la acción principal, `Esc` va al menú. Las
  flechas recorren las acciones y saltan la deshabilitada. `Esc` no pide confirmación: el
  nivel ya terminó y no hay partida que perder.
- **Estadísticas:** rescatados/cuota, tiempo empleado, bloques editados y **mejor tiempo**.
  El mejor tiempo se guarda **desde el primer corte** y se muestra en el resultado
  (“Mejor: 0:12”); más adelante también en el selector de niveles.
- **Persistencia:** `freemings.progress.v2` guarda
  `{ levels: { desfiladero: { completed, bestTicks, attempts } } }`. `attempts` cuenta cada
  entrada al nivel (Jugar, Reintentar y `R`). Si el guardado falta o está corrupto, el
  resultado sigue funcionando con `Mejor: —`.
- **Migración (paso 5):** la clave pasó de `v1` a `v2` al sustituir el mapa provisional por el
  dedicado, para no conservar marcas imposibles del patio de pruebas. `v1` se ignora y
  “Borrar progreso” elimina ambas claves.
- La simulación queda congelada detrás del panel; la cámara no se mueve. El HUD se atenúa y
  se ocultan controles y retícula.
- **Transición:** velo y tarjeta entran con un fundido corto (220/260 ms); con
  `prefers-reduced-motion` se desactiva. La vuelta a partida o al menú es inmediata.

## 7. Ajustes (decisiones cerradas)

- Panel mínimo del **paso 3** (hecho), reutilizado desde el menú principal y desde la pausa.
- **Música** (0–100), **Efectos** (0–100), **Silenciar todo**. Los sliders funcionan y se
  guardan desde el primer día aunque todavía no haya audio; cuando lleguen los assets ya
  estarán conectados.
- **Pantalla completa** solo si el navegador la permite; si no, la fila se oculta. La
  preferencia se guarda, pero el navegador exige un gesto: al recargar no se entra sola.
- **Borrar progreso** con confirmación; no toca los ajustes.
- **Idioma:** español, sin selector todavía.
- Persistencia en `localStorage` con claves versionadas:
  - `freemings.settings.v1` — volúmenes, silencio y pantalla completa.
  - `freemings.progress.v2` — `{ levels: { desfiladero: { completed, bestTicks, attempts } } }`.
    `v1` (mapa provisional) se ignora y se borra junto con `v2` desde “Borrar progreso”.
  - Si el guardado está corrupto o no existe, se usan valores por defecto sin bloquear.

## 8. Nivel 1 — “Primer paso”

### Objetivo de diseño

Enseñar, en menos de 20 segundos de juego efectivo:

1. Que el colono camina solo.
2. Que el jugador puede seleccionarlo y darle una orden.
3. Que cavar abre camino.
4. Que la meta se alcanza andando y se gana al rescatarlo.

No enseña construir, no enseña roles, no enseña presupuesto, no mata a nadie.

### Parámetros

| Parámetro            | Valor                                  |
|----------------------|----------------------------------------|
| Colonos              | 1                                      |
| Cuota                | 1                                      |
| Tiempo               | 2:00                                   |
| Aparición            | inmediata al reanudar                  |
| Muerte por caída     | desactivada (sin desniveles letales)   |
| Mapa                 | dedicado, compacto (no el de pruebas)  |
| Cámara inicial       | tercera persona detrás del colono      |
| Estado inicial       | pausa con pista                        |

### Mapa implementado (paso 5)

Mapa a mano de **48 × 36** bloques: un corredor de cañón de 48 × 15 (z = 11–25), suelo plano a
altura 4 y paredes de roca de altura 8 alrededor. Un único camino, sin atajos.

```
vista cenital (z crece hacia arriba)

  ████████████████████████████████████████
  ████████████████████████████████████████
  █    ●            ██         ◇         █
  █  entrada        ██  túnel  meta       █
  ████████████████████████████████████████
  ████████████████████████████████████████
```

- **Entrada:** (10, 18), colono mirando hacia +x, sobre el suelo a y = 4.
- **Corredor:** z = 11–25; fuera de él todo es roca hasta y = 8. Borde macizo en x < 2 y
  x > 45. No hay árboles ni props en la ruta.
- **Muro:** x = 24–25, de z = 11 a z = 25, altura 3 (y = 4–6). Cruza todo el corredor, así
  que no se puede rodear. Cavar abre los dos bloques inferiores y deja un dintel; son 4
  ediciones.
- **Meta:** (36, 18), radio 2, sobre el suelo.
- **Camino:** 14 bloques hasta el muro (≈6,4 s andando) y 11 desde el túnel hasta la meta.
  Medido: **222 ticks = 11,1 s** con una sola orden.
- **Decoración:** cartel de madera junto al muro, bandera en la meta y cinco rocas fuera de
  la línea de z = 18.

El terreno vive en `src/game/level/level1.ts` como datos (`LevelMapDef`) y se construye con
`createLevel1Terrain()`; no modifica el generador del patio de pruebas. El mundo de juego se
crea con ese terreno y sin árboles (`createWorld(terrain, { trees: false })`).

### Ritmo previsto

| Momento        | Qué pasa                                                        |
|----------------|-----------------------------------------------------------------|
| 0:00           | Nivel en pausa con la pista inicial.                             |
| 0:00–0:01      | El jugador encola cavar y pulsa Espacio.                         |
| 0:01–0:07      | Anda 14 bloques hasta el muro (≈6,4 s).                          |
| 0:07–0:11      | Cava los dos bloques del muro (4 ediciones) y cruza.             |
| 0:11           | Victoria (222 ticks = 11,1 s).                                   |
| 2:00           | Derrota por tiempo si no se resuelve.                            |

Objetivo: resolver en **11–14 s** una vez entendido; nunca depender de reflejos.

### Pistas

- **Inicial (en pausa):** “Pulsa 3 para poner al colono a cavar y Espacio para empezar.”
- **Si pasan 10 s sin cavar:** “El muro bloquea el paso. Pulsa 3 para cavar.”
- **Tras el primer bloque cavado:** “Bien. Síguelo hasta la meta.” (se oculta a los 3 s).
- **Al rescatar:** victoria.
- Implementadas en el paso 5 como estado de `main.ts` sobre la banda `#hint`: la inicial se
  oculta al arrancar, la de los 10 s espera a que haya una edición y la de seguir se
  se oculta sola. Todas son texto DOM, no modelos 3D; se pueden traducir y testear.
  `LevelDef` todavía no incluye `hints`; moverlas a los datos del nivel queda para más
  adelante.

### Fallos y estados

- **Tiempo agotado:** derrota con “Se acabó el tiempo. 0 de 1 rescatados.”
- **Colono perdido:** no ocurre en este nivel (sin caídas letales), pero el estado existe.
- **Reiniciar:** vuelve a 0:00, pausa y pista inicial, terreno restaurado.
- **Salir al menú:** confirmación y vuelta al menú; el nivel se reinicia al entrar de nuevo.

### Criterios de aceptación del nivel

- Se puede completar con una sola orden (`3`) y `Espacio`.
- No se puede completar sin cavar.
- No hay forma de que el colono muera antes de la meta.
- La cámara muestra el muro y la meta desde el inicio.
- El nivel se entiende sin leer el documento: solo con la pista del HUD.

## 9. HUD durante la partida

- Arriba a la izquierda: nombre del nivel, rescatados/cuota, en juego/total, tiempo.
- Arriba a la derecha (pendiente, más adelante): botones de pausa, ajustes y sonido en el
  HUD. Hoy no existen; se accede con `Esc` y desde el menú.
- Abajo: controles contextuales, no todos siempre.
- Centro: retícula.
- Pistas: banda inferior centrada, desaparece sola.
- En pausa, el HUD de juego se atenúa y el panel de pausa toma el foco.

## 10. Assets necesarios

### Prioridad 0 (sin ellos no hay cáscara presentable)

- **Logo “Freemings”** (SVG/PNG con transparencia).
- **Fondo de menú:** render del mundo o ilustración; si no, el 3D actual con velo.
- **Iconos:** jugar, pausa, reanudar, reiniciar, ajustes, casa/menú, sonido on/off, cerrar.
- **Tipografía:** una familia para títulos y otra para texto (o una sola con pesos).
- **SFX:** clic, hover, seleccionar, orden, cavar, construir, rescatar, victoria, derrota.
- **Música de menú** (loop corto) y **ambiente de nivel** (viento suave).

### Prioridad 1 (presentación del nivel 1)

- Modelo o silueta del colono (puede seguir el actual con más detalle).
- Muro de piedra con textura/color distinto al terreno.
- Cartel de entrada y bandera/arco de meta.
- Partículas: polvo al cavar, chispas al rescatar.
- Animaciones: andar, cavar, construir, caer, celebrar (mínimo 3).

### Prioridad 2 (más adelante)

- Props de decoración, rocas, árboles, ruinas.
- Variantes de colono por rol.
- Música de victoria/derrota.
- Arte de fondo de menú definitivo.

### Política de assets externos

- Formatos: `glTF/GLB` para 3D, `PNG/WebP` para UI, `OGG` para audio.
- Licencias permitidas: CC0 o CC-BY con atribución. Nada de licencias dudosas.
- Registro en `docs/taller/documentacion/assets.md` cuando se incorporen: nombre, autor, licencia, URL y uso.
- Presupuesto inicial: **≤ 4 MB** extra en el primer corte; carga diferida si hace falta.
- Mientras no existan: placeholders CSS/DOM y primitivas 3D; audio sintetizado o silencio.

## 11. Sonido

- **Estilo (decidido):** madera y percusión suave, aventura ligera; nada de chiptune agresivo.
  Hasta tener los assets, **silencio**: no se sintetiza música provisional.
- **Mezcla:** música al 60 %, efectos al 80 % por defecto; sliders independientes.
- **Ducking** al pausar y al abrir menús.
- **Silencio** al ocultar la pestaña (`visibilitychange`), reanudar al volver.
- Un solo canal de efectos; sin solapamientos raros. Los sonidos de cavar/construir se
  limitan por cooldown para no saturar.

## 12. Controles

| Acción                   | Tecla / ratón                     |
|--------------------------|-----------------------------------|
| Seleccionar por retícula | clic o `E`                        |
| Siguiente por cercanía   | `Tab`                             |
| Cavar / construir / andar| `3` / `4` / `5`                   |
| Empezar el nivel         | `Espacio` (solo en la pausa inicial) |
| Pausa                    | `Esc` (en partida); `Esc` reanuda |
| Reiniciar                | `R` (en partida o resultado)      |
| Cámara                   | arrastrar, rueda                  |
| Menús                    | flechas / `W S`, `Enter`, `Esc`   |

- `Espacio` **no pausa**: solo arranca el nivel desde la pausa inicial. Una vez empezado,
  `Esc` es la única pausa.
- `Esc` en partida abre pausa; `Esc` en pausa reanuda.
- No se puede quedar el foco atrapado: siempre hay salida con `Esc`.
- Los controles se muestran en “Cómo jugar”, no todos en el HUD.

## 13. Arquitectura de la cáscara

Sin reescribir el juego; capas sobre lo que ya hay.

- **Máquina de estados** en `main.ts`: `menu | playing | paused | result`, con `settings`
  como capa (no como estado base).
- **Sesión de nivel**: crear simulación y vista al entrar; destruir/reiniciar al salir.
- **Pausa**: dejar de acumular ticks; el reloj se deriva de `sim.tickCount`, así que se
  congela solo. La cámara no procesa arrastre mientras `paused`.
- **Menú**: el mundo 3D sigue visible como fondo, con cámara orbital y sin agentes; o se
  reutiliza el escenario del nivel 1 sin simulación.
- **Reinicio**: `world.reset()` + nueva simulación + estado inicial en pausa.
- **Salida al menú**: limpiar simulación, restaurar terreno y volver a `menu`.
- **Pantallas**: overlays DOM sobre el canvas; sin router ni framework.
- **Ajustes**: leer/escribir `localStorage` con versión; valores por defecto si falla.
- **Errores**: si un asset o el guardado fallan, la pantalla sigue usable (placeholder y
  valores por defecto), con aviso en consola, nunca un bloqueo.

## 14. Formato de nivel (borrador)

El nivel vive en `src/game/level/level1.ts` y ya usa la forma definitiva de este corte:

```ts
interface LevelDef {
  id: string;
  name: string;
  seed: number;
  totalAgents: number;
  spawnIntervalTicks: number;
  quota: number;
  timeLimitTicks: number;
  spawn: { x: number; z: number; dir: number };
  exit: { x: number; z: number; radiusSq: number };
  map: {
    width: number; depth: number; height: number;
    floor: number; canyonTop: number; border: number;
    corridor: { zMin: number; zMax: number };
    wall: { xMin: number; xMax: number; zMin: number; zMax: number; yMin: number; yMax: number };
  };
  parTicks: number;
}
```

`createLevel1Terrain()` construye la rejilla a partir de esos datos. Las pistas siguen en
`main.ts` por ahora; más adelante el nivel podrá venir de JSON externo con validación.

## 15. Criterios de aceptación de la cáscara

1. Carga → menú en menos de 1 s en el equipo actual.
2. Menú navegable completo con teclado y ratón; foco visible; sin opciones muertas.
3. Jugar → nivel 1; `Esc` → pausa; reanudar vuelve al mismo tick.
4. Reiniciar desde pausa y desde resultado restaura terreno, reloj y colono.
5. Salir al menú pide confirmación y no deja restos de la partida anterior.
6. Victoria y derrota muestran resultado con estadísticas y acciones.
7. Reentrar al nivel desde el menú funciona tantas veces como se quiera.
8. 120 fps en menú y partida; consola sin errores.
9. El nivel 1 se completa con una orden y sin reflejos; sin cavar no se completa.
10. Nada de texto en inglés en la interfaz.
11. Los ajustes (volúmenes, silencio, pantalla completa) persisten entre recargas.
12. El mejor tiempo se guarda al ganar y se muestra en el resultado.

## 16. Dónde vive el plan

El plan ya no se mantiene en roadmaps separados. El alcance vigente del pueblo vive en
[`plaza.md`](plaza.md), [`recursos.md`](recursos.md) y [`pueblo.md`](pueblo.md); este documento
conserva las decisiones de identidad, flujo y cáscara, y cada elemento anota su siguiente paso
en su página cuando se aborda.

Historial del plan lineal:

1. **Este documento** — identidad, flujo, nivel 1, ritmo y assets. *(hecho)*
2. ~~**Máquina de estados + menú principal** con placeholders~~ *(hecho; incluye una pausa
   mínima con Reanudar y Salir al menú para poder volver, sin reinicio ni ajustes todavía)*.
3. ~~**Pausa real + ajustes mínimos**: reanudar, reiniciar, panel de ajustes (volúmenes,
   pantalla completa, borrar progreso) y salir con confirmación; congelación correcta.~~
   *(hecho)*
4. ~~**Resultado** de victoria/derrota + transiciones + reintentar/menú.~~ *(hecho)*
5. ~~**Nivel 1 dedicado**: mapa compacto, spawn/meta, pistas y ritmo; retirar el mapa de
   pruebas del flujo de juego (queda como sandbox de desarrollo).~~ *(hecho)*
6. **Presentación** → absorbida por las rebanadas de identidad D1–D8.
7. **Progresión** → la primera misión del pueblo (recoger madera y construir los taburetes)
   está definida en [`plaza.md`](plaza.md) §7, pendiente de implementar; el resto de la
   progresión y los costes de los Nv. 3–10 siguen pendientes.

Cada paso cerrado se anota en `docs/taller/documentacion/changelogs/<carril>/YYYY-MM-DD.md`;
sin esa entrada no se marca como hecho.

## 17. Lo que NO se hace todavía

> **Fuera de alcance por ahora.** El pueblo está abierto, pero estos puntos no se abren hasta
> que el hub tenga estado, economía y una primera expedición cerrada.

- Roles con presupuesto (cavador/constructor limitados).
- Niveles 2+.
- Editor de niveles.
- Publicación en Sites (S6).
- Guardado de partidas a mitad de nivel.
- Traducciones.
- Multijugador o cuentas.

## 18. Decisiones cerradas

| Tema | Decisión | Consecuencia |
|------|----------|--------------|
| Salir | Visible siempre; en navegador aviso de 3 s, en escritorio cierra. | Sin `window.close()`; nunca un botón muerto. |
| Fondo del menú | Mundo 3D en vivo con velo; ilustración opcional después. | No bloquea el paso 2. |
| Música | Madera y percusión suave, aventura ligera; silencio hasta tener assets. | Sliders listos y persistidos desde el paso 3. |
| Ajustes | Panel mínimo en el paso 3, reutilizado en menú y pausa. | La opción no se pinta antes de existir. |
| Mejor tiempo | Se guarda desde el primer corte. | `progress.v2` con `bestTicks` y `attempts`; `v1` se ignora. |
| Logo | Wordmark tipográfico ahora; logo gráfico después. | Mismo hueco y layout. |

No quedan decisiones abiertas para la cáscara ni para el nivel 1. Cualquier cambio de esta
tabla se trata como cambio de alcance y se revisa antes de implementarlo.

## 19. Checklist del paso 2 (implementado)

Objetivo: menú principal navegable y máquina de estados, con placeholders, **sin tocar el
nivel ni la pausa completa**.

- [x] Definir `AppState = 'menu' | 'playing' | 'paused' | 'result'` (sin `settings` todavía).
- [x] Al cargar, entrar en `menu` con el mundo 3D de fondo y cámara orbital lenta.
- [x] Pantalla DOM del menú: título tipográfico “Freemings”, Jugar, Cómo jugar, Salir.
- [x] Navegación con `↑/↓` y `W/S`, `Enter`, hover y clic; foco visible.
- [x] Jugar entra al nivel 1 existente en pausa con su pista actual.
- [x] Cómo jugar abre una hoja de controles y se cierra con `Esc`.
- [x] Salir muestra el aviso de 3 s y no navega.
- [x] `Esc` en partida abre pausa (panel mínimo: Reanudar y Salir al menú).
- [x] Al volver al menú se limpia la sesión y el terreno, sin restos de la partida.
- [x] Sin errores en consola tras recarga limpia. *FPS del menú sin medir: la pestaña estaba
  oculta y Chromium pausa `requestAnimationFrame`; la partida sí se midió a 120 fps. La carga
  tampoco se cronometró.*

Criterio de salida: **cumplido**. Verificado en preview: menú → Jugar (nivel en pausa con
pista) → `Esc` pausa → reanudar → `Esc` → Salir al menú (0 colonos, 0 ediciones, reloj a
2:00); Cómo jugar abre y cierra con `Esc`; Salir muestra el aviso y se oculta a los 3 s; al
volver al menú el foco queda en Jugar.

Pendiente: la hoja de “Cómo jugar” definitiva (presentación). El paso 3 queda cerrado.

## 20. Checklist del paso 3 (implementado)

Objetivo: pausa completa y ajustes mínimos, sin tocar el nivel ni el resultado.

- [x] Pausa con Reanudar, Reiniciar, Ajustes y Salir al menú.
- [x] Congelación real: simulación, reloj, cámara y órdenes; reanudar vuelve al mismo tick.
- [x] Reiniciar vuelve al estado inicial: reloj 2:00, 0 colonos y pista; el terreno se
  restaura con `world.reset()`.
- [x] Salir al menú pide confirmación; Cancelar vuelve a la pausa; Salir limpia la sesión.
- [x] Ajustes desde menú y pausa; `Esc` cierra y devuelve el foco al origen.
- [x] Música, efectos y silencio se guardan en `freemings.settings.v1` y persisten al recargar.
- [x] Pantalla completa visible solo si el navegador la permite.
- [x] Borrar progreso pide confirmación, elimina `freemings.progress.v2` y la clave legada
  `v1` si existen, y no toca los ajustes.
- [x] Navegación con flechas y `Enter` en menú y pausa; foco visible.
- [x] Ajustes y confirmación dejan el fondo inerte; Tab no sale del panel.
- [x] Sin errores en consola tras recarga limpia.

Verificado en preview: menú con Ajustes; panel abierto con foco en Música; 35 y 45 con
silencio persistieron tras recargar (luego se restauraron 60/80); pausa con las cuatro acciones y
foco en Reanudar; 180 frames manuales en pausa mantuvieron el reloj en 2:00; Reanudar;
Ajustes desde pausa y `Esc` de vuelta a la pausa; Reiniciar tras avanzar la partida volvió
a 2:00, 0 colonos y pista; Salir → Cancelar → pausa; Salir → menú limpio; Borrar progreso →
Cancelar y Borrar con aviso; flechas y `Enter` en menú y pausa; Tab cicló dentro de Ajustes
y de la confirmación sin alcanzar el fondo.

Limitaciones de esta sesión: la pestaña del preview estaba oculta, así que Chromium pausó
`requestAnimationFrame` y no se midieron FPS. Pantalla completa se mostró disponible pero
no se activó para no cambiar la ventana. No hay audio todavía: los sliders solo guardan
valores. El único error de consola visto fue un `addEventListener` nulo durante HMR al
añadir el HTML nuevo; no se reproduce tras recarga limpia.

## 21. Checklist del paso 4 (implementado)

Objetivo: resultado de victoria y derrota con estadísticas, acciones y transiciones, sin
tocar el nivel.

- [x] Estado `result` congela simulación, reloj y cámara; el HUD se atenúa y se ocultan
  controles y retícula.
- [x] Victoria: “¡NIVEL SUPERADO!”, rescatados/cuota, tiempo, bloques y mejor tiempo;
  Reintentar, Menú y Siguiente (deshabilitado, próximamente).
- [x] Derrota: motivo, mismas estadísticas y solo Reintentar/Menú; Siguiente se oculta.
- [x] Reintentar reinicia terreno, reloj (2:00), colono y pista, y deja el foco libre para
  que Espacio arranque el nivel.
- [x] Menú limpia la sesión y vuelve al menú principal con el foco en Jugar.
- [x] Atajos: `R` reintenta, `Enter` acepta la acción principal (Reintentar), `Esc` va al
  menú; las flechas recorren las acciones y saltan la deshabilitada.
- [x] `bestTicks` y `attempts` se guardan en `freemings.progress.v2` al ganar y al entrar;
  el mejor tiempo se conserva entre recargas y se muestra también en derrota.
- [x] Entrada animada del panel y respeto a `prefers-reduced-motion`.
- [x] Sin errores en consola tras recarga limpia.

Verificado en preview: victoria en 0:05 con 4 bloques y mejor 0:05 guardado; 120 frames
manuales con el resultado abierto mantuvieron `ticksLeft` en 2308 y las estadísticas
intactas; Reintentar con clic y con `Enter` devolvió 2:00, 0 colonos y pista; `R` en derrota
reinició el nivel; la derrota por tiempo mostró “Se acabó el tiempo. 0 de 1 rescatados.”,
mejor 0:05 y sin Siguiente; una muerte real del colono (pasarela alta y caída) mostró
“No queda ningún colono en juego. 0 de 1 rescatados.” con tiempo restante; Menú con clic y
`Esc` volvió a un menú limpio; el progreso
persistió tras recargar (`bestTicks: 92`, `attempts`). Consola sin errores.

Limitaciones: la pestaña del preview estaba oculta, así que no se midieron FPS ni se vio la
animación de entrada en pantalla (se comprobó por CSS y por estado). Pantalla completa y
audio siguen sin probarse/implementarse. En el paso 4 el nivel todavía era el provisional;
lo sustituye el dedicado en el paso 5.

## 22. Checklist del paso 5 (implementado)

Objetivo: nivel 1 dedicado con mapa compacto, spawn/meta, pistas y ritmo; el patio de pruebas
sale del flujo de juego.

- [x] Mapa dedicado 48 × 36 con corredor z = 11–25, suelo a y = 4 y paredes de roca a y = 8.
- [x] Spawn (10, 18) mirando +x y meta (36, 18) radio 2, ambos a la misma altura.
- [x] Muro x = 24–25, z = 11–25, y = 4–6, que cruza todo el corredor: sin rodeo posible.
- [x] Terreno propio (`createLevel1Terrain`) usado por el juego; `createTerrain()` queda solo
  para tests, `scripts/sim-hash.ts` y `__simCheck`.
- [x] Decoración fija: cartel junto al muro, bandera en la meta y cinco rocas; sin árboles.
- [x] Cámara inicial en tercera persona detrás del colono, colocada al entrar y al reiniciar.
- [x] Pistas: inicial en pausa, aviso a los 10 s sin cavar y “Bien. Síguelo hasta la meta.”
  durante 3 s tras la primera edición.
- [x] Una orden (`3`) y `Espacio` bastan; sin cavar no se gana y el colono no muere.
- [x] Reiniciar restaura terreno, reloj, colono y pista inicial.
- [x] Victoria medida en 222 ticks (11,1 s) con 4 bloques; derrota por tiempo a los 2:00.
- [x] Progreso en `freemings.progress.v2`; `v1` del mapa provisional se ignora.
- [x] `bun test` 23/23 y `bun run build` correctos.

Verificado en preview: entrada con pista inicial, “Tercera persona” y spawn (10, 18) a y = 4
mirando +x; a los 10 s sin cavar apareció “El muro bloquea el paso. Pulsa 3 para cavar.”;
`R` devolvió la pista inicial y el reloj a 2:00; con `3` y `Espacio` apareció “Bien. Síguelo
hasta la meta.” y se ocultó a los 3 s; victoria en 0:12 con 4 bloques y mejor tiempo nuevo
en `v2`. El script del nivel confirma derrota a los 2400 ticks sin cavar.

Limitaciones: la pestaña del preview estaba oculta, así que no se midieron FPS y el aspecto
del mapa no se revisó en pantalla; la cámara se comprobó por estado (“Tercera persona” y
posición de spawn). La pista de seguir usa un temporizador real, no ticks.
