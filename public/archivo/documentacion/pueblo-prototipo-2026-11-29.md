# ARCHIVADO / HISTÓRICO — El pueblo (prototipo anterior)

> Este documento conserva las hipótesis de P0 sobre hogar, taller, cantera, costes,
> cupo, expediciones y niveles de plaza. **No es el alcance vigente.** La fuente actual
> es [pueblo.md](../../documentacion/pueblo.md), junto con [plaza.md](../../documentacion/plaza.md)
> y [recursos.md](../../documentacion/recursos.md). Se archiva para no perder el contexto,
> no para presentarlo como diseño cerrado.

---

# Freemings — El pueblo

> Estado: **P0b–P0d cerrados; HUD de inventario visual** (2026-11-29). El pueblo se abre
> **solo con la plaza**; el resto del plano ya está construido debajo de una niebla opaca y se
> irá despejando por zonas. La escena 3D se recorre en el juego (**Jugar**) y en el taller
> (`#pueblo`). El estado persistente y la economía real siguen en P1–P3. El roadmap de esta
> página vive en §14; no hay un roadmap central.

## 1. Qué es

El pueblo es el **hub persistente** de los Freemings. No se gana ni se pierde: se habita y
crece. Cada expedición devuelve materiales y Freemings rescatados; el pueblo los convierte en
capacidades para la siguiente expedición.

- Es la **base**: allí viven los Freemings, se guardan los materiales y se mejora el equipo.
- Es **persistente**: no tiene reloj, no tiene derrota y no se reinicia al salir.
- Es **progresión**: cada solar despejado añade un verbo o una capacidad, no un porcentaje.
- Es el **lugar desde el que se elige la siguiente expedición**.

## 2. Lo que no es

- **No es el menú.** El menú es la puerta; el pueblo se abre después, como una partida en curso.
- **No es un nivel de rescate.** No hay cuota, ni tiempo, ni colonos en peligro.
- **No es gestión pasiva.** No produce recursos con el tiempo ni pide volver al día siguiente.
- **No es construcción libre.** Cuatro solares fijos; nada de colocar edificios ni decorar.
- **No hay teletransporte.** La puerta del pueblo es un prop del puzzle; entrar o salir es
  cruzar esa puerta, no cargar otra pantalla.
- **No se rehace el motor.** El pueblo es estado y escena propios; las expediciones reutilizan
  la simulación actual.

## 3. Arranque: solo la plaza

Al empezar, el pueblo es **una hoguera y nada más**:

- La **plaza** está despierta: fuego, un par de Freemings y las señales de giro.
- **Hogar, taller y cantera ya están construidos debajo de la niebla**. No se cargan al abrir
  otro solar: el mapa siempre estuvo ahí; lo que cambia es que se ve y se puede usar.
- Los **caminos están cortados** por derrumbes. La niebla oculta el edificio y el derrumbe
  explica por qué no se puede pasar todavía.
- El jugador puede **ver el plano completo** en el taller para revisar la distribución, pero en
  el juego la niebla solo se levanta despejando.

La niebla no es una pantalla de carga ni esconde contenido distinto: es una capa de
presentación sobre un estado que ya existe (`buildings[nivel] = 0` significa “bajo la niebla”).

### 3.1 Mapa continuo, no isla

La escena 3D es un **terreno continuo de 170 × 170 unidades**, no una isla ni una plataforma
flotante. La plaza ocupa el centro sobre una meseta llana; los solares y los caminos ya están
construidos en el mismo terreno y la niebla los cubre hasta que se despejan.

- **Meseta central:** altura 8, plaza de radio 10 y hoguera en el centro exacto.
- **Solares:** hogar en `(-23, -13)`, taller en `(23, -13)` y cantera en `(16, 25)`. Están fuera
  del claro inicial y se llega a ellos por caminos de tierra.
- **Claro inicial:** una caja de 13 unidades de medio lado (26 × 26) centrada en la plaza.
  Dentro no hay niebla; fuera, la capa visual es opaca y no deja leer el resto del pueblo. El
  claro crece con el progreso guardado y el taller lo abre al despejar solares del mock.
