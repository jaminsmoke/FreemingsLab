# Freemings — El pueblo

> Estado: **la plaza principal Nv. 1 es el único elemento definido** (2026-11-29). El pueblo
> tendrá más secciones, pero todavía no se han diseñado. Este documento no inventa
> edificios, costes, niveles ni reglas de progresión. Lo construido vive en
> la ficha de la plaza; los materiales, en [recursos.md](recursos.md).

## 1. Qué es

El pueblo es el **hub persistente** de los Freemings: el sitio al que se vuelve entre
expediciones y donde se reúne lo rescatado. No se gana ni se pierde, y no se reinicia al
salir.

La plaza principal es su **elemento principal** y el primero que se construye. El resto
del pueblo se irá documentando por partes; hasta entonces, no se presenta como si
existiera.

## 2. Alcance actual

| Elemento | Estado |
|---|---|
| **Plaza principal · 10 variantes** | Documentada · la ficha de la plaza |
| **Primera misión · taburetes** | Drops, ghosts y construcción uno a uno; persistencia pendiente · la ficha de la plaza §7 |
| **Madera, piedra y musgo** | Madera visible al empezar; piedra y musgo por descubrir · [ficha](recursos.md) |
| **Resto de elementos del pueblo** | Sin definir |
| **Mecánicas del pueblo** | Primera misión documentada; resto por definir |
| **Costes y economía** | Coste de obra en madera definido; economía general sin definir |
| **Población, cupo y edificios** | Sin definir |

La escena 3D del juego sigue existiendo como base técnica de la partida: terreno, plaza y
niebla. El taller **no instancia esa escena**: trabaja los assets por separado en escenas
de laboratorio. La plaza principal tiene la suya y la vista de conjunto solo reunirá las
piezas cuando existan.

## 3. La plaza principal

La plaza principal Nv. 1 está construida con módulos CC0 de Rgsdev. Tiene plataforma de
piedra, cuatro accesos, barandilla, bancos y hoguera. Se puede orbitar en el taller, pero
todavía no tiene comportamiento de juego.

- Ficha completa: la ficha de la plaza.
- Vista: [El taller · El pueblo](../index.html#pueblo-plaza), dentro de «Plaza principal».
- Assets y licencia: [assets.md](assets.md).

## 4. Recursos

Madera, piedra y musgo existen como nombres, colores y presencia en el HUD. Su obtención,
coste, capacidad y persistencia **no están definidos**.

- Ficha completa: [recursos.md](recursos.md).
- Fuente única: `src/game/pueblo/resources.ts`.

## 5. Cómo se trabaja el pueblo

1. **Primero se consensúa, después se documenta, después se construye.** Un elemento no
   entra en la ficha por aparecer en una escena provisional.
2. **El pueblo es la sección; cada asset tiene su escena.** La plaza principal vive
   dentro de El pueblo y no como una sección paralela. El taller documenta assets y
   mecánicas; no muestra estado de ninguna partida.
3. **Nada de números inventados.** Los costes, cupos y efectos se añaden cuando estén
   probados; hasta entonces se marcan como pendientes.
4. **La documentación manda.** Si una pantalla antigua contradice estas fichas, la
   pantalla es prototipo y la ficha es el alcance vigente.

## 6. Sin definir

- Qué otros elementos tendrá el pueblo y en qué orden.
- Cómo se construyen, se desbloquean o se mejoran.
- Cómo sube de nivel la plaza y qué cambia en cada nivel.
- Qué papel tienen la madera, la piedra y el musgo en la economía.
- Cómo se relacionan el pueblo, las expediciones y la población.
- Qué se guarda y cómo sobrevive a recargar.

No se implementa nada de esta lista hasta acordarlo.

## 7. Referencias

- [Plaza principal · Nv. 1](plaza.md).
- [Recursos](recursos.md).
- [Assets externos](assets.md).
- [El taller · El pueblo](../index.html#pueblo-plaza).
- Prototipo anterior, solo histórico:
  [pueblo-prototipo-2026-11-29.md](../archivo/documentacion/pueblo-prototipo-2026-11-29.md).
