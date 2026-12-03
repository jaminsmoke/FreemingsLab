/**
 * Secciones del taller: textos de cabecera, subsecciones y controles del
 * escenario que pertenecen a cada una.
 */
import { PUEBLO_SIZE } from "../datos/pueblo.js";

export const SECTIONS = {
  struct: {
    kicker: "01 · Estructura",
    title: "Características estructurales",
    desc: `Las reglas del mundo que se pisa: la celda de 1 × 1 × 1 y el plano de ${PUEBLO_SIZE} × ${PUEBLO_SIZE} del pueblo, con su meseta y su escarpe; los catorce bloques con su ficha, su tapa, sus paredes y su dureza; cómo se sostiene lo construido, cómo se edita el terreno y qué caras se dibujan.`,
    tags: ["ESTRUCTURA", "VOXEL", "SOPORTE", "EDICIÓN"],
    label: "Rejilla y bloques",
    sub: `1 bloque = 1 unidad · plano ${PUEBLO_SIZE} × ${PUEBLO_SIZE}`,
  },
  menu: {
    kicker: "01.2 · Interfaz",
    title: "Menú principal",
    desc:
      "La primera pantalla: cinco opciones, una escena del pueblo al fondo y un foco que se mueve con las flechas. Jugar abre el pueblo, no el nivel; Salir avisa en lugar de cerrar la pestaña.",
    tags: ["UI", "MENÚ", "FOCO"],
    label: "Menú principal",
    sub: "cinco opciones · foco con teclado",
  },
  pausa: {
    kicker: "01.3 · Interfaz",
    title: "Menú de pausa",
    desc:
      "La hoja que aparece con Esc en partida: reanudar, reiniciar, ajustes y salir al pueblo. El HUD se atenúa, el reloj se congela y el foco vuelve al origen al cerrar los diálogos.",
    tags: ["UI", "PAUSA", "DIÁLOGOS"],
    label: "Menú de pausa",
    sub: "Esc · cuatro acciones · confirmación",
  },
  colono: {
    kicker: "02 · El colono",
    title: "El colono",
    desc:
      "La silueta A en la vista real de juego: base idle sin herramienta, minero con pico, leñador con hacha, albañil con martillo y explorador con pala. Las cinco clases viven en su propia vista y las animaciones —idle, andar, trabajar, caer, aterrizar, celebrar y sentado— en otra.",
    tags: ["D2", "3D", "CLASES", "ANIMACIONES"],
    label: "Clases de Freeming",
    sub: "cinco clases · una vista de animaciones",
    ficha: {
      kicker: "Ficha · colono",
      title: "Silueta A",
      note: "Manos de hueso, traje del oficio y herramientas KayKit. La base idle va con la cabeza descubierta; solo el minero lleva casco-lámpara. Cada oficio equipa su herramienta para trabajar y la devuelve a la espalda.",
      foot: "Los assets están registrados en documentacion/assets.md; el casco y la lámpara son geometría propia.",
    },
  },
  pico: {
    kicker: "Herramienta del minero",
    title: "Minero · Pico",
    desc:
      "Herramienta del minero: el GLTF original CC0, a escala 1:1, frente a una referencia de colono de 1,40 unidades. En juego se instancia una sola vez, con 0,70 de alto.",
    tags: ["D2b", "CC0", "1:1"],
    label: "GLTF · escala 1:1",
    sub: "referencia hueso · 1,40 de alto",
    ficha: {
      kicker: "Ficha · KayKit",
      title: "Pickaxe",
      note: "Kay Lousberg · CC0 1.0. Solo el pico se copia al build; la librería completa se queda fuera.",
      foot: "Arrastra el modelo para girarlo. El auto-giro se puede pausar desde el escenario.",
    },
  },
  silueta: {
    kicker: "04 · Lectura",
    title: "Silueta 64",
    desc:
      "El colono en negro sobre hueso dentro de una caja de 64 × 64. La prueba real, sin anillo, sombra ni HUD: solo la tinta que sobrevive a distancia.",
    tags: ["D2", "64 px", "Prueba"],
    label: "Silueta · 64 px",
    sub: "tinta sobre hueso · ×4 de inspección",
    ficha: {
      kicker: "Ficha · lectura",
      title: "34 × 53",
      note: "La caja de 64 px es la prueba; la ampliación ×4 solo sirve para inspeccionar los píxeles.",
      foot: "El pico se separa del brazo y la lámpara sigue marcando la dirección. La silueta A se mantiene.",
    },
  },
  cien: {
    kicker: "05 · Rendimiento",
    title: "100 colonos",
    desc:
      "Cien colonos con el pico real en una rejilla, sin el mundo del nivel. El banco mide CPU, render y rAF; el objetivo es mantenerse por encima de 60 fps.",
    tags: ["D2c", "100", "Bench"],
    label: "Banco · vista instanciada",
    sub: "sin mundo · objetivo 60 fps",
    ficha: {
      kicker: "Ficha · instancing",
      title: "100 agentes",
      note: "Una sola malla de pico para todos los colonos. El banco aísla la vista; el mundo del nivel se dibuja aparte.",
      foot: "La medición en vivo tarda 3 s. Si cambias de sección, se cancela para no falsear el resultado.",
    },
  },
  kit: {
    kicker: "06 · Lenguaje",
    title: "El lenguaje",
    desc:
      "Seis colores, tres familias de sistema y formas de cuaderno de obra. El turquesa solo aparece en meta, rescate, foco y acción primaria.",
    tags: ["D1", "Paleta", "Assets"],
    label: "Kit · identidad",
    sub: "color · tipo · forma",
  },
  "pueblo-terreno": {
    kicker: "03.1 · El pueblo",
    title: "Terreno en bloques",
    desc:
      "El plano del pueblo, celda a celda: meseta llana para la plaza, terrazas de borde y escarpe cuantizado. Solo se dibujan las caras expuestas y la base todavía no se pica.",
    tags: ["VOXEL", "TERRENO", "BASE FIJA"],
    label: "Terreno del pueblo",
    sub: "celda de 1 unidad · base fija",
  },
  "pueblo-plaza": {
    kicker: "03.2 · El pueblo",
    title: "Plaza principal",
    desc:
      "El primer elemento construido del pueblo: una plataforma modular con la hoguera en el centro y diez variantes que crecen de fuera hacia dentro, nivel a nivel.",
    tags: ["MODULAR", "CC0 1.0", "10 VARIANTES"],
    label: "Plaza principal",
    sub: "asset modular · escala 1:1",
  },
  "pueblo-materiales": {
    kicker: "03.3 · El pueblo",
    title: "Acabados de la plaza",
    desc:
      "Los ocho acabados con los que la escena sustituye el atlas del pack, de qué pieza sale cada uno y cómo se agrupa la geometría por material.",
    tags: ["PALETA", "8 ACABADOS", "ATLAS"],
    label: "Acabados de la plaza",
    sub: "paleta del proyecto · 8 acabados",
  },
  "pueblo-hud": {
    kicker: "03.4 · El pueblo",
    title: "HUD",
    desc:
      "Lo que se lee encima del pueblo: recursos, cabecera, línea de nivel y pista de cámara, dibujados a tamaño real con la hoja del juego.",
    tags: ["HUD", "1:1", "PIEZAS"],
    label: "Piezas del HUD",
    sub: "cinco piezas · tamaño real",
  },
  "pueblo-seleccion": {
    kicker: "03.5 · El pueblo",
    title: "Selección",
    desc:
      "La ficha que abre la plaza al tocarla en el pueblo: resumen, subida de nivel y árbol de niveles. Es la misma pieza que usa el juego.",
    tags: ["FICHA", "NIVELES", "MUESTRA"],
    label: "Ficha de selección",
    sub: "resumen · subir · niveles",
  },
  "pueblo-indice": {
    kicker: "03.6 · El pueblo",
    title: "Índice de assets",
    desc:
      "Cada pieza del pueblo con su ficha y su vista, en un solo sitio. Las piezas nuevas se añaden al crearse, sin estado de partida.",
    tags: ["ÍNDICE", "ASSETS", "DOCUMENTACIÓN"],
    label: "Índice de assets",
    sub: "las piezas, una a una",
  },
};

