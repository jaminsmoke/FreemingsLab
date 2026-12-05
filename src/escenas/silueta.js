/**
 * Prueba de silueta: el colono en tinta sobre hueso dentro de una caja de
 * 64 × 64, con su conteo de píxeles y caja usada.
 */
import * as THREE from "three";
import { createFreemingsView } from "@freemings/engine";
import { FREEMINGS_LOOKS } from "@freemings/data";
import { el, state } from "../estado.js";
import { refreshActive } from "../interfaz/fichas.js";
import { BONE, INK, makeAgent } from "./comun.js";

const silScene = new THREE.Scene();
const silCamera = new THREE.PerspectiveCamera(24, 1, 0.1, 20);
silCamera.position.set(0, 1.32, -3.8);
silCamera.lookAt(0, 0.74, 0);
silScene.add(new THREE.HemisphereLight(0xffffff, 0xffffff, 3));

const silAgent = makeAgent(0, 0, 0, { prevX: -0.05 });
let silView = null;

/** La silueta necesita un agente; se monta al abrir su sección. */
function ensureSilView() {
  if (!silView) {
    silView = createFreemingsView(1, FREEMINGS_LOOKS);
    silScene.add(silView.group);
  }
  return silView;
}

let silRenderer = null;

/** La silueta usa su propio contexto de 64 px; se crea solo al abrir su sección. */
function ensureSilRenderer() {
  if (silRenderer) return silRenderer;
  try {
    silRenderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
    silRenderer.setPixelRatio(1);
    silRenderer.setSize(64, 64, false);
    silRenderer.setClearColor(BONE, 1);
  } catch (error) {
    console.error("No se pudo crear el contexto 3D de la silueta", error);
  }
  return silRenderer;
}

const silCtxSmall = el.silSmall.getContext("2d");
const silCtxLarge = el.silLarge.getContext("2d");
silCtxSmall.imageSmoothingEnabled = false;
silCtxLarge.imageSmoothingEnabled = false;

export async function setupSilhouette() {
  ensureSilView();
  await silView.ready;
  if (!ensureSilRenderer()) throw new Error("WebGL no disponible para la silueta");
  silView.sync([silAgent], 0, 0, -1, 0, 0.5);

  const ink = new THREE.MeshBasicMaterial({ color: INK });
  silView.group.traverse((object) => {
    if (!object.isMesh) return;
    const type = object.geometry?.type;
    if (type === "RingGeometry" || type === "CircleGeometry") {
      object.visible = false;
      return;
    }
    object.material = Array.isArray(object.material)
      ? object.material.map(() => ink)
      : ink;
  });

  silRenderer.render(silScene, silCamera);
  silCtxSmall.drawImage(silRenderer.domElement, 0, 0, 64, 64);
  silCtxLarge.drawImage(el.silSmall, 0, 0, 256, 256);

  const gl = silRenderer.getContext();
  const pixels = new Uint8Array(64 * 64 * 4);
  gl.readPixels(0, 0, 64, 64, gl.RGBA, gl.UNSIGNED_BYTE, pixels);

  let minX = 64;
  let maxX = -1;
  let minY = 64;
  let maxY = -1;
  let inkPixels = 0;
  for (let y = 0; y < 64; y += 1) {
    for (let x = 0; x < 64; x += 1) {
      const i = (y * 64 + x) * 4;
      const distance =
        Math.abs(pixels[i] - 240) +
        Math.abs(pixels[i + 1] - 228) +
        Math.abs(pixels[i + 2] - 204);
      if (distance < 36) continue;
      inkPixels += 1;
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }
  }

  const width = maxX >= minX ? maxX - minX + 1 : 0;
  const height = maxY >= minY ? maxY - minY + 1 : 0;
  state.sil.width = String(width);
  state.sil.height = String(height);
  state.sil.pixels = String(inkPixels);
  state.sil.percent = String(Math.round((inkPixels / 4096) * 100));
  el.silReadout.innerHTML =
    `<strong>Tinta:</strong> ${width} × ${height} px · ${inkPixels} píxeles. ` +
    `Ocupa el ${state.sil.percent}% de la caja.`;
  if (state.active === "silueta") refreshActive();
}
