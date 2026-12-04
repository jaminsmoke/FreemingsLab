/**
 * Launcher del lab: categorías, secciones plegables y detalle.
 *
 * La galería en vivo agrupa secciones (Escenas, Bloques…) y cada escena lleva
 * su propia galería estática en la ficha.
 */

import { FAMILIAS, FAMILIA_ORDER } from "./datos/familias.js";
import { BLOCKS } from "./datos/bloques.js";

const ITEMS = [
  {
    id: "rejilla",
    cat: "live",
    family: "mapa",
    title: "Rejilla y bloques",
    desc: "La celda de 1 × 1 × 1, el plano del pueblo y el apoyo de lo construido.",
    thumb: "./galeria/rejilla-perspectiva.jpg",
    href: "./escena.html?escena=rejilla",
    type: "live",
    meta: ["01", "PNG · 3D"],
    rows: [
      ["Celda", "1 × 1 × 1"],
      ["Plano", "170 × 170"],
      ["Vistas", "PNG 1800 × 1350"],
    ],
  },
  {
    id: "terreno",
    cat: "live",
    family: "mapa",
    title: "Terreno del pueblo",
    desc: "Meseta, terrazas y escarpe. Se monta una vez y se exporta para la ficha de Notion.",
    thumb: "./galeria/terreno-perspectiva.jpg",
    href: "./escena.html?escena=terreno",
    type: "live",
    meta: ["02", "PNG · 3D"],
    rows: [
      ["Plano", "170 × 170"],
      ["Meseta", "56 × 56"],
      ["Vistas", "PNG 1800 × 1350"],
    ],
  },
  {
    id: "plaza",
    cat: "live",
    family: "mapa",
    title: "Plaza principal",
    desc: "La plataforma modular en su nivel completo, con la hoguera y la columnata.",
    thumb: "./galeria/plaza-perspectiva.jpg",
    href: "./escena.html?escena=plaza",
    type: "live",
    meta: ["03", "PNG · 3D"],
    rows: [
      ["Nivel", "10 · Plaza mayor"],
      ["Huella", "20 × 20"],
      ["Vistas", "PNG 1800 × 1350"],
    ],
  },
  {
    id: "colono",
    cat: "live",
    family: "personaje",
    title: "El colono",
    desc: "Las cinco clases en fila, con sus herramientas KayKit y la silueta A de base.",
    thumb: "./galeria/colono-perspectiva.jpg",
    href: "./escena.html?escena=colono",
    type: "live",
    meta: ["04", "PNG · 3D"],
    rows: [
      ["Clases", "5 · base y oficios"],
      ["Alto", "1,40 unidades"],
      ["Vistas", "PNG 1800 × 1350"],
    ],
  },
  {
    id: "pico",
    cat: "live",
    family: "asset",
    title: "Minero · Pico",
    desc: "El GLTF original de KayKit a escala 1:1 frente a la referencia del colono.",
    thumb: "./galeria/pico-perspectiva.jpg",
    href: "./escena.html?escena=pico",
    type: "live",
    meta: ["05", "PNG · 3D"],
    rows: [
      ["Asset", "pickaxe.gltf · CC0"],
      ["Escala", "1:1 · 0,70"],
      ["Vistas", "PNG 1800 × 1350"],
    ],
  },
  {
    id: "hud",
    cat: "live",
    family: "interfaz",
    title: "Piezas del HUD",
    desc: "Recursos, cabecera y ficha a tamaño real, sobre el fondo del pueblo.",
    thumb: "./galeria/hud-conjunto.jpg",
    href: "./escena.html?escena=hud",
    type: "live",
    meta: ["06", "PNG · UI"],
    rows: [
      ["Piezas", "5 · 1:1"],
      ["Hoja", "pueblo-hud.css"],
      ["Vistas", "PNG 1800 × 1350"],
    ],
  },
  {
    id: "menus",
    cat: "live",
    family: "interfaz",
    title: "Menús",
    desc: "Menú principal, pausa y ajustes: las capas que envuelven la partida.",
    thumb: "./galeria/menus-principal.jpg",
    href: "./escena.html?escena=menus",
    type: "live",
    meta: ["07", "PNG · UI"],
    rows: [
      ["Capas", "menú · pausa · ajustes"],
      ["Hoja", "style.css del juego"],
      ["Vistas", "PNG 1800 × 1350"],
    ],
  },
];

const BLOCK_ITEMS = BLOCKS.map((block) => ({
  id: `bloque-${block.key}`,
  cat: "block",
  family: "bloque",
  title: block.name,
  desc: `Cubo de 1 × 1 × 1 · ${block.hardness} · ${block.topMaterial?.name ?? block.name} en la tapa.`,
  thumb: `./galeria/bloque-${block.key}.jpg`,
  href: `./bloque.html?bloque=${block.key}`,
  type: "block",
  action: "Abrir bloque",
  meta: [String(block.order).padStart(2, "0"), block.hardness.toUpperCase()],
  rows: [
    ["Dureza", block.hardness],
    ["Tapa", block.topMaterial ? `${block.topMaterial.name} · ${block.topMaterial.origin}` : block.name],
    ["Paredes", block.wallMaterial ? `${block.wallMaterial.name} · ${block.wallMaterial.origin}` : block.name],
    ["PBR", block.pbr],
  ],
}));

const CATEGORIES = [
  { id: "live", label: "Galería en vivo", tile: "photo" },
  { id: "editor", label: "Editor", tile: "editor" },
  { id: "guides", label: "Guías", tile: "guide" },
];

