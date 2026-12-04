/**
 * Escena viva del terreno del pueblo para el lab.
 *
 * Usa el motor y la configuración del lab, sin simulación: cámara orbital, dos
 * presets de luz, fondo tinta o claro y exportación a PNG para Notion.
 */
import "../arranque-assets.js";
import * as THREE from "three";
import { createPuebloTerrain, createPuebloWorld, PUEBLO_GROUND, PUEBLO_PLAZA_Y } from "../datos/pueblo.js";

const INK = 0x10181c;
const PAPER = 0xf3efe6;

const canvas = document.getElementById("scene-canvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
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

const DEFAULT_VIEW = { yaw: -0.85, pitch: 0.55, distance: 150 };
const view = { ...DEFAULT_VIEW };
const sizes = {
  "4:3": { w: 2400, h: 1800 },
  "16:9": { w: 2400, h: 1350 },
};
let exportSize = sizes["4:3"];
let background = "ink";

scene.fog = new THREE.Fog(INK, 320, 640);

function applyBackground() {
  const color = background === "ink" ? INK : PAPER;
  renderer.setClearColor(color, 1);
  scene.background = new THREE.Color(color);
  scene.fog.color.set(color);
  const label = document.getElementById("plate-bg");
  if (label) label.textContent = background === "ink" ? "Fondo tinta" : "Fondo claro";
}

function applyLight(preset) {
  if (preset === "mediodia") {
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

function updateCamera() {
  const targetY = PUEBLO_PLAZA_Y;
  const cos = Math.cos(view.pitch);
  camera.position.set(
    view.distance * cos * Math.sin(view.yaw),
    targetY + view.distance * Math.sin(view.pitch),
    view.distance * cos * Math.cos(view.yaw),
  );
  camera.lookAt(0, targetY, 0);
  const orbit = document.getElementById("cam-orbit");
  const distance = document.getElementById("cam-distance");
  if (orbit) orbit.textContent = `${view.yaw.toFixed(2)} / ${view.pitch.toFixed(2)}`;
  if (distance) distance.textContent = String(Math.round(view.distance));
}

function render() {
  renderer.render(scene, camera);
}

function resize() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  render();
}

let drag = null;
canvas.addEventListener("pointerdown", (event) => {
  drag = { x: event.clientX, y: event.clientY };
  canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener("pointermove", (event) => {
  if (!drag) return;
  view.yaw -= (event.clientX - drag.x) * 0.005;
  view.pitch = Math.max(0.12, Math.min(1.35, view.pitch + (event.clientY - drag.y) * 0.004));
  drag = { x: event.clientX, y: event.clientY };
  updateCamera();
  render();
});
canvas.addEventListener("pointerup", () => {
  drag = null;
});
canvas.addEventListener("pointercancel", () => {
  drag = null;
});
canvas.addEventListener(
  "wheel",
  (event) => {
    event.preventDefault();
    view.distance = Math.max(32, Math.min(260, view.distance + event.deltaY * 0.18));
    updateCamera();
    render();
  },
  { passive: false },
);

function setPressed(container, value, attribute) {
  for (const button of container.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset[attribute] === value));
  }
}

document.getElementById("reset")?.addEventListener("click", () => {
  Object.assign(view, DEFAULT_VIEW);
  updateCamera();
  render();
});

document.getElementById("lights")?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-light]");
  if (!button) return;
  setPressed(document.getElementById("lights"), button.dataset.light, "light");
  applyLight(button.dataset.light);
  render();
});

document.getElementById("sizes")?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-size]");
  if (!button) return;
  exportSize = sizes[button.dataset.size];
  setPressed(document.getElementById("sizes"), button.dataset.size, "size");
  const plate = document.getElementById("plate-size");
  const note = document.getElementById("export-note");
  if (plate) plate.textContent = `${exportSize.w} × ${exportSize.h}`;
  if (note) note.textContent = `Descarga a ${exportSize.w} × ${exportSize.h}`;
});

document.getElementById("backgrounds")?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-bg]");
  if (!button) return;
  background = button.dataset.bg;
  setPressed(document.getElementById("backgrounds"), background, "bg");
  applyBackground();
  render();
});

function exportPng() {
  const { w, h } = exportSize;
  const previous = renderer.getSize(new THREE.Vector2());
  const previousAspect = camera.aspect;

  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.render(scene, camera);
  const dataUrl = canvas.toDataURL("image/png");

  renderer.setSize(previous.x, previous.y, false);
  camera.aspect = previousAspect;
  camera.updateProjectionMatrix();
  render();

  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = "terreno-pueblo.png";
  link.click();

  if (canvas.toBlob && typeof ClipboardItem !== "undefined") {
    canvas.toBlob((blob) => {
      if (!blob) return;
      navigator.clipboard?.write([new ClipboardItem({ "image/png": blob })]).catch(() => {});
    });
  }
}

document.getElementById("export")?.addEventListener("click", exportPng);
document.getElementById("export-2")?.addEventListener("click", exportPng);

window.addEventListener("resize", resize);
new ResizeObserver(resize).observe(canvas);

applyBackground();
applyLight("tarde");
updateCamera();
requestAnimationFrame(resize);
