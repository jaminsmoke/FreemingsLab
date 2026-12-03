/**
 * Navegación del taller: sección activa, subnavegación desplegable, enlaces
 * internos y arranque desde el hash de la URL.
 */
import { el, reduceMotion, state } from "../estado.js";
import { NAV_GROUPS, groupOf, sectionNum } from "../datos/navegacion.js";
import { CONTROLS_BY_SECTION, SECTIONS, SUBSECTIONS } from "../datos/secciones.js";
import { buildFicha, buildUnder, colonoKindData } from "./fichas.js";
import { refreshColono } from "./colono.js";
import { renderBlockSheet, stopMaterialLoop } from "./biblioteca.js";
import { renderGridPlan } from "./plano.js";
import {
  ensurePlaza3D,
  renderPlaza3D,
  renderPlazaResources,
  resizePlaza3D,
} from "../escenas/plaza.js";
import { ensureGround3D, renderGround3D, resizeGround3D } from "../escenas/terreno.js";
import { ensureScenes, renderStage, resizeStage } from "../escenas/indice.js";
import { refreshStageVisibility } from "../escenas/visibilidad.js";
import { startLoop, stopLoop } from "../bucle.js";

/** Los seis paneles de El pueblo: cada vista enseña solo el suyo. */
const PUEBLO_PANELS = {
  "pueblo-terreno": el.groundPanel,
  "pueblo-plaza": el.plazaPanel,
  "pueblo-materiales": el.materialesPanel,
  "pueblo-hud": el.hudPanel,
  "pueblo-seleccion": el.seleccionPanel,
  "pueblo-indice": el.puebloPanel,
};

/** Secciones que sustituyen al escenario por un panel propio. */
const PANELS_BY_SECTION = {
  struct: el.structPanel,
  menu: el.menuPanel,
  pausa: el.pausePanel,
  kit: el.kitPanel,
  ...PUEBLO_PANELS,
};

/** La documentación vive en su propia página, en este mismo puerto. Los
 *  enlaces antiguos del taller (#docs/...) se redirigen allí. */
function docsHref(path = null) {
  const base = "./documentacion.html";
  if (!path) return base;
  const encoded = String(path)
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `${base}#${encoded}`;
}

