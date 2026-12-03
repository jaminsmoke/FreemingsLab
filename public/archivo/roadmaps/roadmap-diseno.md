> **Archivado el 2026-11-29.** Este documento no es la fuente activa; se conserva como
> histórico. El roadmap vigente del pueblo vive en
> [`plaza.md`](../../documentacion/plaza.md) y [`pueblo.md`](../../documentacion/pueblo.md).

# Freemings — roadmap de diseño e identidad

> Estado: **ARCHIVADO · documento histórico del 2026-11-29**. No es un roadmap activo ni se
> actualiza. La fuente vigente es [`plaza.md`](../../documentacion/plaza.md) y [`pueblo.md`](../../documentacion/pueblo.md).
> Conserva el objetivo de entonces: que el juego se reconociera por su personaje, su mundo, su
> interfaz y su voz, no por el género ni por el título. **No añadía niveles ni publicaba.**

## 1. Norte

Frase guía: **“pequeños, tercos, libres”**. Imaginario: cuaderno de obra de un colono,
señalización de cañón, herramientas de madera y latón, low-poly crafty. Nada de fantasía épica,
sci-fi ni estética genérica de asset store.

### Punto de partida en el momento de archivar

Entonces había una cáscara completa y un nivel jugable, pero la identidad era mínima:

- El colono es una cápsula con cabeza esférica y nariz cónica, sin brazos, piernas ni
  animación; cuatro colores por índice.
- El mundo es de bloques planos; el muro, la meta y el cartel son primitivas.
- El HUD muestra datos de desarrollo (FPS, bloques, árboles, cola, vivos, modo).
- El menú es un wordmark tipográfico sobre el mundo en vivo.
- No hay audio ni iconos propios.

## 2. Pilares

1. **El colono manda.** Debe tener silueta propia (casco, mochila o herramienta), paleta fija
   y animaciones de andar, cavar y celebrar. Si en negro no se reconoce, no hay identidad.
2. **Paleta corta y terrosa.** Verde meseta, piedra azul, turquesa de meta, madera y latón.
   Cinco o seis colores base como máximo; el turquesa se reserva para meta, rescate y acento
   de interfaz.
3. **Formas con oficio.** Bloques con bisel o ruido sutil, muro con dintel, cartel torcido,
   bandera cosida, rocas facetadas. Nada de props genéricos sin función.
4. **Interfaz de cuaderno de obra.** Tipografía con carácter, iconos dibujados, HUD mínimo y
   pistas con voz de nota. Fuera la telemetría del HUD de jugador.
5. **Voz seca y cariñosa.** Frases cortas en español, humor de colono terco, nunca
   condescendiente. El fracaso se explica, no se castiga.
6. **Sonido de madera y percusión.** Pasos, tierra, madera y un acento turquesa al rescatar.
   Silencio hasta tener assets; nada de chiptune provisional.

## 3. Test de identidad

Una rebanada no se cierra si no cumple al menos estos checks:

- **Silueta:** el colono en negro a 64 px se distingue de un cubo y de otro colono.
- **Captura sin logo:** tres personas reconocen “Freemings” o al menos “colonos que cavan”.
- **Paleta:** una captura usa ≤6 colores base y el turquesa solo aparece en meta, rescate o UI.
- **Voz:** tres textos (pista, derrota, menú) suenan al mismo personaje, no a plantilla.
- **Interfaz:** el HUD de jugador cabe en cuatro datos y se lee en menos de un segundo.
- **Coherencia:** menú, pausa, resultado y nivel comparten tipografía, esquinas y acento.

## 4. Rebanadas

> Estados a fecha de archivo; no se actualizan ni se retoman desde aquí.

