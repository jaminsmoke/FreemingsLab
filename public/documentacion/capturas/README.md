# Capturas de interfaz

> Imágenes base del test visual del taller. No se editan a mano: las genera
> Playwright desde el juego real.

## Qué hay

| Archivo | Panel |
|---|---|
| `menu-principal.png` | Menú principal |
| `menu-como-jugar.png` | Ayuda «Cómo jugar» |
| `menu-ajustes.png` | Ajustes |
| `pausa.png` | Menú de pausa |
| `pausa-confirmacion.png` | Confirmación «Salir al pueblo» |

Las imágenes se capturan sobre un fondo fijo y sin el canvas 3D para que la
comparación no dependa de la cámara ni de la GPU. Los paneles conservan su
opacidad y su composición.

## Comprobar

```bash
bun run capturas
```

Playwright pide `index.html` al servidor, quita los scripts, inyecta el CSS real
y muestra cada panel por separado. No arranca el motor 3D ni carga GLTF: así la
comparación es rápida y no depende de WebGL, de la cámara ni de la GPU. Si la
diferencia supera la tolerancia, el test falla y deja `test-results/visual` con
la imagen real y el diff.

## Actualizar

Cuando el cambio de interfaz es intencionado:

```bash
bun run capturas:actualizar
```

Después se revisan las imágenes, se actualiza la leyenda de
`docs/taller/src/datos/capturas.js` si cambian las marcas y se commitean los PNG
junto al cambio. El workflow `.github/workflows/taller-visual.yml` ejecuta la
comparación en cada push y publica el diff como artefacto si falla.

## Regla

Si el diff aparece sin un cambio de interfaz buscado, es una regresión visual:
no se actualiza la base para taparla.
