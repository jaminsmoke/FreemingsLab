# FreemingsLab

El **lab de Freemings**: un editor y un hub de **escenas 3D reutilizables**. No es una copia
del juego ni un nivel jugable: consume `@freemings/engine` y monta sus propias escenas para
galerías, fichas, capturas y pruebas.

- Editor de escenas: cámara, luz, materiales, props y composición.
- Hub: cada escena se monta una vez y se reutiliza.
- También sirve la portada (`portada.html`) y el aviso de documentación (`documentacion.html`).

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
