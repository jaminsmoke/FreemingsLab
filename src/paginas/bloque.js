/**
 * Página de un bloque: visor 3D, vistas de tapa y paredes, ficha y descarga.
 */
import "../arranque-assets.js";
import { BLOCKS } from "../datos/bloques.js";
import { FAMILIAS } from "../datos/familias.js";
import { createScene } from "../escenas/bloque-lab.js";

const params = new URLSearchParams(window.location.search);
const requested = params.get("bloque") ?? BLOCKS[0].key;
const block = BLOCKS.find((entry) => entry.key === requested) ?? BLOCKS[0];
const captureMode = params.get("captura") === "1";
const embedMode = params.get("embed") === "1";

const topName = block.topMaterial?.name ?? block.name;
const wallName = block.wallMaterial?.name ?? block.name;
const downloadName = `bloque-${block.key}.png`;

document.title = `Freemings Lab · ${block.name}`;
if (captureMode) document.body.classList.add("capture");
if (embedMode) document.body.classList.add("embed");

document.getElementById("block-crumb").textContent = block.name;
document.getElementById("block-title").textContent = block.name;
const faces = topName === wallName
  ? `${topName} en tapa y paredes`
  : `${topName} en la tapa y ${wallName} en las paredes`;
document.getElementById("block-desc").textContent =
  `Cubo de 1 × 1 × 1 · ${block.hardness} · ${faces}.`;
document.getElementById("block-plate").textContent = `Bloque ${String(block.order).padStart(2, "0")} · ${block.key}`;

const inspector = document.getElementById("block-inspector");
inspector.innerHTML = `
  <h2>Ficha del bloque</h2>
  <p>El cubo de 1 × 1 × 1 con su tapa y sus paredes. Gíralo para ver las seis caras.</p>

  <div class="group">
    <h3>Cámara</h3>
    <div class="row"><span>Órbita</span><b id="cam-orbit">— / —</b></div>
    <div class="row"><span>Distancia</span><b id="cam-distance">—</b></div>
    <div class="row"><span>Vista</span><span class="field"><button type="button" id="reset">Reiniciar</button></span></div>
  </div>

  <div class="group">
    <h3>Vistas</h3>
    <div class="field" id="block-views">
      <button type="button" data-view="perspectiva" aria-pressed="true">Perspectiva</button>
      <button type="button" data-view="tapa" aria-pressed="false">Tapa</button>
      <button type="button" data-view="paredes" aria-pressed="false">Paredes</button>
    </div>
  </div>

  <div class="group">
    <h3>Fondo</h3>
    <div class="field" id="block-backgrounds">
      <button type="button" data-bg="paper" aria-pressed="true">Papel</button>
      <button type="button" data-bg="ink" aria-pressed="false">Tinta</button>
    </div>
  </div>

  <div class="group">
    <h3>Ficha</h3>
    ${[
      ["Familia", FAMILIAS.bloque.label],
      ["Dureza", block.hardness],
      ["Tapa", block.topMaterial ? `${block.topMaterial.name} · ${block.topMaterial.origin}` : block.name],
      ["Paredes", block.wallMaterial ? `${block.wallMaterial.name} · ${block.wallMaterial.origin}` : block.name],
      ["PBR", block.pbr],
      ["Mapas", block.maps],
      ["ID", block.id],
    ]
      .map(([label, value]) => `<div class="row"><span>${label}</span><b>${value}</b></div>`)
      .join("")}
  </div>

  <div class="scene-gallery">
    <h3>Descarga · PNG</h3>
    <a class="block-download" href="./galeria/${downloadName}" download="${downloadName}">
      <img src="./galeria/bloque-${block.key}.jpg" alt="" />
      <span>PNG 1800 × 1350</span>
    </a>
  </div>

  <div class="group">
    <h3>Biblioteca · ${BLOCKS.length}</h3>
    <div class="block-links">
      ${BLOCKS.map(
        (entry) =>
          `<a href="./bloque.html?bloque=${entry.key}"${entry.key === block.key ? ' aria-current="true"' : ""}>${entry.name}</a>`,
      ).join("")}
    </div>
  </div>
`;

const canvas = document.getElementById("block-canvas");
const stage = document.getElementById("block-stage");
const plateBg = document.getElementById("block-bg");

let scene = null;

const api = {
  setCameraInfo({ orbit, distance } = {}) {
    if (orbit != null) {
      const target = document.getElementById("cam-orbit");
      if (target) target.textContent = orbit;
    }
    if (distance != null) {
      const target = document.getElementById("cam-distance");
      if (target) target.textContent = String(distance);
    }
  },
  setBackgroundLabel(text) {
    if (plateBg) plateBg.textContent = text;
  },
};

function size() {
  return { width: stage?.clientWidth ?? 0, height: stage?.clientHeight ?? 0 };
}

function setPressed(container, value, attribute) {
  for (const button of container?.querySelectorAll("button") ?? []) {
    button.setAttribute("aria-pressed", String(button.dataset[attribute] === value));
  }
}

async function boot() {
  scene = await createScene({ canvas, api, block: block.key, view: "perspectiva" });
  scene.setBackground("paper");
  scene.resize(size().width, size().height);
  scene.render();
  api.setCameraInfo(scene.readCamera());

  document.getElementById("reset")?.addEventListener("click", () => {
    scene.resetView();
    scene.render();
    api.setCameraInfo(scene.readCamera());
    setPressed(document.getElementById("block-views"), "perspectiva", "view");
  });

  document.getElementById("block-views")?.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-view]");
    if (!button) return;
    setPressed(document.getElementById("block-views"), button.dataset.view, "view");
    scene.setView(button.dataset.view);
    scene.render();
    api.setCameraInfo(scene.readCamera());
  });

  document.getElementById("block-backgrounds")?.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-bg]");
    if (!button) return;
    setPressed(document.getElementById("block-backgrounds"), button.dataset.bg, "bg");
    scene.setBackground(button.dataset.bg);
    scene.render();
  });

  new ResizeObserver(() => {
    scene.resize(size().width, size().height);
    scene.render();
  }).observe(stage);

  window.addEventListener("resize", () => {
    scene.resize(size().width, size().height);
    scene.render();
  });

  window.__labCapture = (w = 1800, h = 1350) => scene.capture(w, h);
  window.__labReady = true;
  document.documentElement.dataset.ready = "1";
}

if (captureMode) {
  stage.style.height = "100vh";
  stage.style.width = "100vw";
}

void boot();
