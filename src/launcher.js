/**
 * Launcher del lab: categorías, tarjetas y detalle.
 *
 * La primera versión trae una escena en vivo (terreno) y su captura estática;
 * el resto de escenas se migran en el segundo paso.
 */

const thumb = "./galeria/terreno.jpg";

const CATEGORIES = [
  { id: "live", label: "Escenas en vivo", tile: "photo", count: 1 },
  { id: "gallery", label: "Galería estática", tile: "photo", count: 1 },
  { id: "editor", label: "Editor", tile: "editor", count: 0 },
  { id: "guides", label: "Guías", tile: "guide", count: 0 },
];

const ITEMS = [
  {
    id: "terreno-vivo",
    cat: "live",
    title: "Terreno del pueblo",
    desc: "Meseta, terrazas y escarpe. Se monta una vez y se exporta para la ficha de Notion.",
    thumb,
    href: "./escena.html?escena=terreno",
    type: "live",
    meta: ["02", "PNG · 3D"],
    rows: [
      ["Salida", "2400 × 1800"],
      ["Fondo", "tinta / claro"],
      ["Motor", "activo"],
      ["Ficha", "Notion · Estructura"],
    ],
  },
  {
    id: "terreno-galeria",
    cat: "gallery",
    title: "Terreno del pueblo · captura",
    desc: "PNG ya generado para la documentación. Se abre al instante, sin cargar el motor.",
    thumb,
    href: "./galeria/terreno.html",
    type: "static",
    meta: ["02", "JPG"],
    rows: [
      ["Formato", "PNG"],
      ["Tamaño", "1600 × 1200 JPG"],
      ["Motor", "ninguno"],
      ["Ficha", "Notion · Estructura"],
    ],
  },
];

const NOTES = {
  editor: "El editor llega en el segundo paso: props, materiales y guardado de escena.",
  guides: "Las guías llegan en el segundo paso: cómo se monta y se exporta una escena.",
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

function renderCats() {
  cats.innerHTML = "";
  for (const cat of CATEGORIES) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `cat ${cat.tile}`.trim();
    button.setAttribute("aria-current", String(cat.id === activeCat));
    button.innerHTML = `<span class="tile"></span><em>${String(cat.count).padStart(2, "0")}</em><strong>${cat.label}</strong>`;
    const tile = button.querySelector(".tile");
    if (cat.tile === "photo" && tile) tile.style.backgroundImage = `url(${thumb})`;
    button.addEventListener("click", () => {
      activeCat = cat.id;
      const first = ITEMS.find((item) => item.cat === activeCat);
      selected = first ?? null;
      render();
    });
    cats.append(button);
  }
}

function renderGrid() {
  grid.innerHTML = "";
  const items = ITEMS.filter((item) => item.cat === activeCat);
  const cat = CATEGORIES.find((entry) => entry.id === activeCat);
  gridTitle.textContent = cat.label === "Escenas en vivo" ? "Escenas de documentación" : cat.label;
  gridCount.textContent = `${String(items.length).padStart(2, "0")} disponible${items.length === 1 ? "" : "s"}`;

  if (!items.length) {
    const note = document.createElement("p");
    note.className = "note";
    note.textContent = NOTES[activeCat] ?? "Todavía no hay nada aquí.";
    grid.append(note);
    return;
  }

  for (const item of items) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.setAttribute("aria-current", String(selected?.id === item.id));
    card.innerHTML = `
      <img src="${item.thumb}" alt="" />
      <div class="name">${item.title}</div>
      <div class="meta"><span>${item.meta[0]}</span><span>${item.meta[1]}</span></div>
    `;
    card.addEventListener("click", () => {
      selected = item;
      render();
    });
    card.addEventListener("dblclick", () => {
      window.location.href = item.href;
    });
    grid.append(card);
  }

  const more = document.createElement("div");
  more.className = "card new";
  more.textContent = activeCat === "gallery" ? "Más capturas\nen el paso 2" : "6 escenas más\nen el paso 2";
  grid.append(more);
}

function renderDetail() {
  if (!selected) {
    detail.innerHTML = `
      <h2>${CATEGORIES.find((c) => c.id === activeCat)?.label ?? "Lab"}</h2>
      <p>${NOTES[activeCat] ?? "Elige una tarjeta para ver su ficha."}</p>
    `;
    selection.innerHTML = "Sin selección";
    open.setAttribute("href", "#");
    open.classList.add("is-disabled");
    open.setAttribute("aria-disabled", "true");
    return;
  }

  const action = selected.type === "live" ? "Abrir escena" : "Ver imagen";
  detail.innerHTML = `
    <img src="${selected.thumb}" alt="" />
    <h2>${selected.title}</h2>
    <p>${selected.desc}</p>
    <div class="lab-rows">
      ${selected.rows.map(([label, value]) => `<div class="lab-row"><span>${label}</span><b>${value}</b></div>`).join("")}
    </div>
    <div class="lab-actions">
      <a class="btn primary" href="${selected.href}">${action}</a>
    </div>
  `;
  selection.innerHTML = `Seleccionada <b>${selected.title}</b> · ${selected.type === "live" ? "escena en vivo" : "galería estática"}`;
  open.setAttribute("href", selected.href);
  open.textContent = action === "Abrir escena" ? "Abrir" : "Ver";
  open.classList.remove("is-disabled");
  open.removeAttribute("aria-disabled");
}

function render() {
  renderCats();
  renderGrid();
  renderDetail();
}

render();
