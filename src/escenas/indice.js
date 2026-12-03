/**
 * Escenario del taller: el lienzo que comparten colono, animaciones, pico y
 * banco, con su tamaño, su render por sección y la carga perezosa de escenas.
 */
import { el, state } from "../estado.js";
import { escenario, ensureMainRenderer } from "./comun.js";
import { colonoStage, loadColonoTools, setupColono } from "./colono.js";
import { animStage, setupAnimations } from "./animaciones.js";
import { picoStage, picoReady } from "./pico.js";
import { benchStage, setupBench } from "./banco.js";
import { setupSilhouette } from "./silueta.js";

export function renderStage() {
  if (!escenario.renderer) return;
  if (state.active === "colono" && state.colonoTab === "animaciones" && animStage.ready) {
    escenario.renderer.render(animStage.scene, animStage.camera);
  } else if (state.active === "colono" && colonoStage.ready) {
    escenario.renderer.render(colonoStage.scene, colonoStage.camera);
  } else if (state.active === "pico") {
    escenario.renderer.render(picoStage.scene, picoStage.camera);
  } else if (state.active === "cien" && benchStage.ready) {
    escenario.renderer.render(benchStage.scene, benchStage.camera);
  }
}

export function resizeStage() {
  if (!escenario.renderer || el.canvasWrap.hidden) return;
  const rect = el.canvasWrap.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return;
  escenario.renderer.setSize(rect.width, rect.height, false);
  const aspect = rect.width / rect.height;
  const narrow = aspect < 1.3;
  colonoStage.camera.position.set(narrow ? 2.2 : 0, narrow ? 3.4 : 2.7, narrow ? 9.4 : 7.4);
  colonoStage.camera.lookAt(0, 0.8, 0);
  animStage.camera.position.set(
    narrow ? 3.6 : 3.8,
    narrow ? 3.2 : 2.6,
    narrow ? 7.6 : 6.4,
  );
  animStage.camera.lookAt(0, 0.72, 0.12);
  picoStage.camera.position.set(narrow ? 4.2 : 3.8, narrow ? 2.8 : 2.8, narrow ? 6.9 : 6.6);
  picoStage.camera.lookAt(0.4, 0.78, 0);
  benchStage.camera.position.set(0, narrow ? 17.5 : 14.5, narrow ? 20.5 : 17);
  benchStage.camera.lookAt(0, 0, 0);
  for (const camera of [colonoStage.camera, animStage.camera, picoStage.camera, benchStage.camera]) {
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  }
  renderStage();
}

function finishStageLoading() {
  el.loading.classList.add("is-done");
  window.setTimeout(() => {
    el.loading.hidden = true;
  }, 220);
}

function showStageError(message) {
  el.loading.classList.remove("is-done");
  el.loading.hidden = false;
  el.loading.textContent = message;
}

let scenesLoaded = false;
let scenesLoading = false;

/** Las escenas 3D (GLTF, FBX, banco y silueta) esperan a que se pida la primera. */
export function ensureScenes() {
  if (scenesLoaded || scenesLoading) return;
  scenesLoading = true;
  ensureMainRenderer();
  void loadScenes().finally(() => {
    scenesLoading = false;
    scenesLoaded = true;
  });
}

async function loadScenes() {
  try {
    void loadColonoTools();
    await Promise.all([
      setupColono(),
      setupAnimations(),
      setupSilhouette(),
      setupBench(),
      picoReady(),
    ]);
    if (!escenario.renderer) throw new Error("El contexto 3D no está disponible");
    finishStageLoading();
    resizeStage();
    renderStage();
  } catch (error) {
    console.error("Las escenas 3D no pudieron arrancar; la documentación sigue disponible", error);
    showStageError("No se pudieron cargar las escenas 3D. La documentación sigue disponible.");
  }
}

new ResizeObserver(() => resizeStage()).observe(el.canvasWrap);
