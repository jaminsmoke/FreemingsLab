# Interfaz de menús

> Sección **01.2–01.3** del taller. Documenta el menú principal, la ayuda, los ajustes y el
> menú de pausa tal como están hoy en el juego. Es la primera ficha de interfaz; el resto de
> pantallas (pueblo, resultado, HUD) tiene documento propio o está pendiente.

## 1. Dónde vive

| Pieza | Archivo |
|---|---|
| DOM de menú, ayuda, pausa, ajustes, confirmación y resultado | `index.html` |
| Overlays, foco, banderas de modal y acciones | `src/app/screens.ts` |
| Teclado y puntero por estado | `src/app/input.ts` |
| Banderas compartidas (`menuLeaving`, `helpOpen`, `settingsOpen`, `confirmOpen`) | `src/app/state.ts` |
| Acciones de juego (`onPlay`, `onResume`, `onRestart`, `onQuitToPueblo`, `onResetProgress`) | `src/main.ts` |
| Apariencia y movimiento reducido | `src/style.css` |
| Ajustes y progreso en `localStorage` | `src/app/persistence.ts` |

El título de la pestaña del juego es `Freemings — Primer paso`.

## 2. Flujo de pantallas

```
menu → pueblo → playing → paused
                  │          │
                  │          └── settings / confirm
                  └── result → pueblo o reintentar
```

- **Jugar** no entra al nivel: entra al pueblo y coloca la vista en la plaza.
- **Expedición · El desfiladero** (en el pueblo) es lo que inicia la partida.
- La pausa solo existe en `playing`. Desde el menú, el pueblo o el resultado, `Esc` no abre
  la pausa: cada pantalla gestiona su propia salida.
- El resultado permite reintentar, volver al pueblo o cerrar con `Esc`.

## 3. Menú principal

![Menú principal del juego](capturas/menu-principal.png)

