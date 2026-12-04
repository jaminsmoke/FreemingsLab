/**
 * Pico del minero: el GLTF de KayKit a escala 1:1 y la referencia de un colono
 * de 1,40 unidades. Tres vistas limpias para la ficha.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { assetUrl } from "@freemings/engine";
import { PICKAXE_URL } from "../datos/herramientas.js";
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
  perspectiva: { yaw: 0.55, pitch: 0.32, distance: 4.4, target: [0.35, 0.7, 0] },
  perfil: { yaw: 1.5, pitch: 0.12, distance: 4.4, target: [0.35, 0.7, 0] },
  detalle: { yaw: 0.9, pitch: 0.15, distance: 2.4, target: [0, 1.05, 0] },
};

export async function createScene({ canvas, api, view: initialView = "perspectiva" }) {
  const renderer = createRenderer(canvas);
  const scene = new THREE.Scene();
  const lights = createLights(scene);

  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.15), softShadow(0.28));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, 0.004, 0);
  scene.add(shadow);

  const reference = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(0.38, 1.4, 0.26)),
    new THREE.LineBasicMaterial({ color: 0xf0e4cc }),
  );
  reference.position.set(1.45, 0.7, 0);
  scene.add(reference);

  const model = await new Promise((resolve) => {
    new GLTFLoader().load(
      assetUrl(PICKAXE_URL),
      (gltf) => resolve(gltf.scene),
      undefined,
      (error) => {
        console.error("No se pudo cargar el pico KayKit", error);
        resolve(null);
      },
    );
  });

  if (model) {
    const box = new THREE.Box3().setFromObject(model);
    model.position.set(0, -box.min.y, 0);
    model.rotation.y = 0.6;
    scene.add(model);
  }

  const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 40);
  const target = new THREE.Vector3(0.35, 0.7, 0);
  const view = { yaw: 0.55, pitch: 0.32, distance: 4.4, min: 0.8, max: 16 };

  function applyView(name) {
    const preset = VIEWS[name] ?? VIEWS.perspectiva;
    view.yaw = preset.yaw;
    view.pitch = preset.pitch;
    view.distance = preset.distance;
    target.set(...preset.target);
    reference.visible = name === "perspectiva";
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
    const half = 2.4;
    const aspect = width / height;
    const halfW = half * Math.max(1, aspect);
    const halfH = half * Math.max(1, 1 / aspect);
    const mapCamera = new THREE.OrthographicCamera(-halfW, halfW, halfH, -halfH, 0.05, 40);
    mapCamera.position.set(0, 8, 0);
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
