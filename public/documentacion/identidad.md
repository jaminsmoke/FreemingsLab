# Freemings — kit de identidad v1

> Estado: **D1 cerrado** el 2026-11-29. Este documento es la fuente de verdad del color, la
> tipografía, las formas y los iconos hasta que una rebanada posterior lo cambie.
>
> Pantalla de prueba: [identidad-preview.html](../archivo/identidad-preview.html)
> Alcance: documento y mock. **No toca `src/` ni la simulación.**

## 1. Norte

La identidad sale del cuaderno de obra de un colono: piedra de cañón, madera, latón y una
meta turquesa. Low-poly, terroso, con formas cortadas a 45° y nada de vidrio, neón ni
estética de asset store.

La frase guía sigue siendo **“pequeños, tercos, libres”**. El colono manda; la interfaz es
señalización de obra, no un panel de ciencia ficción.

## 2. Paleta

Seis colores base. Todo lo demás se obtiene mezclándolos; no se añaden hex nuevos.

| Base | Hex | Papel | Regla |
|---|---|---|---|
| **Tinta** | `#10181C` | Fondo, sombras, texto sobre claro | Nunca negro puro |
| **Hueso** | `#F0E4CC` | Texto principal, notas, luz de lámpara | Nunca blanco puro |
| **Piedra** | `#4C5D6A` | Paneles, roca azul, bordes | No usar como texto pequeño sobre tinta |
| **Meseta** | `#7C9A5E` | Vegetación, suelo vivo, éxito secundario | No usar para meta ni rescate |
| **Madera** | `#A96843` | Terreno, peligro/derrota, detalles | Texto solo en tamaño grande |
| **Turquesa** | `#2FD3B6` | Meta, rescate, foco y acción primaria | **Nunca decorativo** |

### Derivados (no cuentan como base)

- **Piedra profunda:** 42% piedra + 58% tinta. Fondo de paneles.
- **Hueso tenue:** hueso al 66% para texto secundario.
- **Latón:** 55% hueso + 45% madera. Líneas, remaches, lámpara del casco.
- **Peligro:** madera. Derrota y acciones destructivas.

Contraste: hueso sobre tinta y turquesa sobre tinta son los pares de texto. Piedra y madera
se reservan para superficies, iconos grandes o texto de 18 px en adelante. La auditoría AA
completa es parte de D4/T7, no de este kit.

## 3. Tipografía

Una webfont local: **Baloo 2**, servida desde `public/fonts/baloo2/` con licencia OFL. Cero peticiones a CDN.

| Rol | Familia | Tamaño | Peso | Uso |
|---|---|---|---|---|
| **Display** | `"Baloo 2", "Trebuchet MS", "Segoe UI", system-ui, sans-serif` | 44–48 px | 700–800 | Wordmark, títulos de pantalla |
| **Título** | igual que display | 24 px | 700 | Pausa, resultado, ajustes |
| **UI** | `"Segoe UI", system-ui, -apple-system, sans-serif` | 14–16 px | 400/600 | Botones, pistas, ayuda |
| **Dato** | `"Consolas", "Cascadia Mono", "SFMono-Regular", monospace` | 18 px | 600 | Tiempo, contadores, cuota |
| **Etiqueta** | UI | 10–11 px | 700 | Kickers y nombres de dato, en mayúsculas con tracking |

Reglas:

- Máximo tres familias: display, UI y mono.
- Mayúsculas solo en etiquetas cortas, nunca en párrafos.
- Números tabulares en tiempo y contadores.
- Nada de texto por debajo de 11 px.

### 3.1 Marca

- La **F** es la forma original del logo de Freebuff, sin retoques. Se hereda como
  símbolo y nunca se redibuja.
- El wordmark se compone con la F + `reemings` en **Baloo 2 ExtraBold**. El texto va en
  Meseta (`#7C9A5E`), con filo hueso de `0.012em` y sombra tinta de `0.04em`.
- La **marca compacta B** usa una pieza Meseta con la F en tinta y el nombre en hueso. La
  tagline va en Baloo 2.
- La portada ya aplica este cierre: header compacto, hero y marca a tamaño de header.
- Baloo 2 se sirve local desde `public/fonts/baloo2/baloo2-latin.woff2` (OFL); no hay
  peticiones a Google Fonts.

## 4. Formas

