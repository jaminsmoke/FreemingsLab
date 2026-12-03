# Características estructurales

> Sección **01** del taller. Describe cómo está hecha la retícula y qué bloques y
> materiales existen hoy. El apoyo, la gravedad (§4) y el orden de dureza (§2) ya están
> decididos; los tiempos de cavado y la construcción se fijan con las mecánicas.

## 1. La rejilla

La celda es la misma en todo el juego: **1 bloque = 1 × 1 × 1 unidad** (`BoxGeometry(1, 1, 1)`),
con la Y hacia arriba. Lo que cambia es el plano que se llena.

| | |
|---|---|
| Unidad | 1 bloque = 1 × 1 × 1 unidad (`BoxGeometry(1, 1, 1)`) |
| Pueblo | `PUEBLO_SIZE` × `PUEBLO_SIZE` × `PUEBLO_GROUND.height`; meseta de `PUEBLO_MESA_HALF` × 2 a `PUEBLO_PLAZA_Y` y escarpe hasta `PUEBLO_ESCARPE_TOP` (26) (sección 6) |
| Nivel 1 · El desfiladero | 48 × 36 × 12 bloques |
| Suelo | 4 bloques de alto (y 0–3) |
| Cañón | 8 bloques de alto en los bordes |
| Borde del corredor | 2 bloques de roca en cada extremo |
| Corredor | z 11–25 · 15 bloques de ancho |
| Muro | x 24–25 · y 4–6 · z 11–25 → **90 bloques** |
| Dibujo | solo el bloque con alguna cara expuesta; los interiores no se envían |

Fuentes: `src/game/level/level1.ts` (mapa del desfiladero), `src/game/pueblo/height.ts` y
`src/game/pueblo/ground.ts` (plano del pueblo) y `src/game/view/world.ts` (dibujo).

El muro cruza todo el corredor: no hay forma de rodearlo, solo cavando se llega a la meta.