- **Crecimiento:** el terreno no tiene borde jugable. Se pueden añadir zonas exteriores por
  anillos (más colinas, caminos y solares) sin cambiar la plaza ni el origen de coordenadas.
- **Vida ambiental:** ocho Freemings instanciados se mueven entre puntos de la plaza. No hay
  `AgentSim`, tick ni colisiones: es presentación.
- **Cámara:** orbital, de 22 a 64 unidades, con inclinación limitada. Arrastrar gira; la rueda
  acerca. Con `prefers-reduced-motion` no hay auto-giro ni paseo ambiental.

## 4. Progresión del pueblo

No hay experiencia. **Subir de nivel es abrir el siguiente solar**: se paga con materiales y se
desbloquea con rescates acumulados. Los rescates no se gastan; los materiales sí.

| Pueblo | Solar | Requisito | Coste | Qué abre |
|---|---|---|---|---|
| **Nv. 1 · Refugio** | Plaza | — | — | Señales de giro · cupo 6 |
| **Nv. 2 · Hogar** | Hogar | 3 rescates | 6 madera · 2 piedra | Cupo 10 y camas |
| **Nv. 3 · Taller** | Taller | 6 rescates + hogar | 10 madera · 6 piedra · 2 musgo | Pico |
| **Nv. 4 · Cantera** | Cantera | 9 rescates + taller | 8 madera · 10 piedra · 4 musgo | Piedra bruta |

- **Rescates**: total histórico de Freemings traídos por la puerta. Nunca bajan, ni siquiera al
  perder una expedición.
- **Materiales**: madera, piedra y musgo. Se gastan al despejar y al mejorar.
- **Cupo**: empieza en 6. Los rescatados que no caben **esperan en la puerta**; no se pierden.
- **Un solar a la vez**: no se puede abrir la cantera sin el taller, ni el taller sin el hogar.
  El orden enseña un verbo nuevo cada vez.

## 5. El pueblo vivo

Dentro del pueblo los Freemings **sí conocen el sitio**: se mueven entre la hoguera, el hogar,
el taller y la cantera, cargan madera o piedra y vuelven. Es movimiento **ambiental**, no
simulación:

- Rutas fijas entre puntos de trabajo, con pequeñas esperas y relevos.
- La cantidad visible es proporcional a la población, no un agente por habitante.
- No hay tick, ni colisiones, ni estado que guardar: si se recarga, vuelven a empezar.
- Con `prefers-reduced-motion`, se quedan quietos o con un balanceo mínimo.

La regla “siempre rectos” empieza **al cruzar la puerta**, no en el pueblo. En casa saben
volver; fuera, no.

## 6. Expediciones: la puerta del pueblo

Cada puzzle tiene **una puerta del pueblo**: un prop de madera con la F y luz turquesa, colocado
en el borde del nivel. No es el mapa 3D del pueblo ni una sala aparte. La puerta siempre está
abierta; lo que cambia es qué representa.

| Tipo | Dónde empiezan | Objetivo | Qué se lleva el pueblo |
|---|---|---|---|
| **Reclutamiento** | Repartidos por el puzzle | Llegar a la puerta | Cada Freeming que cruza se queda; +1 musgo por rescate |
| **Recursos** | En la puerta | Alcanzar los recursos y **volver** a la puerta | Madera, piedra y musgo descargados |
| **Mixta** (más adelante) | Repartidos y en la puerta | Recursos + rescate | Las dos cosas |

### Reclutamiento

- Los Freemings perdidos aparecen en puntos del puzzle y caminan rectos desde el primer paso.
- La **puerta es la meta**: al cruzar, el Freeming desaparece del nivel y cuenta como rescatado.
- Si el cupo está lleno, **espera en la plaza** y entra cuando el hogar crezca.
- Es el tipo que alimenta la progresión: sin rescates no se abren hogar, taller ni cantera.

### Recursos

- Los Freemings **salen** por la puerta con un objetivo: un tajo de madera, una veta de piedra o
  una mancha de musgo.
- Al llegar, cargan y **tienen que volver a la puerta** para descargar. Si se quedan a mitad, no
  hay botín.
- La misma puerta es entrada y salida; no hay teletransporte ni segunda pantalla.
- El botín se paga **una sola vez por nivel**. Repetir solo mejora el tiempo: no hay granja.

