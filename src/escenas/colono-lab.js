/**
 * El colono: las cinco clases de Freeming en fila, con sus herramientas.
 * La vista es la misma que usa el juego; aquí solo se fija la pose.
 */
import * as THREE from "three";
import { createFreemingsView } from "@freemings/engine";
import { FREEMINGS_LOOKS } from "@freemings/data";
import {
  applyBackground,
  capture,
  createLights,
  createRenderer,
  placeCamera,
  readCamera,
  softShadow,
  wireOrbit,
} from "./lab-comun.js";

const VIEWS = {
  perspectiva: { yaw: 0.55, pitch: 0.22, distance: 10.5, target: [0, 0.85, 0] },
  frente: { yaw: 0, pitch: 0.12, distance: 10.5, target: [0, 0.85, 0] },
  detalle: { yaw: -0.22, pitch: 0.12, distance: 2.5, target: [-1.8, 0.8, 0] },
};

const KINDS = ["base", "miner", "lumberjack", "builder", "explorer"];
const MODES = ["walk", "dig", "dig", "build", "dig"];

export async function createScene({ canvas, api, view: initialView = "perspectiva" }) {
  const renderer = createRenderer(canvas);
  const scene = new THREE.Scene();
  const lights = createLights(scene);

  const shadowMaterial = softShadow(0.34);
  for (let index = 0; index < 5; index += 1) {
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.55), shadowMaterial);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(-3.6 + index * 1.8, 0.004, 0);
    scene.add(shadow);
  }

  const agents = KINDS.map((kind, index) => ({
    id: index,
    x: -3.6 + index * 1.8,
    y: 0,
    z: 0,
    prevX: -3.6 + index * 1.8,
    prevY: 0,
    prevZ: 0,
    heading: 0,
    prevHeading: 0,
    active: true,
    saved: false,
    mode: MODES[index],
    state: "walk",
    kind,
  }));

  const freemings = createFreemingsView(agents.length, FREEMINGS_LOOKS, KINDS);
  scene.add(freemings.group);
  await freemings.ready;
  freemings.sync(agents, 0, -1, -1, 1200, 0.7);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
  const target = new THREE.Vector3(0, 0.85, 0);
  const view = { yaw: 0, pitch: 0.22, distance: 10.5, min: 1.5, max: 30 };

  function applyView(name) {
    const preset = VIEWS[name] ?? VIEWS.perspectiva;
    view.yaw = preset.yaw;
    view.pitch = preset.pitch;
    view.distance = preset.distance;
    target.set(...preset.target);
    const onlyMiner = name === "detalle";
    agents.forEach((agent, index) => {
      agent.active = !onlyMiner || index === 1;
    });
    freemings.sync(agents, 0, -1, -1, 1200, 0.7);
    placeCamera(camera, view, target);
  }

  function render() {
    renderer.render(scene, camera);
  }

  function resize(width, height) {
    const w = width || canvas.clientWidth;
    const h = height || canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    placeCamera(camera, view, target);
  }

  function map(width = 1800, height = 1350) {
    const half = 5.4;
    const aspect = width / height;
    const halfW = half * Math.max(1, aspect);
    const halfH = half * Math.max(1, 1 / aspect);
    const mapCamera = new THREE.OrthographicCamera(-halfW, halfW, halfH, -halfH, 0.1, 80);
    mapCamera.position.set(0, 20, 0);
    mapCamera.up.set(0, 0, -1);
    mapCamera.lookAt(0, 0, 0);
    mapCamera.updateMatrixWorld();

    const previous = renderer.getSize(new THREE.Vector2());
    renderer.setSize(width, height, false);
    renderer.render(scene, mapCamera);
    const url = canvas.toDataURL("image/png");
    renderer.setSize(previous.x, previous.y, false);
    render();
    return url;
  }

  function applyMode(mode) {
    applyBackground(scene, renderer, mode, api, { fog: false });
    scene.fog = null;
  }

  wireOrbit({ canvas, camera, view, target, render, api });

  lights.setLight("tarde");
  applyMode("ink");
  resize(canvas.clientWidth, canvas.clientHeight);
  applyView(initialView);
  api?.setCameraInfo(readCamera(view));

  return {
    animated: false,
    setBackground: applyMode,
    setLight: lights.setLight,
    setView: applyView,
    resetView() {
      applyView(initialView);
      api?.setCameraInfo(readCamera(view));
    },
    resize,
    render,
    readCamera: () => readCamera(view),
    capture: (width, height) => capture(renderer, scene, camera, canvas, width, height),
    map,
  };
}
