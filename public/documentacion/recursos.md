# Freemings — Recursos

> Estado: **tres recursos con nombre y color; al empezar solo se muestra madera y la
> primera misión ya entrega 2 de madera con dos drops** (2026-12-01). El resto de la
> economía —costes, gasto y guardado— todavía no está definida. Fuente única:
> `src/game/pueblo/resources.ts`.

## 1. Los tres recursos

| Recurso | Id | Color | Dónde se ve |
|---|---|---|---|
| **Madera** | `madera` | `#a96843` | Barra de inventario del juego; ficha de la plaza en el taller |
| **Piedra** | `piedra` | `#4c5d6a` | Barra de inventario del juego; ficha de la plaza en el taller |
| **Musgo** | `musgo` | `#7c9a5e` | Barra de inventario del juego; ficha de la plaza en el taller |

Los tres comparten el mismo tratamiento visual: un cuadrado de color, el nombre y una
cifra. Al empezar solo se pinta **madera**; piedra y musgo siguen en la fuente, pero no
aparecen en el HUD hasta que se descubran. No hay iconos, monedas ni recursos ocultos.

## 2. Fuente única

`src/game/pueblo/resources.ts` define:

- la lista ordenada de recursos;
- el id estable de cada uno;
- el nombre visible;
- el color de la muestra;
- las cifras de arranque del HUD.

El juego y el taller leen esa misma lista. La vista **Plaza principal**, dentro de
**El pueblo**, la reutiliza para mostrar los recursos documentados, sin duplicar nombres
ni colores. El taller no muestra una barra de inventario; su ficha de selección usa una
cifra de laboratorio marcada como muestra. Los cofres del Nv. 2 son mobiliario de la
plaza: no añaden un recurso nuevo.

## 3. Qué está definido

- Existen **tres recursos**: madera, piedra y musgo.
- Tienen id, nombre y color estables.
- El HUD enseña **solo madera** al empezar; piedra y musgo se descubren más adelante.
- La plaza Nv. 1 **no consume recursos**: su escena es visual.
- Las cifras iniciales del juego son **0 madera / 0 piedra / 0 musgo**. La ficha del
  taller sigue arrancando en 24 madera de laboratorio y deja sumar +8 o reiniciar para ver
  los dos estados del botón; está rotulada como muestra, no como economía.

## 4. Qué no está definido

- Cómo se **obtienen** (la primera madera ya llega con la misión de los taburetes; las
  demás fuentes siguen abiertas).
- Cómo se **descubren** la piedra y el musgo.
- Cuánto **cuesta** cada construcción o mejora.
- Cuánto cabe o si hay un límite.
- Si se **gastan**, se pierden o se conservan al fallar.
- Si se transforman entre sí.
- Dónde se **guardan** y cómo sobreviven a recargar.
- Qué recurso usa cada verbo, edificio o nivel de la plaza.

Nada de eso se implementa todavía. Cuando se defina, se añadirá aquí y en la fuente
única; no se repartirán costes por la interfaz ni por documentos secundarios.

## 5. Regla de mantenimiento

1. Un recurso nuevo empieza en `resources.ts`, no en el HTML.
2. Los nombres y colores se leen de esa lista.
3. Las cifras de presentación se marcan como tales hasta que exista economía real.
4. Ningún documento debe presentar costes o obtención como cerrados si no lo están.

## 6. Referencias

- Fuente: `src/game/pueblo/resources.ts`.
- Ficha de la plaza: la ficha de la plaza.
- Assets: [assets.md](assets.md).
