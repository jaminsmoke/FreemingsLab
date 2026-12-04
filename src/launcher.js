/**
 * Launcher del lab: categorías, tarjetas y detalle.
 *
 * Cada escena lleva su propia galería estática en la ficha (perspectivas ya
 * renderizadas); no hay una sección de galería aparte.
 */

const ITEMS = [
  {
    id: "terreno",
    cat: "live",
    title: "Terreno del pueblo",
    desc: "Meseta, terrazas y escarpe. Se monta una vez y se exporta para la ficha de Notion.",
    thumb: "./galeria/terreno-perspectiva.jpg",
    href: "./escena.html?escena=terreno",
    type: "live",
    meta: ["02", "PNG · 3D"],
    rows: [
      ["Salida", "2400 × 1800"],
      ["Fondo", "tinta / claro"],
      ["Motor", "activo"],
      ["Ficha", "Notion · Estructura"],
    ],
    gallery: [
      { label: "Perspectiva", src: "./galeria/terreno-perspectiva.jpg" },
      { label: "Planta", src: "./galeria/terreno-planta.jpg" },
      { label: "Detalle", src: "./galeria/terreno-detalle.jpg" },
    ],
  },
];

const CATEGORIES = [
  { id: "live", label: "Escenas en vivo", tile: "photo" },
  { id: "editor", label: "Editor", tile: "editor" },
  { id: "guides", label: "Guías", tile: "guide" },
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
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxLabel = document.getElementById("lightbox-label");
const lightboxLink = document.getElementById("lightbox-link");

let activeCat = "live";
let selected = ITEMS.find((item) => item.cat === activeCat) ?? null;

function countFor(cat) {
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
    if (cat.tile === "photo" && tile) tile.style.backgroundImage = `url(${ITEMS[0].thumb})`;
    button.addEventListener("click", () => {
      activeCat = cat.id;
      selected = ITEMS.find((item) => item.cat === activeCat) ?? null;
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
  more.textContent = "6 escenas más\nen el paso 2";
  grid.append(more);
}

function openLightbox(entry) {
  if (!lightbox) return;
  lightboxImage.src = entry.src;
  lightboxImage.alt = entry.label;
  lightboxLabel.textContent = entry.label;
  lightboxLink.href = entry.src;
  lightboxLink.download = entry.src.split("/").pop();
  lightbox.hidden = false;
}

function closeLightbox() {
  if (lightbox) lightbox.hidden = true;
}

function renderDetail() {
  if (!selected) {
    detail.innerHTML = `
      <h2>${CATEGORIES.find((c) => c.id === activeCat)?.label ?? "Lab"}</h2>
      <p>${NOTES[activeCat] ?? "Elige una tarjeta para ver su ficha."}</p>
    `;
    selection.innerHTML = "Sin selección";
    open.setAttribute("href", "#");
    open.setAttribute("aria-disabled", "true");
    return;
  }

  const action = "Abrir escena";
  detail.innerHTML = `
    <img src="${selected.thumb}" alt="" />
    <h2>${selected.title}</h2>
    <p>${selected.desc}</p>
    <div class="lab-rows">
      ${selected.rows.map(([label, value]) => `<div class="lab-row"><span>${label}</span><b>${value}</b></div>`).join("")}
    </div>
    <div class="lab-gallery">
      <h3>Galería</h3>
      <div class="thumbs">
        ${(selected.gallery ?? [])
          .map(
            (entry, index) =>
              `<button class="thumb" type="button" data-index="${index}"><img src="${entry.src}" alt="" /><span>${entry.label}</span></button>`,
          )
          .join("")}
      </div>
    </div>
    <div class="lab-actions">
      <a class="btn primary" href="${selected.href}">${action}</a>
    </div>
  `;

  for (const button of detail.querySelectorAll(".thumb")) {
    button.addEventListener("click", () => {
      const entry = selected.gallery[Number(button.dataset.index)];
      if (entry) openLightbox(entry);
    });
  }

  selection.innerHTML = `Seleccionada <b>${selected.title}</b> · escena en vivo`;
  open.setAttribute("href", selected.href);
  open.textContent = "Abrir";
  open.removeAttribute("aria-disabled");
}

function render() {
  renderCats();
  renderGrid();
  renderDetail();
}

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
});

render();
