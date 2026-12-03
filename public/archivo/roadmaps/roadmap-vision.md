> **Archivado el 2026-11-29.** Este documento no es la fuente activa; se conserva como
> histórico. El roadmap vigente del pueblo vive en
> [`plaza.md`](../../documentacion/plaza.md) y [`pueblo.md`](../../documentacion/pueblo.md).

> **Documento histórico · ARCHIVADO.** No es el plan vigente: conserva la visión, el pilar de cámara y las
> decisiones de mecánicas de las secciones 1–3. El estado y los carriles de entonces están en
> `roadmap.md`; la identidad, en `roadmap-diseno.md`, y la deuda, en `roadmap-deuda.md`.
> “Lemmings3D” era el nombre provisional; el juego se llama **Freemings**.

# Lemmings3D — Roadmap (histórico)

> Juego de puzzles de rescate de multitud en 3D, jugable en el navegador. Arranque:
> `bun install`, `bun run dev`, `bun test`.

---

## 1. Visión

Un grupo de colonos entra por una puerta en un escenario 3D y tiene que llegar a la salida.
Tú no controlas a la multitud: **encarnas a un colono cada vez**, lo sigues desde detrás y le
das órdenes limitadas mientras el resto sigue su camino.

- **Partida:** 1 nivel = 3–6 minutos, un puzzle con solución(es) clara(s).
- **Progresión:** niveles con cuota de rescate (`n de N`), estrellas por eficiencia (colonos salvados / tiempo).
- **Tono:** low-poly, colorido, legible. Puzzles, no acción.
- **Plataforma:** navegador de escritorio primero; móvil después con calidad reducida.

### Lo que nos distingue

No es el Lemmings clásico en 3D con vista cenital fija. La seña de identidad es la **cámara**:
puedes ver el nivel desde arriba para planificar y, con la rueda, bajar hasta ponerte **detrás
del colono que elijas** y ver lo que hace desde su altura, en tercera persona. La misma cámara
pasa de "dios" a "colono" sin cortes.

### Renovación de mecánicas (decidida)

El concepto de Lemmings es de 1991 y su gracia es que los agentes son **tontos a propósito**.
En 3D, encarnar a uno resuelve la selección y la lectura del espacio. Tres opciones:

- **A. Pincel de rol (mecánica base).** Seleccionas un colono (retícula, `Tab` o panel)
  y le asignas un rol: Cavador, Constructor, Bloqueador, Escalador, Planeador. Familiar, fácil
  de explicar, funciona con teclado y mando.
- **B. Plan pintado.** Pintas un camino sobre el terreno y los colonos lo siguen; las
  herramientas limitadas modifican el mundo (cavar/rellenar) en vez de individuos. Muy
  "3D", pero más difícil de hacer justo y de depurar.
- **C. Presupuesto compartido.** Un pool de energía/órdenes; cada orden cuesta y el nivel se
  resuelve con un presupuesto. Capa de dificultad en niveles avanzados (decidida).

**Decidido:** **A (pincel de rol)** como mecánica base y **C (presupuesto de órdenes)** como
capa de dificultad en los niveles avanzados. **B (plan pintado)** queda aparcada como
experimento posterior.

Con A, el bucle es: ver el nivel desde cenital → bajar hasta un colono → asignarle un rol →
seguirlo desde detrás para comprobar que hace lo esperado → saltar al siguiente. Con C, los
niveles avanzados limitan cuántas órdenes puedes gastar: la solución no es usar todo lo que
tienes, sino elegir el rol correcto en el momento correcto.

### Nombres candidatos (pendiente de elección)

- **Topos** — colonos cavadores de piel parda, cascos de latón y linterna en la frente. Paleta
  ocre/cobre/verde musgo, setas bioluminiscentes y polvo en suspensión. La tercera persona en
  túneles oscuros es su mejor escaparate.
- **Grumetes** — tripulación náufraga de camiseta a rayas y pañuelo, que cruza acantilados e
  islas hasta el faro. Paleta azul marino, madera y verde sal; cuerdas, cajas y restos de
  naufragio.
