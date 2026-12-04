/**
 * Plaza principal: la variante completa (Nv. 10) montada con los módulos del
 * juego. Cámara orbital y tres vistas limpias para la ficha.
 */
import * as THREE from "three";
import { createPlazaScene } from "../nivel/plaza/index.ts";
import {
  applyBackground,
  capture,
  createRenderer,
  placeCamera,
  readCamera,
  wireOrbit,
} from "./lab-comun.js";

const VIEWS = {
  perspectiva: { yaw: 0.72, pitch: 0.58, distance: 48, target: [0, 2.4, 0] },
  mapa: { yaw: 0, pitch: 1.48, distance: 50, target: [0, 2.2, 0] },
  detalle: { yaw: 0.9, pitch: 0.3, distance: 24, target: [0, 2.4, 0] },
};

export async function createScene({ canvas, api, view: initialView = "perspectiva" }) {
  const renderer = createRenderer(canvas, { shadows: true });
  const plaza = await createPlazaScene(10);
  const scene = plaza.scene;
  const camera = plaza.camera;

  const baseLights = [];
  scene.traverse((object) => {
    if (object.isLight) {
      baseLights.push({ light: object, base: object.intensity });
    }
  });

  function setLight(name) {
    const factor = name === "mediodia" ? 1.24 : 1;
    for (const entry of baseLights) {
      entry.light.intensity = entry.base * factor;
      if (entry.light.isHemisphereLight) {
        entry.light.color.set(name === "mediodia" ? 0xffffff : 0xfff1d6);
      }
    }
  }

  const target = new THREE.Vector3(0, 2.4, 0);
  const view = { yaw: 0.72, pitch: 0.58, distance: 48, min: 6, max: 70 };

  function applyView(name) {
    const preset = VIEWS[name] ?? VIEWS.perspectiva;
    view.yaw = preset.yaw;
    view.pitch = preset.pitch;
    view.distance = preset.distance;
    target.set(...preset.target);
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
    const half = 13.5;
    const aspect = width / height;
    const halfW = half * Math.max(1, aspect);
    const halfH = half * Math.max(1, 1 / aspect);
    const mapCamera = new THREE.OrthographicCamera(-halfW, halfW, halfH, -halfH, 0.1, 200);
    mapCamera.position.set(0, 40, 0);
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

  wireOrbit({ canvas, camera, view, target, render, api });

  setLight("tarde");
  applyBackground(scene, renderer, "ink", api, { fog: false });
  resize(canvas.clientWidth, canvas.clientHeight);
  applyView(initialView);
  api?.setCameraInfo(readCamera(view));

  return {
    animated: true,
    tick(dt, now) {
      plaza.update(dt, now);
    },
    setBackground: (mode) => applyBackground(scene, renderer, mode, api, { fog: false }),
    setLight,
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
