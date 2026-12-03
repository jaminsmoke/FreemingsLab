> **Archivado el 2026-11-29.** Este documento no es la fuente activa; se conserva como
> histórico. El roadmap vigente del pueblo vive en
> [`plaza.md`](../../documentacion/plaza.md) y [`pueblo.md`](../../documentacion/pueblo.md).

# Freemings — roadmap de deuda técnica

> Estado: **ARCHIVADO · documento histórico del 2026-11-29**. No es un backlog activo ni se
> actualiza. La fuente vigente es [`plaza.md`](../../documentacion/plaza.md) y [`pueblo.md`](../../documentacion/pueblo.md).
> Conserva las prioridades de entonces: solo se abordaba deuda que bloqueara o abaratara una
> rebanada de diseño, o que evitara una regresión. No se abren refactors desde aquí.

## 1. Prioridades

> Prioridades de entonces; no se aplican desde este archivo.

- **A · Ahora:** bloquea identidad o produce regresiones visibles.
- **B · Después:** robustez, tests y observabilidad.
- **C · Higiene:** cuando sobre tiempo o antes de abrir contenido.

## 2. Backlog

> Estados a fecha de archivo; no se actualizan ni se retoman desde aquí.

| ID | Fase | Deuda | Por qué importa | Prioridad | Esfuerzo | Check de cierre |
|---|---|---|---|---|---|---|
| **T1** | A | El HUD de jugador mezcla telemetría de desarrollo (FPS, bloques, árboles, vivos, modo, cola, ediciones) | D4 necesita un HUD mínimo; hoy el jugador ve información interna | A | S | En producción no se ven FPS, bloques, árboles, vivos, modo, cola ni ediciones; el overlay de debug queda tras un flag de desarrollo |
| **T7** | A | Accesibilidad incompleta: falta `aria-live` en pistas/resultado, contraste sin auditar y `prefers-reduced-motion` solo cubre el resultado | D4 y D5 deben nacer accesibles | A | S | `aria-live` en pista y resultado, contraste AA y reduced motion global; check manual con teclado |
| **T3** | A | No hay tests de cáscara (estado, pistas, resultado, persistencia) | Cada rebanada de UI puede romper flujos sin aviso | B | M | Tests de menú, pausa, resultado, pistas y persistencia; `bun test` verde |
| **T2** | B | Pistas y textos del nivel viven en `main.ts`; el aviso de seguir usa un temporizador real, no ticks | D5 (voz) y futuros niveles necesitan datos; hoy no se testean | B | M | Pistas en datos o módulo testeable; aviso de seguir por ticks; test de los tres avisos |
| **T9** | B | Persistencia migrada a `v2`, pero sin test ni nota de migración | Evita perder progreso al cambiar el formato | B | S | Test de carga, migración y borrado `v1`–`v2`, con nota en docs |
| **T4** | C | `LevelDef` y el terreno no se validan al cargar (spawn/meta/muro, alturas, cuota) | Evita mapas imposibles cuando se abra contenido | B | S/M | Validación con error legible y test de mapa inválido |
| **T8** | C | El patio de pruebas sigue accesible desde `createTerrain()` y `__simCheck` | Evitar que vuelva al flujo de juego por accidente | C | S | Sandbox documentado y fuera del flujo; `main.ts` no importa el generador de pruebas |
| **T5** | C | La colocación inicial de cámara usa `rig.update(0.016, …)` desde `main.ts` | D3 y D7 tocarán cámara; conviene un `snapTo` explícito | C | S | `snapTo` explícito sin `update(0.016)`; cámara inicial idéntica en preview |
| **T6** | D | Bundle de 617,45 kB (aviso de Vite >500 kB) + `GLTFLoader` de 46,38 kB en chunk aparte | Afecta carga; medir antes de meter assets | C | M | Medición antes/después y decisión escrita; no split por defecto |
| **T10** | D | Teclas y acciones hardcodeadas en `main.ts` | Remapeo y ayuda contextual futura | C | M | Mapa de teclas centralizado; controles actuales sin cambios |

## 3. Roadmap por fases

> Estados a fecha de archivo; no se actualizan ni se retoman desde aquí.

> El backlog dice **qué**; esta sección dice **en qué orden** y **cómo se marca**.
> Progreso: **0 de 4 fases cerradas**.
>
> Marcado: `[ ]` → `[x]` solo con evidencia (test, medición o preview). Una fase se cierra
> cuando todos sus subpasos y su check de fase están verdes.

### Fase A · Base para la identidad · **Pendiente**
> Acompaña a D4 · Deudas: T1, T3, T7

Objetivo: dejar el HUD de jugador limpio y accesible antes de darle identidad visual.

- [ ] **A1 · T1 · Separar HUD de jugador y telemetría**
  - [ ] Identificar los cuatro datos de jugador y congelar el HUD.
  - [ ] Mover FPS, bloques, árboles, vivos, modo, cola y ediciones a `#debug-hud`.
  - [ ] Ocultar `#debug-hud` por defecto; mostrarlo con `?debug` o `import.meta.env.DEV`.
  - [ ] Verificar el build de producción sin telemetría.