- **Peregrinos** — caravana de túnicas con capucha que va de puerta en puerta por ruinas de
  arenisca. Paleta arena, terracota y turquesa; arcos, escaleras y sombras largas.

Cada nombre cambia el vocabulario de los roles y el set dressing, no la mecánica.

---

## 2. La cámara es el pilar de diseño

Decisión tomada: **tercera persona pegada al colono** (vista de hombro abstracta) +
**vista cenital de planificación**. La cámara fija del original se descarta.

### Modos

1. **Seguimiento (tercera persona).** Detrás y algo por encima del colono seleccionado, brazo
   elástico, ligero adelanto en la mirada, sin balanceo (horizonte estable), FOV 55–65. El
   colono ocupa el tercio inferior de la pantalla: lo importante es lo que hay delante.
2. **Planificación (cenital).** Casi ortográfica y rotable, con pausa opcional. Para ver el
   nivel entero, contar colonos y decidir.
3. **Libre/orbital.** Arrastrar para mirar alrededor del colono; vuelve solo a seguimiento
   tras ~2 s de inactividad.

La transición entre cenital y tercera persona es **continua con la rueda**: al acercarse, el
punto de mira se desplaza del centro del nivel al colono seleccionado y la cámara baja hasta
el hombro. Sin menús ni cortes.

### Cómo se elige al colono en tercera persona

- **Retícula central:** apuntas a un colono y `E`/click para encarnarlo (prioridad al más
  cercano a la retícula).
- **`Tab` / `Q`/`E`:** siguiente/anterior colono **por cercanía a la cámara**, no por orden de
  aparición.
- **Panel de colonos:** lista lateral con rol y estado; imprescindible con 100 agentes.
- Al encarnar a otro, el anterior conserva su rol y la cámara vuela al nuevo en **< 0,4 s**
  con un arco suave (nada de teletransporte seco).

### Cámara técnica

- **Spring arm con spherecast contra la rejilla**: no atraviesa paredes. En túneles estrechos
  reduce la distancia y sube el pivote; `near` 0.1.
- **Oclusión:** silueta/outline del colono cuando hay geometría entre cámara y él; niebla
  corta y luz suave en túneles para no perderlo.
- **Interpolación:** el tick de simulación va aparte del render; las posiciones se interpolan
  para que la cámara no tiemble sobre la rejilla.
- Opciones: invertir eje Y, sensibilidad, distancia y altura del brazo.

### Consecuencia de diseño (importante)

Encarnar a un colono **serializa** la multitarea clásica. Para que siga siendo un puzzle y no
un juego de reflejos:

- **Pausa táctica** (`Espacio`): puedes encarnar a cualquiera y **encolar órdenes**
  ("cuando llegues al borde, construye").
- Velocidad **x0 / x1 / x2 / x4**.
- Las órdenes son por colono y por rol, no globales; el reto es priorizar.

El resultado es un híbrido Lemmings + táctica en tiempo pausado, y es justo lo que la cámara
en tercera persona hace posible.

### Checks de cámara (van en Fase 1)

- Seguir a un colono por un túnel de 1 bloque de ancho sin ver a través de la pared ni
  perderlo de vista.
- Cambiar de colono con `Tab` 10 veces: la cámara llega en < 0,4 s y nunca atraviesa geometría.
- Pasar de cenital a tercera persona solo con la rueda, en < 0,5 s, sin cortes.
- Con 100 agentes, la cámara sigue a 60 fps.

---

## 3. Decisiones técnicas