| ID | Estado | Rebanada | Entregables | Criterio de salida | Esfuerzo |
|---|---|---|---|---|---|
| **D1** | Hecho | Kit de identidad | `docs/taller/documentacion/identidad.md` de una página: paleta con hex, tipografía, reglas de forma, iconos, do/don't y tres siluetas candidatas | Decisiones cerradas y aplicadas a una pantalla de prueba; sin assets externos | S (1 sesión) |
| **D2** | Hecho | El colono | Modelo low-poly con casco o herramienta, paleta fija, animaciones de andar, cavar y celebrar, sombra de contacto y anillo de selección | Pasa el test de silueta; a 5,6 se lee y a 124 se localiza por el anillo; 100 agentes ≥60 fps (banco); sin tocar la simulación | M (1–2 sesiones) |
| **D2b** | Hecho | Pico KayKit | Pico GLTF CC0, copia a `public`, carga dinámica, instancing, escala/orientación, fallback y registro de assets | Pico real en espalda y manos; 64 px y 100 agentes verdes; licencia y sin tocar la simulación | S |
| **D2c** | Hecho | Animación de herramientas | Idle sway, golpe de pico, transición espalda ↔ manos con `digBlend`, aterrizaje y catálogo de pala/farol/martillo | La herramienta no teletransporta y las posturas se distinguen; landing sí, build fuera de D2c por falta de martillo/escena; sin tocar la simulación | S/M |
| **D3** | Pendiente | El mundo | Muro con dintel y grietas, meta con bandera o arco, cartel, rocas, borde de cañón y variación de suelo | Una captura del nivel se reconoce sin HUD; la paleta se mantiene; sin lógica nueva de terreno | M |
| **D4** | Pendiente | HUD y pantallas | HUD mínimo de cuatro datos, iconos, pista como nota, pausa, resultado y menú coherentes; telemetría a overlay de desarrollo | Cuatro datos legibles en <1 s, contraste AA, todo con teclado, cero debug en producción | M |
| **D5** | Pendiente | Voz y copy | Guía de tono, barrido de menú, ayuda, pausa, ajustes, resultado, pistas y errores; nombres de roles | Test de voz superado y nada de texto en inglés | S |
| **D6** | Pendiente | Logo y menú | Wordmark, tagline, composición del menú, versión y encuadre del fondo | El menú se reconoce en una captura y el logo ocupa el hueco actual sin romper el layout | S/M |
| **D7** | Pendiente | Momentos | Entrada, túnel, rescate y derrota con cámara, partículas y ritmo; el resultado se siente parte del nivel | El rescate se recuerda como momento, no como notificación; respeta `prefers-reduced-motion` | M |
| **D8** | Bloqueado | Sonido | Lista de SFX, loop de música, ducking y sliders reales | Mezcla 60/80, sin clipping, silencio al ocultar la pestaña | M/L, **bloqueado por assets** |

## 5. Roadmap por fases

> Estados a fecha de archivo; no se actualizan ni se retoman desde aquí.

> La tabla de arriba resume; esta sección es la hoja de ruta. Cada fase se marca con sus
> subpasos y su check de fase. Progreso: **2 de 4 fases cerradas**; D1, D2, D2b y D2c
> hechas; Fase 1.5 cerrada; D3 después.

### Fase 1 · Identidad base · **Hecha**
> Rebanadas: D1, D2

- [x] **D1 · Kit de identidad**
  - [x] `docs/taller/documentacion/identidad.md` con paleta hex, tipografía, formas, iconos y do/don't.
  - [x] ≤6 colores base y turquesa reservado a meta, rescate y UI.
  - [x] Tres siluetas candidatas revisadas y una elegida.
  - [x] Una pantalla de prueba (menú, pista y HUD) con el kit aplicado.
  - [x] Sin assets externos y sin cambios en la simulación.

> D1 cerrada el 2026-11-29: [identidad.md](../identidad.md),
> [pantalla de prueba](../../archivo/identidad-preview.html) y
> [test de siluetas a 64 px](../identidad/test-64.html). A se lee; B y C quedan descartadas.

