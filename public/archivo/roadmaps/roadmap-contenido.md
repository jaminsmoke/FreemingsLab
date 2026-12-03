> **Archivado el 2026-11-29.** Este documento no es la fuente activa; se conserva como
> histórico. El roadmap vigente del pueblo vive en
> [`plaza.md`](../../documentacion/plaza.md) y [`pueblo.md`](../../documentacion/pueblo.md).

# Freemings — roadmap de contenido · El pueblo

> Estado: **ARCHIVADO · documento histórico del 2026-11-29**. No es un roadmap activo ni se
> actualiza. La fuente vigente es [`plaza.md`](../../documentacion/plaza.md) y [`pueblo.md`](../../documentacion/pueblo.md).
> Conserva el estado de entonces: **P0** (marco y mock), **P0b** (niebla, puerta y guiado),
> **P0c** (mapa 3D compartido) y **P0d** (menú y entrada al pueblo) cerrados; el pueblo arrancaba
> solo con la plaza y el resto se despejaba con rescates. Los niveles de rescate 2+ seguían
> congelados hasta el MVP. Diseño de referencia: [pueblo.md](../../documentacion/pueblo.md).

## 1. Norte

**Se entra por una puerta y se sale con una capacidad nueva.** El contenido no se mide en
niveles consumidos, sino en lo que el jugador puede hacer después de volver al pueblo.

El pueblo es un hub persistente: sin reloj, sin derrota y sin producción pasiva. Al empezar
solo está despierta la plaza; hogar, taller y cantera duermen bajo la niebla hasta que los
rescates y los materiales permiten despejar el camino.

## 2. Por qué se abrió esta rama

Sin progresión, cada nivel era una pieza aislada y el juego no tenía arquitectura. El pueblo
delimitaba qué se guarda, qué se desbloquea y qué puede pedir un puzzle. Se abrió en el taller
antes que en el juego para fijar la mecánica sin tocar la simulación.

## 3. Rebanadas

> Estados a fecha de archivo; no se actualizan ni se retoman desde aquí.

| ID | Estado | Rebanada | Entregables | Criterio de salida | Esfuerzo |
|---|---|---|---|---|---|
| **P0** | **Hecho** | Marco y mock | `pueblo.md`, `roadmap-contenido.md` y primer mock 2D con cuatro solares | El bucle se entiende sin leer código; build verde; sin tocar el juego | S |
| **P0b** | **Hecho** | Niebla, puerta y guiado | Revisión del diseño: solo plaza al inicio, solares bajo la niebla, caminos cortados, puerta del pueblo, expediciones de reclutamiento y recursos, regla de caminar rectos y verbos de guiado; mock actualizado | El mock permite despejar el hogar con rescates, ver la niebla retirarse y recorrer los dos tipos de expedición; build y sintaxis verdes | S |
| **P0c** | **Hecho** | Mapa 3D compartido | `src/game/pueblo/scene.ts`: terreno continuo 170×170, plaza central, solares bajo niebla, caminos, hoguera y Freemings ambientales; estado `pueblo` en el juego; pestaña **Pueblo 3D** en el taller | Se entra desde el menú, se orbita y se sale con `Esc`; el taller monta la misma escena y el claro crece al despejar; build verde; sin `AgentSim` | M |
| **P0d** | **Hecho** | Menú y entrada al pueblo | Menú sin opción **Pueblo**; **Jugar** entra al hub; fondo del menú con la escena del pueblo; transición de cámara y fundido; expedición lanzada desde la plaza; retorno al pueblo; claro según expediciones completadas guardadas | El menú solo ofrece Jugar y el mapa es el pueblo; la cámara se acerca antes de mostrar la plaza; el guardado modifica el claro; expedición y vuelta funcionan; build verde | S |
| **P1** | Pendiente | Estado y persistencia | `src/game/pueblo/state.ts`: rescates, nivel de pueblo, solares con `level = 0`, capacidades, recursos y cupo; `freemings.pueblo.v1`; corrupción y borrado; tests | Guardar, recargar y borrar conserva el pueblo; un solar a nivel 0 se lee como “bajo la niebla”; tests verdes | S/M |
| **P2** | Pendiente | Escena 3D mínima | Plaza con hoguera y señales; hogar, taller y cantera construidos bajo niebla; caminos cortados; Freemings moviéndose entre puntos de trabajo; cámara fija | Se reconoce un pueblo habitado con una sola plaza despierta; la niebla se retira al despejar; 60 fps; sin `AgentSim` | M |
| **P3** | Pendiente | Panel y despeje | Ficha de solar bloqueado con requisito, progreso de rescates y coste; despejar camino; ficha de solar abierto con cupo, asignación y mejora; persistencia | Se despeja el hogar con 3 rescates y se ve el cupo subir; asignaciones y mejoras persisten | M |
| **P4** | Pendiente | Puerta y guiado | Puerta como `ExitZone`/`SpawnOverride`; puzzle de reclutamiento y puzzle de recursos con vuelta; señales de giro sobre agentes que caminan rectos; extensión determinista de `AgentSim` y hash | Un Freeming perdido llega a la puerta; otro sale, recoge y vuelve; una señal cambia su dirección; determinismo cubierto | M/L |
| **P5** | Pendiente | Dos expediciones | Nivel de reclutamiento y nivel de recursos; botín pagado una vez; economía dimensionada para abrir hogar y taller | El bucle completo se juega dos veces; la segunda expedición pide una capacidad del pueblo | M |