| Área | Decisión | Motivo |
|---|---|---|
| Build | Vite + TypeScript | Rápido, salida estática, sin SSR |
| Render 3D | Three.js (vanilla, sin React al inicio) | Control de rendimiento y del bucle; la UI es un overlay DOM |
| Mundo | Rejilla de bloques (voxel-lite) con superficie caminable | Cavar/construir salen gratis; niveles en JSON; guardado mínimo |
| Render del mundo | `InstancedMesh` por tipo de bloque, caras ocultas descartadas | Miles de bloques con pocas draw calls |
| Cámara | Tercera persona (spring arm) + cenital; una sola cámara continua: el zoom encarna | Seña de identidad y solución a la legibilidad en 3D |
| Selección | Retícula + `Tab` por cercanía + panel de colonos | Encarnar exige apuntar, no pinchar en pantalla |
| Simulación | Core TS puro, tick fijo 20 Hz, determinista | Tests, replays y validación de resultados en el servidor |
| Agentes | FSM (Walk, Fall, Climb, Dig, Build, Glide, Block, Dead, Saved) + steering local sobre la rejilla | Mantiene la idiotez deliberada de los lemmings; sin navmesh global |
| Física | Ninguna librería; reglas propias (caída, altura letal, agua) | Determinismo y cero WASM; evita problemas en Workers |
| Persistencia | `localStorage` para invitado; D1 + Sign in with Freebuff para cuenta | Progreso sin fricción y sincronización opcional |
| Hosting | Freebuff Sites: assets estáticos + Worker para `/api/*` | El juego corre en el cliente; el Worker solo guarda progreso |
| Rendimiento | 60 fps con 100–200 agentes en escritorio; 30 fps en móvil | Presupuesto de bundle < 1,5 MB gzip |
| Arte | Low-poly propio (primitivas + materiales), sin assets de terceros | Licencias limpias y peso bajo |

### Estructura de proyecto propuesta

```
/
  docs/                 roadmap y notas de diseño
  src/
    game/
      sim/              core determinista (sin DOM, sin Three)
        world.ts        rejilla, bloques, colisiones
        agents.ts       FSM y steering
        roles.ts        cavar, construir, bloquear, escalar, planear
        orders.ts       cola de órdenes y pausa táctica
        level.ts        carga/validación de nivel
        tick.ts         bucle fijo y hash de estado
      view/             Three.js: escena, instancing, cámara, picking
        camera.ts       spring arm, cenital, transición continua
        picking.ts      retícula y selección en 3D
      ui/               HUD, panel de colonos, menús (DOM)
    levels/             JSON de niveles
    main.ts
  worker/               Worker de Sites (API de progreso, assets)
  tests/                tests del core (determinismo, roles, niveles)
```

### Determinismo desde el día 1

Si el core es determinista se puede:

- Guardar un **replay** de órdenes (semilla + lista de `{tick, rol, objetivo}`).
- Re-simular el replay en el Worker y validar el resultado antes de guardar progreso.
- Testear con un hash del estado a los N ticks.

Reglas: sin `Math.random()` en el core (PRNG con semilla si hace falta), posiciones en
enteros o punto fijo (milésimas de bloque), orden de iteración estable.

La generación no usa `sin/cos/exp/hypot`: ruido de valor con hash entero e interpolación
smoothstep, cresta polinómica y distancias al cuadrado. La simulación tampoco usa `atan2` (tabla de ángulos por dirección). Todo son operaciones IEEE básicas.

El terreno es una rejilla de vóxeles mutable y cada edición (cavar/construir) entra en el hash
de la simulación, así que un replay con excavaciones también se puede validar.

Paridad entre motores verificada, también con ediciones: a los 30 s, Bun (JSC) y Chromium
(V8) coinciden en estado (`1594665194` caminando; `612579693` con el agente 1 cavando y 38
bloques editados) y en terreno (`631573288`). Para repetir la comparación: `bun run sim:hash`
y `window.__simCheck(2026, 600, 'dig')` en el preview; `bun test` fija ambos valores. El hook
de la página es solo de desarrollo y no entra en el build.

---

## 4. Fases y checks

Cada fase termina con checks **medibles**. Si un check falla, se ajusta el diseño, no se
sigue adelante.

### Fase 0 — Documentación y decisiones (actual)

