# Índice diario de changelogs

> Todas las entradas, de todos los carriles, agrupadas por fecha. Lo más reciente arriba.
> Aquí solo va el enlace y una línea de resumen; el detalle vive en cada archivo.

## Cómo se mantiene

- Se añade **una fila por día** con al menos una entrada.
- Cada celda de carril enlaza al archivo de ese día o queda como `—`.
- “Qué pasó” es una sola línea; el detalle está en el changelog.
- Si hay varias sesiones del mismo carril ese día, se enlaza el archivo una vez y se anota.
- Se actualiza en la misma sesión en que se crea o cierra la entrada.
- Orden: fecha descendente.

## Días

| Fecha | General | Diseño | Deuda | Contenido | Publicación | Qué pasó |
|---|---|---|---|---|---|---|
| 2026-12-03 | [Sesión](general/2026-12-03.md) | — | — | — | — | El rail del taller pasa a tres niveles plegables; entran las fichas del menú principal y del menú de pausa, con `interfaz.md` como documento vivo; las fichas pasan a capturas anotadas y el CI compara los PNG en cada push; Estructura suma soporte, edición, caras, dureza y un resumen del terreno, y 03.3 pasa a Acabados de la plaza; la documentación de estructura se migra a Notion en seis páginas, con base de datos de bloques y capturas 3D de las escenas; arranca `@freemings/engine` como paquete del workspace con los bloques |
| 2026-12-01 | [Sesión](general/2026-12-01.md) | — | — | — | — | El Nv. 1 de la plaza pierde el suelo de laboratorio, la barandilla y el musgo suelto, y se queda en 6 × 6 losas (12 × 12); KayKit Dungeon Remastered entra como fuente con su inventario medido; El pueblo se abre en seis vistas (03.1–03.6), con materiales y selección propias; el Nv. 1 se amuebla para dos Freemings con camas, cofre y leña, y la cerca del Nv. 2 empieza por las esquinas; la plaza enseña en el taller sus assets por nivel en una galería de fichas con miniatura 3D, modelo, cantidad y ficha; el Nv. 1 entra por rampas de tierra en vez de escaleras y el cofre propio se sustituye por el `chest.glb` de KayKit; los bancos, los taburetes y los faroles pasan a `chair.glb`, `stool.glb` y `torch_lit.glb`; entra la librería KayKit Resource Bits y la leña y el anillo de la hoguera usan `Wood_Log_Stack` y `Stone_Chunks_Small`; los remates pasan a banderolas `banner_brown` y las macetas a barriles `barrel_small`; la hoguera deja de montarse a mano y usa un hogar `campfire.glb` de Quaternius con las rocas pegadas a los troncos; el KayKit Forest Nature Pack (105 modelos CC0) entra en la librería como fuente para árboles, arbustos, hierba y rocas, y su `Bush_1_C` sustituye al cono de musgo de las jardineras, las partes estructurales de la plaza pasan de la paleta plana a los materiales de bloque: losa, sillería, tablón y tierra, el losado de la plataforma deja la piedra y pasa a tablón, la galería de fichas dice el bloque de cada pieza con su id, el losado vuelve a la tapa de piedra, las rampas del Nv. 1 pasan a madera, el bloque de metal se llama Metal oxidado, la ficha de la plaza enseña con miniaturas lo que entra en cada nivel y la plaza se construye pieza a pieza con el Nv. 1 vacío y un selector de obra en el taller |
| 2026-11-30 | [Sesión](general/2026-11-30.md) | — | — | — | — | Exposición a 0,60 y normales; ficha de selección con árbol de niveles y packs de UI CC0; la ficha pasa al HUD del taller y al juego; Nv. 1 desnudo y Nv. 2 con cofres |
| 2026-11-29 | [Sesión](general/2026-11-29.md) | [Sesión](diseno/2026-11-29.md) | — | [Sesión](contenido/2026-11-29.md) | — | Roadmaps, **D1**, test a 64 px, **D2 · El colono**, **D2b · pico KayKit**, **D2c · herramientas**, **P0/P0b/P0c/P0d · pueblo**, **HUD**, **roadmap por página**, **sidebar plegable**, **Plaza Nv. 1 modular**, fichas de **plaza** y **recursos**, prototipo anterior del pueblo archivado, **plaza principal dentro de El pueblo**, **taller sin instancia de juego**, corrección de solapes/sombras, **El pueblo como sección 02** y **Documentación en página propia** |

## Plantilla de fila

```markdown
| YYYY-MM-DD | [Sesión](general/YYYY-MM-DD.md) | — | — | — | — | Resumen en una línea |
```