- [ ] **A2 · T7 · Accesibilidad de la cáscara**
  - [ ] `aria-live="polite"` en pista y resultado.
  - [ ] Contraste AA en HUD, pistas, botones y foco.
  - [ ] `prefers-reduced-motion` global: menú, pausa, resultado y pistas.
  - [ ] Recorrido completo con teclado, sin trampas de foco.
- [ ] **A3 · T3 · Arnés mínimo de tests de cáscara**
  - [ ] Elegir arnés (DOM o funciones puras) y documentarlo.
  - [ ] Tests de menú, pausa, resultado, pistas y persistencia.
  - [ ] `bun test` verde.

**Check de fase:**
- [ ] HUD de jugador con cuatro datos y cero telemetría en producción.
- [ ] Checks de accesibilidad ejecutados con teclado y medición de contraste.
- [ ] Tests de cáscara verdes.
- [ ] Changelog `deuda/YYYY-MM-DD.md` + fila en el índice diario.

### Fase B · Voz y datos · **Pendiente**
> Acompaña a D5 · Deudas: T2, T9

Objetivo: que los textos y el progreso sean datos testeables, no código suelto.

- [ ] **B1 · T2 · Pistas como datos**
  - [ ] Definir `LevelDef.hints` o un módulo `hints.ts` con textos y disparadores.
  - [ ] Cambiar el aviso de seguir a ticks, no a `setTimeout`.
  - [ ] Tests de los tres avisos: inicial, 10 s sin cavar y primer bloque.
- [ ] **B2 · T9 · Persistencia cubierta**
  - [ ] Test de carga y migración `v1` → `v2`.
  - [ ] Test de borrado de `v2` y de la clave legada `v1`.
  - [ ] Nota de migración en `docs/taller/documentacion/diseno.md` o en este roadmap.

**Check de fase:**
- [ ] Pistas fuera de `main.ts` y testeadas.
- [ ] Persistencia `v1`/`v2` cubierta por tests.
- [ ] Changelog `deuda/YYYY-MM-DD.md` + fila en el índice diario.

### Fase C · Antes de abrir contenido · **Pendiente**
> Congelada con el contenido · Deudas: T4, T8, T5

Objetivo: que un nivel nuevo no pueda romper el juego por datos inválidos o por el sandbox.

- [ ] **C1 · T4 · Validar `LevelDef` y terreno**
  - [ ] Validar spawn y meta dentro del mapa y a la altura del suelo.
  - [ ] Validar muro, cuota, total y tiempo.
  - [ ] Error legible y test de mapa inválido.
- [ ] **C2 · T8 · Aislar el sandbox**
  - [ ] `main.ts` no importa `createTerrain`.
  - [ ] `__simCheck` documentado como hook de desarrollo.
  - [ ] Sandbox fuera del flujo de juego.
- [ ] **C3 · T5 · Snap de cámara**
  - [ ] `rig.snapTo(target, heading, solidAt)` explícito.
  - [ ] Sustituir `update(0.016, …)` en entrada y reinicio.
  - [ ] Cámara inicial idéntica en preview.

**Check de fase:**
- [ ] Un mapa inválido falla con mensaje claro.
- [ ] Sandbox aislado y documentado.
- [ ] Snap de cámara sin regresión visual.
- [ ] Changelog `deuda/YYYY-MM-DD.md` + fila en el índice diario.
- [ ] No se abre contenido hasta cerrar esta fase.

### Fase D · Rendimiento e higiene · **Pendiente**
> Deudas: T6, T10

Objetivo: medir antes de optimizar y dejar el mapa de teclas listo para crecer.

- [ ] **D1 · T6 · Bundle medido**
  - [ ] Anotar baseline: 575 kB, 146 kB gzip; con el pico KayKit, 617 kB + chunk
        GLTFLoader de 46 kB (2026-11-29).
  - [ ] Probar tree-shaking o code-splitting.
  - [ ] Decidir con números y documentar.
- [ ] **D2 · T10 · Mapa de teclas**
  - [ ] Centralizar teclas y acciones.
  - [ ] Test de que los controles actuales no cambian.

**Check de fase:**
- [ ] Decisión de bundle escrita con medición antes/después.
- [ ] Controles actuales intactos.
- [ ] Changelog `deuda/YYYY-MM-DD.md` + fila en el índice diario.

## 4. No hacer en aquel momento

> Lista histórica; no es una prohibición vigente.

- Reescritura ECS o del render.
- Shaders, postproceso o animaciones esqueléticas.
- Niveles en JSON externo sin necesidad (T4 primero).
- Code-splitting o cambios de build sin medición.
- Servidor, cuentas o i18n.

## 5. Cómo se cierra una deuda

- Su **check de cierre** del backlog está ejecutado y anotado.
- Su **subpaso** y el **check de fase** están marcados en el roadmap.
- `bun test` y `bun run build` pasan si hubo código.
- Existe entrada en `docs/taller/documentacion/changelogs/deuda/YYYY-MM-DD.md` y su fila en
  `docs/taller/documentacion/changelogs/indice-diario.md`.
- Documento actualizado si cambia un contrato.
- Sin cambio de comportamiento visible salvo el buscado.
- Si la deuda dejaba de servir al carril correspondiente, volvía al backlog sin culpa.