*Captura del panel real. La versión con las marcas 1–6 está en [01.2 · Menú principal](../index.html#menu).*

Cinco opciones dentro de `nav.menu-options`:

| Opción | Tipo | Qué hace |
|---|---|---|
| Jugar | botón | `onPlay` → `enterPueblo` con `setView('plaza')`; el menú se desvanece en 900 ms (0 con movimiento reducido). |
| Cómo jugar | botón | Abre la ayuda; `Esc` o «Volver» la cierran y devuelven el foco al menú. |
| Ajustes | botón | Abre la misma hoja de ajustes que se usa desde la pausa. |
| Ir al taller | enlace | `data-site-link="taller"` resuelve la URL del taller y navega al otro puerto. |
| Salir | botón | No cierra la pestaña: muestra el aviso «Cierra la pestaña para salir.» durante 3 s. |

- El fondo es la escena 3D del pueblo, con cámara orbital lenta y los agentes ocultos.
- El pie visible es `v0.1 · prototipo`.
- `↑/↓` o `W/S` recorren las opciones; `Enter` activa la enfocada; el ratón enfoca al entrar.
- `Esc` en el menú solo oculta el aviso de salida; no abre la pausa.
- «Ir al taller» participa en el índice de foco (`menuButtons`) aunque su clic sea una
  navegación normal, no una acción de `menuActions`.

## 4. Cómo jugar

![Panel Cómo jugar](capturas/menu-como-jugar.png)

*Captura del panel real. La versión con las marcas 1–4 está en [01.2 · Cómo jugar](../index.html#menu).*

La ayuda reproduce estos textos:

> El pueblo es tu base: desde la plaza central lanzas la expedición y vuelves con rescates y madera.
>
> Lleva al colono hasta la meta. El muro bloquea el paso: ponlo a cavar y síguelo.

| Tecla | Acción |
|---|---|
| `clic` o `E` | Seleccionar con la retícula |
| `Tab` | Siguiente colono por cercanía |
| `3` / `4` / `5` | Cavar / construir / caminar |
| `Espacio` | Empezar el nivel (solo al principio) |
| `Esc` | Pausa |
| `R` | Reiniciar |
| arrastrar y rueda | Cámara |

La ayuda **no** marca el menú como `inert` mientras está abierta. Tampoco menciona los atajos
`1` y `2` de cámara, que sí existen en `src/app/input.ts`; es un hueco conocido de la ayuda y de
la barra inferior.

## 5. Ajustes

![Panel Ajustes](capturas/menu-ajustes.png)

*Captura del panel real. La versión con las marcas 1–6 está en [01.2 · Ajustes](../index.html#menu).*

| Control | Inicial | Comportamiento |
|---|---|---|
| Música | 60 % | Deslizador 0–100; guarda al moverlo. |
| Efectos | 80 % | Deslizador 0–100; guarda al moverlo. |
| Silenciar todo | desmarcado | Casilla persistida. |
| Pantalla completa | — | Se oculta si `document.fullscreenEnabled` es falso; alterna el texto entre «Pantalla completa» y «Salir de pantalla completa». |
| Borrar progreso | — | Abre confirmación; al aceptar borra `freemings.progress.v2` y avisa «Progreso borrado.» durante 2,5 s. |
| Idioma: español | fijo | Texto informativo, no selector. |
| Volver | — | Cierra y devuelve el foco al origen (menú o pausa). |

- Persistencia: `freemings.settings.v1` (`music`, `effects`, `muted`, `fullscreen`) y
  `freemings.progress.v2` (`levels`, `plazaLevel`, `freemingKinds`, `plazaBuilt`), con migración
  desde `v1`.
- Los valores de audio se guardan, pero hoy no hay pistas de audio en la partida.
- La pantalla completa no se solicita sola al recargar: el navegador exige un gesto.

## 6. Menú de pausa

![Menú de pausa](capturas/pausa.png)

*Captura del panel real. La versión con las marcas 1–5 está en [01.3 · Menú de pausa](../index.html#pausa).*

Se abre solo con `Esc` en `playing`. No hay atajo `P` ni botón de pausa en el HUD.

| Opción | Efecto |
|---|---|
| Reanudar | Vuelve a `playing` sin saltarse la simulación. |
| Reiniciar | Cuenta el intento, reconstruye el mundo y devuelve el reloj a 2:00. Sin confirmación. |
| Ajustes | Abre ajustes encima; la pausa queda `inert`. |
| Salir al pueblo | Abre confirmación: «Volverás al pueblo. La expedición no se guarda.» |

- El pie dice `Esc para reanudar`.
- En pausa, `R` **no** reinicia: `input.ts` solo atiende `Esc`, `↑/↓` y `W/S` en ese estado.
- El HUD se atenúa a `opacity: .35` y muestra el badge `PAUSA`.
- No se acumulan ticks, no se llama a `rig.update()` y el reloj de animación se congela.
- La retícula sigue calculándose, pero el arrastre y el zoom de cámara quedan desactivados.
- La capa es `.overlay.sheet`: fondo `rgba(4,12,16,.62)` con desenfoque de 3 px, sin animación
  propia.

## 7. Confirmaciones

![Confirmación Salir al pueblo](capturas/pausa-confirmacion.png)

*Captura del panel real. La versión con las marcas 1–4 está en [01.3 · Confirmación](../index.html#pausa).*

La misma hoja resuelve dos casos:

| Caso | Título | Texto | Botones |
|---|---|---|---|
| Salir al pueblo | Salir al pueblo | Volverás al pueblo. La expedición no se guarda. | Cancelar · Salir |
| Borrar progreso | Borrar progreso | Se borrarán los mejores tiempos y el progreso guardado. | Cancelar · Borrar |

Al abrir una confirmación se guarda el foco de origen y se marca como `inert` la capa anterior
(ajustes si están abiertos; si no, la pausa). Al cerrar se restaura el foco y el `inert`.

## 8. Foco y accesibilidad

- `openPause()` enfoca «Reanudar»; `pointerenter` también mueve el foco.
- `openSettings()` guarda `document.activeElement` y lo restaura al volver.
- `openConfirm()` hace lo mismo y aísla la capa de debajo con `inert`.
- El foco visible usa borde de meseta y contorno de hueso; la variante peligrosa usa ámbar.
- Con `prefers-reduced-motion` se acortan las transiciones del menú y del resultado.
- La ayuda es la única capa que no aísla el menú con `inert`.

## 9. Textos literales

| Pantalla | Textos |
|---|---|
| Menú | `Freemings` · `pequeños, tercos, libres` · `Jugar` · `Cómo jugar` · `Ajustes` · `Ir al taller` · `Salir` · `v0.1 · prototipo` |
| Aviso de salida | `Cierra la pestaña para salir.` |
| Pausa | `Pausa` · `Reanudar` · `Reiniciar` · `Ajustes` · `Salir al pueblo` · `Esc para reanudar` · `PAUSA` |
| Ajustes | `Música` · `Efectos` · `Silenciar todo` · `Pantalla completa` · `Borrar progreso` · `Progreso borrado.` · `Idioma: español` · `Volver` |
| Confirmación | `Cancelar` · `Salir` · `Borrar` |

## 10. Huecos detectados

- `documentacion/diseno.md` sigue hablando de «Salir al menú» y de un atajo `P`; el código usa
  «Salir al pueblo» y no tiene atajo de pausa.
- La ayuda no incluye `1` y `2` de cámara, aunque `input.ts` los atiende.
- No hay tests de interfaz para menú, pausa, ajustes ni confirmación; el único test es
  `tests/determinism.test.ts`.
- Los botones de acción del pueblo («Expedición», «Volver al menú») siguen sin ficha propia.
- El resultado real dice «Pueblo», no «Menú»; `diseno.md` todavía describe la versión anterior.

## 11. Cómo se prueba

- Menú principal en el taller: [01.2 · Menú principal](../index.html#menu).
- Menú de pausa en el taller: [01.3 · Menú de pausa](../index.html#pausa).
- En el juego: `bun run dev`, abrir `http://127.0.0.1:47831/`, pulsar **Jugar**, entrar en
  **Expedición · El desfiladero** y probar `Esc`, `R`, **Ajustes** y **Salir al pueblo**.
- En el taller: `bun run dev:taller`, abrir `http://127.0.0.1:47832/docs/taller/`.
- Capturas: `bun run capturas` compara los paneles contra las imágenes versionadas;
  `bun run capturas:actualizar` las regenera cuando el cambio es intencionado. El workflow
  `.github/workflows/taller-visual.yml` falla en cada push si la interfaz se separa de la
  base y publica el diff como artefacto. Reglas completas en [capturas/README.md](capturas/README.md).