### Fallo

Si se acaba el tiempo, la expedición no paga botín, pero **no resta** materiales, población ni
mejoras. La puerta sigue abierta para el siguiente intento.

## 7. Movimiento: siempre rectos

Fuera del pueblo, un Freeming **no busca caminos**:

1. Camina en línea recta en la dirección en la que salió.
2. Si choca con un muro, un borde o un bloque, **gira 90° a izquierda o derecha al azar**
   (50/50). Nunca da media vuelta.
3. Si el suelo baja, cae; una caída de más de 2,5 bloques es letal.
4. No aprende, no rodea y no vuelve solo. Es terco, no tonto.

Ese comportamiento ya existe en la simulación actual. El puzzle no consiste en mover a cada
Freeming, sino en **preparar el camino antes de que pase**:

| Verbo | Herramienta | Qué hace | Se abre con |
|---|---|---|---|
| **Señal de giro** | Madera | Fuerza un giro de 90° al pisarla; se puede orientar | Plaza Nv. 1 |
| **Cavar** | Pico | Abre un túnel recto de dos bloques de alto | Taller Nv. 1 |
| **Escalera** | Martillo | Añade un peldaño delante para subir un nivel | Taller Nv. 2 |
| **Rampa** | Pala | Baja un nivel y abre paso inclinado | Taller Nv. 3 |
| **Puente** | Piedra labrada | Cruza un hueco de uno o dos bloques | Cantera Nv. 2 |
| **Farol** | Musgo y latón | Ilumina el túnel; **no** gira, solo deja ver | Plaza Nv. 2 |

Reglas del guiado:

- **Un verbo nuevo por puzzle.** El primero enseña la señal; el siguiente, el pico; después se
  combinan. Nunca dos mecánicas nuevas a la vez.
- **Se prepara, no se reacciona.** El jugador coloca señales y órdenes antes o durante el paso;
  no hay reflejos.
- **La señal es temporal o de un solo uso.** En el MVP, cada señal gira a los Freemings que la
  pisan y se gasta; se recupera al reiniciar el nivel.
- **El farol no engaña.** Ilumina; si el túnel no tiene salida, el jugador lo ve y se equivoca
  con información.

## 8. Recursos, habitantes y cupo

| Recurso | De dónde sale | Para qué se usa |
|---|---|---|
| **Madera** | Expedición de recursos | Señales, estructuras, camas y mejoras |
| **Piedra** | Expedición de recursos | Cantera, puentes y obra pesada |
| **Musgo** | Rescates y expedición de recursos | Fuego, faroles y señalización |

- **Población inicial:** 4 Freemings y cupo 6; el resto se gana rescatando.
- **Cupo:** lo marca el hogar (6 → 10 → 14).
- Cada Freeming está **asignado** a un solar o **libre**. Asignar no lo gasta; solo lo compromete.
- Los rescatados que no caben esperan en la puerta; no se descartan.

## 9. Edificios

| Edificio | Nv. 1 | Mejora | Coste de mejora (mock) |
|---|---|---|---|
| **Plaza** | Hoguera y señales | Nv. 2 · **Farol de obra** | 12 madera · 6 piedra · 8 musgo |
| **Hogar** | Cupo 10 | Nv. 2 · **Cupo 14** | 12 madera · 6 piedra · 2 musgo |
| **Taller** | **Pico** | Nv. 2 · **Martillo**; Nv. 3 · **Pala** | 16/10/4 · 12/14/8 |
| **Cantera** | Piedra bruta | Nv. 2 · **Piedra labrada** | 8 madera · 20 piedra · 6 musgo |

- Para **despejar** un solar se necesitan rescates y materiales (tabla de §4).
- Para **mejorar** un solar ya abierto se necesita al menos **1 Freeming asignado**.
- La cantera **no produce sola**: labra la piedra que trae el botín.
- Sin tiempos de construcción: si hay materiales y gente, la mejora es inmediata.

## 10. Capacidades

Las capacidades son banderas de nivel, no cambios en el tick:

