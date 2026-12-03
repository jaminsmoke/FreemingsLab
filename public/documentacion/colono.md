# Freemings — El colono

> Ficha de las variantes visuales del colono. La simulación no conoce los tipos: todos
> caminan, cavan y construyen igual; solo cambia la herramienta y el gesto.

## 1. Qué es

El colono es la silueta A: manos de hueso, mochila, traje y herramienta KayKit con su
largo real (entre 0,30 del martillo y 0,70 del pico). El casco-lámpara es solo del minero. La vista real vive en
`src/game/view/agents.ts` y la comparten el juego y el taller, así que la ficha enseña lo
que se juega. El taller la abre en dos subsecciones: **Clases de Freeming**, con las cinco
clases en tarjetas, y **Animaciones**, con una escena propia para idle, andar, trabajar,
caer, aterrizar, celebrar y sentado.

## 2. Tipos

| Tipo | Vestimenta | Tocado | Herramienta | Papel | Gesto de trabajo |
|---|---|---|---|---|---|
| Base idle | Camisa de lino y pantalón de trabajo | Pelo corto, sin casco | Ninguna | Estado neutro | Respira, brazos abajo |
| Minero | Ropa de mina en gris piedra | Casco-lámpara de latón | Pico · 0,70 | Cavar | Sube el pico sobre el hombro y lo clava al frente |
| Leñador | Chaquetón de monte en verde | Gorro de punto | Hacha · 0,54 | Talar | Alza el hacha a dos manos y corta al frente |
| Albañil | Ropa de obra en ocre y delantal de cuero | Gorra de obra | Martillo · 0,30 | Construir | Martillo corto a una mano: golpe seco al frente |
| Explorador | Ropa de camino en cuero, bolsa al cinturón y guantes | Sombrero de ala ancha | Pala · 0,66 | Excavar | Hunde la pala a dos manos y empuja |

El traje es del oficio, no del colono: camisa, pantalón, cinturón, mochila, tocado y props
salen de `OUTFITS` en la vista. El **casco-lámpara es solo del minero**; la base idle va con
la cabeza descubierta; el albañil lleva delantal de cuero y el explorador bolsa al cinturón
y guantes (las manos pasan de hueso a cuero). Todo se pinta por instancia, así que cinco
oficios siguen costando las mismas draw calls: el delantal y la bolsa son dos mallas
instanciadas que se ocultan por escala cuando el oficio no las lleva.

El idle base no lleva **nada**: ni en la mano ni en la espalda. Cada oficio equipa su
herramienta al trabajar (arco de ~0,2 s por delante del cuerpo) y la devuelve a la espalda al terminar.

## Asignación

Cada Freeming tiene un tipo asignado, guardado en `freemings.progress.v2` como
`freemingKinds`, y puede cambiarse desde el pueblo. La asignación manda en el juego:

- El minero solo puede cavar; el albañil solo construir.
- El resto de tipos, de momento, solo caminan: su trabajo llega con su mecánica.
- Una orden fuera del oficio se ignora y el Freeming sigue andando.

La simulación no crea tipos nuevos: el tipo es un dato del Freeming, no un modo.

## 3. Animaciones

La vista resuelve siete estados sin tocar la simulación:

- **Idle:** balance mínimo, brazos abajo.
- **Sentado:** la cadera baja 0,06 hasta el asiento (0,40); las piernas giran 90° y
  quedan horizontales en L, con el cuerpo en el borde delantero del taburete. La mezcla
  dura 0,5 s, así que se ve sentarse y levantarse. En el pueblo, el idle se sienta en los
  taburetes construidos; sin ellos, pasea por la plaza.
- **Andar:** brazos y piernas alternos.
- **Trabajar:** el gesto del oficio, con el cuerpo girando sobre la cadera.
- **Caer:** brazos arriba y postura abierta.
- **Aterrizar:** squash de 0,22 s.
- **Celebrar:** brazos arriba y salto corto.

El gesto no se dibuja a mano: cada oficio define tres poses del mango (reposo, punto
alto y golpe) y el ciclo las mezcla con una subida, una caída seca y una recuperación.
Las manos se cierran sobre el mango y los brazos apuntan a ellas, así que la herramienta
y el cuerpo van siempre juntos. La hoja mira al blanco: el eje de giro es el mango, no
el centro de la malla.

El reloj de animación (`animTime`) se congela en pausa, así que los gestos se congelan
con el juego. El color turquesa nunca entra en el colono: pertenece a la meta y al foco.

## 4. Silueta

La silueta A se eligió por legibilidad a 64 px. Los detalles por oficio deben sostener esa
lectura: a distancia, lo que manda es el casco, la tierra y la herramienta por encima del
hombro.

## 5. Pendiente

- Qué oficio tiene cada Freeming rescatado y cómo se asigna.
- Sonido del golpe por oficio.
- Tala real de árboles con el hacha (la madera de momento sale de completar expediciones).
