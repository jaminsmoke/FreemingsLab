# FreemingsLab

El taller de **Freemings**: galería 3D, fichas de bloques y del pueblo, y documentación viva.
Es la herramienta de desarrollo; no forma parte del juego.

- Portada: `portada.html`
- Taller: `index.html`
- Documentación: `documentacion.html`

## Desarrollo

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

Para publicar bajo un subdirectorio (GitHub Pages), fija la base:

```sh
BASE_PATH=/FreemingsLab/ npm run build
```

## Dependencias

- `@freemings/engine@0.1.0` — motor compartido con el juego, publicado en npm.
- `three` — peer dependency del motor.

## Licencia

- Código: **MIT** (ver `LICENSE`).
- Textos, capturas y diagramas: **CC BY 4.0**.
- Assets de terceros: **CC0 1.0** con créditos en `CREDITOS.md`.
- Marca «Freemings» fuera de las licencias. Sin relación con los titulares de Lemmings.

Detalle en `LICENCIAS.md`.
