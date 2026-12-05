/**
 * Banco de 100 colonos instanciados: vista, medición de CPU y rAF de tres
 * segundos.
 */
import * as THREE from "three";
import { createFreemingsView } from "@freemings/engine";
import { FREEMINGS_LOOKS } from "@freemings/data";
import { fmt, state } from "../estado.js";
import { refreshActive } from "../interfaz/fichas.js";
import {
  addGround,
  addLights,
  escenario,
  makeAgent,
  makeScene,
} from "./comun.js";

const benchScene = makeScene(18, 40);
const benchCamera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
benchCamera.position.set(0, 14.5, 17);
benchCamera.lookAt(0, 0, 0);
addLights(benchScene);
addGround(benchScene, 18, 18, false);

const benchAgents = Array.from({ length: 100 }, (_, i) => {
  const x = ((i % 10) - 4.5) * 1.35;
  const z = (Math.floor(i / 10) - 4.5) * 1.35;
  return makeAgent(i, x, z, { prevX: x - 0.05 });
});

export const benchStage = { scene: benchScene, camera: benchCamera, ready: false };
let benchView = null;

/** Los 100 agentes se instancian al abrir la sección, no al importar el módulo. */
function ensureBenchView() {
  if (!benchView) {
    benchView = createFreemingsView(benchAgents.length, FREEMINGS_LOOKS);
    benchScene.add(benchView.group);
  }
  return benchView;
}

export async function setupBench() {
  await ensureBenchView().ready;
  benchStage.ready = true;
  benchView.sync(benchAgents, 0, -1, -1, 0, 0);
}

export function updateBench(now) {
  if (!escenario.renderer || !benchView) return;
  benchView.sync(benchAgents, 0, -1, -1, now, now / 1000);
  escenario.renderer.render(benchScene, benchCamera);
  if (!state.benchMeasuring) return;

  state.benchFrames += 1;
  const elapsed = now - state.benchStart;
  if (elapsed < 3000) return;
  state.benchMeasuring = false;
  const fps = state.benchFrames / (elapsed / 1000);
  state.bench.fps = `${fps.toFixed(0)} fps`;
  state.bench.frames = `${state.benchFrames} / ${fmt(elapsed / 1000, 1)} s`;
  state.bench.status = "Medición real";
  refreshActive();
}

export function runBench() {
  if (!benchStage.ready || !escenario.renderer || !benchView) return;
  state.benchMeasuring = false;
  state.bench.status = "Midiendo CPU…";
  refreshActive();

  const frames = 90;
  let syncMs = 0;
  let renderMs = 0;
  const start = performance.now();
  for (let i = 0; i < frames; i += 1) {
    const t0 = performance.now();
    benchView.sync(benchAgents, 0, -1, -1, t0, t0 / 1000);
    const t1 = performance.now();

    escenario.renderer.render(benchScene, benchCamera);
    const t2 = performance.now();
    syncMs += t1 - t0;
    renderMs += t2 - t1;
  }
  const total = performance.now() - start;
  const avg = total / frames;
  state.bench.cpu = `${fmt(avg)} ms`;
  state.bench.status = "Midiendo 3 s…";
  state.benchStart = performance.now();
  state.benchFrames = 0;
  state.benchMeasuring = true;
  refreshActive();
}
