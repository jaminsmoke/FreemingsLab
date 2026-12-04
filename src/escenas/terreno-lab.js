/**
 * Escena viva del terreno del pueblo para el lab.
 *
 * Usa el motor y la configuración del lab, sin simulación: cámara orbital, dos
 * presets de luz, fondo tinta, claro o transparente, y captura a PNG para Notion.
 */
import "../arranque-assets.js";
import * as THREE from "three";
import { createPuebloTerrain, createPuebloWorld, PUEBLO_GROUND, PUEBLO_PLAZA_Y } from "../datos/pueblo.js";

const INK = 0x10181c;
const PAPER = 0xf3efe6;

const VIEWS = {
  perspectiva: { yaw: -0.85, pitch: 0.55, zoom: 1 },
  mapa: { yaw: 0, pitch: 1.4, zoom: 1 },
  detalle: { yaw: -0.35, pitch: 0.42, zoom: 0.55 },
};

export async function createScene({ canvas, api, view: initialView = "perspectiva" }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.5, 900);

  const world = createPuebloWorld(createPuebloTerrain());
  world.group.position.set(-PUEBLO_GROUND.size / 2, 0, -PUEBLO_GROUND.size / 2);
  scene.add(world.group);

  const hemi = new THREE.HemisphereLight(0xdce8ec, 0x3b4a3a, 1.15);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff0d6, 1.15);
  keyLight.position.set(-90, 150, 80);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x9fb7c4, 0.45);
  fillLight.position.set(120, 70, -90);
  scene.add(fillLight);

  const rim = new THREE.DirectionalLight(0x2fd3b6, 0.2);
  rim.position.set(90, 40, -110);
  scene.add(rim);

  const view = { yaw: -0.85, pitch: 0.55, distance: 150 };
  let preset = VIEWS[initialView] ?? VIEWS.perspectiva;
  let background = "ink";

  const bounds = new THREE.Box3(
    new THREE.Vector3(-PUEBLO_GROUND.size / 2, 0, -PUEBLO_GROUND.size / 2),
    new THREE.Vector3(PUEBLO_GROUND.size / 2, PUEBLO_GROUND.height, PUEBLO_GROUND.size / 2),
  );
  const corners = [];
  for (const x of [bounds.min.x, bounds.max.x]) {
    for (const y of [bounds.min.y, bounds.max.y]) {
      for (const z of [bounds.min.z, bounds.max.z]) {
        corners.push(new THREE.Vector3(x, y, z));
      }
    }
  }

  function applyBackground(mode) {
    background = mode;
    if (mode === "transparent") {
      renderer.setClearColor(0x000000, 0);
      scene.background = null;
      scene.fog = null;
    } else {
      const color = mode === "ink" ? INK : PAPER;
      renderer.setClearColor(color, 1);
      scene.background = new THREE.Color(color);
      scene.fog = new THREE.Fog(color, 320, 640);
    }
    api?.setBackgroundLabel(mode === "ink" ? "Fondo tinta" : mode === "paper" ? "Fondo claro" : "Transparente");
  }

  function applyLight(name) {
    if (name === "mediodia") {
      hemi.color.set(0xffffff);
      hemi.groundColor.set(0x5a6a56);
      hemi.intensity = 1.55;
      keyLight.color.set(0xfff7ea);
      keyLight.intensity = 1.6;
      fillLight.intensity = 0.7;
      rim.intensity = 0.1;
    } else {
      hemi.color.set(0xdce8ec);
      hemi.groundColor.set(0x3b4a3a);
      hemi.intensity = 1.15;
      keyLight.color.set(0xfff0d6);
      keyLight.intensity = 1.15;
      fillLight.intensity = 0.45;
      rim.intensity = 0.2;
    }
  }

  function placeCamera(distance) {
    const targetY = PUEBLO_PLAZA_Y;
    const cos = Math.cos(view.pitch);
    camera.position.set(
      distance * cos * Math.sin(view.yaw),
      targetY + distance * Math.sin(view.pitch),
      distance * cos * Math.cos(view.yaw),
    );
    camera.lookAt(0, targetY, 0);
    camera.updateMatrixWorld();
  }

  function updateCamera() {
    placeCamera(view.distance);
  }

  function fitsAt(distance, aspect) {
    const previousAspect = camera.aspect;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    placeCamera(distance);
    const fits = corners.every((corner) => {
      const point = corner.clone().project(camera);
      return Math.abs(point.x) <= 0.94 && Math.abs(point.y) <= 0.94;
    });
    camera.aspect = previousAspect;
    camera.updateProjectionMatrix();
    return fits;
  }

  function fitDistance(aspect) {
    let low = 40;
    let high = 700;
    for (let i = 0; i < 26; i++) {
      const mid = (low + high) / 2;
      if (fitsAt(mid, aspect)) high = mid;
      else low = mid;
    }
    return Math.min(620, Math.max(60, high));
  }

  function applyView(name) {
    preset = VIEWS[name] ?? VIEWS.perspectiva;
    view.yaw = preset.yaw;
    view.pitch = preset.pitch;
    view.distance = fitDistance(camera.aspect || 1);
    view.distance *= preset.zoom;
    updateCamera();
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
  }

  let drag = null;
  canvas.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    canvas.setPointerCapture?.(event.pointerId);
    canvas.focus?.();
    event.preventDefault();
  });

  window.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    view.yaw -= (event.clientX - drag.x) * 0.005;
    view.pitch = Math.max(0.12, Math.min(1.35, view.pitch + (event.clientY - drag.y) * 0.004));
    drag.x = event.clientX;
    drag.y = event.clientY;
    updateCamera();
    render();
    const info = readCamera();
    if (info) api?.setCameraInfo(info);
  });

  function endDrag(event) {
    if (!drag) return;
    if (event?.pointerId !== undefined && event.pointerId !== drag.id) return;
    try {
      canvas.releasePointerCapture(drag.id);
    } catch {}
    drag = null;
  }

  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  window.addEventListener("blur", () => {
    drag = null;
  });
  canvas.addEventListener("lostpointercapture", () => {
    drag = null;
  });
  canvas.addEventListener("contextmenu", (event) => event.preventDefault());

  canvas.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      view.distance = Math.max(40, Math.min(520, view.distance + event.deltaY * 0.18));
      updateCamera();
      render();
      const info = readCamera();
      if (info) api?.setCameraInfo(info);
    },
    { passive: false },
  );

  function readCamera() {
    return {
      orbit: `${view.yaw.toFixed(2)} / ${view.pitch.toFixed(2)}`,
      distance: Math.round(view.distance),
    };
  }

  function capture(width = 1800, height = 1350) {
    const previous = renderer.getSize(new THREE.Vector2());
    const previousAspect = camera.aspect;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    const url = canvas.toDataURL("image/png");
    renderer.setSize(previous.x, previous.y, false);
    camera.aspect = previousAspect;
    camera.updateProjectionMatrix();
    render();
    return url;
  }

  function map(width = 1800, height = 1350) {
    const half = (PUEBLO_GROUND.size / 2) * 1.02;
    const aspect = width / height;
    const halfW = half * Math.max(1, aspect);
    const halfH = half * Math.max(1, 1 / aspect);
    const mapCamera = new THREE.OrthographicCamera(-halfW, halfW, halfH, -halfH, 0.1, 2000);
    mapCamera.position.set(0, PUEBLO_GROUND.height + 200, 0);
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

  applyLight("tarde");
  applyBackground("ink");
  resize(canvas.clientWidth, canvas.clientHeight);
  applyView(initialView);

  return {
    animated: false,
    setBackground: applyBackground,
    setLight: applyLight,
    setView: applyView,
    resetView() {
      applyView(initialView);
      const info = readCamera();
      if (info) api?.setCameraInfo(info);
    },
    resize,
    render,
    readCamera,
    capture,
    map,
  };
}