- [x] `docs/taller/documentacion/roadmaps/roadmap.md`
- [x] Cámara: tercera persona + cenital, con zoom continuo (decidido)
- [x] Mecánica: **A (pincel de rol)** + **C (presupuesto)** como capa de dificultad
- [ ] Nombre del pueblo y tema visual — tres candidatos en la sección 1, pendiente de elección
- [ ] Confirmar alcance de la v1 (niveles, roles, plataformas)

**Check de salida:** este documento revisado y las decisiones marcadas.

### Fase 1 — Spikes técnicos: ¿es viable? (1–2 sesiones)

Objetivo: probar lo arriesgado antes de invertir en contenido.

- [x] **S1. Mundo de bloques.** Nivel de prueba de 140×140 con colinas, cresta, túnel, mesetas
  escalonadas, muros y agujas de roca, todo con `InstancedMesh` (más árboles). Las rocas se
  colocan a ≥7 bloques del corredor de entrada y del túnel. *Medido: 56.270 bloques expuestos
  a 119–120 fps y 140 kB gzip en el preview.*
- [x] **S2. Cámara.** Tercera persona con brazo elástico y colisión contra la rejilla, cenital
  y zoom continuo entre ambas. *Verificado en preview: `2` llega a cenital y `1` vuelve a
  tercera persona en ~1 s; `Tab` cicla entre los 100 agentes y la cámara los sigue a 120 fps.
  Pendiente: validar a ojo el paso por el túnel.*
- [x] **S3. Agentes.** 100 agentes con FSM Walk/Fall/Dead, tick fijo a 20 Hz, PRNG con semilla,
  giro al chocar con un escalón y caída con altura letal. El núcleo vive en `src/game/sim/`
  (sin Three) para poder testearlo. *Verificado: `bun test` 6/6 (mismo hash a los 30 s,
  semillas distintas divergen, nadie dentro de sólidos, se mueven y el FSM cae y muere en un
  mundo sintético con cornisa); en preview, 100/100 vivos y 120 fps.* *Paridad: mismo hash a
  los 30 s en Bun y en el navegador (ver sección 3).*
- [x] **S4. Cavar y construir.** Terreno de vóxeles mutable (`setSolid`, `groundFrom`), modos por
  agente (`3` cavar, `4` construir, `5` caminar), muro de roca delante de la entrada como
  escenario y actualización visual incremental con un pool de instancias. *Verificado: el
  cavador abre el muro de 2 celdas y lo cruza (4 bloques), otro agente cruza después, un
  constructor levanta ≥3 escalones y sube a y≥9, y los modos entran en el hash. En preview:
  18 bloques cavados y 13 construidos, 120 fps; `bun test` 11/11.*
- [x] **S5. Encarnar y ordenar.** Retícula central con selección por clic y `E` (y anillo de
  hover), `Tab` que recorre los vivos por cercanía a la cámara, pausa con `Espacio` (el bucle
  deja de avanzar la simulación pero la cámara sigue respondiendo) y cola de órdenes por
  agente que ejecuta una cada 2 s (`3/4/5` encolan; con la simulación parada se ve la cola en
  el HUD). *Verificado: la retícula elige al agente centrado y descarta el lateral, `Tab`
  recorre por distancia (0→21→0 en la prueba), en pausa 14 agentes y `edits` no cambian
  durante 60 frames, la cola `cavar → construir` se ejecuta en orden (modo `dig`, luego
  `build`, con 5 bloques cavados) y dos ejecuciones con la misma cola dan el mismo hash;
  `bun test` 15/15. En preview: retícula, anillo y HUD de cola visibles.* *Pendiente para Fase
  2: la orden condicionada a "al llegar al punto" y la selección múltiple; hoy se encola por
  agente y se ejecuta por tiempo.*
- [ ] **S6. Empaquetado.** `vite build` → preview en Freebuff Sites (Worker + assets).
  *Check: el preview carga y corre el nivel de prueba en el navegador.*

**Check de salida:** go/no-go con las métricas de S1–S6 y ajuste del diseño.

