/**
 * Bucle del taller. Corre solo donde algo se mueve: colono, animaciones, pico,
 * banco, plaza y terreno.
 */
import { state } from "./estado.js";
import { updateAnimations } from "./escenas/animaciones.js";
import { updateBench } from "./escenas/banco.js";
import { updateColono } from "./escenas/colono.js";
import { updatePico } from "./escenas/pico.js";
import { renderPlaza3D } from "./escenas/plaza.js";
import { renderGround3D } from "./escenas/terreno.js";
import { refreshStageVisibility } from "./escenas/visibilidad.js";
import { animStage } from "./escenas/animaciones.js";
import { benchStage } from "./escenas/banco.js";
import { colonoStage } from "./escenas/colono.js";

let lastFrame = performance.now();
let loopOn = false;

export function startLoop() {
  if (loopOn) return;
  loopOn = true;
  lastFrame = performance.now();
  requestAnimationFrame(loop);
}

export function stopLoop() {
  loopOn = false;
}

function loop(now) {
  if (!loopOn) return;
  const dt = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000));
  lastFrame = now;

  if (state.active === "colono" && state.colonoTab === "animaciones" && animStage.ready) {
    updateAnimations(dt);
  } else if (state.active === "colono" && colonoStage.ready) updateColono(dt);
  else if (state.active === "pico") updatePico(dt);
  else if (state.active === "cien" && benchStage.ready) updateBench(now);
  else if (state.active === "pueblo-plaza" || state.active === "pueblo-terreno") {
    refreshStageVisibility();
    if (state.active === "pueblo-plaza") renderPlaza3D(dt, now);
    else renderGround3D(dt);
  }

  requestAnimationFrame(loop);
}
