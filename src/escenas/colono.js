/**
 * Escena del colono: los cinco Freemings de la sección, la clase activa y las
 * miniaturas renderizadas de cada herramienta.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js";
import { assetUrl, createFreemingsView } from "@freemings/engine";
import { FREEMINGS_LOOKS } from "@freemings/data";
import { el, state } from "../estado.js";
import { COLONO_KINDS } from "../datos/colonos.js";
import { TOOL_URLS } from "../datos/herramientas.js";
import { buildFicha, buildUnder } from "../interfaz/fichas.js";
import {
  addGround,
  addLights,
  escenario,
  makeAgent,
  makeScene,
} from "./comun.js";

const colonoScene = makeScene(12, 22);
const colonoCamera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
colonoCamera.position.set(0, 2.7, 7.4);
colonoCamera.lookAt(0, 0.8, 0);
addLights(colonoScene, true);
addGround(colonoScene, 16, 8);

const colonoAgents = [
  makeAgent(0, -3.6, 0, { state: "idle", mode: "walk", prevX: -3.6 }),
  makeAgent(1, -1.8, 0, { mode: "dig", prevX: -1.8 }),
  makeAgent(2, 0, 0, { mode: "dig", prevX: 0 }),
  makeAgent(3, 1.8, 0, { mode: "build", prevX: 1.8 }),
  makeAgent(4, 3.6, 0, { mode: "dig", prevX: 3.6 }),
];

export const colonoStage = { scene: colonoScene, camera: colonoCamera, ready: false };
let colonoView = null;

/** Los agentes del colono, con sus herramientas, se montan al abrir su sección. */
function ensureColonoView() {
  if (!colonoView) {
    colonoView = createFreemingsView(colonoAgents.length, FREEMINGS_LOOKS, [
      "base",
      "miner",
      "lumberjack",
      "builder",
      "explorer",
    ]);
    colonoScene.add(colonoView.group);
  }
  return colonoView;
}

// Miniatura renderizada del asset de la herramienta, para la casilla «Herramienta».
const toolShotScene = new THREE.Scene();
const toolShotCamera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
toolShotCamera.position.set(1.6, 1.5, 3.4);
toolShotCamera.lookAt(0, 0.8, 0);
addLights(toolShotScene, true);
let toolShotRenderer = null;

function shootColonoTool(kind, model) {
  if (!toolShotRenderer) {
    toolShotRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    toolShotRenderer.setSize(256, 256, false);
    toolShotRenderer.setClearColor(0x000000, 0);
  }
  model.rotation.y = 0.6;
  toolShotScene.add(model);
  toolShotRenderer.render(toolShotScene, toolShotCamera);
  const shot = toolShotRenderer.domElement.toDataURL("image/png");
  toolShotScene.remove(model);
  state.toolShots[kind] = shot;
}

export async function loadColonoTools() {
  try {
    const gltfLoader = new GLTFLoader();
    const fbxLoader = new FBXLoader();
    const normalize = (model) => {
      model.updateWorldMatrix(true, true);
      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      box.getSize(size);
      // El FBX de KayKit viene en otra unidad que el GLTF: se normaliza por altura.
      // Se multiplica la escala existente (el FBX ya trae su conversión de unidad).
      const factor = size.y > 0 ? 1.7 / size.y : 1;
      model.scale.multiplyScalar(factor);
      model.position.set(0, -box.min.y * factor, 0);
      return model;
    };
    const [pickaxe, axe, hammer, shovel] = await Promise.allSettled([
      gltfLoader.loadAsync(assetUrl(TOOL_URLS.miner)),
      fbxLoader.loadAsync(assetUrl(TOOL_URLS.lumberjack)),
      fbxLoader.loadAsync(assetUrl(TOOL_URLS.builder)),
      fbxLoader.loadAsync(assetUrl(TOOL_URLS.explorer)),
    ]);
    if (pickaxe.status === "fulfilled") {
      shootColonoTool("miner", normalize(pickaxe.value.scene));
    }
    const fbxKinds = [
      ["lumberjack", axe],
      ["builder", hammer],
      ["explorer", shovel],
    ];
    for (const [kind, result] of fbxKinds) {
      if (result.status !== "fulfilled") continue;
      shootColonoTool(kind, normalize(result.value));
    }
    if (state.active === "colono") {
      el.ficha.innerHTML = buildFicha("colono");
      el.under.innerHTML = buildUnder("colono");
    }
  } catch (error) {
    console.error("No se pudieron cargar las herramientas del colono", error);
  }
}

export async function setupColono() {
  await ensureColonoView().ready;
  colonoStage.ready = true;
  for (let i = 0; i < 30; i += 1) {
    colonoView.sync(colonoAgents, 0, 1, -1, 0, i / 60);
  }
}

export function resetColonoView() {
  colonoView?.reset();
}

export function updateColono(dt) {
  if (!escenario.renderer || !colonoView) return;
  if (!state.demoPaused) state.clockMs += dt * 1000;
  const t = state.clockMs;
  const workOn = t % 2800 < 1600;
  const selectedIndex = Math.max(
    0,
    COLONO_KINDS.findIndex((kind) => kind.id === state.colonoKind),
  );
  const modes = [null, "dig", "dig", "build", "dig"];

  // Cada subsección enseña un solo Freeming, centrado: el resto no se dibuja.
  colonoAgents.forEach((agent, index) => {
    const isSelected = index === selectedIndex;
    agent.active = isSelected;
    agent.saved = false;
    if (!isSelected) return;
    agent.x = 0;
    agent.z = 0;
    if (index === 0) {
      agent.state = "idle";
      agent.mode = "walk";
      agent.prevX = 0;
    } else {
      agent.state = "walk";
      agent.mode = workOn ? modes[index] : "walk";
      agent.prevX = workOn ? 0 : -0.05;
    }
    agent.prevZ = 0;
  });

  colonoView.sync(colonoAgents, 0, selectedIndex, -1, t, t / 1000);
  escenario.renderer.render(colonoScene, colonoCamera);
}
