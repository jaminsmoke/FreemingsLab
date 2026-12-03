/**
 * Piezas externas de la plaza.
 *
 * Dos librerías: el pack modular FBX de Rgsdev (suelo, escaleras, muros,
 * pilares, vallas y las piezas de la hoguera) y los GLB de KayKit Dungeon y
 * Forest Nature Pack (muebles, cofres, antorchas, campamento y arbustos).
 *
 * Cada pieza se carga y normaliza una sola vez —centrada en X/Z, base en
 * Y = 0 y el lado horizontal mayor a la medida de juego— y se clona en cada
 * plaza que la necesite. Las plantillas del pack FBX las comparten el montaje
 * y las miniaturas de la ficha.
 */

import * as THREE from "three";
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js";
import { assetUrl } from "@freemings/engine";

const assetRoot = (): string => assetUrl("/assets/plaza");

export type PieceName =
  | "ground"
  | "stairs"
  | "stairs1"
  | "pillar"
  | "pillar2"
  | "wall"
  | "fence"
  | "fence-wood"
  | "box"
  | "cube"
  | "cube5"
  | "torus"
  | "cone1"
  | "cone2";

export type PieceTemplate = THREE.BufferGeometry[];

/** Piezas de la librería externa ya cargadas para un montaje; `null` si ese
 *  GLB no está disponible y la pieza se omite. */
export type PlazaProps = Record<PlazaProp, THREE.Object3D | null>;

export const EMPTY_PROPS: PlazaProps = {
  bed: null,
  chest: null,
  chair: null,
  stool: null,
  torch: null,
  logs: null,
  campfire: null,
  banner: null,
  barrel: null,
  bush: null,
};


function loadPiece(loader: FBXLoader, name: PieceName): Promise<PieceTemplate> {
  const url = `${assetRoot()}/${encodeURIComponent(name)}.fbx`;
  return loader.loadAsync(url).then((object) => {
    object.updateMatrixWorld(true);
    const geometries: THREE.BufferGeometry[] = [];
    object.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      const geometry = child.geometry.clone();
      geometry.applyMatrix4(child.matrixWorld);
      geometries.push(geometry);
    });

    const box = new THREE.Box3();
    for (const geometry of geometries) {
      geometry.computeBoundingBox();
      if (geometry.boundingBox) box.union(geometry.boundingBox);
    }
    const center = box.getCenter(new THREE.Vector3());

    for (const geometry of geometries) {
      geometry.translate(-center.x, -box.min.y, -center.z);
      geometry.scale(0.01, 0.01, 0.01);
      geometry.computeVertexNormals();
    }
    return geometries;
  });
}


let templatesJob: Promise<Record<PieceName, PieceTemplate>> | null = null;

/** Las plantillas se cargan y normalizan una sola vez: el montaje, el taller y
 *  las miniaturas de la ficha comparten la misma copia. */
export function loadTemplates(): Promise<Record<PieceName, PieceTemplate>> {
  if (templatesJob) return templatesJob;
  templatesJob = (async () => {
    const manager = new THREE.LoadingManager();
    manager.setURLModifier((url) => (url.endsWith(".png") ? `${assetRoot()}/texture.png` : url));
    const loader = new FBXLoader(manager);
    const names: PieceName[] = ["ground", "stairs", "stairs1", "pillar", "pillar2", "wall", "fence", "fence-wood", "box", "cube", "cube5", "torus", "cone1", "cone2"];
    const entries = await Promise.all(names.map(async (name) => [name, await loadPiece(loader, name)] as const));
    return Object.fromEntries(entries) as Record<PieceName, PieceTemplate>;
  })();
  return templatesJob;
}

/** Piezas de la librería externa (KayKit Dungeon) que monta la plaza, con el
 *  lado horizontal que deben medir en unidades de juego. */
export type PlazaProp =
  | "bed"
  | "chest"
  | "chair"
  | "stool"
  | "torch"
  | "logs"
  | "campfire"
  | "banner"
  | "barrel"
  | "bush";

