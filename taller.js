/**
 * El taller: entrada.
 *
 * Arranca la navegación y cablea los controles que cruzan módulos (demo,
 * pico, banco y paleta). El resto vive por responsabilidad en `src/`:
 * estado, datos, interfaz, escenas y bucle.
 */
import { el, state } from "./src/estado.js";
import { setAssetBase } from "@freemings/engine";

// Los assets se sirven junto al taller; si se despliega en un subdirectorio, la
// base de Vite los resuelve.
setAssetBase(`${import.meta.env.BASE_URL}assets`);
import { boot, setSection } from "./src/interfaz/navegacion.js";
import { initCapturas } from "./src/interfaz/capturas.js";
import { refreshColono } from "./src/interfaz/colono.js";
import { initKitPalette } from "./src/interfaz/kit.js";
import { resetColonoView } from "./src/escenas/colono.js";
import { resetAnimations } from "./src/escenas/animaciones.js";
import { runBench } from "./src/escenas/banco.js";
import { setPicoYaw } from "./src/escenas/pico.js";
import { renderStage } from "./src/escenas/indice.js";

el.demoPause.addEventListener("click", () => {
  state.demoPaused = !state.demoPaused;
  el.demoPause.textContent = state.demoPaused ? "Reanudar" : "Pausa";
});

el.demoReset.addEventListener("click", () => {
  state.clockMs = 0;
  state.animLandAt = 0;
  state.animSitAt = 0;
  state.colonoAnim = "idle";
  resetColonoView();
  resetAnimations();
  if (state.active === "colono") refreshColono();
});

el.picoSpin.addEventListener("click", () => {
  state.picoAuto = !state.picoAuto;
  el.picoSpin.setAttribute("aria-pressed", String(state.picoAuto));
});

el.benchRun.addEventListener("click", () => {
  if (state.active !== "cien") setSection("cien");
  runBench();
});

el.stageCanvas.addEventListener("pointerdown", (event) => {
  if (state.active !== "pico") return;
  state.picoDragging = true;
  state.picoLastX = event.clientX;
  el.stageCanvas.setPointerCapture(event.pointerId);
});

el.stageCanvas.addEventListener("pointermove", (event) => {
  if (!state.picoDragging) return;
  setPicoYaw(state.picoYaw + (event.clientX - state.picoLastX) * 0.01);
  state.picoLastX = event.clientX;
  renderStage();
});

for (const eventName of ["pointerup", "pointercancel"]) {
  el.stageCanvas.addEventListener(eventName, () => {
    state.picoDragging = false;
  });
}

initKitPalette();
initCapturas();
boot();
