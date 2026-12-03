/**
 * Modelo del pico a escala 1:1, con la referencia de un colono de 1,40 y su
 * ficha de BBox y materiales.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { fmt, state } from "../estado.js";
import { assetUrl } from "@freemings/engine";
import { PICKAXE_URL } from "../datos/herramientas.js";
import { refreshActive } from "../interfaz/fichas.js";
import {
  BONE,
  addGround,
  addLights,
  escenario,
  makeScene,
} from "./comun.js";

const picoScene = makeScene(10, 22);
const picoCamera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
picoCamera.position.set(3.8, 2.8, 6.6);
picoCamera.lookAt(0.4, 0.78, 0);
addLights(picoScene);
addGround(picoScene, 12, 8);

export const picoStage = { scene: picoScene, camera: picoCamera };
const picoModel = new THREE.Group();
picoModel.rotation.y = state.picoYaw;
picoScene.add(picoModel);

const picoReference = new THREE.Mesh(
  new THREE.BoxGeometry(0.38, 1.4, 0.26),
  new THREE.MeshBasicMaterial({ color: BONE, wireframe: true }),
);
picoReference.position.set(1.45, 0.7, 0);
picoScene.add(picoReference);

let picoPromise = null;

/** El pico se descarga al abrir una vista que lo use, no al importar el módulo. */
export function picoReady() {
  picoPromise ??= new Promise((resolve) => {
    const loader = new GLTFLoader();
    loader.load(
      assetUrl(PICKAXE_URL),
      (gltf) => {
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        box.getSize(size);
        model.position.set(0, -box.min.y, 0);
        picoModel.add(model);

        const materials = new Set();
        model.traverse((object) => {
          if (!object.isMesh) return;
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => materials.add(material.name || "sin nombre"));
          } else {
            materials.add(object.material?.name || "sin nombre");
          }
        });

        state.picoBBox = `${fmt(size.x)} × ${fmt(size.y)} × ${fmt(size.z)}`;
        state.picoMaterials = [...materials].join(", ") || "sin nombre";
        if (state.active === "pico") refreshActive();
        resolve();
      },
      undefined,
      (error) => {
        console.error("No se pudo cargar el pico KayKit", error);
        state.picoBBox = "No disponible";
        state.picoMaterials = "—";
        if (state.active === "pico") refreshActive();
        resolve();
      },
    );
  });
  return picoPromise;
}

export function setPicoYaw(yaw) {
  state.picoYaw = yaw;
  picoModel.rotation.y = yaw;
}

export function updatePico(dt) {
  if (!escenario.renderer) return;
  if (state.picoAuto && !state.picoDragging) state.picoYaw += dt * 0.32;
  picoModel.rotation.y = state.picoYaw;
  escenario.renderer.render(picoScene, picoCamera);
}