function redirectLegacyDocs(hash = window.location.hash) {
  const raw = hash.replace(/^#/, "");
  if (raw === "docs") {
    window.location.replace(docsHref());
    return true;
  }
  if (!raw.startsWith("docs/")) return false;
  let path = raw.slice("docs/".length);
  try {
    path = decodeURIComponent(path);
  } catch {
    path = null;
  }
  window.location.replace(docsHref(path));
  return true;
}

/** Genera el rail desde el árbol: grupo > sección. El subnav de tercer nivel
 *  lo coloca renderSubnav junto a la sección activa. */
function renderNav() {
  const nav = document.getElementById("nav");
  if (!nav || nav.dataset.ready) return;
  nav.dataset.ready = "true";

  nav.insertAdjacentHTML(
    "afterbegin",
    NAV_GROUPS.map((group) => {
      const open = group.sections.includes(state.active);
      const items = group.sections
        .map((id) => {
          const section = SECTIONS[id];
          const active = id === state.active;
          return `<button class="nav-item${active ? " is-active" : ""}" type="button" data-section="${id}" title="${section.label} · ${section.sub}"${active ? ' aria-current="page"' : ""}>
            <span class="nav-num">${sectionNum(id)}</span>
            <span class="nav-copy"><strong>${section.label}</strong><small>${section.sub}</small></span>
          </button>`;
        })
        .join("");
      return `<button class="nav-group-btn" type="button" data-group="${group.id}" aria-expanded="${open}" aria-controls="nav-group-${group.id}">
        <span class="nav-num">${group.num}</span><strong>${group.label}</strong>
      </button>
      <div class="nav-children" id="nav-group-${group.id}"${open ? "" : " hidden"}>${items}</div>`;
    }).join(""),
  );
}

function setGroupOpen(groupId, open) {
  // Acordeón: solo un grupo abierto a la vez. Así el rail no crece al explorar.
  NAV_GROUPS.forEach(({ id }) => {
    const isOpen = open && id === groupId;
    const button = document.querySelector(`[data-group="${id}"]`);
    const children = document.getElementById(`nav-group-${id}`);
    button?.setAttribute("aria-expanded", String(isOpen));
    if (children) children.hidden = !isOpen;
  });
}

function clearNavDisclosure(except = null) {
  document.querySelectorAll(".nav-item").forEach((item) => {
    if (item === except) return;
    item.removeAttribute("aria-expanded");
    item.removeAttribute("aria-controls");
    item.classList.remove("is-collapsed");
  });
}

function setSubnavOpen(open) {
  const items = SUBSECTIONS[state.active] ?? [];
  const button = document.querySelector(`.nav-item[data-section="${state.active}"]`);
  state.subnavOpen = open;
  if (!el.subnav) return;
  el.subnav.hidden = !open || items.length === 0;
  if (!button || items.length === 0) return;
  button.setAttribute("aria-expanded", String(open));
  button.setAttribute("aria-controls", "subnav");
  button.classList.toggle("is-collapsed", !open);
}

function renderSubnav(id) {
  const items = SUBSECTIONS[id] ?? [];
  if (!el.subnav) return;
  const button = document.querySelector(`.nav-item[data-section="${id}"]`);
  clearNavDisclosure(button);

  if (items.length === 0) {
    clearNavDisclosure();
    el.subnav.hidden = true;
    el.subnav.innerHTML = "";
    return;
  }

  const activeIndex =
    id === "colono"
      ? Math.max(0, items.findIndex((item) => item.tab === state.colonoTab))
      : 0;
  el.subnav.innerHTML = `
    <span class="subnav-label">En esta sección</span>
    ${items
      .map(
        (item, index) => `
          <button class="subnav-item${index === activeIndex ? " is-active" : ""}" type="button" data-sub-index="${index}"${item.tab ? ` data-sub-tab="${item.tab}"` : ""}>
            ${item.label}
          </button>`,
      )
      .join("")}
  `;

  button?.after(el.subnav);
  setSubnavOpen(state.subnavOpen);
}

function toggleSubnav() {
  if (!(SUBSECTIONS[state.active] ?? []).length) return;
  setSubnavOpen(!state.subnavOpen);
}

function setActiveSub(button) {
  el.subnav?.querySelectorAll(".subnav-item").forEach((item) => {
    item.classList.toggle("is-active", item === button);
  });
}

export function setSection(id, updateHash = true) {
  if (!SECTIONS[id]) return;
  if (id !== "cien" && state.benchMeasuring) {
    state.benchMeasuring = false;
    state.benchStart = 0;
    state.bench.status = "Medición cancelada";
  }
  const sectionChanged = state.active !== id;
  state.active = id;
  if (sectionChanged) state.subnavOpen = true;
  const group = groupOf(id);
  if (group) setGroupOpen(group.id, true);
  const section = SECTIONS[id];

  renderSubnav(id);

  document.querySelectorAll("[data-section]").forEach((button) => {
    const active = button.dataset.section === id;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });

  el.kicker.textContent = section.kicker;
  el.title.textContent = section.title;
  el.desc.textContent = section.desc;
  el.crumb.textContent = section.title;
  el.tags.innerHTML = section.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");
  const kind = id === "colono" ? colonoKindData() : null;
  el.stageLabel.textContent = kind
    ? `${state.colonoTab === "animaciones" ? "Animaciones" : "Clases"} · ${kind.label}`
    : section.label;
  el.stageSub.textContent = kind ? `${kind.tool} · escala de juego` : section.sub;

  el.ficha.innerHTML = buildFicha(id);
  el.under.innerHTML = buildUnder(id);
  if (id === "colono") refreshColono();

  const isSil = id === "silueta";
  /** Las secciones con panel propio sustituyen al escenario; solo una se ve. */
  const isPanelView = id in PANELS_BY_SECTION;
  const isPuebloView = id in PUEBLO_PANELS;
  el.stageShell.hidden = isPanelView;
  el.under.hidden = isPanelView;
  for (const [panelId, panel] of Object.entries(PANELS_BY_SECTION)) {
    if (panel) panel.hidden = panelId !== id;
  }
  if (id === "struct") renderBlockSheet();
  else stopMaterialLoop();
  if (id === "pueblo-plaza" || id === "pueblo-materiales") renderPlazaResources();
  if (id === "pueblo-terreno") {
    void ensureGround3D();
    refreshStageVisibility();
    requestAnimationFrame(() => {
      resizeGround3D(true);
      renderGround3D(0);
    });
  }
  if (id === "pueblo-plaza") {
    void ensurePlaza3D();
    refreshStageVisibility();
    requestAnimationFrame(() => {
      resizePlaza3D(true);
      renderPlaza3D(0, performance.now());
    });
  }
  el.stageCard.classList.toggle("is-sil", isSil);
  el.canvasWrap.hidden = isSil || isPanelView;
  el.silPanel.hidden = !isSil;
  el.stageHud.hidden = isSil || isPanelView;
  el.stageControls.hidden = isSil || isPanelView;

  const controls = new Set(CONTROLS_BY_SECTION[id] ?? []);
  document.querySelectorAll("[data-control]").forEach((button) => {
    button.hidden = !controls.has(button.dataset.control);
  });

  el.demoPause.textContent = state.demoPaused ? "Reanudar" : "Pausa";
  el.picoSpin.setAttribute("aria-pressed", String(state.picoAuto));
  el.stageCanvas.style.cursor = id === "pico" ? "grab" : "default";

  if (updateHash) {
    history.replaceState(null, "", `#${id}`);
  }
  if (!isPanelView && !isSil) {
    requestAnimationFrame(() => {
      resizeStage();
      renderStage();
    });
  }

  // Solo estas secciones animan; los paneles y la silueta no necesitan un rAF.
  if (id === "colono" || id === "pico" || id === "cien" || isPuebloView) startLoop();
  else stopLoop();
  // Las escenas del escenario esperan a que una vista que las use esté abierta.
  if (id === "colono" || id === "pico" || id === "cien" || isSil) ensureScenes();
}

renderNav();

document.querySelectorAll("[data-section]").forEach((button) => {
  button.addEventListener("click", () => {
    const id = button.dataset.section;
    if (id === state.active) {
      toggleSubnav();
      return;
    }
    state.subnavOpen = true;
    setSection(id);
  });
});

document.querySelectorAll("[data-group]").forEach((button) => {
  button.addEventListener("click", () => {
    setGroupOpen(button.dataset.group, button.getAttribute("aria-expanded") !== "true");
  });
});

el.subnav?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-sub-index]");
  if (!button) return;
  const item = SUBSECTIONS[state.active]?.[Number(button.dataset.subIndex)];
  if (!item) return;
  setActiveSub(button);
  if (item.tab) {
    state.colonoTab = item.tab;
    state.colonoAnim = "idle";
    state.clockMs = 0;
    state.animSitAt = 0;
    refreshColono();
  }

  document.getElementById(item.target)?.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
});

document.querySelectorAll("[data-jump]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.jump)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  });
});

document.querySelectorAll("[data-goto]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    state.subnavOpen = true;
    setSection(link.dataset.goto);
  });
});

window.addEventListener("hashchange", () => {
  const hash = window.location.hash.slice(1);
  if (redirectLegacyDocs(window.location.hash)) return;
  const requested = hash === "pueblo" || hash === "plaza" ? "pueblo-plaza" : hash;
  if (SECTIONS[requested]) {
    setSection(requested, false);
    if (requested !== hash) history.replaceState(null, "", `#${requested}`);
  }
});

export function boot() {
  if (redirectLegacyDocs(window.location.hash)) return;
  const hash = window.location.hash.slice(1);
  const requested = hash === "pueblo" || hash === "plaza" ? "pueblo-plaza" : hash;

  // La navegación arranca antes que cualquier GLTF o WebGL.
  renderGridPlan();
  setSection(SECTIONS[requested] ? requested : "struct", false);
  if (requested !== hash) history.replaceState(null, "", `#${requested}`);
  // Ni el bucle ni las escenas arrancan aquí: setSection los pide si la vista los usa.
}