const PLAZA_PROPS: Record<PlazaProp, { file: string; length: number }> = {
  /** La cama del pack mide 3,06 de largo. */
  bed: { file: "bed_decorated.glb", length: 2 },
  /** El cofre del pack mide 1,70. */
  chest: { file: "chest.glb", length: 0.72 },
  /** Silla: 0,75 de ancho en el pack → 0,41 finales y 0,68 de alto. */
  chair: { file: "chair.glb", length: 0.41 },
  /** Taburete: 0,75 → 0,60 finales y 0,40 de alto. */
  stool: { file: "stool.glb", length: 0.6 },
  /** Antorcha encendida: 0,55 de ancho y 1,13 de alto. */
  torch: { file: "torch_lit.glb", length: 0.55 },
  /** Pila de leña de Resource Bits: 1,68 en el pack → 0,92 de ancho. */
  logs: { file: "Wood_Log_Stack.gltf", length: 0.92 },
  /** Hogar de la plaza: anillo de rocas y troncos cruzados, 1,45 de ancho. */
  campfire: { file: "campfire.glb", length: 1.45 },
  /** Banderola de remate: 1,50 × 3,20 en el pack → 0,60 × 1,28. */
  banner: { file: "banner_brown.glb", length: 0.6 },
  /** Barril de jardinera: 1,00 → 0,55 de ancho y 0,56 de alto. */
  barrel: { file: "barrel_small.glb", length: 0.55 },
  /** Arbusto de jardinera, del Forest Nature Pack: 1,20 → 0,72 de ancho y 0,48
   *  de alto. Se sirve con su `.bin` y con `forest_texture.png`. */
  bush: { file: "Bush_1_C_Color1.gltf", length: 0.72 },
};

const glbProps = new Map<string, Promise<THREE.Object3D | null>>();

/** Piezas de la librería externa (KayKit Dungeon y Forest Nature Pack). Cada
 *  GLB o glTF se normaliza una
 *  sola vez —centrado en X/Z, base en Y = 0 y el lado horizontal mayor a
 *  `length`— y se clona en cada plaza que lo necesite. El frente del pack es
 *  +Z, el mismo que usan los constructores con `rotation.y`. */
function loadGlbProp(file: string, length: number): Promise<THREE.Object3D | null> {
  const key = `${file}:${length}`;
  const cached = glbProps.get(key);
  if (cached) return cached;
  const job = import("three/examples/jsm/loaders/GLTFLoader.js")
    .then(({ GLTFLoader }) => new GLTFLoader().loadAsync(`${assetRoot()}/${file}`))
    .then((gltf) => {
      const wrapper = new THREE.Group();
      wrapper.add(gltf.scene);
      wrapper.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(wrapper);
      const size = box.getSize(new THREE.Vector3());
      const long = Math.max(size.x, size.z);
      if (long <= 0) return null;
      wrapper.scale.setScalar(length / long);
      wrapper.updateMatrixWorld(true);
      const scaled = new THREE.Box3().setFromObject(wrapper);
      const center = scaled.getCenter(new THREE.Vector3());
      wrapper.position.set(-center.x, -scaled.min.y, -center.z);
      wrapper.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        child.castShadow = true;
        child.receiveShadow = true;
      });
      return wrapper;
    })
    .catch((error: unknown) => {
      console.warn(`No se pudo cargar ${file} de KayKit`, error);
      return null;
    });
  glbProps.set(key, job);
  return job;
}

/** Carga (y cachea) una pieza de la librería externa ya normalizada. */
export function loadPlazaProp(prop: PlazaProp): Promise<THREE.Object3D | null> {
  const { file, length } = PLAZA_PROPS[prop];
  return loadGlbProp(file, length);
}

/** Plantillas normalizadas para las miniaturas de la ficha: las mismas que
 *  monta la plaza, así que no se cargan dos veces. */
export function loadPlazaPreviewTemplates(): Promise<Record<PieceName, PieceTemplate>> {
  return loadTemplates();
}