| Bandera | La abre | Qué permite |
|---|---|---|
| `senal` | Plaza Nv. 1 | Colocar señales de giro |
| `farol` | Plaza Nv. 2 | Iluminar túneles |
| `pico` | Taller Nv. 1 | Cavar en línea recta |
| `martillo` | Taller Nv. 2 | Construir escaleras |
| `pala` | Taller Nv. 3 | Abrir rampas descendentes |
| `piedra` | Cantera Nv. 1 | Piedra para obra |
| `piedra-labrada` | Cantera Nv. 2 | Puentes y escaleras de piedra |

El nivel consulta las banderas al construirse: qué órdenes ofrece, qué props existen y qué
señales se pueden colocar.

## 11. Persistencia

Clave versionada, separada del progreso de niveles:

```ts
// freemings.pueblo.v1
interface PuebloState {
  version: 1;
  rescues: number;              // histórico; nunca se gasta
  puebloLevel: number;          // 1..4 en el MVP
  resources: { madera: number; piedra: number; musgo: number };
  population: number;
  capacity: number;
  buildings: Record<"plaza" | "hogar" | "taller" | "cantera", {
    level: number;              // 0 = bajo la niebla
    crew: number;
  }>;
  capabilities: Array<"senal" | "farol" | "pico" | "martillo" | "pala" | "piedra" | "piedra-labrada">;
}
```

- `freemings.progress.v2` sigue guardando niveles: `completed`, `bestTicks`, `attempts`.
- El botín se aplica **una vez por nivel**; el guardado recuerda qué niveles ya pagaron.
- Si falta o está corrupto, se arranca con la plaza y los valores por defecto.
- “Borrar progreso” elimina `freemings.progress.v2` y `freemings.pueblo.v1`.

## 12. Arquitectura en el juego

- **Estado propio:** `src/game/pueblo/state.ts` (rescates, solares, costes, guardado).
- **Escena compartida:** `src/game/pueblo/scene.ts` (terreno continuo, plaza, solares, niebla,
  caminos y vida ambiental). Reutiliza `createAgentsView`; no crea un segundo motor. La montan
  el juego y el taller, así que no hay dos versiones visuales del pueblo.
- **Cáscara:** `main.ts` tiene el estado `pueblo` entre `menu` y `playing`. La escena se crea al
  arrancar y se conserva; no hay `AgentSim` corriendo detrás. El menú la usa de fondo, **Jugar**
  entra al hub con una aproximación de cámara y desde la plaza se lanza la expedición. `Esc`
  vuelve al menú; el resultado y la pausa vuelven al pueblo.
- **Progreso visible:** el claro del menú y del hub crece con las expediciones completadas de
  `freemings.progress.v2` (radio 20 + 6 por expedición, hasta 3). Es presentación: el estado
  propio del pueblo, con solares y rescates, sigue en P1.
- **Taller:** la pestaña **Pueblo 3D** monta la misma escena con su propio renderer. El esquema
  2D y las expediciones siguen como pestañas de mecánicas; el claro del 3D crece al despejar.
- **Puerta:** en reclutamiento es la `ExitZone` que ya existe; en recursos es el `SpawnOverride`
  y la vuelta se comprueba en la capa de objetivos. La puerta es un prop visual del nivel.
- **Objetivos:** una capa de nivel lee posiciones de agentes para cobrar recursos o contar
  llegadas; no modifica el tick ni el hash.
- **Señales:** requieren un punto de extensión pequeño y determinista en `AgentSim` (fijar
  `dir` al pisar una celda), con su test de hash. No se reescribe el movimiento.
- **Niebla:** solo presentación y estado `level = 0`; no oculta contenido distinto.

## 13. Reglas de diseño

1. **El pueblo no bloquea.** Siempre se puede volver al menú o a una expedición disponible.
2. **Nada de esperas.** Sin relojes de construcción, energía ni producción por tiempo.
3. **Un verbo por puzzle.** La dificultad sale de combinar lo aprendido, no de añadir ruido.
4. **El jugador prepara, no reacciona.** Nada exige reflejos de menos de dos segundos.
5. **El fallo no castiga.** No se pierden materiales, población ni mejoras.
6. **La identidad manda.** Madera, piedra y musgo; esquinas a 45°, sombra dura y Baloo 2.

## 14. Roadmap del pueblo

