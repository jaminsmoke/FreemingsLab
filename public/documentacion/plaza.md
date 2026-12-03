# Freemings — La plaza principal

> Ficha del asset **plaza principal**, con diez variantes documentadas (2026-11-29).
> Describe forma, piezas, materiales y escala. La progresión y la economía no forman
> parte de esta ficha. Vista: [El taller · El pueblo](../index.html#pueblo-plaza).

## 1. Qué es

La plaza principal es el **elemento principal del pueblo** y el punto por el que empieza
su construcción. Reúne el centro del asentamiento: una plataforma abierta con la hoguera
en el medio, cuatro accesos y sitio para rodearla.

No es una pantalla de menú, un nivel de rescate ni una simulación. En el taller es una
pieza visual: se orbita, se acerca y se observa. El taller monta el asset en su propia
escena de laboratorio y no muestra estado de ninguna partida. Las mecánicas que usen esta
pieza —recursos, mejoras, población— se documentarán aparte cuando estén consensuadas.

## 2. Alcance actual

| | |
|---|---|
| **Variantes documentadas** | Nv. 1 a Nv. 10 |
| **Huella** | 12 × 12 en Nv. 1 → 20 × 20 desde Nv. 8 |
| **Plataforma** | 2 unidades de alto |
| **Barandilla** | 1,5 → 2 unidades sobre la plataforma |
| **Accesos** | 4, una por lado (rampa en el Nv. 1; escalera simple, ancha o con peldaño desde el Nv. 2) |
| **Piezas** | De 64 (Nv. 1) a 272 módulos según la variante |
| **Materiales** | Bloques del catálogo: piedra (tapa y pared) y tablón |
| **Dónde se ve** | `docs/taller/index.html#pueblo-plaza` · «Plaza principal» |

Solo existe **una plaza** con diez variantes de forma. Las variantes no son niveles de
partida: describen cómo crece el asset, no cuánto cuesta ni cuándo se desbloquea.

## 3b. Niveles visuales

El crecimiento se resolvió con una **especificación por nivel** (`PLAZA_LEVELS` en
`src/game/pueblo/plaza.ts`): cada constructor recibe la variante y coloca sus piezas
según la especificación. Las variantes son datos: añadir o mover una no reescribe los
constructores, solo la tabla.

Hay **diez niveles**. La dirección acordada es crecer sobre todo en **densidad y altura**
con algo de **huella**, y que cada subida toque también el interior: no solo el borde.
La huella va 12 → 14 → 16 → 18 → 20 y se detiene ahí: **20 × 20 es el tamaño final
previsto**, con las esquinas a 14,1 del centro.

Los **Nv. 3–10 están en preview**: su tabla es un diseño provisional y cambiará al ajustar
los niveles anteriores. Se pueden visitar en el taller, pero en la ficha salen marcados
como **«Preview»**, con el coste «en diseño», y la subida desde el Nv. 2 queda bloqueada.
La progresión afinada —y los costes— es por ahora la del **Nv. 1 → Nv. 2**.

| Nv. | Lectura | Huella | Estructura | Interior |
|---|---|---|---|---|
| 1 | Hoguera | 12 × 12 | Sin barandilla, 4 rampas de madera | Hoguera, dos camas, cofre, dos taburetes, tres pilas de leña y mesa |
| 2 | Esquinas | 14 × 14 | Escaleras en los accesos, pilares y arranques de cerca en las cuatro esquinas | 2 sillas, 3 macetas |
| 3 | Puertas | 14 × 14 | Postes y arcos en los accesos, remate sobre las esquinas | 8 sillas, 2 cofres |
| 4 | Estrado | 16 × 16 | Cerca completa | Estrado 6 × 6, aro de brasas, hoguera mayor |
| 5 | Columnata | 16 × 16 | Columnata de 8 con vigas | Anillo interior cubierto |
| 6 | Atrios | 18 × 18 | Accesos más anchos | 10 sillas, 6 macetas |
| 7 | Faroles | 18 × 18 | — | 8 antorchas, 4 banderolas, 2 aros, 10 sillas |
| 8 | Escalinata | 20 × 20 | Peldaño de llegada | Estrado de dos alturas, 12 sillas |
| 9 | Torres | 20 × 20 | Capiteles de esquina, 8 banderolas | 8 macetas |
| 10 | Plaza mayor | 20 × 20 | Columnata de 12, barandilla completa | 3 aros de brasas, todo lo anterior |

Cómo leer la tabla: la **estructura** es la huella, los accesos, la barandilla, las
esquinas y la columnata; el **interior** son sillas, cofres, hoguera, estrado, macetas,
antorchas y banderolas de remate. Un nivel puede repetir huella y cambiar solo por dentro, que es justo
lo que se buscaba. El **cofre del campamento** se conserva desde el Nv. 1; el Nv. 2 no
añade cofres de ajuar. Los dos cofres de ajuar entran en el Nv. 3 y se mantienen en las
variantes siguientes; la tabla solo anota lo que añade cada una.

Lo que **no** define esta tabla: cuánto cuesta cada variante, qué recursos consume,
cuándo se sube y qué desbloquea. Eso pertenece a las mecánicas, que se documentarán
aparte cuando estén decididas.

### Subir de nivel

En el pueblo, pulsar la plaza abre su ficha: nivel actual, nivel siguiente, huella y
**requisito**. De momento solo está decidido el paso al **Nv. 2: madera 30**.

- La madera sale de las expediciones: **El desfiladero** da +8 por partida completada.
- El botón de subir exige la **obra del nivel completa** y la madera del paso; si falta
  cualquiera de las dos, queda desactivado y la ficha dice cuánto falta.
- Al subir, se descuenta la madera y la escena remonta la plaza con la variante nueva;
  no hay pantalla de carga intermedia.
- El nivel de la plaza se guarda en `freemings.progress.v2`, así que se conserva al
  recargar. La madera todavía es de sesión: se reinicia con la página.
- Los costes del Nv. 3 en adelante están **sin decidir** y la ficha lo dice en lugar de
  inventar una cifra.

La ficha de selección se monta en los dos sitios desde `src/game/pueblo/plaza-panel.ts`,
con tres pestañas: resumen, subir de nivel y niveles. El árbol de niveles encadena los
diez niveles y marca cada uno como hecho, actual, disponible, preview o bloqueado; el
Nv. 2 cuesta 30 de madera y los Nv. 3–10, todavía en diseño, aparecen como **Preview**
con la subida bloqueada. En el
juego, tocar la plaza abre la ficha como diálogo (`.pueblo-select.is-dialog`); en el
taller es una tarjeta del HUD, en la subsección **Selección**, con madera de laboratorio.
Los **puntos de progreso** no son este árbol: son una mecánica aparte, todavía sin
definir, y no se simulan en la ficha.

La pestaña **Subir de nivel** enseña, con miniaturas, **qué entra en el nivel siguiente**:
cada pieza con su cantidad, su grupo (estructura, ajuar o campamento) y una etiqueta que
distingue la que es **nueva** de la que **cambia** de cantidad o de tipo. Debajo, «Deja de
estar» solo lista las **bajas declaradas** (hoy ninguna: el campamento del Nv. 1 se
conserva en el 2.0) y «Se conserva» los props que siguen sin repetirse en la tabla. Las
listas no se mantienen a mano: salen de `PLAZA_LEVELS` con `plazaUpgradePieces()`,
`plazaUpgradeCarriedRows()` y `plazaUpgradeRetiredRows()` (`src/game/pueblo/plaza-assets.ts`),
así que la ficha no puede desviarse de lo que monta la escena. El **resumen** lleva una
tira de esas miniaturas junto al paso siguiente, y el **árbol de niveles** repite cuatro
por nivel, con el resto resumido en «+N».

Las miniaturas son las mismas de la galería de assets (`renderPlazaAssetPreview`):
plantillas FBX y props ya normalizados, sin dibujos aparte. Si una no llega a tiempo, la
ficha deja el nombre de la pieza en su sitio.

El **Nv. 2** añade el primer ajuar de la plaza —dos sillas y tres macetas— y arranca la
cerca con los cuatro pilares de esquina y un tramo corto a cada lado, sin cerrar los
accesos. Las dos sillas van en los lados libres de la mesa de campaña, que ya tiene dos
taburetes en los extremos, y miran a la mesa (el frente del modelo es −X), para no rodear
la hoguera ni amontonar asientos; las tres
macetas ocupan las esquinas noroeste, suroeste y sureste, y la noreste se deja libre porque
la ocupa el bloque de camas. No añade cofres de ajuar: el cofre del campamento se
conserva. Las sillas son `chair.glb` de KayKit Dungeon, no piezas compuestas con `box` y
`cube`; los cofres de ajuar, `chest.glb`. Las macetas son `barrel_small.glb` del mismo pack
con un arbusto `Bush_1_C` del Forest Nature Pack encima: la planta es geometría del pack,
no el cono de musgo que se componía antes. Los tramos de cerca de las esquinas se centran
en el eje del pilar, no en su borde exterior, y giran para que la **tabla de apoyo** quede
siempre del lado del pilar y no en el extremo voladizo.

En el **Nv. 2**, si las **sillas** están construidas, son los asientos que usa el idle:
los dos Freemings se sientan en ellas mirando a la mesa. Si todavía no están, siguen
ocupando los **taburetes heredados** del Nv. 1; sin ninguno de los dos, pasean por la
plaza. Las sillas de los niveles siguientes, alrededor de la hoguera, no entran todavía
en esa regla de vida.

### Obra por piezas

Cada nivel no está terminado al subir: la **estructura** —losas, muro, accesos, cerca y
columnata— llega con la subida y **no se hereda**, porque cambia con el nivel. Los **props**
—hoguera, camas, cofre, taburetes, leña, sillas, cofres, macetas…— son los que se construyen
y se conservan. El Nv. 1 empieza con la **hoguera puesta** (estado 1.0, viene de serie) y
solo hay que levantar el campamento (1.1–1.6); al completarlo se desbloquea el Nv. 2, que
arranca en **2.0 = 1.6**: los mismos props del Nv. 1 más la estructura nueva. A partir de
ahí se sigue avanzando con los props del nivel (2.1, 2.2…).

- La lista de obra sale de la misma especificación que la escena (`plazaBuildSteps()` en
  `src/game/pueblo/plaza-build.ts`): filtra las filas de ajuar y campamento de
  `plazaAssetRows()`, así que no hay una tabla paralela que se pueda desviar. Lista **todo
  el ajuar del nivel**, no solo lo que cambia, para que el taller pueda enseñarlo desde
  cero muebles. En el juego, los props construidos en niveles anteriores se **heredan** y
  cuentan como hechos: al subir solo se cobra lo que falta. Los props que la tabla del
  nivel nuevo no repite —el campamento en el Nv. 2— **siguen montados**: la ausencia en la
  tabla no es una retirada.
- Los costes son de primera pasada y **solo en madera**, el único recurso con fuente
  decidida: la hoguera viene **de serie** (0) y el campamento cuesta camas 6, cofre del
  campamento 2, **taburete izquierdo 1 + taburete derecho 1**, leña 1 y mesa de campaña 3
  (14 pendientes; la hoguera no cuenta como paso). Las familias que crecen con el nivel se cobran por pieza: 1 por silla, 2
  por cofre, 1 por maceta, 1 por losa de estrado, 2 por aro de brasas, 1 por antorcha y 1
  por banderola. La piedra y el musgo siguen en el inventario pero no se cobran: no hay
  cantera ni recolección decididas, y bloquear la obra con ellos dejaría la plaza sin
  salida.
- La barra de obra y las tarjetas con miniatura viven en la pestaña **Subir de nivel** de
  la ficha. Cada tarjeta dice cantidad, coste y estado: «Construir» o «Faltan N» si está
  pendiente, **«Construida»** si se levantó en este nivel y **«Heredada»** si se conserva
  del anterior. La hoguera (1.0) no es una tarjeta de obra: viene montada de inicio. El botón de subir
  sigue desactivado hasta completar la obra y tener la madera del paso.
- Una pieza **no desaparece** por no estar en la tabla del nivel siguiente: las bajas se
  declaran en `PLAZA_RETIRED` (`plaza-assets.ts`) y las filtran el guardado, el taller y
  la escena con `plazaRetiredIds(level)`. La primera baja es la **leña**: en el Nv. 2 se
  retira y su sitio lo ocupan las vallas y los pilares. Todo lo demás se conserva y la
  ficha lo dice («Del Nv. 1 se conservan: …»); lo retirado aparece como «no continúan».
  Los cambios se detectan por id: si una pieza conserva el id, la tarjeta la marca
  «Cambia»; si se sustituye por otra distinta, habrá que declarar el reemplazo.
- Como el ajuar se hereda, un nivel cuya novedad es solo estructural —el **Nv. 5**, con
  la columnata— nace con la barra completa en el juego: no hay nada nuevo que cobrar. La
  ficha no finge una obra que el jugador ya hizo.
- La escena monta solo lo construido: `createPlazaGroup(level, built)` y
  `createPlazaScene(level, built)`. Sin lista se monta la variante completa, que es lo que
  usan las fichas y las vistas antiguas. La hoguera apagada no añade llamas ni luz.
- El taller añade un **selector de obra** junto a los niveles. Arranca en lo **heredado**
  del nivel anterior y puede bajarse a cero para ver la variante vacía: de ningún mueble a
  todos los del nivel. Al **volver a un nivel** la herencia se recalcula con la obra actual
  de los anteriores, así que si vacías el Nv. 1 el Nv. 2 deja de heredar la hoguera y
  conserva lo construido allí. El campamento heredado se queda montado aunque el selector
  baje a cero, porque no es mueble del nivel nuevo. Las tarjetas de la ficha también
  construyen, con la madera de laboratorio. Los **módulos** del taller bajan al quitar muebles, así que los recuentos
  completos de la tabla (64, 103, 214 y 272) son los de la variante terminada.
- El guardado (`freemings.progress.v2`) añade `plazaBuilt` con los ids construidos por
  nivel. Un guardado anterior a esta tabla se migra a la hoguera (1.0): en la versión
  anterior el campamento venía montado de serie y no lo había levantado el jugador, así
  que no se da por construido. Una partida nueva empieza igual, con la hoguera (1.0).
- La obra del Nv. 1 se numera por estados: **1.0** hoguera de serie, **1.1** camas, **1.2**
  cofre del campamento, **1.3** taburete izquierdo, **1.4** taburete derecho, **1.5** leña
  y **1.6** mesa de campaña, que cierra el nivel. La hoguera no aparece como tarjeta: es
  el estado base **1.0**. El orden se puede repartir cuando se revise el conjunto; las
  cifras de coste son las de esta primera pasada.

### Consecuencias técnicas del tamaño final

- La meseta llana del pueblo se amplió hasta radio 16 para que la plaza de 20 × 20
apoye entera en suelo plano.
- La caja de niebla del claro crece con la plaza montada, así que las esquinas de un
nivel alto no quedan dentro de la niebla.
- Los muros de la base se reparten en tramos iguales según la huella: cualquier nivel
queda cerrado sin huecos ni solapes.
- La barandilla mide cada tramo de poste a pilar, así que sigue pegada en todos los
tamaños.

### Assets por variante

Cada variante tiene su **galería de fichas** en el taller (`#pueblo-plaza`, bajo la
escena), agrupada en estructura, ajuar y campamento. Cada ficha lleva una **miniatura 3D**
de la pieza, el nombre, el modelo (`ground.fbx`, `bed_decorated.glb`, `box` + `cube`…), la
cantidad, el **material del juego** del que sale su superficie —el bloque con su id
(`Piedra · pared (freemings_stone)`), la textura del modelo o el color de la plaza— y una
ficha breve; el coste dice «por definir» porque la economía no está decidida.

Las miniaturas no son dibujos aparte: se renderizan con las **mismas plantillas FBX
normalizadas, la misma cama GLB y la misma paleta** que el montaje (`PLAZA_COLORS`, en
`plaza.ts`). Un único `WebGLRenderer` de 256 × 192 dibuja los assets en serie y los guarda
como data URL por id, así que cambiar de nivel no abre un contexto por ficha ni vuelve a
renderizar lo que ya se vio. Las
cantidades no se recalculan aparte: los tramos de muro, las losas del estrado y los
módulos de cerca salen de las mismas funciones que usa el montaje (`plazaWallSegments`,
`plazaDaisSpots` y `plazaRailModules`, en `plaza.ts`), y el resto de contadores sale de
`PLAZA_LEVELS`. Lo que cambia respecto al nivel anterior se marca «Nuevo».


## 3. Lo que hay en el Nv. 1

- **Plataforma de piedra:** 36 losas de 2 × 2 en el Nv. 1 (49 en el Nv. 2), sin tarima
  superpuesta. Son 6 losas por lado: 12 × 12 unidades. El losado va con la **tapa** del
  bloque de piedra (`stone`, `stone_tiles_02`), la misma losa irregular del terreno; el
  muro enseña la cara de **pared**, así que losado y sillería no comparten dibujo. El
  estrado y los capiteles también son de piedra.
- **Base:** muro de contención de 2 unidades en los cuatro lados, con juntas entre
  piezas, bloques de esquina y un núcleo interior oculto que cierra la base.
- **Cuatro rampas de madera:** una en cada punto cardinal, de 2,4 de ancho y 3 de fondo, con
  el **tablón** (`planks`, tapa). Son de madera porque el Nv. 1 todavía es un campamento y se
  entra andando. Las escaleras de piedra llegan con el Nv. 2.
- **Sin barandilla:** el Nv. 1 es una plataforma abierta. En el Nv. 2 llegan los cuatro
  pilares de esquina y un arranque corto de cerca hacia cada lado; los postes y arcos de
  los accesos, en el Nv. 3; la cerca completa, en el Nv. 4. Los muros de esquina se
  cierran con bloques de 1 × 2 × 1.
- **Hoguera:** el hogar es `campfire.glb` (Quaternius, CC0): anillo de rocas con los
troncos cruzados dentro, 1,45 de ancho y 0,40 de alto, todo en una pieza. Encima van las
llamas animadas, el halo y la luz, que siguen siendo del proyecto porque son la única
animación de la plaza. Las rocas vienen pegadas a los troncos, así que no hay que
decidir a qué radio se pone el anillo.
- **Campamento de dos:** dos camas `bed_decorated` juntas en el bloque este, formando un
  cuadro de descanso; un cofre `chest.glb` en el borde este, lejos de las camas; dos
  taburetes junto a la hoguera, una mesa de campaña entre ellos y **tres pilas de leña**
  `Wood_Log_Stack.gltf` en las esquinas noroeste, suroeste y sureste, en diagonal. La
  esquina noreste la ocupa el bloque de camas. En el Nv. 2 la leña **se retira**: su sitio
  lo ocupan las vallas y los pilares de las esquinas. Es lo justo para los dos Freemings
  con los que empieza la partida; dormir y guardar todavía no son mecánica.

El Nv. 1 es el campamento: la hoguera y lo justo para vivir, sin barandilla, musgo, sillas
ni macetas.
El ajuar de la plaza empieza en el Nv. 2, que añade los dos primeros cofres del ajuar y las
sillas, además del arranque de cerca en las esquinas. La
composición es deliberadamente abierta: no hay edificios secundarios, cubiertas ni
mecánicas escondidas dentro de la plaza.

## 4. Construcción modular

La geometría viene del pack **Free 3D Modular Game Assets For Prototyping**, de Raphael
Gonçalves (Rgsdev), publicado como **CC0 1.0**. La ficha completa —autor, licencia,
archivos y decisiones de escala— está en [assets.md](assets.md).

### Escala

- El FBX usa **100 unidades = 1 unidad de juego**.
- Cada pieza se normaliza al cargarla: se centra en X/Z, se apoya en Y = 0 y se escala
  a **0,01**.
- La plaza se compone sobre una retícula de **2 unidades**.
- Las piezas de KayKit —cama, cofre, silla, taburete, antorcha, barril, banderola y pila de
  leña— son la excepción: se normalizan (centradas en X/Z, base en Y = 0) y
  conservan su atlas. Cada una se escala a su medida final: cama **2** de largo, cofre
  **0,72**, silla **0,41**, taburete **0,60**, antorcha **0,55**, barril **0,55**,
  banderola **0,60 × 1,28** y leña **0,92** de ancho. El hogar de la hoguera, de
  Quaternius, se normaliza igual y se escala a **1,45** de ancho, y el arbusto de las
  jardineras, del Forest Nature Pack de KayKit, a **0,72** (0,48 de alto).
- Los props externos vienen envueltos en un grupo que ya centra la pieza en X/Z y la apoya
  en Y = 0. Ese ajuste vive en la **posición del envoltorio** —el del hogar sube 0,119—, así
  que al clonarlo se suma a la altura de montaje y no se sobrescribe.
- La rampa es la otra excepción: no viene del pack, se genera como prisma en `plaza.ts`.
- Las texturas se proyectan en **coordenadas de mundo**, en caja: cada cara toma el plano que
  mira y la textura da **media vuelta por unidad** (una vuelta cada 2 unidades). Así la
  sillería y las losas conservan su tamaño aunque el módulo se estire en X o en Y.
- La cámara orbital está pensada para leer la plaza completa a escala de juego.

### Piezas usadas

| Pieza | Uso |
|---|---|
| `ground.fbx` | Losas de la plataforma |
| `stairs.fbx` | Escaleras de los accesos (Nv. 2–10) |
| `wall.fbx` | Muro de contención |
| `pillar.fbx` | Esquinas de piedra |
| `fence.fbx` | Tramos de barandilla de madera (de poste a pilar) |
| `fence-wood.fbx` | Postes de valla de madera que enmarcan cada acceso |
| `box.fbx` | Vigas de la columnata y dinteles de los accesos |
| `cube.fbx` | Postes de acceso, bloques de esquina y pedestal de reserva de las macetas |
| `cone1.fbx` | Llama exterior |
| `cone2.fbx` | Llamas interiores (y arbusto de reserva de las macetas) |
| `bed_decorated.glb` | Las dos camas del Nv. 1 (KayKit Dungeon) |
| `chest.glb` | Cofre del campamento y cofres del ajuar (KayKit Dungeon) |
| `chair.glb` | Sillas alrededor de la hoguera (Nv. 2+) |
| `stool.glb` | Taburetes del campamento (Nv. 1) |
| `torch_lit.glb` | Antorchas de la plaza (Nv. 7+) |
| `Wood_Log_Stack.gltf` | Pila de leña del campamento (KayKit Resource Bits) |
| `campfire.glb` | Hogar de la hoguera: anillo de rocas y troncos (Quaternius) |
| `barrel_small.glb` | Jardineras de la plaza (KayKit Dungeon) |
| `Bush_1_C_Color1.gltf` | Arbustos de las jardineras, sobre el barril (KayKit Forest) |
| `banner_brown.glb` | Banderolas de las esquinas y de los arcos (KayKit Dungeon) |
| Rampa propia | Cuatro rampas del Nv. 1 (`plazaRampGeometry`, en `plaza.ts`) |

El pack resuelve un color por pieza con su atlas de paleta, así que las UV del FBX solo
sirven para pintar. La plaza usa los **materiales de bloque** del juego
(`src/game/blocks.ts`), los mismos de [Características estructurales](../index.html#struct):

| Dónde | Bloque | Textura |
|---|---|---|
| Losas de la plataforma | `stone` (tapa) · `freemings_stone` | `stone_tiles_02`, losa irregular |
| Estrado y capiteles | `stone` (tapa) · `freemings_stone` | `stone_tiles_02`, losa irregular |
| Muro de contención, esquinas, pilares, columnas y escaleras | `stone` (pared) · `freemings_stone` | `stone_tile_wall`, sillería |
| Barandilla, vigas, dinteles y postes | `planks` (tapa) · `freemings_planks` | `wood_planks` |
| Rampas del Nv. 1 | `planks` (tapa) · `freemings_planks` | `wood_planks`, tablón |

Los materiales son **PBR** (`MeshStandardMaterial`) con el mapa de color, el **mapa normal**
y el de **rugosidad** del catálogo, y las UV se regeneran por proyección de caja en
coordenadas de mundo: cada cara toma el plano que mira. El muro de contención enseña las
hiladas de la piedra como la cara de un bloque, y el losado y el estrado, su tapa; así,
losado y sillería no comparten dibujo. Los tres tonos (normal, oscuro y cálido) se
conservan, ya casi imperceptibles, porque la variación la pone la textura; las rampas del
Nv. 1 van con el mismo tablón que la barandilla y las vigas. El musgo, el
carbón y el fuego siguen con la paleta plana del proyecto, y la cama, el cofre, la silla, el
tablón de leña, la antorcha, la banderola, el barril y el arbusto mantienen su textura de
KayKit. El hogar de la hoguera conserva los cuatro materiales planos de Quaternius.

La geometría estática se agrupa por material al terminar el montaje. La hoguera, su luz
y el brillo quedan separados para poder animarse sin reconstruir la plaza.

Las piezas se colocan con juntas pequeñas en lugar de solaparse. Los muros y las vallas
no comparten volumen con postes ni esquinas, y la plataforma ya no lleva una tarima
superpuesta. Las losas quedan 0,02 por encima de muros, esquinas y escaleras para que
ninguna cara sea coplanar con ellas; las juntas entre losas (0,5% de encogido) evitan el
parpadeo entre materiales. No quedan caminos de malla en la escena: los del pueblo se harán
con bloques. La luz principal
usa un mapa de sombras mayor y un `normalBias` ajustado para evitar el moteado de
sombra sobre las losas.

## 5. Cómo se ve

- **Órbita:** arrastrar con el puntero.
- **Zoom:** rueda del ratón.
- **Auto-giro:** activado por defecto; se apaga al arrastrar para no pelear con el gesto.
- **Reiniciar vista:** vuelve a la cámara inicial.
- **Movimiento reducido:** si el sistema pide `prefers-reduced-motion`, el auto-giro
  arranca apagado.

El único movimiento interno es la hoguera: las llamas cambian de altura y la luz parpadea.
Sobre las losas no queda ninguna mancha de musgo: el verde de la plaza vive solo en los
arbustos de las macetas, a partir del Nv. 2. No hay agentes, tick, colisiones ni reloj de
juego.

## 6. Lo que todavía no está definido

- Cómo encaja la plaza en el pueblo y qué otras piezas lo completan.
- Qué mecánicas usan este asset y con qué reglas. La primera misión ya está en §7;
  el resto sigue abierto.
- Si habrá más de diez variantes (hoy es el mínimo acordado).
- **Costes** en madera, piedra o musgo.
- Qué **desbloquea** cada nivel.
- Su efecto sobre la **población**, el cupo o las expediciones.
- Su **integración en la partida** y su estado persistente.
- El resto de elementos del pueblo.

Estos puntos no se simulan ni se muestran como si estuvieran cerrados. Se documentarán
cuando se consensúen.

## 7. Primera misión · Los taburetes (jugable)

La primera misión del pueblo es un pequeño tutorial de **recoger madera y construir los
dos taburetes**. No es una expedición ni cambia la simulación del nivel de rescate: vive
en el pueblo, sobre la plaza del Nv. 1. **Los drops, su recogida automática, los ghosts y
la construcción uno a uno ya están implementados**; quedan la persistencia de la madera y
el gesto de un Freeming al construir.

### Disparo y recogida

- Al entrar en el pueblo, si la plaza está en **Nv. 1**, la misión no está completada y
  **ninguno de los dos taburetes** está construido, caen **dos drops de madera** junto al
  campamento.
- Un jugador nuevo arranca con **todos los materiales a 0**. El HUD enseña solo **madera**;
  piedra y musgo existen en la fuente, pero no aparecen hasta descubrirlos (el cómo queda
  pendiente). Así la primera madera tiene que venir de estos drops.
- Coste aceptado: **2 madera por la pareja**, 1 por taburete. Cada drop vale **1** y los
  dos suman 2. Los drops se calculan desde los dos pasos `taburete-1` y `taburete-2`; no
  se escriben a mano.
- Los drops caen con una parábola corta y un rebote, se quedan en el suelo y no hacen
  daño. Los dos Freemings ambientales van solos a por ellos, uno por drop, se detienen a
  recogerlo y el tronco se desvanece mientras la madera sube al inventario. El HUD lo
  marca al instante.
- La recogida es **automática**: no hay que pulsar el drop ni dar una orden. Cada
  Freeming recibe un drop desde el principio, así que no se pisan ni duplican el gesto.
- Implementación: `scene.ts` crea dos troncos procedurales con un anillo de recogida,
  los hace caer y asigna uno a cada `AmbientWalker`. Al alcanzarlo llama a
  `onWoodPickup(amount)`; `main.ts` suma la madera con `grantWood`. La cantidad sale de
  los dos pasos de taburete (1 + 1), repartida entre los dos drops.
- Con `prefers-reduced-motion`, los troncos aparecen ya en el suelo y la recogida es
  inmediata, sin paseo.

### Ghosts y construcción

- En cuanto se recoge **la primera madera**, aparecen los **dos taburetes en ghost** en sus
  asientos (`STOOL_SEATS`), con material transparente, sin colisión y con un anillo visual.
  El ghost es la regla general para **toda pieza disponible y no construida**; la primera
  misión es la primera que la usa.
- Cada ghost lleva un botón de mundo «Construir · 1 madera» o «Faltan N». El botón es un
  overlay HTML proyectado desde la posición 3D del asiento (`pueblo-world-ui`) y no un
  botón suelto del HUD. Si el jugador construye desde la ficha, el ghost se retira igual.
  El botón se ancla al borde superior de su asiento; si la cámara orbital alinea los dos
  asientos, el segundo se sube solo lo necesario para dejar **6 px de aire** con el primero,
  sin una separación fija.
- Con madera suficiente, el botón hace un **pulso de construcción** de 0,55 s; al terminar,
  `main.ts` descuenta **1 madera**, guarda `taburete-1` o `taburete-2` en `plazaBuilt` y
  remonta la escena. El ghost se sustituye por el `stool.glb` sólido. El gesto de un
  Freeming acercándose sigue siendo la decisión abierta «Quién construye».
- La construcción es **uno a uno**. `taburetes` ya son dos pasos/ids, `taburete-1` (asiento
  oeste) y `taburete-2` (asiento este), cada uno con su ghost, su botón, **1 madera** y su
  pulso. La escena monta solo los taburetes construidos y `plazaSeats` devuelve un asiento
  por taburete construido.
- `plazaAssetRows`, `buildCamp`, `plazaSeats`, el panel, las miniaturas y la migración de
  guardados ya usan los dos ids. Un guardado antiguo con `taburetes` se migra a los dos
  taburetes para no perder lo que el jugador tenía construido.

### Después de la misión

- La misión termina al construir los dos taburetes. Si el jugador ya tiene alguno
  construido, la misión de pareja no se relanza; la comprobación está en `enterPueblo` y
  el taburete que falte se levanta con madera de expedición.
- El resto del campamento (camas, cofre, leña y mesa) sigue su obra normal.
- El objetivo del HUD puede decir «Recoge la madera» y después «Construye los taburetes»;
  la pieza del HUD para objetivos ya está reservada en `hud.md`.
- **Persistencia de sesión:** la madera sigue sin guardarse. Al recargar, un jugador sin
  taburetes y con 0 madera vuelve a recibir los dos drops; dentro de la misma sesión la
  misión no se repite. El guardado definitivo queda en la decisión abierta de persistencia.
  Si se recarga con un solo taburete construido, no se relanza la misión: el segundo se
  puede levantar con madera de expedición.

### Decisiones tomadas

- **Arranque a cero:** todos los materiales empiezan en **0**; solo se enseña **madera**.
  Piedra y musgo se descubrirán más adelante.
- **Coste:** **2 madera por la pareja** (1 por taburete); es el coste de primera pasada.
- **Construcción:** **uno a uno**, con dos pasos/ids, dos ghosts, dos botones y dos
  pulsos de construcción.

### Decisiones abiertas

- **Orden de obra:** hoy los taburetes son los pasos **1.3** y **1.4**, después de camas
  (1.1) y cofre (1.2). Para que sea la primera misión hay que moverlos a **1.1–1.2** o
  dejar el resto del campamento bloqueado hasta terminarla; si no, el jugador puede gastar
  la madera en el cofre. La propuesta es moverlos, pero no está cerrado.
- **Persistencia:** la madera del pueblo es de sesión y hoy los drops se regeneran al
  recargar si no hay taburetes ni madera. La misión necesita que lo recogido sobreviva a
  una recarga hasta construir; hay que decidir si se guarda en `progress.v2` o si se
  mantiene la regeneración. De momento, para pruebas, el creador puede usar **Ajustes →
  Borrar progreso** y empezar como jugador nuevo.
- **Quién construye:** el pueblo tiene dos ambientales base, no un albañil. Hay que decidir
  si uno cambia de oficio para la animación o si el gesto de construir lo hace el propio
  Freeming base.
- **Botón y ficha:** el ghost añade un botón en el mundo y la ficha de la plaza ya tiene
  el botón de la pieza. Hay que decidir si el ghost lo sustituye o si los dos siguen.

## 8. Criterios de esta etapa

- [x] La plaza se construye con piezas del pack modular, no con primitivas sueltas.
- [x] Solo se sirven al build las piezas que usa la plaza y la licencia original.
- [x] La escala, la orientación y el apoyo en el suelo son consistentes.
- [x] Las piezas no se solapan; las uniones se resuelven con juntas y un núcleo oculto.
- [x] La sombra no produce dithering sobre la plataforma.
- [x] La vista se puede orbitar, acercar y reiniciar.
- [x] La ficha distingue lo construido de lo que sigue sin definir.
- [x] No hay niveles 2+, costes ni economía inventados.
- [x] No se toca `src/game/sim/` ni se arranca `AgentSim`.

## 9. Referencias

- Vista 3D: [El taller · El pueblo](../index.html#pueblo-plaza), dentro de «Plaza principal».
- Escena: `src/game/pueblo/plaza.ts`.
- Assets y licencia: [assets.md](assets.md).
- Recursos: [recursos.md](recursos.md).
- Contexto del pueblo: [pueblo.md](pueblo.md).