Vista: [Rejilla](../index.html#struct-grid) y [Caras expuestas](../index.html#struct-faces).

## 2. Bloques del terreno

Un único `MeshStandardMaterial` (PBR) y un solo dibujo para todo el terreno: un atlas de dos
columnas —tapa y paredes— por una fila por bloque (hoy 2 × 4) y cada instancia elige su fila con
`aBlockType`; la cara superior se reconoce por la normal. El alto del atlas sale de los
bloques que pinta, así que añadir uno es añadir su fila. La rugosidad viaja por instancia en
`aRoughness` (0,95 hierba, 1 tierra, 0,90 piedra, 0,8 roca) y el metal es 0. El color por
instancia solo lleva la sombra y el tinte del pueblo. Color, acabado, texturas de cara, id y
dureza de los cuatro bloques se definen una sola vez en `src/game/blocks.ts`; el terreno, la
decoración y el taller leen de ahí.

| Bloque | ID | Tapa | Paredes | Cuándo aparece | Dureza |
|---|---|---|---|---|---|
| Hierba | `freemings_grass` | `#86c65a` · flores | `#86c65a` | bloque sólido con aire encima y sin marca de roca | blanda |
| Tierra | `freemings_dirt` | `#9a7654` | `#9a7654` | los 4 bloques bajo la superficie | compacta |
| Piedra | `freemings_stone` | `stone_tiles_02` · `#797971` | `stone_tile_wall` · `#aca8a3` | por debajo de esos 4 bloques | dura |
| Roca | `freemings_rock` | `#aba49a` | `#7d7770` | borde del corredor y muro | muy dura |

Los ids son del bloque, no de la textura: una variante futura cuelga del bloque
(`freemings_dirt` …) sin cambiar el id base.

La variación por bloque viene de la textura y de un multiplicador de sombra (0,9–1,08 y ×0,6 /
×0,86 bajo techo).

**Soporte.** La base generada es fija: cavar quita bloques y no derrumba nada. Lo construido
obedece a la gravedad y se sostiene si toca un sólido por debajo o por cualquiera de sus cuatro
lados. El detalle y la caída están en §4.

**Dureza.** De más blanda a más dura: hierba, tierra, piedra y roca. La roca es piedra marcada
por la pendiente, así que su dureza es una decisión de juego, no un material aparte. Los tiempos
de cavado no están fijados: se decidirán con la simulación.

Vista: [Dureza](../index.html#struct-hardness).

**Caras.** La tapa es del material del bloque y puede llevar su propio detalle: la hierba, flores
solo en la tapa; la roca, tapa y pared en dos tonos. Las paredes no heredan detalles de otro
material. En la biblioteca, cada bloque usa sus dos texturas como caras, no como variantes
sueltas. Reparto confirmado el 30/11/2026:

| Bloque | Tapa | Paredes |
|---|---|---|
| Hierba | `pp_grass` | `leafy_grass` |
| Tierra | `brown_mud_leaves_01` | `pp_ground` |
| Roca | `rock_boulder_dry` | `pp_rocks` |
| Piedra | `stone_tiles_02` | `stone_tile_wall` |

Los colores son el relleno del atlas hasta que carga la textura; en cuanto cargan, mandan las
texturas. La biblioteca muestra esas mismas caras y el terreno las pinta con
el atlas. El reparto vive con el resto de la ficha, en `BLOCK_MATERIALS` (`src/game/blocks.ts`),
y el taller lo lee; no se cambia sin esta ficha.

## 3. Bloques del catálogo · biblioteca

Veinte texturas **CC0 1.0** —diez materiales de 1024 × 1024 (siete de Poly Haven, dos de piedra
y un metal oxidado de ambientCG) y diez PNG de 64 × 64 de PhobicPaul— son caras de los **catorce
bloques** del catálogo. Ya no quedan texturas sin bloque.

| Material | Bloque | Archivo |
|---|---|---|
| Roca seca | Roca | `rock_boulder_dry_diff_1k.jpg` |
| Roca con musgo | Roca con musgo | `mossy_rock_diff_1k.jpg` |
| Barro con hojas | Tierra | `brown_mud_leaves_01_diff_1k.jpg` |
| Hierba | Hierba | `leafy_grass_diff_1k.jpg` |
| Arena | Arena | `sand_01_diff_1k.jpg` |
| Corteza | Tronco | `bark_brown_01_diff_1k.jpg` |
| Tablas | Madera construida | `wood_planks_diff_1k.jpg` |
| Losas de piedra | Piedra · tapa | `stone_tiles_02_diff_1k.jpg` |
| Sillería | Piedra · paredes | `stone_tile_wall_diff_1k.jpg` |
| Metal oxidado | Metal oxidado | `Metal038_1K-JPG_Color.jpg` (ambientCG) |

Ubicación: `ExternalAssetsLibrary/PolyHaven_voxel_materials/`. Registro completo con
autores y URLs en [assets.md](assets.md); ficha de la carpeta en su `README.md`.

### Segunda fuente · PhobicPaul 64 × 64

Diez texturas de 64 × 64 PNG, también **CC0 1.0**, descargadas el 29/11/2026: hierba, tierra,
roca, madera, metal, hielo, magma, tela, gema y escamas. Van a
`ExternalAssetsLibrary/PhobicPaul_lowpoly64/` y se sirven sus copias en
`public/assets/materials/pp_*.png`. Las diez se usan: hierba, tierra y roca en el terreno;
madera y metal en sus bloques; hielo, magma, tela, gema y escamas en los suyos.

### Los catorce bloques

| Bloque | ID | Tapa | Paredes | Dureza | Rug. | Metal | Normal/rug. |
|---|---|---|---|---|---|---|---|
| Hierba | `freemings_grass` | `pp_grass` | `leafy_grass` | blanda | 0,95 | 0 | paredes |
| Tierra | `freemings_dirt` | `brown_mud_leaves_01` | `pp_ground` | compacta | 1 | 0 | tapa |
| Piedra | `freemings_stone` | `stone_tiles_02` | `stone_tile_wall` | dura | 0,90 | 0 | ambas |
| Roca | `freemings_rock` | `rock_boulder_dry` | `pp_rocks` | muy dura | 0,80 | 0 | tapa |
| Roca con musgo | `freemings_mossy_rock` | `mossy_rock` | `mossy_rock` | muy dura | 0,90 | 0 | ambas |
| Arena | `freemings_sand` | `sand_01` | `sand_01` | blanda | 1 | 0 | ambas |
| Tronco | `freemings_bark` | `bark_brown_01` | `bark_brown_01` | blanda | 0,95 | 0 | ambas |
| Madera construida | `freemings_planks` | `wood_planks` | `pp_wood` | compacta | 0,90 | 0 | tapa |
| Metal oxidado | `freemings_metal` | `metal038` | `pp_metal` | dura | 0,35 | 0,80 | tapa |
| Hielo | `freemings_ice` | `pp_ice` | `pp_ice` | compacta | 0,12 | 0 | — |
| Magma | `freemings_magma` | `pp_magma` | `pp_magma` | dura | 0,75 | 0 | — |
| Tela | `freemings_fabric` | `pp_fabric` | `pp_fabric` | blanda | 1 | 0 | — |
| Gema | `freemings_gem` | `pp_gem` | `pp_gem` | muy dura | 0,18 | 0 | — |
| Escamas | `freemings_scales` | `pp_scales` | `pp_scales` | compacta | 0,55 | 0 | — |

La rugosidad y el metal salen de `BLOCK_MATERIALS`; la ficha de la biblioteca los muestra. Los
mapas normal y de rugosidad cubren las caras de 1024; las diez caras de 64 px de PhobicPaul
no los tienen (albedo, más las capas que se indican). El metal oxidado añade anisotropía 0,50; el magma emite sus grietas (emisión
0,80); el hielo, la gema y las escamas llevan barniz, y la tela, sheen. El metal oxidado es el único con
metalness > 0 (0,80): el atlas del terreno todavía no lo pinta, así que cuando entre pedirá
metalness por instancia o por tipo. El atlas del terreno sigue con albedo y rugosidad escalar;
los mapas finos se ven en la ficha y pedirán atlas propios cuando el juego los use.

La biblioteca es un selector de catorce bloques, sin texturas sueltas: la ficha muestra id,
tapa, paredes, dureza, PBR y el cubo de 1 × 1 × 1 en un solo contexto de 160 px. El terreno
pinta solo los cuatro primeros con el atlas de §2. Las miniaturas viven en
`public/assets/materials/`.

Vista: [Bloques · biblioteca](../index.html#struct-materials). Los ocho acabados de la plaza
son otra ficha, [03.3 Acabados de la plaza](../index.html#pueblo-materiales).

## 4. Soporte y gravedad

Decidido con las mecánicas; el código todavía no lo aplica.

- **La base es fija.** El terreno generado nunca cae, ni al cavar debajo: cavar quita bloques
  y nada más, así que el muro del nivel 1 no se derrumba.
- **Solo lo construido obedece a la gravedad.** Un bloque colocado se sostiene si toca un
  sólido por debajo o por cualquiera de sus cuatro lados; si pierde esos cinco apoyos, cae.
- **Voladizos y puentes, permitidos.** El apoyo se propaga: una pieza que toca la base o
  otra pieza apoyada se sostiene entera.
- **Caída vertical.** El bloque cae hasta el primer sólido que tenga debajo y se queda ahí;
  el fondo del volumen cuenta como sólido.

Hoy `tryDig` quita bloques y `tryBuild` coloca sobre el suelo; ninguna pieza cae todavía.

Sin decidir todavía: si un bloque que cae golpea a un agente y si se puede cavar mientras cae.

Vista: [Soporte y gravedad](../index.html#struct-support) y
[Edición del terreno](../index.html#struct-edit).

## 5. Por definir

- Tiempos de cavado por material (los números, cuando exista la simulación).
- Qué bloques se pueden construir y con qué recurso, **aplazado** a las mecánicas del pueblo.
- Sonido de cada material (D8 sigue bloqueado).

Ningún valor de esa lista está decidido. La sección 01 del taller ya no repite la lista: enseña
lo fijado —rejilla, bloques con sus caras y dureza— y la biblioteca de materiales.

## 6. El terreno del pueblo en bloques

El suelo del pueblo es una retícula de celdas de 1 × 1 × 1. La meseta central es **cuadrada y
llana a `PUEBLO_PLAZA_Y` bloques**: tiene el tamaño de la plaza máxima y de los tres solares,
con sitio para las calles. El borde sube por terrazas y, más afuera, el escarpe avanza a saltos
de `PUEBLO_ESCARPE_STEP` bloques, que es lo que deja repisas llanas donde aplanar las
construcciones futuras.

| | |
|---|---|
| Celda | 1 × 1 × 1 |
| Plano | `PUEBLO_SIZE` × `PUEBLO_SIZE` columnas |
| Meseta | `PUEBLO_MESA_HALF` × 2 a `PUEBLO_PLAZA_Y`: plaza máxima (esquinas a 14,1) y los tres solares |
| Terrazas | las de `PUEBLO_TERRACE_LEVELS`, con el borde desplazado por ruido |
| Escarpe | de `PUEBLO_ESCARPE_BOTTOM` (12) a `PUEBLO_ESCARPE_TOP` (26), en pasos de `PUEBLO_ESCARPE_STEP` (2) y repisas de 5–15 celdas |
| Capas | hierba en la tapa · 4 de tierra · piedra debajo |
| Roca | pendiente ≥ 0,65: las paredes de `PUEBLO_ESCARPE_STEP` bloques; las tapas quedan verdes |
| Cavado | no: la base es fija y todavía no se pica |

Fuentes: `src/game/pueblo/height.ts` (altura compartida), `src/game/pueblo/ground.ts`
(voxels del pueblo) y `src/game/view/world.ts` (dibujo con caras expuestas).

El juego ya usa este suelo: `createPuebloScene()` monta `createPuebloTerrain()` con `createWorld`
y centra el grupo en `-SIZE / 2`. La plaza apoya en la meseta (`PUEBLO_PLAZA_Y = 8`, la tapa de la columna) y los props
—solares, construcciones, árboles y rocas— piden la tapa de su columna con `surfaceAt`, así
que ninguno flota sobre un escalón. No hay caminos de malla: se harán con bloques, así que el
suelo no tiene una capa aparte. `createPuebloWorld()` (en `ground.ts`) monta la
paleta y el tinte de musgo del pueblo, y lo usan tanto la escena del juego como el taller, así
que el laboratorio enseña el mismo terreno que se juega.

Las construcciones —la plaza y lo que venga— serán **modulares**, con sus propias piezas y
efectos de colocación; no se voxelizan. Ese sistema se diseña después del suelo.

Vista: [El taller · Del plano al terreno](../index.html#struct-terrain) y
[El taller · Terreno en bloques](../index.html#pueblo-terreno).

## 7. Cómo se prueba

- Vista: [El taller · Características estructurales](../index.html#struct).
- Bloque de 1 unidad y paleta de bloques: `src/game/view/world.ts`.
- Mapa del nivel 1: `src/game/level/level1.ts`.
