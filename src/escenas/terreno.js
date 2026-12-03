/**
 * Terreno del pueblo en bloques: vista 3D con órbita, auto-giro y zoom, y las
 * cotas que lee la ficha del suelo.
 */
import * as THREE from "three";
import { el, state, reduceMotion } from "../estado.js";
import {
  createPuebloTerrain,
  createPuebloWorld,
  PUEBLO_ESCARPE_BOTTOM,
  PUEBLO_ESCARPE_STEP,
  PUEBLO_ESCARPE_TOP,
  PUEBLO_GROUND,
  PUEBLO_MESA_HALF,
  PUEBLO_PLAZA_Y,
  PUEBLO_SIZE,
  PUEBLO_TERRACE_LEVELS,
} from "../datos/pueblo.js";
import { INK } from "./comun.js";
import { visible } from "./visibilidad.js";

let ground3d = null;
let groundRenderer = null;
let groundLoading = false;
let groundAuto = !reduceMotion;
let groundCanvasWidth = 0;
let groundCanvasHeight = 0;
let groundDrag = null;

// La meseta ocupa 56 × 56: la vista arranca lejos para enseñar también
// las terrazas del borde y el escarpe.
const GROUND_VIEW = { yaw: -0.85, pitch: 0.55, distance: 150 };

function syncGroundRotate() {
  el.groundRotate?.setAttribute("aria-pressed", String(groundAuto));
}

export async function ensureGround3D() {
  if (ground3d || groundLoading || !el.groundCanvas) return;
  groundLoading = true;
  try {
    // Deja pintar el aviso de carga antes de rellenar las columnas del plano.
    // Un timer, no rAF: en una pestaña de fondo rAF puede no llegar nunca.
    await new Promise((resolve) => setTimeout(resolve, 30));

    groundRenderer = new THREE.WebGLRenderer({ canvas: el.groundCanvas, antialias: true });
    groundRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    groundRenderer.setClearColor(INK, 1);

    const world = createPuebloWorld(createPuebloTerrain());
    world.group.position.set(-PUEBLO_GROUND.size / 2, 0, -PUEBLO_GROUND.size / 2);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(INK);
    scene.fog = new THREE.Fog(INK, 320, 640);
    scene.add(world.group);
    scene.add(new THREE.HemisphereLight(0xdce8ec, 0x3b4a3a, 1.15));
    const key = new THREE.DirectionalLight(0xfff0d6, 1.15);
    key.position.set(-90, 150, 80);
    scene.add(key);
    // Relleno desde el lado opuesto: sin él las caras de los escalones salen negras.
    const fill = new THREE.DirectionalLight(0x9fb7c4, 0.45);
    fill.position.set(120, 70, -90);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0x2fd3b6, 0.2);
    rim.position.set(90, 40, -110);
    scene.add(rim);

    const camera = new THREE.PerspectiveCamera(38, 1, 0.5, 1000);
    ground3d = {
      scene,
      camera,
      world,
      yaw: GROUND_VIEW.yaw,
      pitch: GROUND_VIEW.pitch,
      distance: GROUND_VIEW.distance,
    };

    const count = world.blockCount.toLocaleString("es-ES");
    if (el.groundCount) el.groundCount.textContent = `${count} bloques expuestos`;
    if (el.groundBlocks) el.groundBlocks.textContent = count;
    // La ficha entera sale de height.ts: la meseta y las terrazas comparten la
    // misma base (PUEBLO_PLAZA_Y) y el escarpe ya está exportado en bloques.
    if (el.groundMesa) {
      const side = PUEBLO_MESA_HALF * 2;
      el.groundMesa.textContent = `${side} × ${side} · a ${PUEBLO_PLAZA_Y}`;
    }
    if (el.groundPlan) el.groundPlan.textContent = `${PUEBLO_SIZE} × ${PUEBLO_SIZE}`;
    if (el.groundBlurbFloor) el.groundBlurbFloor.textContent = String(PUEBLO_PLAZA_Y);
    if (el.groundBlurbStep) el.groundBlurbStep.textContent = String(PUEBLO_ESCARPE_STEP);
    if (el.groundBarNote) {
      el.groundBarNote.textContent = `Celda de 1 unidad · meseta a ${PUEBLO_PLAZA_Y} bloques · base fija`;
    }
    if (el.groundSizeTag) el.groundSizeTag.textContent = `${PUEBLO_SIZE} × ${PUEBLO_SIZE}`;
    if (el.groundTerrazas) {
      el.groundTerrazas.textContent = PUEBLO_TERRACE_LEVELS.join(" · ");
    }
    if (el.groundEscarpe) {
      el.groundEscarpe.textContent = `${PUEBLO_ESCARPE_BOTTOM}–${PUEBLO_ESCARPE_TOP} · pasos de ${PUEBLO_ESCARPE_STEP}`;
    }
    if (el.groundLoading) el.groundLoading.hidden = true;
    syncGroundRotate();
    resizeGround3D(true);
    renderGround3D(0);
  } catch (error) {
    console.error("No se pudo montar el terreno del pueblo en bloques", error);
    if (el.groundLoading) {
      el.groundLoading.hidden = false;
      el.groundLoading.textContent = "No se pudo montar el terreno en bloques.";
    }
  } finally {
    groundLoading = false;
  }
}

