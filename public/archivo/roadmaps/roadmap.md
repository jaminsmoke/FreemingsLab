> **Archivado el 2026-11-29.** Este documento no es la fuente activa; se conserva como
> histórico. El roadmap vigente del pueblo vive en
> [`plaza.md`](../../documentacion/plaza.md) y [`pueblo.md`](../../documentacion/pueblo.md).

# Freemings — roadmaps

> Estado: **ARCHIVADO · fotografía histórica del 2026-11-29**. No es un documento activo ni se
> actualiza; la fuente vigente es [`plaza.md`](../../documentacion/plaza.md) y [`pueblo.md`](../../documentacion/pueblo.md).
> Conserva el estado de entonces: la cáscara y el nivel 1 dedicado quedaron cerrados en el paso 5;
> los niveles de rescate 2+ seguían congelados. El plan antiguo por fases está en
> `roadmap-vision.md` (esta misma carpeta), también como referencia histórica.

## 1. Por qué varios roadmaps

El plan lineal mezclaba motor, cáscara, nivel, presentación y publicación. Al cerrar el paso 5
se separa en carriles con criterio y estado propios. Así se podía mejorar la identidad sin abrir
niveles nuevos, y la deuda entraba solo cuando servía al carril correspondiente.

## 2. Carriles

> Estados a fecha de archivo. Ninguno de estos carriles sigue abierto desde este documento.

| Carril | Estado al archivar | Documento | Qué incluye | Qué no incluye |
|---|---|---|---|---|
| Diseño e identidad | **Histórico** | `roadmap-diseno.md` | Colono, paleta, formas, HUD, copy, logo, sonido y momentos | Niveles nuevos, progresión |
| Deuda técnica | **Histórico** | `roadmap-deuda.md` | Tests, HUD de debug, datos de nivel, accesibilidad, rendimiento | Reescrituras grandes |
| Contenido y progresión · El pueblo | **Histórico** | `roadmap-contenido.md` | Hub persistente, recursos, mejoras, población e integración con expediciones | Niveles de rescate 2+, roles, presupuesto, selector |
| Publicación | **Histórico · congelado** | `roadmap-vision.md` (histórico, fase 4) | Sites, cuentas, D1, dominio | — |

## 3. Foco en el momento de archivar

> **No vigente.** Fotografía del 2026-11-29; el foco actual vive en
> [`plaza.md`](../../documentacion/plaza.md) y [`pueblo.md`](../../documentacion/pueblo.md).

Identidad y pueblo. **D1**, **D2**, **D2b · pico KayKit** y **D2c · animación de herramientas**
cerrados el 2026-11-29; Fase 1.5 cerrada, **P0 · marco y mock** y **P0b · niebla, puerta y
guiado** cerrados. El siguiente paso anotado era **D3 · el mundo**; en contenido,
**P1 · estado y persistencia**. La deuda
que se abría en paralelo era solo la que desbloqueaba esas rebanadas:
**T1 · separar HUD de jugador y HUD de debug** y **T7 · accesibilidad de pistas y resultado**.

## 4. Reglas de decisión

> Reglas históricas: se conservan para entender las decisiones; no se aplican desde este archivo.

1. **Nada de niveles de rescate nuevos** hasta cerrar D1–D3 y el MVP del pueblo (P1–P3). La
   rama de contenido trabaja el hub, no expediciones nuevas.
2. La deuda entra solo si bloquea o abarata una rebanada de diseño o del pueblo; si no, se
   queda en el backlog.
3. Cada sesión cierra **una rebanada** con checklist, preview, changelog y documentación
   actualizada.
4. **S6 (publicación) sigue aparcado**. No se publica hasta que la identidad esté aprobada.
5. Si una idea no encaja en un carril, va al registro de ideas; no se implementa por impulso.

## 5. Qué significa "identidad" aquí

No es cambiar el motor ni añadir contenido: es que una silueta, una captura o una frase se
reconozcan como Freemings. Los criterios concretos están en `roadmap-diseno.md` §3.

## 6. Congelado en el momento de archivar

- Niveles de rescate 2+, roles con presupuesto y bloqueador/escalador/planeador: seguían
  congelados hasta cerrar el MVP del pueblo.
- Selector de niveles, estrellas y desbloqueo.
- Cuentas, D1, sincronización y replays en servidor.
- Editor de niveles, i18n, móvil y multijugador.
- Publicación en Sites (S6).

## 7. Registro de decisiones

| Fecha | Decisión | Consecuencia |
|---|---|---|
| 2026-11-29 | Se enfría el contenido y se prioriza la identidad | Roadmaps separados; no se abren niveles |
| 2026-11-29 | La deuda queda subordinada al diseño | Backlog con prioridad A/B/C |
| 2026-11-29 | Se archiva el plan por fases | `roadmap-vision.md` solo como referencia |
| 2026-11-29 | Changelog por carril y por día | `docs/taller/documentacion/changelogs/<carril>/YYYY-MM-DD.md`; sin entrada no se cierra |
| 2026-11-29 | D1 · kit de identidad cerrado | Seis colores, silueta A y pantalla de prueba |
| 2026-11-29 | D2 · el colono cerrado | Modelo instanciado, animaciones, anillo y bancos de 64 px/100 agentes |
| 2026-11-29 | D2b · pico KayKit integrado | Asset CC0 instanciado; loader dinámico y fallback procedural |
| 2026-11-29 | D2c · animación de herramientas cerrada | Transición espalda ↔ manos, golpe, aterrizaje y catálogo; build pasa a D3/D4 con martillo real |
| 2026-11-29 | Se abre la rama de contenido · El pueblo | `roadmap-contenido.md`; el hub es estado propio, no menú; P0 (marco y mock) cerrado |
| 2026-11-29 | El pueblo arranca solo con la plaza | Hogar, taller y cantera bajo niebla; subir de nivel es despejar; P0b cerrado |
| 2026-11-29 | La puerta del pueblo es un prop del puzzle | Reclutamiento: meta; recursos: entrada y salida; sin teletransporte |

## 8. Changelogs

- Un registro por **carril** y por **día**: `docs/taller/documentacion/changelogs/<carril>/YYYY-MM-DD.md`.
- Carriles: `general`, `diseno`, `deuda`, `contenido`, `publicacion`.
- **Sin changelog no se cierra una rebanada ni una deuda.**
- Cada entrada recoge qué se hizo, qué checks pasaron, qué se decidió y qué queda.
- El **índice diario** `docs/taller/documentacion/changelogs/indice-diario.md` reúne todas las entradas por fecha,
  con una columna por carril.
- Reglas y plantilla: `docs/taller/documentacion/changelogs/README.md`.