export const SUBSECTIONS = {
  struct: [
    { label: "Rejilla", target: "struct-grid" },
    { label: "Soporte", target: "struct-support" },
    { label: "Edición", target: "struct-edit" },
    { label: "Caras", target: "struct-faces" },
    { label: "Dureza", target: "struct-hardness" },
    { label: "Del plano al terreno", target: "struct-terrain" },
    { label: "Materiales", target: "struct-materials" },
  ],
  menu: [
    { label: "Opciones", target: "menu-options" },
    { label: "Cómo jugar", target: "menu-help" },
    { label: "Ajustes", target: "menu-settings" },
  ],
  pausa: [
    { label: "Acciones", target: "pause-actions" },
    { label: "Confirmación", target: "pause-confirm" },
    { label: "Foco y estados", target: "pause-focus" },
  ],
  colono: [
    { label: "Clases de Freeming", tab: "clases", target: "stage-shell" },
    { label: "Animaciones", tab: "animaciones", target: "stage-shell" },
  ],
  pico: [
    { label: "Modelo 1:1", target: "stage-shell" },
    { label: "Ficha", target: "ficha" },
  ],
  silueta: [
    { label: "Prueba 64", target: "stage-shell" },
    { label: "Lectura", target: "ficha" },
  ],
  cien: [
    { label: "Banco", target: "stage-shell" },
    { label: "Medición", target: "under-stage" },
  ],
  kit: [
    { label: "Paleta", target: "kit-palette" },
    { label: "Tipografía", target: "kit-type" },
    { label: "Formas", target: "kit-forms" },
    { label: "Assets", target: "kit-assets" },
  ],
};

/** Controles del escenario que se ven en cada sección. */
export const CONTROLS_BY_SECTION = {
  colono: ["demo-pause", "demo-reset"],
  pico: ["pico-spin"],
  cien: ["bench-run"],
};