export function resizeGround3D(force = false) {
  if (!ground3d || !groundRenderer || !el.groundStage || el.groundPanel.hidden) return;
  const rect = el.groundStage.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return;
  if (
    !force &&
    Math.abs(rect.width - groundCanvasWidth) < 0.5 &&
    Math.abs(rect.height - groundCanvasHeight) < 0.5
  ) {
    return;
  }
  groundCanvasWidth = rect.width;
  groundCanvasHeight = rect.height;
  groundRenderer.setSize(rect.width, rect.height, false);
  ground3d.camera.aspect = rect.width / rect.height;
  ground3d.camera.updateProjectionMatrix();
}

/** Órbita alrededor de la meseta: la cámara mira siempre al centro del pueblo. */
export function renderGround3D(dt = 0) {
  if (!ground3d || !groundRenderer || state.active !== "pueblo-terreno" || el.groundPanel.hidden) return;
  if (!visible.ground) return;
  resizeGround3D();
  if (groundAuto && !reduceMotion) ground3d.yaw += Math.min(dt, 0.05) * 0.16;
  const { camera, yaw, pitch, distance } = ground3d;
  const targetY = PUEBLO_PLAZA_Y;
  const cos = Math.cos(pitch);
  camera.position.set(
    distance * cos * Math.sin(yaw),
    targetY + distance * Math.sin(pitch),
    distance * cos * Math.cos(yaw),
  );
  camera.lookAt(0, targetY, 0);
  groundRenderer.render(ground3d.scene, camera);
}

/* === CABLEADO DEL TERRENO === */

el.groundCanvas?.addEventListener("pointerdown", (event) => {
  if (!ground3d) return;
  groundDrag = { x: event.clientX, y: event.clientY };
  groundAuto = false;
  syncGroundRotate();
  el.groundCanvas.setPointerCapture(event.pointerId);
});

el.groundCanvas?.addEventListener("pointermove", (event) => {
  if (!groundDrag || !ground3d) return;
  ground3d.yaw -= (event.clientX - groundDrag.x) * 0.005;
  ground3d.pitch = Math.max(0.12, Math.min(1.35, ground3d.pitch + (event.clientY - groundDrag.y) * 0.004));
  groundDrag.x = event.clientX;
  groundDrag.y = event.clientY;
});

for (const eventName of ["pointerup", "pointercancel"]) {
  el.groundCanvas?.addEventListener(eventName, () => {
    groundDrag = null;
  });
}

el.groundCanvas?.addEventListener(
  "wheel",
  (event) => {
    if (!ground3d) return;
    event.preventDefault();
    ground3d.distance = Math.max(32, Math.min(260, ground3d.distance + event.deltaY * 0.18));
  },
  { passive: false },
);

el.groundReset?.addEventListener("click", () => {
  if (!ground3d) return;
  ground3d.yaw = GROUND_VIEW.yaw;
  ground3d.pitch = GROUND_VIEW.pitch;
  ground3d.distance = GROUND_VIEW.distance;
});

el.groundRotate?.addEventListener("click", () => {
  groundAuto = !groundAuto;
  syncGroundRotate();
});
