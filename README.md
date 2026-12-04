# FreemingsLab

El **lab de Freemings**: un editor y un hub de **escenas 3D reutilizables**. No es una copia
del juego ni un nivel jugable: consume `@freemings/engine` y monta sus propias escenas para
galerías, fichas, capturas y pruebas.

- Editor de escenas: cámara, luz, materiales, props y composición.
- Hub: cada escena se monta una vez y se reutiliza.
- También sirve la portada (`portada.html`) y el aviso de documentación (`documentacion.html`).

## Escenas

El launcher (`index.html`) abre la ventana de escena con `escena.html?escena=<id>`. Cada
escena tiene su módulo en `src/escenas/` y tres vistas descargables en `public/galeria/`
(PNG 1800 × 1350 para Notion y JPG 1200 × 900 para miniaturas):

- `rejilla` — la celda, el plano y el apoyo.
- `terreno` — la meseta, las terrazas y el escarpe.
- `plaza` — la plaza principal en su nivel completo.
- `colono` — las cinco clases de Freeming.
- `pico` — el pico de KayKit a 1:1.
- `hud` — las piezas del HUD a tamaño real.
- `menus` — menú principal, pausa y ajustes.

## Bloques

La biblioteca de los 14 bloques vive en la sección **Bloques** del launcher. Cada ficha abre
`bloque.html?bloque=<key>`, con el cubo de 1 × 1 × 1 en 3D, sus vistas de tapa y paredes, la
dureza, el PBR y un PNG 1800 × 1350 para Notion. Los cubos se renderizan desde los materiales
del motor; las imágenes de tarjeta y descarga están en `public/galeria/bloque-<key>.*`.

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