- **Esquina cortada:** 8 px a 45° en paneles, botones y notas. Sin píldoras ni radios
  grandes; el círculo solo aparece en la lámpara y en indicadores funcionales.
- **Borde:** 1 px de hueso al 20% sobre tinta; 1 px de madera en la nota de pista.
- **Sombra dura:** 6–8 px de desplazamiento, sin desenfoque. Es una caja de madera, no una
  tarjeta flotante.
- **Rejilla:** múltiplos de 4 px. Botones de 44 px de alto mínimo.
- **Paneles:** piedra profunda; la nota de pista va en hueso con texto tinta y se gira −1.2°.
- **Movimiento:** 160 ms `ease-out`; nada de rebotes. Con `prefers-reduced-motion`, sin
  transiciones.
- **Sin glassmorphism, sin degradados en la UI.** El mundo 3D sí puede usar facetas y luz.

## 5. Iconos

Rejilla de 24 × 24, trazo de 2 px, extremos cuadrados, `currentColor`. Se dibujan, no se
pegan de una librería. Relleno solo en `play` y `pause`.

| Icono | Uso |
|---|---|
| `play` | Jugar / reanudar |
| `pause` | Pausa |
| `restart` | Reiniciar |
| `settings` | Ajustes (tres sliders, no engranaje) |
| `help` | Cómo jugar |
| `sound` / `mute` | Volumen |
| `hint` | Pista (farol) |
| `goal` | Meta (arco/bandera) |
| `rescued` | Rescatados (marca) |
| `clock` | Tiempo |
| `close` | Cerrar / volver |

Reglas: no emoji, no iconos de relleno salvo play/pause, no mezclar trazos de 1 y 3 px, no
usar turquesa en un icono que no sea meta, rescate o foco.

## 6. Tres siluetas candidatas

Las tres se probaron en negro, a 64 px y a tamaño de ficha. La ganadora se modela en D2; las
otras dos quedan descartadas, no se borran.

| | Silueta | Lectura | Riesgo | Veredicto |
|---|---|---|---|---|
| **A** | <img src="identidad/silueta-a.svg" alt="Silueta A: casco con lámpara y pico" width="110"> **Casco-lámpara** | Cabeza facetada, lámpara frontal y pico a la espalda. La dirección de la luz dice hacia dónde mira. | Puede parecer astronauta si se pinta con azul y cristal. | **ELEGIDA** |
| **B** | <img src="identidad/silueta-b.svg" alt="Silueta B: mochila-alforja y pala" width="110"> **Mochila-alforja** | Mochila ancha, rollo de cuerda y pala. Lee como colono cargado. | La mochila domina y tapa la cara; a 64 px se ensancha. | Descartada |
| **C** | <img src="identidad/silueta-c.svg" alt="Silueta C: capucha y farol" width="110"> **Capucha y farol** | Capucha puntiaguda, bufanda y farol colgando. Muy de cuento. | El farol compite con la meta turquesa y la cara desaparece. | Descartada |

### Test real a 64 px (2026-11-29)

Método: cada SVG se rasterizó en un canvas de 64 × 64 px, con escala uniforme, en tinta
`#10181C` sobre hueso `#F0E4CC`. La ampliación ×4 usa nearest-neighbor solo para inspeccionar
los píxeles; el test es la caja de 64 px. Revisión propia, no test con usuarios. Banco
reproducible: [test-64.html](identidad/test-64.html).

| Silueta | 64 px | Lo que se ve | Decisión |
|---|---|---|---|
| **A** | **Sí** | Figura alta; casco, lámpara y pico. El pico se confunde con un brazo. | Se mantiene; D2 separa o engrosa el pico |
| **B** | Sí, con reservas | Mochila grande; cuerpo ancho; pala ambigua. | Descartada |
| **C** | Sí, con reservas | Capucha clara; farol fundido con el brazo; hueco de cara grande. | Descartada |

Medición de tinta: A 34 × 47 px; B 37 × 49 px; C 33 × 48 px.

**Conclusión:** A se lee a 64 px y no se cambia la elección. El pico es su punto débil y pasa
a D2 como ajuste de forma. B y C se reconocen como personas, pero no superan la lectura de A:
la mochila ensancha a B y el farol funde el brazo de C.

