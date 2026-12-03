/**
 * Plaza principal del taller: escena 3D por nivel, herencia de la obra entre
 * niveles, galería de assets, ficha de selección y acabados aplicados.
 */
import * as THREE from "three";
import { el, state, reduceMotion } from "../estado.js";
import { PLAZA_MATERIALS } from "../datos/bloques.js";
import { createPlazaScene, PLAZA_LEVELS } from "../nivel/plaza/index.ts";
import {
  plazaAssetRows,
  plazaRetiredIds,
  plazaSurfaceLabel,
  PLAZA_ASSET_GROUP_LABELS,
} from "../nivel/plaza/plaza-assets.ts";
import {
  hydratePlazaPanelThumbs,
  renderPlazaAssetPreview,
} from "../nivel/plaza/plaza-previews.ts";
import { plazaIsPreview, plazaUpgradeStep } from "../nivel/plaza/plaza-upgrades.ts";
import {
  plazaBuildProgress,
  plazaBuildSteps,
  plazaInitialBuilt,
} from "../nivel/plaza/plaza-build.ts";
import {
  PLAZA_LEVEL_NOTES,
  plazaHeightFact,
  plazaPanelMeta,
  renderPlazaPanelBody,
} from "../nivel/plaza/plaza-panel.ts";
import { INK } from "./comun.js";
import { visible } from "./visibilidad.js";

let plaza3d = null;
let plazaRenderer = null;
let plazaLoading = false;
let plazaCanvasWidth = 0;
let plazaCanvasHeight = 0;
let plazaAuto = !reduceMotion;
let plazaLevel = 1;
let plazaSwapToken = 0;
/** Piezas construidas por nivel en el laboratorio; cada nivel empieza vacío. */
const plazaBuiltByLevel = new Map();
/** De las construidas, las que llegan heredadas del nivel anterior. */
const plazaInheritedByLevel = new Map();

function plazaBuildIds(level) {
  const retired = new Set(plazaRetiredIds(level));
  return (plazaBuiltByLevel.get(level) ?? plazaInitialBuilt(level)).filter(
    (id) => !retired.has(id),
  );
}

/** Recalcula la herencia de todos los niveles hasta `level` al entrar en uno.
 *  Así, si cambia la obra de un nivel anterior, el siguiente lo refleja; lo
 *  construido en cada nivel se conserva como propio. El selector puede bajar a
 *  cero durante la visita, pero al volver manda la progresión real. */
function recomputeInheritance(level) {
  for (let node = 1; node <= level; node += 1) {
    // Se hereda todo lo construido, también los props que la tabla del nivel
    // nuevo no repite (el campamento del Nv. 1 sigue en el Nv. 2).
    const retired = new Set(plazaRetiredIds(node));
    const inherited = new Set();
    for (let previous = 1; previous < node; previous += 1) {
      for (const id of plazaBuildIds(previous)) {
        if (!retired.has(id)) inherited.add(id);
      }
    }
    const built = plazaBuildIds(node);
    // En el Nv. 1 no hay herencia: la hoguera base y lo construido son propios.
    const previousInherited =
      node === 1 ? new Set() : plazaInheritedByLevel.get(node) ?? new Set();
    const own = built.filter((id) => !previousInherited.has(id));
    plazaBuiltByLevel.set(node, [
      ...inherited,
      ...own.filter((id) => !inherited.has(id)),
    ].filter((id) => !retired.has(id)));
    plazaInheritedByLevel.set(node, inherited);
  }
}

/** Las construidas en este nivel, sin las que vienen heredadas. */
function plazaOwnIds(level) {
  const built = plazaBuildIds(level);
  const inherited = plazaInheritedByLevel.get(level);
  return inherited ? built.filter((id) => !inherited.has(id)) : built;
}

function renderPlazaLevelButtons() {
  if (!el.plazaLevels) return;
  el.plazaLevels.innerHTML = Object.keys(PLAZA_LEVELS)
    .map(
      (level) =>
        `<button class="btn ghost${plazaIsPreview(Number(level)) ? " is-preview" : ""}" type="button" data-plaza-level="${level}" aria-pressed="false">Nv. ${level}${plazaIsPreview(Number(level)) ? " · preview" : ""}</button>`,
    )
    .join("");
  el.plazaLevelButtons = el.plazaLevels.querySelectorAll("[data-plaza-level]");
  el.plazaLevelButtons.forEach((button) => {
    button.addEventListener("click", () => {
      void selectPlazaLevel(Number(button.dataset.plazaLevel));
    });
  });
}

function syncPlazaRotate() {
  if (!el.plazaRotate) return;
  el.plazaRotate.setAttribute("aria-pressed", String(plazaAuto));
}