### Fase 2 — Prototipo jugable (un nivel completo)

- [x] **N1 provisional:** entrada, meta, cuota, tiempo, victoria/derrota y reinicio con
  restauración del terreno. Nivel "El desfiladero · primer paso": 1 colono, cuota 1,
  2 minutos y arranque en pausa con pista.
- [ ] Formato de nivel JSON + validación + errores claros (hoy el nivel vive en
  `src/game/level/level1.ts`).
- [ ] Roles v1: Caminante, Cavador, Constructor, Bloqueador, Escalador, Planeador.
- [ ] Reglas: entrada, salida, cuota de rescate, límite de roles, tiempo, muerte por caída/agua.
- [ ] Cámara completa: seguimiento, cenital, orbital, cambio de colono, vuelo entre colonos.
- [ ] Pausa táctica, cola de órdenes, velocidades x0/x1/x2/x4.
- [ ] Victoria/derrota, reinicio rápido (`R`), panel de colonos, vista de planificación.
- [ ] Overlay de depuración (estado de agentes, colisiones) tras un flag.

**Check de salida:** nivel "El desfiladero" jugable de principio a fin, se puede ganar
siguiendo colonos en tercera persona, reinicio < 100 ms, consola sin errores.

### Fase 3 — Presentación y contenido

- [ ] 8–10 niveles con curva de dificultad; tutorial contextual de 3 pasos en el nivel 1.
- [ ] HUD: colonos salvados/total, roles restantes, cronómetro, pausa y velocidad.
- [ ] Feedback: partículas al cavar/aterrizar, animación simple (bobbing, giro), sonido opcional.
- [ ] Legibilidad en ambas cámaras: siluetas por rol, sombra de contacto, outline en oclusión.
- [ ] Estrellas por eficiencia y pantalla de fin de nivel.

**Check de salida:** alguien nuevo completa el nivel 1 sin explicación externa; 3 niveles
seguidos sin bloqueos; los 3 niveles se pueden resolver tanto desde cenital como siguiendo
colonos; 60 fps sostenidos en escritorio.

### Fase 4 — Progreso, cuentas y publicación

- [ ] Progreso de invitado en `localStorage`; migración al iniciar sesión.
- [ ] Sign in with Freebuff + D1: tabla `progress (user_id, level_id, best_saved, best_time,
  stars, updated_at)`.
- [ ] API: `GET /api/progress`, `POST /api/progress` (valida replay con el core antes de
  guardar), 401 sin sesión, respuestas `no-store`.
- [ ] Publicar: preview primero; producción solo con tu OK.

**Check de salida:** el mismo progreso aparece en dos navegadores tras iniciar sesión; sin
sesión se guarda en local; dos cuentas no ven datos ajenos; la API rechaza peticiones de otro
origen.

### Fase 5 — Pulido y lanzamiento

- [ ] Rendimiento móvil (calidad reducida, DPR limitado), controles táctiles.
- [ ] Accesibilidad: daltonismo, remapeo de teclas, tamaño de UI, sensibilidad de cámara.
- [ ] i18n ES/EN, página de créditos y cómo jugar.
- [ ] Revisión final y publicación en producción.

**Check de salida:** partida completa en móvil real sin caídas de fps graves; deploy de
producción verificado.

---

## 5. Registro de ideas

Todo lo que se propone entra aquí antes de convertirse en tarea. Estados: **aceptada**,
**en evaluación**, **aparcada**, **fuera de alcance**.

