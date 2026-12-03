# Assets externos

> Regla: un asset solo entra si están **autor, licencia, URL y uso** documentados. La
> librería completa no se copia al build; solo las piezas que el proyecto usa.
> Vista unificada: [El taller](../index.html): [estructura](../index.html#struct), colono, pico,
> silueta, 100 agentes, kit y [El pueblo](../index.html#pueblo-plaza), con la plaza principal como
> primer asset.

## 0. Activos propios · portada e icono

| | |
|---|---|
| **Autor** | Proyecto Freemings |
| **Licencia** | Propia, del proyecto |
| **URL** | — |
| **Uso** | Portada e icono de la página de Notion; fuente para el kit de marca |

Los dos Freemings de la portada se han renderizado desde el motor del juego, con el
minero y el leñador reales (pico y hacha). El logo se compone con la F de la marca y la
tipografía Baloo 2.

| Archivo | Formato | Uso |
|---|---|---|
| `public/assets/brand/freemings-portada.png` | 1600 × 600 · PNG | Banner de Notion |
| `public/assets/brand/freemings-icono.png` | 512 × 512 · PNG | Icono de Notion |

### Capturas de documentación

| Archivo | Uso |
|---|---|
| `public/assets/docs/estructura/rejilla-terreno.png` | Referencia visual de **La rejilla**: captura de la escena 3D del terreno en el taller. |
| `public/assets/docs/estructura/terreno-borde.png` | Detalle del borde para **Bloques del terreno**: hierba, tierra, piedra y roca. |
| `public/assets/docs/estructura/terreno-aereo.png` | Vista aérea para **El terreno del pueblo en bloques**. |
| `public/assets/docs/estructura/biblioteca-bloques.png` | Biblioteca de los 14 bloques para **Bloques del catálogo · biblioteca**. |
| `public/assets/docs/estructura/soporte-gravedad.png` | Diagrama de los tres casos para **Soporte y gravedad**: apoyado, voladizo y caída. |

## 1. KayKit · RPG Tools Bits 1.0 FREE

| | |
|---|---|
| **Autor** | Kay Lousberg · [kaylousberg.com](https://www.kaylousberg.com) |
| **Licencia** | **CC0 1.0** · [creativecommons.org/publicdomain/zero/1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| **Versión** | RPG Tools Bits 1.0 (creación 26/11/2025) |
| **Fuente local** | `ExternalAssetsLibrary/KayKit_RPGToolsBits_1.0_FREE/` |
| **Contacto** | `ExternalAssetsLibrary/KayKit_RPGToolsBits_1.0_FREE/contents.png` |
| **Crédito** | Opcional; se acredita aquí: “Kay Lousberg, kaylousberg.com” |

La licencia permite uso personal, educativo y comercial. El pack incluye FBX, GLTF, OBJ y
una textura atlas compartida. El proyecto usa **GLTF** para conservar la textura y cargar
la malla directamente con `GLTFLoader`; las herramientas de oficio se cargan como FBX con
`FBXLoader` y comparten el mismo atlas.

### Archivos usados

Copiados a `public/assets/kaykit/` para que entren en el build:

- `pickaxe.gltf` (3 KB)
- `pickaxe.bin` (21 KB)
- `axe.fbx` (35 KB) · hacha del leñador
- `hammer.fbx` (30 KB) · martillo del albañil
- `shovel.fbx` (44 KB) · pala del explorador
- `tools_bits_texture.png` (28 KB)
- `LICENSE.txt` (licencia original)

El resto de la librería permanece en `ExternalAssetsLibrary/` como fuente y no se sirve.

### Integración de herramientas

- `src/game/view/agents.ts` carga el pico con `GLTFLoader` y la hacha, el martillo y la
  pala con `FBXLoader`, mediante `import()` dinámico; los loaders van en chunks aparte.
- Cada herramienta se convierte en un único `InstancedMesh`: una draw call por herramienta
  para todos los colonos, no una malla por agente.
- Cada herramienta tiene su largo real: pico **0,70**, hacha **0,54**, martillo **0,30** y
  pala **0,66**. Normalizarlas a la misma altura hinchaba el martillo y el hacha. En la
  espalda va inclinada; al trabajar pasa a las manos y acompaña el golpe. Al terminar,
  vuelve a la espalda. La base idle no lleva herramienta.
- El pivote está en la empuñadura y no en el centro de la malla, y la pose sale del
  mango: cada oficio define reposo, punto alto y golpe en espacio del torso.
- La transición usa `workBlend` sobre `animTime`; la herramienta describe un arco sobre el
  hombro, gira por el ángulo corto y se congela con la pausa. El aterrizaje tras `fall`
  añade un squash de 0,22 s solo en la vista.
- Si el pico no carga, se mantiene el **pico procedural** como fallback. La vista no
  bloquea el juego.
- Vista unificada: [El taller · El pico](../index.html#pico).
- Vista en el colono: [El taller · El colono](../index.html#colono).

### Catálogo revisado, no integrado

La librería tiene más piezas útiles. No se integran hasta que una rebanada las pida:

| Pieza | Uso posible | Estado |
|---|---|---|
| `pickaxe` | Pico del minero | **En uso** (D2b/D2c) |
| `axe` | Hacha del leñador | **En uso** |
| `hammer` | Martillo del albañil | **En uso** |
| `shovel` | Pala del explorador | **En uso** |
| `lantern` | Luz de túnel o meta | Candidata D3/D7 |
| `mallet` | Martillo de madera | Candidata D3/D4 |
| `trowel` | Detalle de constructor | Candidata D3 |
| `rope_bundle_A/B` | Props de mundo | Candidata D3 |
| `bucket_metal` | Props de mundo | Candidata D3 |

No se sustituyen props genéricos del mundo en esta sesión; D3 decide el catálogo visual
del nivel. El farol no se carga en el build hasta usarse.

## 2. Rgsdev · Free 3D Modular Game Assets For Prototyping

| | |
|---|---|
| **Autor** | Raphael Gonçalves (Rgsdev) · [patreon.com/rgsdev](https://www.patreon.com/rgsdev) |
| **Licencia** | **CC0 1.0** · dominio público, uso comercial permitido |
| **URL** | [rgsdev.itch.io · Free 3D Modular Low Poly Assets For Prototyping](https://rgsdev.itch.io/free-3d-modular-low-poly-assets-for-prototyping-by-rgsdev) |
| **Fuente local** | `ExternalAssetsLibrary/Free 3D Modular Game Assets For Prototyping/` |
| **Licencia local** | `License.txt` dentro del pack y copia en `public/assets/plaza/LICENSE.txt` |
| **Formato** | FBX + atlas de paleta `texture.png` |
| **Uso** | Geometría de la **plaza principal · Nv. 1** |
| **Crédito** | No obligatorio; se acredita aquí: “Raphael Gonçalves (Rgsdev)” |

El pack está pensado para prototipar: piezas de suelo, muro, pilar, valla, escalera,
caja y conos. La copia útil es la carpeta exterior; el pack contiene una segunda copia
de sí mismo que no se usa. La licencia incluida (`License.txt`) y la ficha de itch.io
indican **CC0**; se usa esa como referencia, no las fichas de espejos que indican otra
licencia.

### Escala y material

- El FBX usa **100 unidades = 1 unidad de juego**. Al cargar, cada pieza se centra en
  X/Z, se apoya en Y = 0 y se escala a **0,01**.
- La plaza se compone sobre una retícula de **2 unidades**.
- El atlas del pack resuelve **un color por pieza**, no detalle de superficie. En las
  caras de piedra y madera la escena usa los **materiales de bloque** del juego (§4):
  piedra de losa, sillería y tablón, con su color, su mapa normal y el de
  rugosidad, proyectados en coordenadas de mundo. El musgo, el carbón y el fuego mantienen
  la paleta propia. El atlas del pack se conserva porque los FBX lo referencian.
- La geometría estática se agrupa por material. La hoguera y su luz se animan aparte.

### Archivos usados

Copiados a `public/assets/plaza/`:

- `ground.fbx` — losas de la plataforma.
- `stairs.fbx` — escaleras de los accesos (Nv. 2+); el Nv. 1 usa rampas.
- `wall.fbx` — muro de contención.
- `pillar.fbx` — esquinas de piedra (Nv. 1).
- `pillar2.fbx` — pilares altos de esquina y columnas (Nv. 2 y 5+).
- `cube5.fbx` — losa de 2 × 0,5 × 2: capiteles y estrado.
- `stairs1.fbx` — peldaño de llegada de los accesos (Nv. 8+).
- `torus.fbx` — aros de brasas alrededor del estrado (Nv. 4+).
- `fence.fbx` — barandilla (tramos, estirados de poste a pilar).
- `fence-wood.fbx` — poste de valla de madera (`fence wood.fbx` en el pack, renombrado al copiar).
- `box.fbx` — vigas de la columnata y dinteles de los accesos.
- `cube.fbx` — postes de acceso, bloques de esquina, piedras del anillo cuando el GLB no
  carga y pedestal de reserva de las macetas.
- `cone1.fbx` — llama exterior.
- `cone2.fbx` — llamas interiores; el arbusto de reserva de las macetas.
- `texture.png` — atlas referenciado por los FBX (8 × 8).
- `Bush_1_C_Color1.gltf` + `Bush_1_C_Color1.bin` — arbustos de las jardineras (KayKit Forest
  Nature Pack, §11).
- `forest_texture.png` — atlas de 1024 que el arbusto referencia por nombre.
- `bed_decorated.glb` — las dos camas del Nv. 1 (KayKit Dungeon, no es de este pack).
- `chest.glb` — cofre del campamento y cofres del ajuar (KayKit Dungeon).
- `chair.glb` — sillas alrededor de la hoguera (KayKit Dungeon).
- `stool.glb` — taburetes del campamento (KayKit Dungeon).
- `torch_lit.glb` — antorchas de la plaza (KayKit Dungeon).
- `LICENSE.txt` — licencia original.

El resto del pack —incluidas las muestras `Sample 1–5`, las puertas, ventanas y las
variantes que no usa la plaza— permanece en `ExternalAssetsLibrary/` y no se sirve.

### Integración

- `src/game/pueblo/plaza.ts` carga los FBX con `FBXLoader`.
- La escena normaliza y compone los módulos; no usa primitivas como sustituto de la
  geometría modular.
- Vista: [El taller · El pueblo](../index.html#pueblo-plaza), dentro de «Plaza principal».
- Ficha: [plaza.md](plaza.md).

## 3. Terreno modular · árboles del desfiladero

`ExternalAssetsLibrary/modular_terrain_collection/` contiene OBJ y un `.mtl` con terreno,
rocas, árboles, vallas y props de campamento.

> **Aviso de licencia:** no se encontró un archivo de licencia dentro de la carpeta. Los
> árboles se usan **solo en el prototipo** de El desfiladero. Antes de publicar hay que
> localizar autor, licencia y URL; si no aparece, se sustituyen por árboles propios.

### Archivos copiados a `public/assets/trees/`

- `Hilly_Prop_Tree_Oak_1.obj` · `Hilly_Prop_Tree_Oak_3.obj`
- `Hilly_Prop_Tree_Pine_1.obj` · `Hilly_Prop_Tree_Cedar_1.obj`
- `Hilly_Prop_Bush_1.obj`
- `Materials_Modular_Terrain.mtl` — colores planos (`Oak_Leaves`, `Wood_Dark`, …), sin texturas.

### Integración

- `src/game/view/trees.ts` carga el `.mtl` y los `.obj` con `MTLLoader` + `OBJLoader`.
- Cada árbol se normaliza a **3,6 unidades** de alto y se apoya en el suelo del terreno
  (`groundFrom`), así que no flota en el borde del cañón.
- Las copias comparten geometría y material: 40 árboles son un puñado de mallas, no 40 cargas.
- Se colocan en líneas sobre los bordes del corredor; el centro queda libre para el muro
  y la meta.
- Carga asíncrona con fallback: si el pack no está, el nivel sigue sin árboles.
- Si el asset falla, se registra en consola y no bloquea la partida.

## 4. Poly Haven · materiales para bloques

| | |
|---|---|
| **Autor** | Varios · se acredita cada material en la tabla |
| **Licencia** | **CC0 1.0** · [polyhaven.com/license](https://polyhaven.com/license) |
| **Fuente local** | `ExternalAssetsLibrary/PolyHaven_voxel_materials/` |
| **Formato** | Albedo, normal GL y rugosidad de 1024 × 1024 (JPG) |
| **Uso** | Superficie de los bloques; normal y rugosidad en la ficha del taller |
| **Crédito** | No obligatorio; se acredita aquí y en el `README.md` de la carpeta |

Siete materiales descargados el 29/11/2026 para la sección **01 · Características
estructurales** del taller. El 30/11/2026 se bajaron sus mapas normal y de rugosidad. El octavo
hueco —el metal— lo ocupa `Metal038` de ambientCG (ver más abajo): la chapa de Poly Haven era
diamantada, con pintura verde y óxido. Todos se sirven como miniatura y son caras de un bloque
del catálogo; los originales de 1024 px no se copian al build.

| Archivo | Material | Bloque | Autor |
|---|---|---|---|
| `rock_boulder_dry_diff_1k.jpg` | Roca seca | Piedra · roca | Dimitrios Savva (foto) · Rico Cilliers (proceso) |
| `mossy_rock_diff_1k.jpg` | Roca con musgo | Roca · musgo | Rob Tuytel |
| `brown_mud_leaves_01_diff_1k.jpg` | Barro con hojas | Tierra | Rob Tuytel |
| `leafy_grass_diff_1k.jpg` | Hierba | Hierba | Charlotte Baglioni |
| `sand_01_diff_1k.jpg` | Arena | Arena | Rob Tuytel |
| `bark_brown_01_diff_1k.jpg` | Corteza | Tronco | Rob Tuytel |
| `wood_planks_diff_1k.jpg` | Tablas | Madera construida | Amal Kumar |

Cada archivo se descargó del CDN público de Poly Haven
(`.../Textures/jpg/1k/<slug>/<slug>_diff_1k.jpg`). Cada slug tiene también
`_nor_gl_1k.jpg` y `_rough_1k.jpg`, descargados el 30/11/2026. El `README.md` de la carpeta
tiene la URL de la ficha de cada material.

### Piedra · Poly Haven stone_tiles_02 + stone_tile_wall

El bloque de piedra era el único sin material externo: iba con un color plano y la tapa era
igual que las paredes. Se descargaron dos materiales CC0 de la misma autora para separar las
caras: losas irregulares en la tapa y sillería en las paredes.

| | |
|---|---|
| **Autora** | Charlotte Baglioni · [polyhaven.com](https://polyhaven.com/a/stone_tiles_02) |
| **Licencia** | **CC0 1.0** · [polyhaven.com/license](https://polyhaven.com/license) |
| **Fuente local** | `ExternalAssetsLibrary/PolyHaven_stone/` |
| **Formato** | Albedo, normal GL y rugosidad de 1024 × 1024 (JPG) |
| **Uso** | Bloque de piedra: `stone_tiles_02` en la tapa, `stone_tile_wall` en las paredes |

| Ficha | Archivos |
|---|---|
| [stone_tiles_02](https://polyhaven.com/a/stone_tiles_02) | `stone_tiles_02_diff_1k.jpg`, `_nor_gl_1k.jpg`, `_rough_1k.jpg` |
| [stone_tile_wall](https://polyhaven.com/a/stone_tile_wall) | `stone_tile_wall_diff_1k.jpg`, `_nor_gl_1k.jpg`, `_rough_1k.jpg` |

Se sirven a 512 px: `stone_tiles_02.jpg` y `stone_tile_wall.jpg` (albedo), sus `_normal.jpg`
y `_rough.jpg`. Los colores base del bloque son la media de cada textura: `#797971` en la
tapa y `#aca8a3` en las paredes.

### Metal oxidado del bloque de metal · ambientCG Metal038

La octava fila empezó con `metal_plate` de Poly Haven, pero esa textura es chapa diamantada
con pintura verde desconchada y óxido: en el bloque 3D leía como metal raro, no como hierro.
Poly Haven no tiene hierro limpio —su categoría de metal es toda chapa pintada u oxidada, y
la galvanizada (`galvanized_sheet_metal`) está en la bóveda de Patreon—, así que el metal
viene de ambientCG. `Metal038` es metal gris rayado y oxidado, así que el bloque se llama
**Metal oxidado** y no finge un hierro limpio.

| | |
|---|---|
| **Autor** | ambientCG · [Metal 038](https://ambientcg.com/view?id=Metal038) |
| **Licencia** | **CC0 1.0** · [docs.ambientcg.com/license](https://docs.ambientcg.com/license/) |
| **Fuente local** | `ExternalAssetsLibrary/ambientCG_metal038/` |
| **Formato** | Albedo, normal GL y rugosidad de 1024 × 1024 · paquete `1K-JPG` |
| **Uso** | Bloque de metal oxidado, en la tabla de la sección 01 |

Se copian esos tres mapas del zip y se sirven una miniatura de 256 px
(`public/assets/materials/metal038_thumb.jpg`) y los mapas normal y de rugosidad de 512 px. La
miniatura de `metal_plate` se retiró.

### Archivos servidos

La biblioteca de la sección 01 muestra la miniatura de cada material y la reutiliza como
mapa del bloque al desplegar su fila, así que se copian **ocho miniaturas de 256 × 256** (unos 120 KB en total), generadas desde los
originales:

- `public/assets/materials/<slug>_thumb.jpg` · `rock_boulder_dry`, `mossy_rock`,
  `brown_mud_leaves_01`, `leafy_grass`, `sand_01`, `bark_brown_01`, `wood_planks`,
  `metal038`.

Además se sirven a 512 px los dos albedos de piedra y **veinte mapas normal/rugosidad**: los
siete pares de Poly Haven, el par de `metal038` y los dos pares de piedra. Los originales de
1024, los mapas AO y los desplazamientos se quedan en `ExternalAssetsLibrary/` y no se sirven.

## 5. PhobicPaul · Low-poly (64x64) Textures

| | |
|---|---|
| **Autor** | PhobicPaul · [phobicpaul.itch.io](https://phobicpaul.itch.io/low-poly-64x64-textures) |
| **Licencia** | **CC0 1.0** · declarada en la ficha de itch.io y confirmada por el autor en los comentarios |
| **Fuente local** | `ExternalAssetsLibrary/PhobicPaul_lowpoly64/` |
| **Descarga** | itch.io, «Name your own price» a 0 $ · `low-poly.zip` (87 kB), 14/09/2023 |
| **Formato** | PNG de 64 × 64 · solo color, sin mapas PBR |
| **Uso** | Caras de los bloques del catálogo (tapa y paredes) |
| **Crédito** | No obligatorio; se acredita aquí y en el `README.md` de la carpeta |

Diez texturas pensadas para bloques y superficies de baja resolución; todas son caras de un
bloque del catálogo. El pack no trae archivo de licencia; `LICENSE.txt` de la carpeta documenta
la CC0 y la ficha original.

| Archivo en el pack | Material | Copia servida |
|---|---|---|
| `low-poly/texture grass 1.png` | Hierba | `pp_grass.png` |
| `low-poly/texture ground 1.png` | Tierra | `pp_ground.png` |
| `low-poly/texture rocks 1.png` | Roca | `pp_rocks.png` |
| `low-poly/texture metal 1.png` | Metal | `pp_metal.png` |
| `low-poly/wood texture.png` | Madera | `pp_wood.png` |
| `low-poly/texture ice 1.png` | Hielo | `pp_ice.png` |
| `low-poly/texture magma 1.png` | Magma | `pp_magma.png` |
| `low-poly/texture fabric 1.png` | Tela | `pp_fabric.png` |
| `low-poly/texture gem 1.png` | Gema | `pp_gem.png` |
| `low-poly/texture scales 1.png` | Escamas | `pp_scales.png` |

Las copias van a `public/assets/materials/pp_*.png` (unos 64 KB en total) porque la
biblioteca del taller las muestra como miniatura y como textura de cara en la ficha del
bloque. Estas diez caras no tienen normal ni rugosidad: cuando un bloque mezcla una cara de
1024 con una de 64, el PBR fino solo cubre la cara de 1024. Las variantes extra del pack
—`gem 3.0`, `gem 4.0`, `grass 3`, `metal 3`, `rocks 3`— se quedan en la biblioteca sin servir.

## 6. Audio

Todavía no hay assets de audio. **D8 · Sonido sigue bloqueado** hasta documentar pistas
con autor, licencia y URL. Este registro no desbloquea D8.

## 7. Kenney · UI Pack y Game Icons

Dos packs CC0 para la interfaz, en la biblioteca externa y **fuera del build**: no se sirve
ningún archivo y no hay piezas integradas todavía.

| | |
|---|---|
| **Autor** | Kenney · [kenney.nl](https://www.kenney.nl) |
| **Licencia** | **CC0 1.0** · `License.txt` / `license.txt` en cada carpeta |
| **Fuente local** | `ExternalAssetsLibrary/Kenney_UI_Pack/` y `ExternalAssetsLibrary/Kenney_Game_Icons/` |
| **Descarga** | 30/11/2026, distribución oficial de Kenney (kenney.nl); la misma ficha está en itch.io |
| **Fichas** | [UI Pack](https://kenney-assets.itch.io/ui-pack) · [Game Icons](https://kenney-assets.itch.io/game-icons) |

**UI Pack 2.0:** más de 400 sprites de paneles, botones, flechas, barras y controles en
cinco colores, dos tipografías y sonidos. **Game Icons:** 105 iconos de herramientas,
recursos y estados en PNG (1x y 2x, negro y blanco), hoja de sprites y SVG.

Se guardan como fuente para cuando la UI pase a imágenes. La ficha de selección de la plaza
se dibuja con CSS propio (`hud.css`) para conservar el corte a 45° y el trazo de 2 px;
ningún sprite de estos packs entra en el build.

## 8. KayKit · Dungeon Remastered 1.0

| | |
|---|---|
| **Autor** | Kay Lousberg · [kaylousberg.com](https://www.kaylousberg.com) |
| **Licencia** | **CC0 1.0** · `addons/kaykit_dungeon_remastered/Assets/LICENSE.txt` |
| **Versión** | Dungeon Remastered 1.0 · creación 13/03/2023 |
| **Fuente local** | `ExternalAssetsLibrary/KayKit_DungeonRemastered_1.0/` |
| **Descarga** | 01/12/2026, zip de `main` del repositorio oficial [KayKit-Game-Assets/KayKit-Dungeon-Remastered-1.0](https://github.com/KayKit-Game-Assets/KayKit-Dungeon-Remastered-1.0) |
| **Ficha** | [kaylousberg.itch.io/kaykit-dungeon-remastered](https://kaylousberg.itch.io/kaykit-dungeon-remastered) |
| **Formato** | **203 GLB** (`gltf/<pieza>.gltf.glb`) + 208 OBJ + atlas `texture/dungeon_texture.png` (1024 × 1024) |
| **Uso previsto** | Props de mobiliario, carga y menaje para el ajuar de la plaza (desde el Nv. 2) |
| **Crédito** | No obligatorio; se acredita aquí: “Kay Lousberg, kaylousberg.com” |

El zip de GitHub trae el pack como addon de Godot: `addons/kaykit_dungeon_remastered/Assets/`
con `gltf/`, `obj/`, `texture/` y la licencia. **No incluye FBX.** Cada `.gltf.glb` es un GLB
binario con el atlas de 1024 **embebido**, así que cada prop es un archivo autocontenido que
`GLTFLoader` carga sin textura externa. El pack de itch (1.1) es más nuevo; aquí está la 1.0
del repositorio, que es la que se ha descargado y medido.

Ningún archivo se copia a `public/assets/` todavía y ningún prop está integrado: los niveles
de la plaza siguen como estaban. El pack entra como fuente, como manda la regla 1.

### Cómo se midió el inventario

Las medidas salen de la caja envolvente real de cada GLB: se leen los `min`/`max` de los
accesores `POSITION`, se transforman con las matrices de nodo y se acumulan. Son unidades
del pack, en **Y-up**, con el pivote original del modelo. Para el tamaño final se aplica una
escala por pieza: el pack modela personajes de ~2,4 unidades y el colono mide 1,4, así que
la referencia es **0,55**: las piezas que en el pack son de proporción humana (sillas,
arcones, barriles) la usan con ajustes pequeños, y las que no (taburete, velas, banderolas,
menaje) llevan la escala que pide su medida final en la plaza.

### Almacenaje y carga

| Pieza | Uso previsto | Pack (an × al × fo) | Escala | Final (an × al × fo) |
|---|---|---|---|---|
| `chest` | Cofre del campamento y del ajuar de la plaza | 1,70 × 1,30 × 1,45 | 0,42 | 0,71 × 0,55 × 0,61 |
| `chest_gold` | Cofre dorado (misma malla) | 1,70 × 1,30 × 1,45 | 0,42 | 0,71 × 0,55 × 0,61 |
| `trunk_large_A` | Arcón grande | 1,50 × 1,00 × 1,30 | 0,55 | 0,83 × 0,55 × 0,72 |
| `trunk_medium_A` | Arcón medio | 0,95 × 0,73 × 0,88 | 0,55 | 0,52 × 0,40 × 0,48 |
| `trunk_small_A` | Arcón pequeño | 0,68 × 0,48 × 0,58 | 0,55 | 0,37 × 0,27 × 0,32 |
| `barrel_large` | Barril grande | 1,80 × 2,00 × 1,80 | 0,48 | 0,86 × 0,96 × 0,86 |
| `barrel_small` | Jardinera de la plaza (Nv. 2+) | 1,00 × 1,02 × 1,00 | 0,55 | 0,55 × 0,56 × 0,55 |
| `barrel_small_stack` | Dos barriles pequeños tumbados | 1,85 × 1,77 × 1,00 | 0,48 | 0,89 × 0,85 × 0,48 |
| `keg` | Tonel | 1,80 × 2,05 × 2,00 | 0,46 | 0,83 × 0,94 × 0,92 |
| `box_large` | Caja grande | 1,50 × 1,50 × 1,50 | 0,50 | 0,75 × 0,75 × 0,75 |
| `box_small` | Caja pequeña | 1,00 × 1,00 × 1,00 | 0,50 | 0,50 × 0,50 × 0,50 |
| `box_small_decorated` | Caja con tela | 1,49 × 1,48 × 1,49 | 0,50 | 0,75 × 0,74 × 0,75 |
| `crates_stacked` | Pila de cajas | 2,09 × 2,14 × 2,25 | 0,45 | 0,94 × 0,96 × 1,01 |

### Mobiliario

| Pieza | Uso previsto | Pack (an × al × fo) | Escala | Final (an × al × fo) |
|---|---|---|---|---|
| `table_small` | Mesita | 1,00 × 1,00 × 1,00 | 0,50 | 0,50 × 0,50 × 0,50 |
| `table_medium` | Mesa cuadrada | 2,00 × 1,00 × 2,00 | 0,50 | 1,00 × 0,50 × 1,00 |
| `table_long` | Mesa larga | 2,00 × 1,00 × 4,00 | 0,50 | 1,00 × 0,50 × 2,00 |
| `table_long_decorated_A` | Mesa servida | 2,06 × 1,89 × 4,00 | 0,50 | 1,03 × 0,94 × 2,00 |
| `chair` | Sillas de la plaza (Nv. 2+) | 0,75 × 1,23 × 0,75 | 0,55 | 0,41 × 0,68 × 0,41 |
| `stool` | Taburetes del campamento (Nv. 1) | 0,75 × 0,50 × 0,75 | 0,80 | 0,60 × 0,40 × 0,60 |

### Luz y fuego

| Pieza | Uso previsto | Pack (an × al × fo) | Escala | Final (an × al × fo) |
|---|---|---|---|---|
| `torch` | Antorcha apagada | 0,55 × 1,04 × 0,55 | 1,00 | 0,55 × 1,04 × 0,55 |
| `torch_lit` | Antorchas de la plaza (Nv. 7+) | 0,55 × 1,13 × 0,55 | 1,00 | 0,55 × 1,13 × 0,55 |
| `torch_mounted` | Antorcha de poste o pared | 0,55 × 1,06 × 0,62 | 1,00 | 0,55 × 1,06 × 0,62 |
| `candle` | Vela | 0,33 × 0,87 × 0,33 | 0,30 | 0,10 × 0,26 × 0,10 |
| `candle_triple` | Tres velas | 0,50 × 0,87 × 0,39 | 0,30 | 0,15 × 0,26 × 0,12 |

### Menaje y banderolas

| Pieza | Uso previsto | Pack (an × al × fo) | Escala | Final (an × al × fo) |
|---|---|---|---|---|
| `plate` | Plato | 0,97 × 0,13 × 0,97 | 0,30 | 0,29 × 0,04 × 0,29 |
| `plate_small` | Plato pequeño | 0,49 × 0,13 × 0,49 | 0,30 | 0,15 × 0,04 × 0,15 |
| `plate_stack` | Pila de platos | 1,00 × 0,56 × 1,00 | 0,30 | 0,30 × 0,17 × 0,30 |
| `plate_food_A` | Plato servido | 1,03 × 0,79 × 0,97 | 0,30 | 0,31 × 0,24 × 0,29 |
| `plate_food_B` | Plato con pan | 0,97 × 0,24 × 0,97 | 0,30 | 0,29 × 0,07 × 0,29 |
| `bottle_A_brown` | Botella pequeña | 0,37 × 0,89 × 0,37 | 0,30 | 0,11 × 0,27 × 0,11 |
| `bottle_C_brown` | Botella grande | 0,74 × 0,91 × 0,74 | 0,30 | 0,22 × 0,27 × 0,22 |
| `banner_blue` · `banner_brown` · `banner_green` | Remates de esquina y de los arcos (se usa `brown`) | 1,50 × 3,20 × 0,31 | 0,40 | 0,60 × 1,28 × 0,12 |
| `banner_shield_brown` | Banderola con escudo | 2,23 × 3,20 × 0,37 | 0,40 | 0,89 × 1,28 × 0,15 |
| `banner_triple_brown` | Tres banderolas | 3,70 × 3,20 × 0,36 | 0,40 | 1,48 × 1,28 × 0,14 |

### Anclaje

- **Regla general:** todas las piezas de suelo del inventario tienen el pivote en el centro de
  la huella y la base en **Y = 0** (desviación ≤ 0,002 en la medición). Se apoyan en
  `PLATFORM_Y` sin corrección y giran sobre Y en pasos de 90°.
- **Antorchas (`torch`, `torch_lit`):** el pivote está **0,395 por encima de la base**; al
  colocarlas hay que subirlas `0,395 × escala` o se hunden en la losa.
- **Antorcha de poste (`torch_mounted`):** pivote 0,381 sobre la base y **0,308 por delante**
  en Z; el mango queda hacia fuera del pilar donde se cuelga.
- **Banderolas (`banner_*`):** no se apoyan en el suelo. El pivote es el punto de montaje,
  0,531 por debajo del borde inferior de la tela y ~0,50–0,53 por detrás de ella; se cuelgan
  de un poste, un arco o una pared.
- Ninguna pieza del inventario tiene el pivote descentrado en X.
- **Orientación:** los GLB son Y-up y conservan el frente original del pack. El frente de
  mesas, sillas y cofres se comprueba al montar la primera pieza: la caja envolvente no lo
  dice.

Las piezas de este pack que ya entran en el juego son siete, todas copiadas a
`public/assets/plaza/` y normalizadas (centradas en X/Z y con la base en Y = 0), con su
atlas intacto:

| Archivo | Dónde se monta | Medida final |
|---|---|---|
| `bed_decorated.glb` | Las dos camas del Nv. 1 | 2 de largo |
| `chest.glb` | Cofre del campamento y cofres del ajuar | 0,72 de largo |
| `chair.glb` | Sillas alrededor de la hoguera (Nv. 2+) | 0,41 de ancho |
| `stool.glb` | Taburetes del campamento (Nv. 1) | 0,60 de ancho |
| `torch_lit.glb` | Antorchas de la plaza (Nv. 7+) | 0,55 de ancho |
| `barrel_small.glb` | Jardineras de la plaza (Nv. 2+) | 0,55 de ancho |
| `Bush_1_C_Color1.gltf` | Arbusto de las jardineras (Nv. 2+), del Forest Nature Pack | 0,72 de ancho · 0,48 de alto |
| `banner_brown.glb` | Remates de esquina y de los arcos (Nv. 7+) | 0,60 × 1,28 |

El cofre se reutiliza en el ajuar de los niveles siguientes, y las sillas sustituyen a los
bancos de `box` y `cube`, los taburetes al taburete de tres patas y las antorchas a los
faroles de poste con cabeza emisiva: esos tres muebles propios ya no se componen. El
barril sustituye al pedestal de piedra de las macetas —el cono de musgo del pack modular lo
sustituye el arbusto `Bush_1_C` del Forest Nature Pack (§11)— y la banderola al mástil y la
esfera de los remates. El frente del cofre es +Z en el pack, el mismo que usan los constructores con
`rotation.y`, comprobado sobre la malla: la cerradura sobresale de ese lado.

La banderola es la única pieza del pack con el pivote fuera de la base: queda **0,531**
por debajo de la tela, así que al colgarla se mide su caja y se coloca por el borde
superior, no por el pivote. El resto del inventario se apoya en Y = 0 sin corrección.

### Qué queda fuera (por ahora)

- **Arquitectura de mazmorra:** `wall_*`, `floor_*`, `barrier_*`, `stairs_*`, `pillar`,
  `column`, `rubble_*`. Sirven para otra cosa (edificios y ruinas), no para el ajuar de la
  plaza, y muchas son de 4 unidades o más.
- **Monedas y llaves:** `coin*`, `key`, `keyring*`; son piezas de HUD o de botín, no del
  suelo de la plaza.
- **Estanterías de pared** (`shelves`, `shelf_small`, `shelf_large`): interiores, con el
  pivote desplazado; se revisarán cuando haya edificios.
- **Banderolas de otros colores:** el pack trae 42 (7 patrones × 6 colores) y solo se sirve
  `banner_brown`; el resto queda en la librería por si cambia la paleta.
- **Trampas** (`floor_tile_big_spikes`): fuera del alcance de la plaza.

### Pendiente antes de integrar

- Probar **una** pieza con el atlas tal cual y **otra** aplanada a la paleta del proyecto
  (piedra/madera) para decidir el acabado antes de comprometer el catálogo.
- Confirmar el frente de mesas y sillas en la primera colocación.
- Decidir qué props entran en el Nv. 2 y en qué ángulos y radios; eso se planifica en
  `plaza.md`, no en esta ficha.

## 9. KayKit · Resource Bits 1.0

| | |
|---|---|
| **Autor** | Kay Lousberg (KayKit) |
| **Licencia** | **CC0 1.0** · el autor pide no revender copias sin modificar |
| **Fuente** | [kaylousberg.itch.io/resource-bits](https://kaylousberg.itch.io/resource-bits) |
| **Fuente local** | `ExternalAssetsLibrary/KayKit_ResourceBits_1.0/` |
| **Versión** | 1.0 FREE · zip de 8,1 MB |
| **Formato** | 76 modelos en `.gltf` + `.bin`, `.fbx` y `.obj`; atlas `resource_bits_texture.png` de 1024 |
| **Uso** | Recursos y materiales: madera, piedra, metales, telas y combustible |

Descargado el 2026-12-01 desde la ficha de itch.io (paquete gratuito). El zip trae 152 FBX,
76 glTF con su `.bin`, 76 OBJ y el atlas. La carpeta se queda entera en
`ExternalAssetsLibrary/` y solo se sirve a `public/assets/plaza/` lo que la plaza usa, junto
con el atlas que comparten todas las piezas del pack.

### Piezas que ya se usan

| Pieza | Uso | Pack (an × al × fo) | Escala | Final |
|---|---|---|---|---|
| `Wood_Log_Stack` | Pila de leña del campamento (Nv. 1) | 1,68 × 1,50 × 1,50 | 0,55 | 0,92 × 0,82 × 0,82 |

Se copian a `public/assets/plaza/` el `.gltf`, su `.bin` y `resource_bits_texture.png`, que
el glTF referencia por nombre: se carga con el mismo `loadPlazaProp()` que el resto y se
normaliza igual (centrado en X/Z, base en Y = 0). La pila de leña sustituye a los tres
troncos de `cube` del campamento.

`Stone_Chunks_Small` se usó para el anillo de la hoguera y ya no se sirve: el hogar es el
`campfire.glb` de Quaternius (sección 10), que trae las rocas y los troncos ya montados y
pegados al fuego. Las rocas siguen en la librería por si vuelven a hacer falta.

### Candidatas para seguir sustituyendo

- `Wood_Planks_Stack_*` y `Pallet_Wood`: tablones y palés, para bancos de obra y almacenes.
- `Stone_Bricks_Stack_*`: sillares para el muro de contención y los futuros edificios.
- `Iron_*`, `Copper_*`, `Silver_*` y `Gold_*`: pepitas y lingotes, para el inventario y el
  HUD de recursos.
- `Textiles_*`, `Fuel_*` y `Parts_*`: telas, barriles de combustible y piezas sueltas.
- El pack **no** trae plantas, jardineras ni remates: las macetas son un barril de KayKit
  Dungeon con el arbusto `Bush_1_C` del Forest Nature Pack (§11) encima, y los remates de
  esquina son banderolas del mismo pack Dungeon. De momento solo se sirve ese arbusto de
  §11: los árboles, la hierba y las rocas siguen en la librería.

## 10. Quaternius · Bonfire

| | |
|---|---|
| **Autor** | Quaternius · [quaternius.com](https://quaternius.com) |
| **Licencia** | **CC0 1.0** · declarada en la ficha del modelo |
| **Fuente** | [poly.pizza/m/Azj9hJwwwG](https://poly.pizza/m/Azj9hJwwwG) · «Bonfire», GLTF |
| **Descarga** | 01/12/2026, GLB directo de la ficha (no requiere cuenta) |
| **Fuente local** | `campfire.glb` directamente en `public/assets/plaza/` |
| **Formato** | un GLB autocontenido de 30 KB, sin texturas: cuatro materiales planos (dos maderas y dos piedras) |
| **Uso** | Hogar de la hoguera de la plaza (Nv. 1–10) |
| **Crédito** | No obligatorio; se acredita aquí: «Quaternius, quaternius.com» |

Una sola malla con el anillo de rocas y los troncos cruzados dentro, ya compuesta: no hay
que repartir ocho rocas a un radio ni cruzar tres troncos. Se normaliza como el resto de
props (centrada en X/Z, base en Y = 0) y se escala a **1,45** de ancho: queda en
1,45 × 0,40 × 1,29. El pivote del pack está 0,119 por debajo de la base y ese ajuste vive
en la posición del envoltorio, así que al clonarlo se **suma** la altura de montaje.

Las llamas, el halo y la luz de punto no vienen del GLB: son del proyecto, porque son la
única animación de la plaza. El mismo autor tiene un segundo modelo, «Bonfire_Fire»
(troncos con llama facetada), que no se usa: la llama está fusionada con los troncos en una
sola malla y no se puede animar sin separarla por material.

Medido en escena: base en Y = 2,00 sobre la plataforma, 1,45 de ancho y 0,40 de alto; el
aro de brasas y las sillas quedan fuera. Si `campfire.glb` no carga, la hoguera cae al
anillo de ocho cubos de `cube.fbx` a 0,85 de radio.

## 11. KayKit · Forest Nature Pack 1.0 FREE

| | |
|---|---|
| **Autor** | Kay Lousberg (KayKit) · [kaylousberg.com](https://www.kaylousberg.com) |
| **Licencia** | **CC0 1.0** · el autor pide no revender copias sin modificar |
| **Fuente** | [kaylousberg.itch.io/kaykit-forest](https://kaylousberg.itch.io/kaykit-forest) |
| **Descarga** | 01/12/2026, paquete **FREE** de itch.io (zip de 6,4 MB) |
| **Fuente local** | `ExternalAssetsLibrary/KayKit_ForestNaturePack_1.0_FREE/` |
| **Versión** | Forest Nature Pack 1.0 FREE · creación 29/04/2025 |
| **Formato** | **105 modelos** en `.gltf` + `.bin`, 105 OBJ con su `.mtl` y 210 FBX; atlas `forest_texture.png` de 1024 (48,7 KB) |
| **Contacto** | `KayKit_Forest_Nature_Pack_1.0_FREE/contents.png` |
| **Crédito** | No obligatorio; se acredita aquí: «Kay Lousberg, kaylousberg.com» |

Dentro del zip todo cuelga de `KayKit_Forest_Nature_Pack_1.0_FREE/`: `Assets/gltf/`,
`Assets/obj/`, `Assets/fbx/`, `Assets/fbx(unity)/`, `Textures/`, `Samples/` y `License.txt`.
Los glTF son de texto (`Khronos glTF Blender I/O v3.4.50`) y **cada archivo es un nodo con
una malla y un solo material**, `forest`, cuyo `baseColorTexture` apunta a
`forest_texture.png` por nombre: se sirve el `.gltf` con su `.bin` **y** el atlas, como el
pack de Resource Bits. Metálico 0, rugosidad 0,6, sin canal alfa.

Del pack se sirve **una sola pieza**: `Bush_1_C_Color1` —el arbusto de las jardineras— con
su `.bin` y `forest_texture.png`. El resto sigue en la librería: la plaza todavía no tiene
árboles.

### Qué trae (105 modelos)

| Familia | Modelos | Piezas | Escala del pack (an × al × fo) |
|---|---|---|---|
| Árboles | 20 | `Tree_1_*` (3), `Tree_2_*` (5), `Tree_3_*` (3), `Tree_4_*` (3), `Tree_Bare_1_*` (3), `Tree_Bare_2_*` (3) | 1,13 – 6,69 × 2,86 – 10,77 |
| Arbustos | 22 | `Bush_1_*` (7), `Bush_2_*` (6), `Bush_3_*` (3), `Bush_4_*` (6) | 0,27 – 3,39 × 0,23 – 1,79 |
| Hierba | 20 | `Grass_1_*` y `Grass_2_*`: cuatro matas cada una en dos variantes (normal y `Singlesided`) más `Grass_*_Mesh` | 0,16 – 1,10 × 0,52 – 0,94 |
| Rocas | 43 | `Rock_1_*` (17), `Rock_2_*` (8), `Rock_3_*` (18) | 0,22 – 5,16 × 0,22 – 4,58 |

Todas las piezas son **Color1**: el gratuito trae una sola paleta. Las siete variantes de
color restantes, los árboles y rocas extra y el terreno modular están en la versión
**EXTRA** (81 MB, de pago), que no se descarga.

### Medidas y anclaje

- **Módulos:** un archivo = un nodo = una malla = un material, así que cada pieza cuenta
  como **un módulo**, como el resto de la librería.
- **Base en Y = 0, sin corrección:** `Rock_1_*` y `Rock_2_*` apoyan solas; `Rock_2_A` es la
  más pequeña de todas, 0,22 de cubo.
- **Base por debajo de 0 (hay que subirlas):** `Rock_3_*` de **−0,47 a −1,74** —el pivote
  está metido en la roca, pensado para enterrarla—, los árboles de **−0,26 a −0,46** y las
  matas de hierba de **−0,02 a −0,06**. Los arbustos van de −0,03 a 0.
- **Centrado:** ninguna pieza se centra sola en X/Z; se normalizan al copiarlas, con el
  mismo criterio que los props de la plaza (centro en X/Z, base en Y = 0).
- **Hierba:** el material no declara `doubleSided`, así que la variante `Singlesided` —la
  mitad de triángulos, 14 frente a 44 en `Grass_1_A`— se ve desde una sola cara y sirve
  para shaders de hierba, no para colocarla a pelo. `Grass_*_Mesh` viene sin material.

### Escala

El pack modela en la unidad de KayKit (personajes de ~2,4; el colono mide 1,4), así que la
referencia de **0,55** sirve: `Tree_1_A` queda en 1,75 × 2,29 × 1,79 y `Tree_4_C` —el más
alto, 10,77— en 2,06 × 5,92 × 1,58. Aun así, la escala de los árboles depende de dónde se
planteen y se decide en `plaza.md` al colocarlos, no aquí.

### Candidatas para seguir sustituyendo

- **Árboles:** la plaza no tiene ninguno. `Tree_1_*` y `Tree_2_*` son de copa ancha,
  `Tree_3_*` redondos, `Tree_4_*` estrechos y altos (tipo abeto) y los `Tree_Bare_*` los
  únicos sin hoja: masa forestal para el borde de la plataforma y el terreno de fuera.
- **Arbustos:** el pack **sí trae plantas**, al contrario que Dungeon y Resource Bits.
  `Bush_1_C` (1,20 × 0,81) es ya el arbusto de las jardineras, normalizado a 0,72 de ancho
  y hundido 0,12 en la boca del barril; `Bush_2_*` y `Bush_4_*` quedan para macetas y
  jardineras nuevas, y `Bush_3_*` —el más grande, hasta 3,39— para el borde de la plaza.
- **Rocas:** `Rock_1_G` (1,75 × 1,87 × 1,65) y `Rock_2_E` (3,17 × 2,86 × 3,31) para el borde
  de la plataforma y las laderas; el hogar de la hoguera sigue siendo `campfire.glb` (§10),
  que ya trae sus piedras.
- **Hierba:** `Grass_1_*` (matas de 0,3 – 1,1 de ancho) y `Grass_2_*` (más altas) para el
  suelo; si entran muchas, con `InstancedMesh` y no con un clon por mata.

### Qué queda fuera (por ahora)

- **Terreno modular, árboles y rocas extra y las siete paletas restantes:** solo en EXTRA.
- `Grass_*_Mesh`: malla sin material, pensada para un shader de hierba propio.
- Los OBJ/MTL y los FBX: se queda el glTF, que es el que carga el proyecto.

### Integración

- `Bush_1_C_Color1` es la primera pieza del pack que entra en el juego: el arbusto de las
  jardineras de la plaza desde el Nv. 2, con el barril `barrel_small.glb` de KayKit Dungeon
  como maceta. Se carga con `loadPlazaProp("bush")`, igual que el resto de props.
- Se copian el `.gltf`, su `.bin` **y** `forest_texture.png`: el glTF referencia el atlas
  por nombre y sin él la pieza sale sin color.
- Normalizado a **0,72** de ancho: 0,72 × 0,48 × 0,72. Base en Y = 0 tras la normalización,
  así que se apoya sobre el borde del barril (0,56) hundido **0,12**.

### Pendiente antes de integrar el resto

- Decidir dónde se plantan los árboles —fuera de la plataforma o dentro— y a qué escala;
  eso se planifica en `plaza.md`.
- Probar cada pieza nueva en escena antes de comprometer el catálogo, como pide la regla 4.

## 12. Reglas de mantenimiento

1. Copiar solo los archivos que el build necesita; no duplicar la librería entera.
2. Anotar versión, autor, licencia y URL antes de integrar.
3. Mantener el fallback procedural si el asset es asíncrono.
4. Revisar el asset en un banco antes de montarlo en el juego.
5. Ningún asset sin licencia verificada pasa a una versión publicada.
5. Si se cambia escala u orientación, anotarlo aquí y en el changelog.
