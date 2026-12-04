/**
 * Registro de escenas de la galería en vivo.
 *
 * Cada escena declara su ficha, sus tres vistas descargables y los controles
 * que admite la ventana. Los módulos de `src/escenas/*-lab.js` montan la
 * escena; aquí solo hay datos.
 */

export const SCENES = {
  rejilla: {
    id: "rejilla",
    family: "mapa",
    title: "Rejilla y bloques",
    desc: "La celda de 1 × 1 × 1, el plano del pueblo y cómo se sostiene lo construido: una pieza, un apoyo y una cara expuesta.",
    plate: "Plate 01 · rejilla",
    hint: "Arrastra para orbitar · rueda para acercarte",
    kind: "3d",
    views: [
      { id: "perspectiva", label: "Perspectiva" },
      { id: "mapa", label: "Mapa" },
      { id: "detalle", label: "Detalle" },
    ],
    rows: [
      ["Celda", "1 × 1 × 1"],
      ["Plano", "170 × 170"],
      ["Ficha", "Notion · Estructura"],
    ],
    controls: { camera: true, light: true, background: true },
  },
  terreno: {
    id: "terreno",
    family: "mapa",
    title: "Terreno del pueblo",
    desc: "La meseta, las terrazas y el escarpe. La escena se monta una vez y sus vistas se descargan desde la ficha.",
    plate: "Plate 02 · terreno",
    hint: "Arrastra para orbitar · rueda para acercarte",
    kind: "3d",
    views: [
      { id: "perspectiva", label: "Perspectiva" },
      { id: "mapa", label: "Mapa" },
      { id: "detalle", label: "Detalle" },
    ],
    rows: [
      ["Plano", "170 × 170"],
      ["Meseta", "56 × 56"],
      ["Ficha", "Notion · Estructura"],
    ],
    controls: { camera: true, light: true, background: true },
  },
  plaza: {
    id: "plaza",
    family: "mapa",
    title: "Plaza principal",
    desc: "La plataforma modular con la hoguera en el centro, en su variante completa: diez niveles que crecen de fuera hacia dentro.",
    plate: "Plate 03 · plaza",
    hint: "Arrastra para orbitar · rueda para acercarte",
    kind: "3d",
    views: [
      { id: "perspectiva", label: "Perspectiva" },
      { id: "mapa", label: "Mapa" },
      { id: "detalle", label: "Detalle" },
    ],
    rows: [
      ["Nivel", "10 · Plaza mayor"],
      ["Huella", "20 × 20"],
      ["Ficha", "Notion · El pueblo"],
    ],
    controls: { camera: true, light: true, background: true },
  },
  colono: {
    id: "colono",
    family: "personaje",
    title: "El colono",
    desc: "Las cinco clases de Freeming en la vista real de juego, con su herramienta KayKit y la silueta A de base.",
    plate: "Plate 04 · colono",
    hint: "Arrastra para orbitar · rueda para acercarte",
    kind: "3d",
    views: [
      { id: "perspectiva", label: "Perspectiva" },
      { id: "frente", label: "Frente" },
      { id: "detalle", label: "Detalle" },
    ],
    rows: [
      ["Clases", "5 · base y oficios"],
      ["Alto", "1,40 unidades"],
      ["Ficha", "Notion · El colono"],
    ],
    controls: { camera: true, light: true, background: true },
  },
  pico: {
    id: "pico",
    family: "asset",
    title: "Minero · Pico",
    desc: "El GLTF original de KayKit a escala 1:1, junto a la referencia de un colono de 1,40 unidades.",
    plate: "Plate 05 · pico",
    hint: "Arrastra para orbitar · rueda para acercarte",
    kind: "3d",
    views: [
      { id: "perspectiva", label: "Perspectiva" },
      { id: "perfil", label: "Perfil" },
      { id: "detalle", label: "Detalle" },
    ],
    rows: [
      ["Asset", "pickaxe.gltf · CC0"],
      ["Alto", "0,70 en juego"],
      ["Ficha", "Notion · El colono"],
    ],
    controls: { camera: true, light: true, background: true },
  },
  hud: {
    id: "hud",
    family: "interfaz",
    title: "Piezas del HUD",
    desc: "Lo que se lee encima del pueblo: recursos, cabecera, línea de nivel y pista de cámara, a tamaño real.",
    plate: "Plate 06 · HUD",
    hint: "Muestra estática · piezas 1:1",
    kind: "ui",
    views: [
      { id: "conjunto", label: "Conjunto" },
      { id: "recursos", label: "Recursos" },
      { id: "panel", label: "Panel" },
    ],
    rows: [
      ["Piezas", "5 · 1:1"],
      ["Hoja", "pueblo-hud.css"],
      ["Ficha", "Notion · El pueblo"],
    ],
    controls: { camera: false, light: false, background: false },
  },
  menus: {
    id: "menus",
    family: "interfaz",
    title: "Menús",
    desc: "La primera pantalla, la pausa y los ajustes: las tres capas que envuelven la partida y su foco de teclado.",
    plate: "Plate 07 · menús",
    hint: "Muestra estática · capas del juego",
    kind: "ui",
    views: [
      { id: "principal", label: "Principal" },
      { id: "pausa", label: "Pausa" },
      { id: "ajustes", label: "Ajustes" },
    ],
    rows: [
      ["Capas", "menú · pausa · ajustes"],
      ["Hoja", "style.css del juego"],
      ["Ficha", "Notion · Interfaz"],
    ],
    controls: { camera: false, light: false, background: false },
  },
};

export const SCENE_ORDER = ["rejilla", "terreno", "plaza", "colono", "pico", "hud", "menus"];
