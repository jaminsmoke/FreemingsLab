/**
 * Piezas comunes de las escenas del lab: renderer, luces, fondo, órbita y
 * captura. Cada escena decide su cámara y su contenido.
 */
import * as THREE from "three";

export const INK = 0x10181c;
export const PAPER = 0xf3efe6;

export function createRenderer(canvas, { shadows = false } = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  if (shadows) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
  }
  return renderer;
}

export function createLights(scene) {
  const hemi = new THREE.HemisphereLight(0xfff1d6, 0x263328, 1.65);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff1d6, 2.1);
  key.position.set(8, 14, 9);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x8fb8a8, 0.75);
  fill.position.set(-9, 6, -7);
  scene.add(fill);

  return {
    hemi,
    key,
    fill,
    setLight(name) {
      if (name === "mediodia") {
        hemi.color.set(0xffffff);
        hemi.groundColor.set(0x5a6a56);
        hemi.intensity = 2.1;
        key.color.set(0xfff7ea);
        key.intensity = 2.6;
        fill.intensity = 0.95;
      } else {
        hemi.color.set(0xfff1d6);
        hemi.groundColor.set(0x263328);
        hemi.intensity = 1.65;
        key.color.set(0xfff1d6);
        key.intensity = 2.1;
        fill.intensity = 0.75;
      }
    },
  };
}

export function applyBackground(scene, renderer, mode, api, { fog = true } = {}) {
  if (mode === "transparent") {
    renderer.setClearColor(0x000000, 0);
    scene.background = null;
    scene.fog = null;
  } else {
    const color = mode === "ink" ? INK : PAPER;
    renderer.setClearColor(color, 1);
    scene.background = new THREE.Color(color);
    scene.fog = fog ? new THREE.Fog(color, 30, 80) : null;
  }
  api?.setBackgroundLabel(mode === "ink" ? "Fondo tinta" : mode === "paper" ? "Fondo claro" : "Transparente");
}

export function placeCamera(camera, view, target) {
  const distance = view.distance;
  const cos = Math.cos(view.pitch);
  camera.position.set(
    target.x + distance * cos * Math.sin(view.yaw),
    target.y + distance * Math.sin(view.pitch),
    target.z + distance * cos * Math.cos(view.yaw),
  );
  camera.lookAt(target);
  camera.updateMatrixWorld();
}

export function wireOrbit({ canvas, camera, view, target, render, api }) {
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
    view.pitch = Math.max(0.12, Math.min(1.48, view.pitch + (event.clientY - drag.y) * 0.004));
    drag.x = event.clientX;
    drag.y = event.clientY;
    placeCamera(camera, view, target);
    render();
    api?.setCameraInfo?.(readCamera(view));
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
      const next = view.distance + event.deltaY * 0.02;
      view.distance = Math.max(view.min ?? 2, Math.min(view.max ?? 80, next));
      placeCamera(camera, view, target);
      render();
      api?.setCameraInfo?.(readCamera(view));
    },
    { passive: false },
  );
}

/** Sombra blanda de estudio: un plano con degradado radial, sin luces extra. */
export function softShadow(opacity = 0.32) {
  const size = 256;
  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = size;
  shadowCanvas.height = size;
  const ctx = shadowCanvas.getContext("2d");
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(0, 0, 0, 0.9)");
  gradient.addColorStop(0.55, "rgba(0, 0, 0, 0.45)");
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(shadowCanvas);
  return new THREE.MeshBasicMaterial({ map: texture, transparent: true, opacity, depthWrite: false });
}

export function readCamera(view) {  return {
    orbit: `${view.yaw.toFixed(2)} / ${view.pitch.toFixed(2)}`,
    distance: Math.round(view.distance),
  };
}

export function capture(renderer, scene, camera, canvas, width, height) {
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
  renderer.render(scene, camera);
  return url;
}
