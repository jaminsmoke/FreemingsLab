/**
 * Ventana de escena del lab.
 *
 * Una sola página sirve a todas las escenas: el registro decide la ficha, el
 * módulo monta la escena y aquí se cablean cámara, luz, fondo y galería.
 */
import "../arranque-assets.js";
import { FAMILIAS } from "../datos/familias.js";
import { SCENES } from "./registro.js";

const params = new URLSearchParams(window.location.search);
const requested = params.get("escena") ?? "terreno";
const spec = SCENES[requested] ?? SCENES.terreno;
const view = params.get("vista") ?? spec.views[0].id;
const background = params.get("fondo") === "transparente" ? "transparent" : "ink";
const captureMode = params.get("captura") === "1";
const embedMode = params.get("embed") === "1";

document.title = `Freemings Lab · ${spec.title}`;
document.body.dataset.scene = spec.id;
if (captureMode) document.body.classList.add("capture");
if (embedMode) document.body.classList.add("embed");

document.getElementById("scene-crumb").textContent = spec.title;
document.getElementById("scene-meta").textContent = "3 vistas · PNG 1800 × 1350";
document.getElementById("scene-title").textContent = spec.title;
document.getElementById("scene-desc").textContent = spec.desc;
document.getElementById("plate-name").textContent = spec.plate;
document.getElementById("plate-meta").textContent = "1800 × 1350 · PNG";
document.getElementById("plate-hint").textContent = spec.hint;

const inspector = document.getElementById("scene-inspector");
const intro =
  spec.kind === "ui"
    ? "La muestra se compone en vivo; las tres vistas listas para Notion se descargan aquí."
    : "La escena se explora en vivo; las tres vistas listas para Notion se descargan aquí.";
inspector.innerHTML = `
  <h2>Ficha de la escena</h2>
  <p>${intro}</p>

  <div class="group" id="group-camera" ${spec.controls.camera ? "" : "hidden"}>
    <h3>Cámara</h3>
    <div class="row"><span>Órbita</span><b id="cam-orbit">— / —</b></div>
    <div class="row"><span>Distancia</span><b id="cam-distance">—</b></div>
    <div class="row"><span>Vista</span><span class="field"><button type="button" id="reset">Reiniciar</button></span></div>
  </div>

  <div class="group" id="group-light" ${spec.controls.light ? "" : "hidden"}>
    <h3>Luz</h3>
    <div class="row"><span>Preset</span><span class="field" id="lights"><button type="button" data-light="tarde" aria-pressed="true">Tarde</button><button type="button" data-light="mediodia" aria-pressed="false">Mediodía</button></span></div>
  </div>

  <div class="group" id="group-bg" ${spec.controls.background ? "" : "hidden"}>
    <h3>Fondo</h3>
    <div class="row"><span>Color</span><span class="field" id="backgrounds"><button type="button" data-bg="ink" aria-pressed="true">Tinta</button><button type="button" data-bg="paper" aria-pressed="false">Claro</button></span></div>
  </div>

  <div class="group">
    <h3>Ficha</h3>
    ${[["Familia", FAMILIAS[spec.family].label], ...spec.rows].map(([label, value]) => `<div class="row"><span>${label}</span><b>${value}</b></div>`).join("")}
  </div>

  <div class="scene-gallery">
    <h3>Galería · PNG</h3>
    <div class="scene-thumbs">
      ${spec.views
        .map(
          (entry) => `
        <a class="scene-thumb" href="./galeria/${spec.id}-${entry.id}.png" download="${spec.id}-${entry.id}.png">
          <img src="./galeria/${spec.id}-${entry.id}.jpg" alt="" />
          <span>${entry.label}</span>
        </a>`,
        )
        .join("")}
    </div>
  </div>
`;

const canvas = document.getElementById("scene-canvas");
const stage = document.getElementById("scene-stage");
const screen = document.getElementById("scene-screen");
const plateBg = document.getElementById("plate-bg");

if (spec.kind === "ui") {
  canvas.hidden = true;
  screen.hidden = false;
  plateBg.textContent = "Muestra estática";
} else {
  plateBg.textContent = "Fondo tinta";
}

function setPressed(container, value, attribute) {
  for (const button of container?.querySelectorAll("button") ?? []) {
    button.setAttribute("aria-pressed", String(button.dataset[attribute] === value));
  }
}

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
  const width = stage?.clientWidth ?? 0;
  const height = stage?.clientHeight ?? 0;
  return { width, height };
}

const modules = {
  rejilla: () => import("./rejilla-lab.js"),
  terreno: () => import("./terreno-lab.js"),
  plaza: () => import("./plaza-lab.js"),
  colono: () => import("./colono-lab.js"),
  pico: () => import("./pico-lab.js"),
  hud: () => import("./hud-lab.js"),
  menus: () => import("./menus-lab.js"),
};

let last = performance.now();

function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  if (scene?.tick) scene.tick(dt, now);
  scene?.render?.();
  const info = scene?.readCamera?.();
  if (info) api.setCameraInfo(info);
  window.requestAnimationFrame(frame);
}

async function boot() {
  try {
    const mod = await modules[spec.id]();
    scene = await mod.createScene({
      canvas,
      screen,
      spec,
      params,
      view,
      background,
      api,
      size,
    });

    scene?.setView?.(view);
    scene?.setBackground?.(background);
    scene?.setLight?.("tarde");
    scene?.resize?.(size().width, size().height);
    scene?.render?.();
    api.setCameraInfo(scene?.readCamera?.());

    document.getElementById("reset")?.addEventListener("click", () => {
      scene?.resetView?.();
      scene?.render?.();
      const info = scene?.readCamera?.();
      if (info) api.setCameraInfo(info);
    });

    document.getElementById("lights")?.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-light]");
      if (!button) return;
      setPressed(document.getElementById("lights"), button.dataset.light, "light");
      scene?.setLight?.(button.dataset.light);
      scene?.render?.();
    });

    document.getElementById("backgrounds")?.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-bg]");
      if (!button) return;
      setPressed(document.getElementById("backgrounds"), button.dataset.bg, "bg");
      scene?.setBackground?.(button.dataset.bg);
      scene?.render?.();
    });

    new ResizeObserver(() => {
      scene?.resize?.(size().width, size().height);
      scene?.render?.();
    }).observe(stage);

    window.addEventListener("resize", () => {
      scene?.resize?.(size().width, size().height);
      scene?.render?.();
    });

    window.__labCapture = (w = 1800, h = 1350) => scene?.capture?.(w, h) ?? null;
    window.__labMap = (w = 1800, h = 1350) => scene?.map?.(w, h) ?? window.__labCapture(w, h);
    window.__labReady = true;
    document.documentElement.dataset.ready = "1";

    if (scene?.animated) window.requestAnimationFrame(frame);
  } catch (error) {
    console.error("No se pudo montar la escena", error);
    const errorBox = document.createElement("p");
    errorBox.className = "scene-error";
    errorBox.textContent = "No se pudo montar la escena. Revisa la consola.";
    stage?.append(errorBox);
  }
}

if (captureMode) {
  stage.style.height = "100vh";
  stage.style.width = "100vw";
}

void boot();