const SECTIONS = {
  live: [
    ...FAMILIA_ORDER.map((family) => ({
      id: family,
      title: FAMILIAS[family].plural,
      open: true,
      items: ITEMS.filter((item) => item.cat === "live" && item.family === family),
    })),
    {
      id: "bloques",
      title: "Bloques",
      open: true,
      items: BLOCK_ITEMS,
    },
  ],
  editor: [
    {
      id: "editor",
      title: "Editor",
      open: true,
      items: [],
      note: "Props, materiales y guardado de escena. Llega en el siguiente paso.",
    },
  ],
  guides: [
    {
      id: "guias",
      title: "Guías",
      open: true,
      items: [],
      note: "Cómo se monta y se exporta una escena. Llegan en el siguiente paso.",
    },
  ],
};

const cats = document.getElementById("cats");
const grid = document.getElementById("grid");
const detail = document.getElementById("detail");
const gridTitle = document.getElementById("grid-title");
const gridCount = document.getElementById("grid-count");
const selection = document.getElementById("selection");
const open = document.getElementById("open");

let activeCat = "live";
let selected = ITEMS.find((item) => item.cat === activeCat) ?? null;

function countFor(cat) {
  if (cat === "live") return ITEMS.length + BLOCK_ITEMS.length;
  return ITEMS.filter((item) => item.cat === cat).length;
}

function renderCats() {
  cats.innerHTML = "";
  for (const cat of CATEGORIES) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `cat ${cat.tile}`.trim();
    button.setAttribute("aria-current", String(cat.id === activeCat));
    button.innerHTML = `<span class="tile"></span><em>${String(countFor(cat.id)).padStart(2, "0")}</em><strong>${cat.label}</strong>`;
    const tile = button.querySelector(".tile");
    if (cat.tile === "photo" && tile) {
      const cover = ITEMS.find((item) => item.id === "terreno") ?? ITEMS[0];
      tile.style.backgroundImage = `url(${cover.thumb})`;
    }
    button.addEventListener("click", () => {
      activeCat = cat.id;
      selected = ITEMS.find((item) => item.cat === activeCat) ?? null;
      render();
    });
    cats.append(button);
  }
}

function card(item) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "card";
  button.classList.toggle("is-block", item.type === "block");
  button.setAttribute("aria-current", String(selected?.id === item.id));
  button.innerHTML = `
    <img src="${item.thumb}" alt="" />
    <span class="card-family">${FAMILIAS[item.family].label}</span>
    <div class="name">${item.title}</div>
    <div class="meta"><span>${item.meta[0]}</span><span>${item.meta[1]}</span></div>
  `;
  button.addEventListener("click", () => {
    selected = item;
    render();
  });
  button.addEventListener("dblclick", () => {
    window.location.href = item.href;
  });
  return button;
}

function renderGrid() {
  grid.innerHTML = "";
  const cat = CATEGORIES.find((entry) => entry.id === activeCat);
  const sections = SECTIONS[activeCat] ?? [];
  const total = sections.reduce((sum, section) => sum + section.items.length, 0);

  gridTitle.textContent = cat.label;
  gridCount.textContent = `${String(sections.length).padStart(2, "0")} sección${sections.length === 1 ? "" : "es"} · ${String(total).padStart(2, "0")} ficha${total === 1 ? "" : "s"}`;

  for (const section of sections) {
    const details = document.createElement("details");
    details.className = "lab-section";
    details.open = section.open;

    const summary = document.createElement("summary");
    summary.innerHTML = `
      <span class="chev" aria-hidden="true">›</span>
      <h2>${section.title}</h2>
      <em>${section.items.length ? String(section.items.length).padStart(2, "0") : "—"}</em>
    `;
    details.append(summary);

    const body = document.createElement("div");
    body.className = "section-grid";
    if (!section.items.length) {
      const note = document.createElement("p");
      note.className = "note";
      note.textContent = section.note ?? "Todavía no hay nada aquí.";
      body.append(note);
    } else {
      for (const item of section.items) body.append(card(item));
    }
    details.append(body);
    grid.append(details);
  }
}

function renderDetail() {
  if (!selected) {
    detail.innerHTML = `
      <h2>${CATEGORIES.find((c) => c.id === activeCat)?.label ?? "Lab"}</h2>
      <p>Elige una tarjeta para ver su ficha.</p>
    `;
    selection.innerHTML = "Sin selección";
    open.setAttribute("href", "#");
    open.setAttribute("aria-disabled", "true");
    return;
  }

  const action = selected.action ?? "Abrir escena";
  detail.innerHTML = `
    <img src="${selected.thumb}" alt="" />
    <h2>${selected.title}</h2>
    <p>${selected.desc}</p>
    <div class="lab-rows">
      ${[["Familia", FAMILIAS[selected.family].label], ...selected.rows].map(([label, value]) => `<div class="lab-row"><span>${label}</span><b>${value}</b></div>`).join("")}
    </div>
    <div class="lab-actions">
      <a class="btn primary" href="${selected.href}">${action}</a>
    </div>
  `;

  selection.innerHTML = `Seleccionada <b>${selected.title}</b> · ${FAMILIAS[selected.family].label}`;
  open.setAttribute("href", selected.href);
  open.textContent = "Abrir";
  open.removeAttribute("aria-disabled");
}

function render() {
  renderCats();
  renderGrid();
  renderDetail();
}


render();