| Idea | Estado | Notas |
|---|---|---|
| Tercera persona siguiendo al colono elegido | Aceptada | Pilar del juego; sección 2 |
| Vista cenital de planificación | Aceptada | Complemento, no sustituto |
| Zoom continuo cenital ↔ tercera persona | Aceptada | A validar en S2; es la seña de identidad |
| Pausa táctica + cola de órdenes | Aceptada | Consecuencia de encarnar a un colono |
| Mecánica A: pincel de rol | Aceptada | Mecánica base |
| Mecánica C: presupuesto de órdenes | Aceptada | Capa de dificultad de los niveles avanzados |
| Nombre: Topos / Grumetes / Peregrinos | En evaluación | Tres candidatos en la sección 1 |
| Mecánica B: plan pintado | Aparcada | Solo si A se queda corta |
| Replays + validación en el Worker | Aceptada | Fase 4; depende del core determinista |
| Modo foto / cámara cinematográfica | En evaluación | Barato una vez exista la cámara; no en v1 |
| Multijugador | Fuera de alcance | v2 como mucho |

---

## 6. Riesgos y mitigaciones

| Riesgo | Impacto | Mitigación |
|---|---|---|
| La 3D es ilegible y frustrante | Alto | Tercera persona + cenital, siluetas, sombras, outline; test con 2–3 personas en Fase 3 |
| La cámara atraviesa paredes o se pierde en túneles | Alto | Spherecast, brazo elástico, outline en oclusión, niebla corta; check propio en S2 |
| Encarnar rompe la multitarea clásica | Alto | Pausa táctica, cola de órdenes y velocidades; niveles pensados para priorizar |
| Agentes "tontos" se atascan en 3D | Alto | Reglas de giro deterministas en cruces; niveles sin ambigüedad; overlay de depuración |
| Determinismo roto (floats, orden de iteración) | Alto | Punto fijo, PRNG con semilla, hash de estado en tests |
| Bundle pesado / arranque lento | Medio | Three tree-shaken, sin assets grandes, niveles lazy |
| Coste o límites de hosting | Bajo | El juego es estático; D1 solo para progreso |
| Alcance: querer multiplayer/editor en v1 | Medio | Fuera de alcance explícito |

## 7. Fuera de alcance de la v1

- Multijugador, tiempo real y cooperativo.
- Editor de niveles público (habrá formato JSON y quizá un editor interno).
- Física realista, ragdolls, destrucción procedural.
- Móvil como plataforma principal.
- Animaciones esqueléticas o assets de terceros.

---

## 8. Próximos pasos (Fase 1)

Estado y siguiente orden de ataque:

1. ~~Inicializar Vite + TS + Three y montar el bucle de render.~~ Hecho.
2. ~~**S1**: mundo de bloques con instancing.~~ Hecho: 49,5k bloques visibles a 120 fps.
3. ~~**S2**: cámara (spring arm, cenital, zoom continuo).~~ Hecho y verificado en preview.
4. ~~**S3**: 100 agentes con FSM, tick fijo y test de determinismo.~~ Hecho: `bun test` verde.
5. ~~**S4**: cavar un túnel y construir una rampa.~~ Hecho: 11/11 tests y paridad con ediciones.
6. ~~**S5**: encarnar y ordenar (retícula, `Tab`, cola de órdenes y pausa táctica).~~ Hecho:
   15/15 tests y verificación en preview.
7. **S6**: empaquetado y publicación en Freebuff Sites. **Aparcado a propósito**: no se
   publica hasta tener un nivel jugable y decente.
8. ~~**N1 · "El desfiladero · primer paso"**: meta, cuota, tiempo, victoria/derrota y reinicio.~~
   Hecho: **1 colono**, cuota 1, 2 minutos, meta en (59, 38) justo detrás del muro, arranque
   en pausa con pista ("3 cavar, Espacio empezar"), derrota por tiempo o por perder al colono,
   `R` reinicia y restaura el terreno cavado, HUD con rescatados/cuota, en juego/total y
   tiempo. *Verificado: cavando gana a los 4,6 s con 4 bloques; sin cavar pierde a los 120 s
   con 0 rescatados; los tests cubren rescate, estados y reinicio del terreno; `bun test`
   22/22.*

Los checks de S1, S2 y S3 son los que de verdad deciden si el proyecto es viable: si el mundo
se mueve fluido, la cámara no se rompe en túneles y la simulación es determinista, el resto es
diseño de niveles.
