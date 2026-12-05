/**
 * Escena de animaciones: un Freeming por clase y un estado cada vez, con el
 * taburete del pueblo para la pose de sentado.
 */
import * as THREE from "three";
import { createFreemingsView } from "@freemings/engine";
import { FREEMINGS_LOOKS } from "@freemings/data";
import { loadPlazaProp } from "../nivel/plaza/index.ts";
import { state } from "../estado.js";
import { COLONO_KINDS } from "../datos/colonos.js";
import { colonoKindData } from "../interfaz/fichas.js";
import {
  addGround,
  addLights,
  escenario,
  makeAgent,
  makeScene,
} from "./comun.js";

const animScene = makeScene(12, 22);
const animCamera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
// Tres cuartos: en frontal la L de las piernas se foreshorta y no se lee.
animCamera.position.set(3.8, 2.6, 6.4);
animCamera.lookAt(0, 0.72, 0.12);
addLights(animScene, true);
addGround(animScene, 16, 8);

const animAgents = COLONO_KINDS.map((_, index) =>
  makeAgent(index, 0, 0, { state: "idle", mode: "walk", active: false, prevX: 0 }),
);

export const animStage = { scene: animScene, camera: animCamera, ready: false };
let animView = null;
let animStool = null;

/** La vista de animaciones monta las cinco clases, pero solo una está activa. */
function ensureAnimView() {
  if (!animView) {
    animView = createFreemingsView(
      animAgents.length,
      FREEMINGS_LOOKS,
      COLONO_KINDS.map((kind) => kind.id),
    );
    animScene.add(animView.group);
  }
  return animView;
}

export async function setupAnimations() {
  await ensureAnimView().ready;
  const stool = await loadPlazaProp("stool");
  if (stool) {
    animStool = stool;
    animStool.visible = false;
    animScene.add(animStool);
  }
  animStage.ready = true;
  animView.sync(animAgents, 0, -1, -1, 0, 0);
}

export function resetAnimations() {
  animView?.reset();
}

export function hideAnimStool() {
  if (animStool) animStool.visible = false;
}

export function updateAnimations(dt) {
  if (!escenario.renderer || !animView) return;
  if (!state.demoPaused) state.clockMs += dt * 1000;
  const t = state.clockMs;
  const selectedIndex = Math.max(
    0,
    COLONO_KINDS.findIndex((kind) => kind.id === state.colonoKind),
  );
  const kind = colonoKindData();

  animAgents.forEach((agent, index) => {
    agent.active = index === selectedIndex;
    agent.saved = false;
    agent.sitting = false;
    agent.state = "idle";
    agent.mode = "walk";
    agent.x = 0;
    agent.y = 0;
    agent.z = 0;
    agent.prevX = 0;
    agent.prevY = 0;
    agent.prevZ = 0;
    agent.heading = 0;
    agent.prevHeading = 0;
  });

  const agent = animAgents[selectedIndex];
  if (state.colonoAnim === "walk") {
    agent.state = "walk";
    agent.prevX = -0.06;
  } else if (state.colonoAnim === "work") {
    agent.state = "walk";
    agent.mode = kind.id === "builder" ? "build" : "dig";
  } else if (state.colonoAnim === "fall") {
    agent.state = "fall";
  } else if (state.colonoAnim === "land") {
    const age = t - state.animLandAt;
    agent.state = age < 120 ? "fall" : "idle";
  } else if (state.colonoAnim === "celebrate") {
    agent.active = false;
    agent.saved = true;
  } else if (state.colonoAnim === "sit") {
    agent.sitting = true;
  }

  if (animStool) {
    // Solo existe para «Sentado»; aparece cuando la pose ya está bajando, no
    // con el Freeming todavía de pie dentro del mueble.
    animStool.visible =
      state.colonoAnim === "sit" && state.clockMs - state.animSitAt > 300;
  }
  animView.sync(animAgents, 0, -1, -1, t, t / 1000);
  escenario.renderer.render(animScene, animCamera);
}