## 4. Reglas de la rama

> Reglas históricas: describen cómo se diseñó entonces; no se aplican desde este archivo.

1. **Solo la plaza al inicio.** Hogar, taller y cantera existen debajo de la niebla con
   `level = 0`; no se cargan al despejar.
2. **Subir de nivel es despejar un solar.** No hay XP. Los rescates son el requisito histórico;
   los materiales son el coste.
3. **La puerta es del puzzle.** Un prop en el borde del nivel, no el mapa 3D del pueblo. En
   reclutamiento es la meta; en recursos es entrada y salida.
4. **Fuera del pueblo, siempre rectos.** Sin pathfinding. Al chocar giran 90° al azar; el
   jugador prepara el camino con señales, pico, martillo, pala y puentes.
5. **Un verbo nuevo por puzzle.** La dificultad sale de combinar lo aprendido.
6. **Sin producción pasiva ni esperas.** Todo recurso viene de una expedición jugada.
7. **El fallo no castiga.** No se pierden materiales, población ni mejoras.
8. **No se reescribe la simulación.** Las extensiones son pequeñas, deterministas y con test de
   hash; el pueblo no crea un segundo motor.
9. **Sin niveles de rescate nuevos** hasta cerrar P1–P4. P5 es el primero y solo después del MVP.

## 5. Fases

> Estados congelados a fecha de archivo; ninguna fase se retoma desde aquí.

### Fase P · Marco, niebla y puerta · **Hecha**
> Rebanadas: P0, P0b

- [x] **P0 · Marco y mock**
  - [x] Documento de diseño y roadmap de la rama.
  - [x] Mock 2D con cuatro solares, recursos y mejoras.
  - [x] Rama registrada entonces en `roadmap.md`; el contenido dejó de figurar como congelado.
- [x] **P0b · Niebla, puerta y guiado**
  - [x] Arranque solo con la plaza; hogar, taller y cantera bajo la niebla.
  - [x] Caminos cortados y despeje con rescates + materiales.
  - [x] Puerta del pueblo como prop del puzzle, con los dos tipos de expedición.
  - [x] Regla de caminar rectos y tabla de verbos de guiado.
  - [x] Mock: niebla, mapa revelable, despeje del hogar, expediciones de prueba.
  - [x] Changelog de contenido y fila en el índice diario.
- [x] **P0c · Mapa 3D compartido**
  - [x] Terreno continuo 170×170 con meseta, colinas y sin borde de isla.
  - [x] Plaza central con hoguera, luz cálida y ocho Freemings ambientales.
  - [x] Hogar, taller y cantera construidos en el terreno, bajo un claro de niebla de radio 20.
  - [x] Caminos de tierra y cámara orbital con `Esc` para volver al menú.
  - [x] Estado `pueblo` en `main.ts`; la entrada directa desde el menú se unifica en **Jugar** (P0d).
  - [x] La misma escena montada en el taller; el claro crece con los despejes del mock.
- [x] **P0d · Menú y entrada al pueblo**
  - [x] Retirada la opción **Pueblo** del menú; **Jugar** entra al hub.
  - [x] Fondo del menú con la escena 3D del pueblo, no el desfiladero.
  - [x] Transición de aproximación de cámara y fundido del panel al pulsar **Jugar**.
  - [x] Botón de expedición en la plaza y retorno al pueblo desde pausa y resultado.
  - [x] Claro del mapa calculado con las expediciones completadas de `freemings.progress.v2`.

**Check de fase:**
- [x] P0, P0b, P0c y P0d con todos sus subpasos verdes.
- [x] `bun run build` y sintaxis del taller verdes; sin tocar `src/game/sim/`.
- [x] Changelog de contenido + fila en el índice diario.

### Fase Q · Estado y pantalla · **Pendiente**
> Rebanadas: P1, P2, P3

- [ ] **P1 · Estado y persistencia**
  - [ ] Tipos: rescates, `puebloLevel`, solares con `level` 0..n, capacidades, recursos y cupo.
  - [ ] `freemings.pueblo.v1` con lectura tolerante a corrupción.
  - [ ] Borrado desde ajustes junto con `freemings.progress.v2`.
  - [ ] Tests de guardado, carga, corrupción y borrado.
- [ ] **P2 · Escena 3D con estado**
  - [x] Plaza despierta; hogar, taller y cantera construidos bajo niebla.
  - [x] Caminos y Freemings ambientales entre puntos de trabajo, sin `AgentSim`.
  - [x] Cámara orbital y `prefers-reduced-motion` respetado.
  - [ ] Niebla por solar conectada al estado, no solo al claro global.
  - [ ] Caminos cortados por derrumbes hasta despejar y selección por clic.