function syncPlazaLevel() {
  const spec = PLAZA_LEVELS[plazaLevel] ?? PLAZA_LEVELS[1];
  const side = spec.half * 2;
  el.plazaLevelButtons?.forEach((button) => {
    const active = Number(button.dataset.plazaLevel) === plazaLevel;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (el.plazaTitle) el.plazaTitle.textContent = `Plaza principal · Nv. ${plazaLevel} · ${spec.name}`;
  if (el.plazaSize) el.plazaSize.textContent = `${side} × ${side} · 4 accesos`;
  if (el.plazaKicker) el.plazaKicker.textContent = `Ficha · Nv. ${plazaLevel}`;
  if (el.plazaCanvas) {
    el.plazaCanvas.setAttribute(
      "aria-label",
      `Vista 3D de la plaza principal, variante Nv. ${plazaLevel}`,
    );
  }
  if (el.plazaLevel) el.plazaLevel.textContent = String(plazaLevel);
  if (el.plazaFootprint) el.plazaFootprint.textContent = `${side} × ${side}`;
  if (el.plazaHeight) el.plazaHeight.textContent = plazaHeightFact(spec);
  if (el.plazaAdds) {
    el.plazaAdds.innerHTML = (PLAZA_LEVEL_NOTES[plazaLevel] ?? [])
      .map((note) => `<span>${note}</span>`)
      .join("");
  }
  const steps = plazaBuildSteps(plazaLevel);
  const built = plazaBuildIds(plazaLevel);
  const known = new Set(steps.map((step) => step.id));
  const inLevel = built.filter((id) => known.has(id));
  if (el.plazaBuilt) {
    el.plazaBuilt.max = String(steps.length);
    el.plazaBuilt.value = String(Math.min(inLevel.length, steps.length));
    el.plazaBuilt.disabled = steps.length === 0;
  }
  if (el.plazaBuiltLabel) {
    el.plazaBuiltLabel.textContent =
      steps.length === 0 ? "Sin muebles" : `${inLevel.length} / ${steps.length}`;
  }
  renderPlazaSelect();
  renderPlazaAssets();
}

/** Galería de assets de la variante: una ficha por pieza, con miniatura 3D.
 *  El coste queda vacío a propósito hasta que la economía esté decidida. */
function renderPlazaAssets() {
  if (!el.plazaAssets) return;
  if (el.plazaAssetsLabel) el.plazaAssetsLabel.textContent = `Assets del Nv. ${plazaLevel}`;
  const rows = plazaAssetRows(plazaLevel);
  el.plazaAssets.innerHTML = Object.keys(PLAZA_ASSET_GROUP_LABELS)
    .map((group) => {
      const items = rows.filter((row) => row.group === group);
      if (items.length === 0) return "";
      return `
        <section class="plaza-gallery-group">
          <h4>${PLAZA_ASSET_GROUP_LABELS[group]}</h4>
          <div class="plaza-gallery-grid">
            ${items
              .map(
                (row) => `
              <article class="plaza-card is-loading" data-asset="${row.id}">
                <figure class="plaza-card-preview">
                  <img alt="${row.label}" loading="lazy" decoding="async" />
                  <figcaption class="plaza-card-fallback">${row.label}</figcaption>
                </figure>
                <div class="plaza-card-body">
                  <div class="plaza-card-head">
                    <strong>${row.label}</strong>
                    ${row.isNew ? '<span class="tag is-new">Nuevo</span>' : ""}
                  </div>
                  <div class="plaza-card-tags">
                    <span class="tag">${row.qty}</span>
                    <span class="mono">${row.model}</span>
                  </div>
                  <p class="plaza-card-mats">${row.surfaces
                    .map(plazaSurfaceLabel)
                    .join(" + ")}</p>
                  <p>${row.facts}</p>
                  <div class="plaza-card-foot">
                    <span>Coste</span>
                    <span class="plaza-card-cost">Por definir</span>
                  </div>
                </div>
              </article>`,
              )
              .join("")}
          </div>
        </section>`;
    })
    .join("");

  el.plazaAssets.querySelectorAll("[data-asset]").forEach((card) => {
    const id = card.dataset.asset;
    const image = card.querySelector("img");
    if (!id || !image) return;
    void renderPlazaAssetPreview(id).then((url) => {
      if (url) image.src = url;
      card.classList.remove("is-loading");
      card.classList.toggle("has-preview", Boolean(url));
    });
  });
}

async function mountPlaza(level) {
  const token = ++plazaSwapToken;
  const next = await createPlazaScene(level, plazaBuildIds(level));
  // Si el usuario cambió de nivel mientras cargaba, se descarta el resultado.
  if (token !== plazaSwapToken) return;
  plaza3d = next;
  plaza3d.setAutoRotate(plazaAuto);
  if (el.plazaModules) el.plazaModules.textContent = String(plaza3d.moduleCount);
  if (el.plazaLoading) el.plazaLoading.hidden = true;
  syncPlazaLevel();
  syncPlazaRotate();
  resizePlaza3D(true);
  renderPlaza3D(0, performance.now());
}

async function selectPlazaLevel(level) {
  if (plazaLevel === level) return;
  plazaLevel = level;
  recomputeInheritance(level);
  syncPlazaLevel();
  if (!plaza3d) return;
  if (el.plazaLoading) el.plazaLoading.hidden = false;
  try {
    await mountPlaza(level);
  } catch (error) {
    console.error(`No se pudo montar la plaza principal Nv. ${level}`, error);
  }
}

export function renderPlazaResources() {
  if (!el.plazaRes) return;
  el.plazaRes.innerHTML = PLAZA_MATERIALS.map(({ label, block, face }) => {
    const hex = (face === "top" ? block.top : block.side).toString(16).padStart(6, "0");
    return `
      <div class="plaza-res-row">
        <i style="--res: #${hex}" aria-hidden="true"></i>
        <strong>${label}</strong>
        <span class="mono">${block.id}</span>
      </div>`;
  }).join("");
}

/* === FICHA DE SELECCIÓN DE LA PLAZA (muestra del HUD en el pueblo) === */

/** Madera de laboratorio: la cifra de arranque del HUD (24). No es economía. */
const DEMO_PLAZA_WOOD = 24;
let plazaSelectTab = "resumen";
let plazaDemoWood = DEMO_PLAZA_WOOD;

function renderPlazaSelectBody() {
  if (!el.plazaSelectBody) return;
  el.plazaSelectBody.innerHTML = renderPlazaPanelBody(
    plazaLevel,
    plazaDemoWood,
    plazaSelectTab,
    plazaBuildIds(plazaLevel),
    plazaOwnIds(plazaLevel),
    plazaBuildIds(plazaLevel - 1),
  );
  el.plazaSelectBody.setAttribute("aria-labelledby", `plaza-tab-${plazaSelectTab}`);
  el.plazaSelectBody
    .querySelector("[data-plaza-upgrade]")
    ?.addEventListener("click", () => void acceptPlazaUpgrade());
  el.plazaSelectBody.querySelectorAll("[data-plaza-build]").forEach((button) => {
    button.addEventListener("click", () => buildPlazaStep(button.dataset.plazaBuild));
  });
  hydratePlazaPanelThumbs(el.plazaSelectBody);
}

/** Construye una novedad del nivel en el laboratorio y remonta la vista. */
function buildPlazaStep(id) {
  const step = plazaBuildSteps(plazaLevel).find((item) => item.id === id);
  if (!step) return;
  const built = plazaBuildIds(plazaLevel);
  if (built.includes(id) || plazaDemoWood < step.cost) return;
  plazaDemoWood -= step.cost;
  plazaBuiltByLevel.set(plazaLevel, [...built, id]);
  renderPlazaSelect();
  if (plaza3d) void mountPlaza(plazaLevel);
}

function renderPlazaSelect() {
  if (!el.plazaSelect) return;
  if (el.plazaSelectMeta) el.plazaSelectMeta.textContent = plazaPanelMeta(plazaLevel);
  if (el.plazaSelectWood) el.plazaSelectWood.textContent = `Madera ${plazaDemoWood}`;
  renderPlazaSelectBody();
}

function setPlazaTab(tab) {
  plazaSelectTab = tab;
  document.querySelectorAll("[data-plaza-tab]").forEach((button) => {
    const active = button.dataset.plazaTab === tab;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  });
  renderPlazaSelectBody();
  if (el.plazaSelectBody) el.plazaSelectBody.scrollTop = 0;
}

async function acceptPlazaUpgrade() {
  const step = plazaUpgradeStep(plazaLevel);
  const complete = plazaBuildProgress(plazaLevel, plazaBuildIds(plazaLevel)).complete;
  if (!step || !complete || step.cost === null || plazaDemoWood < step.cost) return;
  plazaDemoWood -= step.cost;
  await selectPlazaLevel(step.to);
  renderPlazaSelect();
}

export async function ensurePlaza3D() {
  if (plaza3d || plazaLoading || !el.plazaCanvas) return;
  plazaLoading = true;
  try {
    plazaRenderer = new THREE.WebGLRenderer({ canvas: el.plazaCanvas, antialias: true });
    plazaRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    plazaRenderer.setClearColor(INK, 1);
    plazaRenderer.shadowMap.enabled = true;
    plazaRenderer.shadowMap.type = THREE.PCFShadowMap;
    await mountPlaza(plazaLevel);
  } catch (error) {
    console.error("No se pudo montar la plaza principal", error);
    if (el.plazaLoading) {
      el.plazaLoading.hidden = false;
      el.plazaLoading.textContent = "No se pudieron cargar los módulos de la plaza.";
    }
  } finally {
    plazaLoading = false;
  }
}

export function resizePlaza3D(force = false) {
  if (!plaza3d || !plazaRenderer || !el.plazaStage || el.plazaPanel.hidden) return;
  const rect = el.plazaStage.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return;
  if (
    !force &&
    Math.abs(rect.width - plazaCanvasWidth) < 0.5 &&
    Math.abs(rect.height - plazaCanvasHeight) < 0.5
  ) {
    return;
  }
  plazaCanvasWidth = rect.width;
  plazaCanvasHeight = rect.height;
  plazaRenderer.setSize(rect.width, rect.height, false);
  plaza3d.resize(rect.width, rect.height);
}

export function renderPlaza3D(dt, now) {
  if (!plaza3d || !plazaRenderer || state.active !== "pueblo-plaza" || el.plazaPanel.hidden) return;
  if (!visible.plaza) return;
  resizePlaza3D();
  plaza3d.update(dt, now);
  plazaRenderer.render(plaza3d.scene, plaza3d.camera);
}

/* === CABLEADO DE LA PLAZA === */

let plazaDrag = null;

el.plazaCanvas?.addEventListener("pointerdown", (event) => {
  if (!plaza3d) return;
  plazaDrag = { x: event.clientX, y: event.clientY };
  plazaAuto = false;
  plaza3d.setAutoRotate(false);
  syncPlazaRotate();
  el.plazaCanvas.setPointerCapture(event.pointerId);
});

el.plazaCanvas?.addEventListener("pointermove", (event) => {
  if (!plazaDrag || !plaza3d) return;
  plaza3d.orbit(event.clientX - plazaDrag.x, event.clientY - plazaDrag.y);
  plazaDrag.x = event.clientX;
  plazaDrag.y = event.clientY;
});

for (const eventName of ["pointerup", "pointercancel"]) {
  el.plazaCanvas?.addEventListener(eventName, () => {
    plazaDrag = null;
  });
}

el.plazaCanvas?.addEventListener(
  "wheel",
  (event) => {
    if (!plaza3d) return;
    event.preventDefault();
    plaza3d.zoom(event.deltaY * 0.0011);
  },
  { passive: false },
);

el.plazaReset?.addEventListener("click", () => {
  plaza3d?.resetView();
});

el.plazaRotate?.addEventListener("click", () => {
  plazaAuto = !plazaAuto;
  plaza3d?.setAutoRotate(plazaAuto);
  syncPlazaRotate();
});

document.querySelectorAll("[data-plaza-tab]").forEach((button) => {
  button.addEventListener("click", () => setPlazaTab(button.dataset.plazaTab));
});

const plazaTabButtons = Array.from(document.querySelectorAll("[data-plaza-tab]"));
plazaTabButtons.forEach((button, index) => {
  button.addEventListener("keydown", (event) => {
    const delta =
      event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = plazaTabButtons[(index + delta + plazaTabButtons.length) % plazaTabButtons.length];
    next.focus();
    setPlazaTab(next.dataset.plazaTab);
  });
});

document.querySelectorAll("[data-plaza-wood]").forEach((button) => {
  button.addEventListener("click", () => {
    plazaDemoWood =
      button.dataset.plazaWood === "reset"
        ? DEMO_PLAZA_WOOD
        : plazaDemoWood + Number(button.dataset.plazaWood);
    renderPlazaSelect();
  });
});

/** Selector de obra del laboratorio: de ningún mueble a todos los del nivel. */
el.plazaBuilt?.addEventListener("input", () => {
  const steps = plazaBuildSteps(plazaLevel);
  const count = Math.max(0, Math.min(steps.length, Number(el.plazaBuilt.value) || 0));
  const known = new Set(steps.map((step) => step.id));
  // Lo heredado que no es mueble de este nivel (el campamento en el Nv. 2) se
  // queda montado aunque el selector baje a cero.
  const carried = plazaBuildIds(plazaLevel).filter((id) => !known.has(id));
  const prefix = steps.slice(0, count).map((step) => step.id);
  const inherited = plazaInheritedByLevel.get(plazaLevel) ?? new Set();
  plazaBuiltByLevel.set(plazaLevel, [...carried, ...prefix]);
  plazaInheritedByLevel.set(
    plazaLevel,
    new Set([...carried, ...prefix.filter((id) => inherited.has(id))]),
  );
  syncPlazaLevel();
  if (plaza3d) void mountPlaza(plazaLevel);
});

renderPlazaLevelButtons();
syncPlazaLevel();
syncPlazaRotate();
renderPlazaResources();

if (el.plazaStage) {
  new ResizeObserver(() => resizePlaza3D()).observe(el.plazaStage);
}