> Este es el plan de esta página. No hay un roadmap central que mantener aparte: cada elemento
> anota su siguiente paso donde se diseña, y aquí se ajusta al abrirlo.

| Paso | Estado | Qué cierra |
|---|---|---|
| **P0 · Plaza, entrada y niebla** | **Hecho** | Menú → **Jugar** → pueblo; caja de aire limpio alrededor de la plaza; fuera, niebla opaca; barra de inventario con madera, piedra y musgo. |
| **P1 · Estado y persistencia** | **Siguiente** | Estado propio (`freemings.pueblo.v1`): recursos, rescates, solares, cupo y capacidades. El HUD dejará de ser una cáscara y leerá el estado real. |
| **P2 · Una caja por solar** | **Después** | La niebla se retira por zonas al despejar, no con un claro global. Antes hay que consensuar qué significa despejar y qué cambia en la plaza. |
| **P3 · Panel y economía** | **Después** | Ficha del solar, costes, asignación de Freemings y mejoras; números probados en una expedición real. |
| **P4 · Puerta y expediciones** | **Después** | Reclutamiento y recursos con vuelta a la puerta; guiado determinista. |

**HUD actual:** la barra ya está en el juego y en el taller con madera, piedra y musgo. Muestra
las cifras de arranque del mock (24 / 6 / 4); todavía no hay economía conectada ni persistencia.
Es una cáscara para P1, no un balance.

**Decisión abierta:** la plaza aún no tiene mecánicas cerradas. Cualquier capa nueva (niebla por
solar, costes, cupo) se consensúa antes de darla por hecha; este roadmap se revisa en cada paso.

## 15. Criterios de aceptación

El MVP de esta etapa se mide contra el roadmap de §14:

- [ ] Arranque con la plaza sola, niebla y tres caminos cortados.
- [ ] Puzzle de reclutamiento: 3 Freemings perdidos llegan a la puerta.
- [ ] Puzzle de recursos: salen por la puerta, recogen y vuelven a descargar.
- [ ] Señales de giro funcionando sobre agentes que caminan rectos.
- [ ] Despejar el hogar con 3 rescates y 6 madera + 2 piedra; la niebla se levanta.
- [ ] Una capacidad desbloqueada cambia de verdad la siguiente expedición.
- [ ] Población, cupo, rescates y solares sobreviven a recargar.
- [ ] Sin reescribir `AgentSim`; cualquier extensión es determinista y con hash actualizado.

Criterio de salida: jugar un reclutamiento, volver con 3 rescates, despejar el hogar y ver la
niebla retirarse; después jugar una expedición de recursos y volver a la puerta con botín.

## 16. Fuera de alcance

- Expediciones mixtas y roles (escalador, bloqueador, planeador).
- Selector de niveles, estrellas y desbloqueo por mapa.
- Construcción libre, decoración y mudanza de solares.
- Producción pasiva, trabajadores con horario y misiones diarias.
- Cuentas, nube, multijugador e i18n.

## 17. Riesgos y decisiones abiertas

- **Riesgo · niebla gratuita.** Si el solar se ve igual antes y después, la niebla es un adorno.
  Mitigación: el despeje cambia el verbo disponible, no solo el color.
- **Riesgo · señales confusas.** Una señal que no se lee desde la cámara rompe el puzzle.
  Mitigación: forma alta, color hueso y una flecha clara; se prueba en P4.
- **Riesgo · economía corta.** Los costes del mock no están balanceados; se ajustan con los dos
  primeros puzzles.
- **Abierto · cupo inicial.** 4 Freemings y cupo 6 es una hipótesis; se valida en P3.
- **Abierto · vuelta de recursos.** Si cargar y volver alarga demasiado, se probará a cobrar al
  tocar el recurso y usar la puerta solo como salida.

## 18. Referencias

- Vista 3D y esquema interactivo: [El taller · El pueblo](../index.html#pueblo).
- Escena compartida: `src/game/pueblo/scene.ts`.
- Recursos compartidos: `src/game/pueblo/resources.ts`.
- Roadmap y criterios: §14 y §15 de este documento.
- Identidad y reglas visuales: [identidad.md](identidad.md).
- Cáscara y flujo actual: [diseno.md](diseno.md).