- [x] **D2 · El colono**
  - [x] Silueta reconocible en negro a 64 px: 34 × 53 px de tinta; [banco](../../index.html#silueta).
  - [x] Se lee a 5,6; a 124 se localiza por el anillo (silueta ≈7–8 px; límite de cámara).
  - [x] Andar, cavar y celebrar se distinguen sin HUD; [vista fija](../../index.html#colono).
  - [x] 100 agentes ≥60 fps: 0,29 ms CPU/frame y 119 fps rAF en [banco](../../index.html#cien); sin el mundo del nivel.
  - [x] `bun test` verde: 23/23, 190 expect; hashes y simulación intactos.
  - [x] Anillo de selección y sombra de contacto coherentes.

> D2 cerrada el 2026-11-29: el pico procedural ya no se confunde con un brazo; a 124 la
> silueta no se distingue y el anillo turquesa hace de localizador. La celebración se
> verificó en el banco y en el juego ocultando el resultado; el nivel 1 la tapa de
> inmediato, así que el beat del rescate queda para D7. D2b sustituyó el pico procedural
> por el asset CC0 de KayKit.

**Check de fase:**
- [x] D1 y D2 con todos sus subpasos verdes.
- [x] Test de silueta y captura de la pantalla de prueba revisados.
- [x] `bun test` verde y sin cambios de determinismo.
- [x] Changelog `diseno/YYYY-MM-DD.md` + fila en el índice diario.

### Fase 1.5 · Herramientas y animación · **Hecha**
> Rebanadas: D2b, D2c

- [x] **D2b · Pico KayKit**
  - [x] `docs/taller/documentacion/assets.md` con autor, CC0, URL y archivos usados.
  - [x] Pico GLTF copiado a `public/assets/kaykit/` y cargado con `GLTFLoader` dinámico.
  - [x] InstancedMesh a escala 0,5; a la espalda y en las manos al cavar; fallback procedural.
  - [x] 64 px: 34 × 53 px de tinta; 100 agentes: 0,29 ms CPU/frame y 119 fps rAF.
  - [x] Build y `bun test` verdes; sin cambios en `src/game/sim/`.
- [x] **D2c · Animación de herramientas**
  - [x] Idle sway y golpe de pico; la herramienta acompaña el braceo al cavar.
  - [x] Transición espalda ↔ manos al empezar/terminar de cavar: `digBlend` sobre
    `animTime`, arco sobre el hombro, ángulo corto y pausa congelada.
  - [x] Aterrizaje tras `fall`: squash de 0,22 s solo en la vista.
  - [x] Pala, farol y martillo en el catálogo; integrar solo si D3/D4/D7 lo pide.
  - [x] Build fuera de D2c: no hay martillo ni escena de construcción propia; no se finge
    con el pico; vuelve con D3/D4.
  - [x] Repetir 64/5,6/124 y 100 agentes con la transición final.

> D2c cerrada el 2026-11-29: el pico ya no salta de la espalda a las manos; arranca y
> termina el cavado con un blend de ~0,14 s que se congela en pausa. El aterrizaje añade
> un squash de 0,22 s después de `fall`. Build se queda fuera: el pico no es martillo y
> no hay escena propia; no se simula una animación falsa.

**Check de fase:**
- [x] D2b con todos sus subpasos verdes.
- [x] D2c con todos sus subpasos verdes.
- [x] Changelog de D2b/D2c y fila en el índice diario.

> D2b cerrada el 2026-11-29: el pico KayKit CC0 sustituyó al procedural; el procedural
> queda como fallback.

### Fase 2 · Mundo e interfaz · **Pendiente**
> Rebanadas: D3, D4

- [ ] **D3 · El mundo**
  - [ ] Captura del nivel reconocible sin HUD.
  - [ ] Muro con dintel, meta con bandera o arco, cartel y rocas con forma propia.
  - [ ] Paleta ≤6 colores; turquesa solo en meta, rescate y UI.
  - [ ] Se ve bien en tercera persona y en cenital.
  - [ ] Sin lógica nueva de terreno ni cambios en `LevelDef`.
- [ ] **D4 · HUD y pantallas**
  - [ ] HUD de jugador con cuatro datos: nivel, rescatados/cuota, en juego/total y tiempo.
  - [ ] Telemetría fuera de producción: FPS, bloques, árboles, vivos, modo, cola y ediciones.
  - [ ] Contraste AA y foco visible en menú, pausa, ajustes y resultado.
  - [ ] `aria-live` en pista y resultado; `prefers-reduced-motion` global.
  - [ ] Navegación completa con teclado, sin trampas de foco.

**Check de fase:**
- [ ] D3 y D4 con todos sus subpasos verdes.
- [ ] Captura del nivel sin HUD y HUD de cuatro datos revisados.
- [ ] Contraste, teclado y `aria-live` comprobados.
- [ ] Changelog `diseno/YYYY-MM-DD.md` + fila en el índice diario.

### Fase 3 · Voz y presentación · **Pendiente**
> Rebanadas: D5, D6, D7

- [ ] **D5 · Voz y copy**
  - [ ] Guía de tono con tres ejemplos y tres anti-ejemplos.
  - [ ] Textos revisados en menú, ayuda, pausa, ajustes, resultado y pistas.
  - [ ] Cero inglés en la interfaz.
  - [ ] Test de voz: pista, derrota y menú suenan al mismo personaje.
- [ ] **D6 · Logo y menú**
  - [ ] Wordmark y tagline con el kit de D1.
  - [ ] Menú reconocible en captura y responsive a 1280×720 y 1920×1080.
  - [ ] El logo ocupa el hueco actual sin romper el layout.
  - [ ] Navegación, foco y `Esc` siguen funcionando.
- [ ] **D7 · Momentos**
  - [ ] Entrada, túnel, rescate y derrota tienen un momento visual propio.
  - [ ] El rescate se siente parte del nivel, no solo un panel.
  - [ ] Respeta `prefers-reduced-motion`.
  - [ ] Sin reglas nuevas de simulación ni cambios de determinismo.

**Check de fase:**
- [ ] D5, D6 y D7 con todos sus subpasos verdes.
- [ ] Test de voz y captura del menú revisados.
- [ ] El rescate se recuerda como momento, no como notificación.
- [ ] Changelog `diseno/YYYY-MM-DD.md` + fila en el índice diario.

### Fase 4 · Sonido · **Bloqueada**
> Rebanada: D8 · requiere assets con licencia

- [ ] **D8 · Sonido**
  - [ ] Assets con autor, licencia y URL en `docs/taller/documentacion/assets.md`.
  - [ ] SFX de UI, cavar, construir, rescate y derrota.
  - [ ] Loop de música y ducking al pausar o abrir menús.
  - [ ] Silencio al ocultar la pestaña y sliders reales.
  - [ ] Mezcla 60/80 sin clipping.

**Check de fase:**
- [ ] D8 con todos sus subpasos verdes.
- [ ] Assets documentados y mezcla medida.
- [ ] Changelog `diseno/YYYY-MM-DD.md` + fila en el índice diario.

## 6. Definición de terminado

Una rebanada solo pasa a **Hecho** cuando:

1. Está implementada o documentada según sus entregables.
2. Todos sus checks están en verde y anotados.
3. Se revisó en preview (si toca UI o 3D) a 1280×720 y con teclado.
4. `bun test` y `bun run build` pasan si hubo código.
5. Existe entrada en `docs/taller/documentacion/changelogs/diseno/YYYY-MM-DD.md`.
6. La tabla de rebanadas, la fase correspondiente y el índice de changelogs están actualizados.

## 7. Rebanadas cerradas

**D1 · kit de identidad** quedó cerrada el 2026-11-29. No compró assets y desbloquea las
demás. Se cerró con:

- `docs/taller/documentacion/identidad.md` con paleta, tipografía, reglas de forma, lenguaje de iconos y do/don't.
- Tres siluetas candidatas del colono, aunque sean manchas o SVG de bloque.
- Una pantalla de prueba (menú + pista + HUD) con el kit aplicado.
- Registro de decisiones y descartes.
- Sin niveles nuevos, sin assets externos y sin cambios en la simulación.

**D2 · el colono** quedó cerrada el 2026-11-29. Sustituyó la cápsula por un modelo
instanciado de 15 piezas, con casco-lámpara, pico procedural, manos de hueso, andar/cavar/
celebrar, anillo y sombra. Se verificó en [El taller](../../index.html#colono), con
[silueta 3D a 64 px](../../index.html#silueta) y [banco de 100 agentes](../../index.html#cien).

**D2b · pico KayKit** quedó cerrada el 2026-11-29. El pico CC0 de Kay Lousberg sustituyó
al procedural: GLTF cargado en un chunk aparte, una instancia para todos los colonos,
escala 0,5 y fallback. El registro está en [assets.md](../assets.md).

**D2c · animación de herramientas** quedó cerrada el 2026-11-29: idle sway, golpe de
pico, transición espalda ↔ manos con `digBlend`, aterrizaje tras `fall` y catálogo de
pala/farol/martillo. Build no entra: no hay martillo ni escena propia; vuelve con D3/D4.
La siguiente rebanada de contenido visual es **D3 · el mundo**.

## 8. Dependencias

- D2, D4 y D6 dependen de D1; D2b depende de D2; D2c depende de D2b.
- D3 depende de D2b; D7 depende de D2 y D3.
- D8 está bloqueado hasta tener assets y licencias; al primer asset se crea `docs/taller/documentacion/assets.md`.
- Deuda relacionada: T1 (separar HUD) antes de D4; T3 (tests de cáscara) antes de D5.

## 9. Fuera de alcance

- Niveles de rescate nuevos, roles, selector y cuentas. El pueblo y su progresión se
  documentaban en `roadmap-contenido.md`; esta rama histórica no los implementaba.
- Editor, i18n, móvil, multijugador y publicación.
- Rehacer el motor, el mapa o la mecánica; cambiar el determinismo.
- Animaciones esqueléticas complejas o assets de terceros sin licencia clara.

## 10. Riesgos

- **Scope creep visual:** cada rebanada tiene criterio de salida; lo demás espera.
- **Assets con licencia dudosa:** placeholders hasta documentar autor y licencia.
- **Audio bloqueado:** silencio, sliders guardando valores; no se sintetiza música.
- **Romper el rendimiento:** las animaciones son visuales y procedurales, sin duplicar mallas
  por agente ni tocar el tick.

## 11. Changelog

Cada rebanada cerrada se registra en `docs/taller/documentacion/changelogs/diseno/YYYY-MM-DD.md` con sus checks y
su fila en `docs/taller/documentacion/changelogs/indice-diario.md`. La convención y la plantilla están en
`docs/taller/documentacion/changelogs/README.md`. Sin esas entradas, la rebanada no se marca como hecha.