- [ ] **P3 · Panel y despeje**
  - [ ] Ficha bloqueada: rescates, coste, progreso y motivo claro.
  - [ ] Despejar camino actualiza nivel, cupo, capacidad y persistencia.
  - [ ] Ficha abierta: nivel, cupo, asignar/retirar, mejora y motivo de bloqueo.

**Check de fase:**
- [ ] P1, P2 y P3 con todos sus subpasos verdes.
- [ ] Guardar, recargar y borrar conserva el pueblo.
- [ ] Solo la plaza al inicio y la niebla se retira al despejar.
- [ ] Changelog de contenido + fila en el índice diario.

### Fase R · Puerta y puzzles · **Pendiente**
> Rebanadas: P4, P5

- [ ] **P4 · Puerta y guiado**
  - [ ] Puerta visual con la F y luz turquesa; en reclutamiento es la meta.
  - [ ] Reclutamiento: los perdidos aparecen repartidos y al cruzar se cuentan.
  - [ ] Recursos: salen por la puerta, recogen y vuelven a descargar.
  - [ ] Señal de giro: fija `dir` al pisar una celda; extensión determinista y hash.
  - [ ] Tests de llegada, vuelta, señal y determinismo.
- [ ] **P5 · Dos expediciones**
  - [ ] Nivel de reclutamiento que enseñe la señal.
  - [ ] Nivel de recursos que pida pico o escalera.
  - [ ] Botín una vez por nivel; economía para abrir hogar y taller.
  - [ ] Repetir un nivel no paga materiales.

**Check de fase:**
- [ ] P4 y P5 con todos sus subpasos verdes.
- [ ] Bucle puerta → pueblo → despeje → nueva expedición jugado de principio a fin.
- [ ] `bun test` y `bun run build` verdes; hash y determinismo intactos.
- [ ] Changelog de contenido + fila en el índice diario.

## 6. Definición de terminado

Una rebanada pasa a **Hecho** cuando:

1. Cumple sus entregables y todos sus checks están verdes y anotados.
2. Se revisó en preview a 1280×720 si toca UI o 3D.
3. `bun test` y `bun run build` pasan si hubo código.
4. Existe entrada en `docs/taller/documentacion/changelogs/contenido/YYYY-MM-DD.md`.
5. La tabla, la fase y el índice diario están actualizados.
6. `src/game/sim/` no cambió, o la extensión está justificada, es determinista y los hashes
   están actualizados.

## 7. Decisiones

| Fecha | Decisión | Consecuencia |
|---|---|---|
| 2026-11-29 | El pueblo es hub persistente, no menú ni nivel de rescate | Estado `pueblo` propio; sin reloj ni derrota |
| 2026-11-29 | Tres recursos: madera, piedra y musgo | Sin cuarto recurso; turquesa sigue semántico |
| 2026-11-29 | Cuatro solares fijos | Plaza, hogar, taller y cantera; sin construcción libre |
| 2026-11-29 | Sin producción pasiva ni esperas | Todo recurso viene de una expedición jugada |
| 2026-11-29 | El botín se paga una vez por nivel | Repetir no genera materiales |
| 2026-11-29 | **Solo la plaza al inicio** | Hogar, taller y cantera bajo la niebla; subir de nivel es despejar |
| 2026-11-29 | **La puerta es un prop del puzzle** | Reclutamiento: meta; recursos: entrada y salida; sin teletransporte |
| 2026-11-29 | **Fuera del pueblo, siempre rectos** | Sin pathfinding; se guía con señales y herramientas |
| 2026-11-29 | **Un verbo nuevo por puzzle** | Señal primero; pico, martillo, pala y puente después |
| 2026-11-29 | **Rescates como requisito, no moneda** | No se gastan; los materiales sí |
| 2026-11-29 | **Terreno continuo, no isla** | 170×170 con plaza central; crece por anillos, sin bordes jugables |
| 2026-11-29 | **Una sola escena para juego y taller** | `src/game/pueblo/scene.ts` compartido; el taller monta lo mismo |
| 2026-11-29 | **Jugar entra al pueblo, no al nivel** | El hub es la pantalla permanente; las expediciones salen de la plaza |
| 2026-11-29 | **El menú usa el pueblo de fondo** | Misma escena y claro según expediciones completadas guardadas |

## 8. Riesgos

- **Pueblo decorativo:** si despejar no cambia un verbo, el MVP no se cierra.
- **Niebla gratuita:** si el solar se ve igual antes y después, sobra. Debe cambiar el uso.
- **Señales ilegibles:** una señal que no se lee desde la cámara rompe el puzzle.
- **Economía sin balance:** las cifras del mock son de demostración; se ajustan en P4/P5.
- **Scope creep:** cuatro solares y una pantalla; decoración y roles esperan.
- **Duplicar estado:** el pueblo no copia el progreso de niveles; lo lee y lo complementa.

## 9. Fuera de alcance

- Expediciones mixtas, roles y selector de niveles antes de P4.
- Construcción libre, decoración y mudanza de solares.
- Cuentas, nube, multijugador, editor e i18n.
- Producción pasiva, misiones diarias y economía de espera.