**D2 · modelo 3D (2026-11-29):** la silueta A se modeló y se volvió a probar a 64 px en
[El taller · Silueta 64](../index.html#silueta): **34 × 53 px de tinta** (862 px, 21% de la caja). El casco
conserva la badana y la lámpara; el pico pasó al asset KayKit de acero y madera y ya no se
confunde con un brazo. A sigue siendo la base del colono. El pico externo es CC0 y está
registrado en [assets.md](assets.md); el casco y la lámpara siguen siendo geometría propia.

**D2c · herramientas (2026-11-29):** el pico cambia de espalda a manos con un blend de
~0,14 s al empezar y terminar de cavar, y hay un squash de aterrizaje de 0,22 s tras una
caída. Build no entra todavía: el pico no es martillo y no hay escena propia; el martillo
del pack queda para D3/D4.

### Por qué A

1. En el test real a 64 px se lee como figura con casco y herramienta: casco, lámpara y pico
   dan tres puntos de silueta.
2. La lámpara frontal es una flecha natural de dirección para la cámara y el andar.
3. Mantiene la cara visible, así que D2 puede añadir ojos o visera sin perder lectura.
4. Se modela con pocas piezas: casco, lámpara, torso, mochila, pico, piernas.
5. El casco es latón y madera, no cristal: evita la lectura sci-fi.

El colono **no lleva turquesa**. La lámpara es hueso/latón; el turquesa pertenece a la meta,
al rescate y al foco de interfaz.

## 7. Do / Don't

**Sí**

- Usar los seis colores y sus mezclas.
- Reservar el turquesa para meta, rescate, foco y acción primaria.
- Cortar esquinas a 45° y usar sombra dura.
- Dibujar iconos a 24 px con trazo de 2 px.
- Probar la silueta en negro a 64 px antes de modelar.
- Usar mayúsculas solo en etiquetas cortas.

**No**

- Neón, vidrio, degradados de UI o píldoras.
- Emoji, iconos de stock o capturas como placeholder.
- Turquesa decorativo, en vegetación o en el colono.
- Más de seis colores base o más de tres familias.
- Negro puro, blanco puro o texto menor de 11 px.
- Detalles de cara o dedos que desaparezcan a distancia.

## 8. Aplicación y pantalla de prueba

Variables exactas del kit:

```css
:root {
  --ink: #10181c;
  --bone: #f0e4cc;
  --stone: #4c5d6a;
  --moss: #7c9a5e;
  --wood: #a96843;
  --turquoise: #2fd3b6;
}
```

La [pantalla de prueba](../archivo/identidad-preview.html) aplica el kit a tres piezas reales:

- **Menú:** wordmark, tagline, botones con iconos y foco turquesa.
- **HUD:** nivel, rescatados/cuota, en juego/total y tiempo; sin telemetría.
- **Pista:** nota de papel en hueso, girada, con la voz actual del nivel.

El fondo es un cañón low-poly en CSS/SVG, sin imágenes externas. La pantalla es un mock
estático: no carga el motor ni la simulación.

**D2** ya llevó el kit al colono; **D3** lo lleva al mundo; **D4** al HUD real.

## 9. Registro de decisiones

| Decisión | Elegido | Descartado | Motivo |
|---|---|---|---|
| Paleta | Seis base terrosas | Azul cielo y verdes sueltos actuales | Coherencia y límite de color |
| Tipografía | Baloo 2 local (OFL) + Segoe UI | Trebuchet para display | Wordmark y títulos con carácter de juego, sin CDN |
| Silueta | A · casco-lámpara | B · mochila, C · capucha | Lectura a 64 px y dirección |
| Pista | Nota de papel | Toast flotante | Voz de cuaderno de obra |
| Turquesa | Semántico | Acento decorativo | Meta y rescate conservan significado |
| Wordmark | F de Freebuff + `reemings` en musgo | `Freemings` de sistema sin F | La F heredada da continuidad y Baloo 2 aporta el tono de juego |

## 10. Checks de D1

- [x] `docs/taller/documentacion/identidad.md` con paleta hex, tipografía, formas, iconos y do/don't.
- [x] Seis colores base; turquesa reservado a meta, rescate, foco y acción primaria.
- [x] Tres siluetas candidatas revisadas y una elegida (A).
- [x] Pantalla de prueba con menú, pista y HUD: `docs/taller/archivo/identidad-preview.html`.
- [x] Sin dependencias de CDN; Baloo 2 se sirve local con OFL y no cambia la simulación.
- [x] Preview revisada a 1280 × 720.
- [x] Test real a 64 px documentado: A se lee; B y C no superan la lectura.
