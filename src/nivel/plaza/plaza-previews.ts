import * as THREE from "three";
import {
  loadPlazaMaterials,
  loadPlazaProp,
  loadPlazaPreviewTemplates,
  plazaRampGeometry,
  projectPlazaUvs,
  type PieceName,
  type PlazaProp,
} from "./index";

/**
 * Miniaturas 3D de los assets de la plaza para la galería del taller.
 *
 * Se dibujan con las mismas plantillas normalizadas y los mismos materiales de
 * bloque que el montaje, en un renderer aparte de 256 × 192. Cada asset se renderiza una vez
 * por sesión y se guarda como data URL; los renders se encadenan para no
 * compartir el canvas a la vez.
 */

const WIDTH = 256;
const HEIGHT = 192;

let stageRenderer: THREE.WebGLRenderer | null = null;
let stageScene: THREE.Scene | null = null;
let stageCamera: THREE.PerspectiveCamera | null = null;
let stageRoot: THREE.Group | null = null;

/** Caja unidad compartida: las piezas procedurales se escalan por malla. */
const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);

function stage(): {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  root: THREE.Group;
} {
  if (stageRenderer && stageScene && stageCamera && stageRoot) {
    return { renderer: stageRenderer, scene: stageScene, camera: stageCamera, root: stageRoot };
  }
  const canvas = document.createElement("canvas");
  stageRenderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  stageRenderer.setPixelRatio(1);
  stageRenderer.setSize(WIDTH, HEIGHT, false);
  stageRenderer.setClearAlpha(0);

  stageScene = new THREE.Scene();
  stageScene.add(new THREE.HemisphereLight(0xfff1d6, 0x263328, 1.9));
  const key = new THREE.DirectionalLight(0xfff1d6, 2.2);
  key.position.set(3, 6, 4);
  stageScene.add(key);
  const fill = new THREE.DirectionalLight(0x8fb8a8, 0.8);
  fill.position.set(-4, 3, -3);
  stageScene.add(fill);

  stageCamera = new THREE.PerspectiveCamera(30, WIDTH / HEIGHT, 0.05, 100);
  stageRoot = new THREE.Group();
  stageScene.add(stageRoot);
  return { renderer: stageRenderer, scene: stageScene, camera: stageCamera, root: stageRoot };
}

type Builder = (group: THREE.Group) => Promise<void> | void;

async function buildPreview(id: string): Promise<THREE.Group | null> {
  const templates = await loadPlazaPreviewTemplates();
  const m = await loadPlazaMaterials();
  const group = new THREE.Group();

  const piece = (
    name: PieceName,
    material: THREE.Material,
    x = 0,
    y = 0,
    z = 0,
    rotationY = 0,
    scale: [number, number, number] = [1, 1, 1],
  ): void => {
    for (const geometry of templates[name]) {
      const mesh = new THREE.Mesh(projectPlazaUvs(geometry.clone()), material);
      mesh.position.set(x, y, z);
      mesh.rotation.y = rotationY;
      mesh.scale.set(scale[0], scale[1], scale[2]);
      group.add(mesh);
    }
  };

  const box = (
    material: THREE.Material,
    x: number,
    baseY: number,
    z: number,
    width: number,
    height: number,
    depth: number,
    rotationY = 0,
  ): void => {
    const mesh = new THREE.Mesh(UNIT_BOX, material);
    mesh.scale.set(width, height, depth);
    mesh.position.set(x, baseY + height / 2, z);
    mesh.rotation.y = rotationY;
    group.add(mesh);
  };

  /** Pieza de la librería externa ya normalizada, clonada en la miniatura. */
  const prop = async (name: PlazaProp): Promise<void> => {
    const model = await loadPlazaProp(name);
    if (model) group.add(model.clone(true));
  };

  const builders: Record<string, Builder> = {
    losas: () => piece("ground", m.deck),
    muro: () => piece("wall", m.stoneEdge, 0, 0, 0, 0, [1, 0.5, 1]),
    escaleras: () => piece("stairs", m.stoneWarm),
    rampas: () => {
      group.add(new THREE.Mesh(projectPlazaUvs(plazaRampGeometry()), m.wood));
    },
    cerca: () => {
      piece("pillar2", m.stoneEdge, -0.85, 0, 0, 0, [0.7, 0.82, 0.7]);
      piece("fence", m.wood, 0.95, 0, 0, 0, [0.5, 0.75, 1]);
    },
    accesos: () => {
      piece("fence-wood", m.woodDark, -0.9, 0, 0);
      piece("fence-wood", m.woodDark, 0.9, 0, 0);
      box(m.wood, 0, 2.3, 0, 2.2, 0.08, 0.16);
    },
    columnata: () => {
      piece("pillar2", m.stoneEdge, 0, 0, 0, 0, [0.45, 0.6, 0.45]);
      piece("cube5", m.stoneWarm, 0, 2.4, 0, 0, [0.3, 1, 0.3]);
    },
    hoguera: async () => {
      // El hogar (rocas y troncos) es el GLB externo; la llama, la del monte.
      const campfire = await loadPlazaProp("campfire");
      if (campfire) group.add(campfire.clone(true));
      else {
        for (let index = 0; index < 8; index += 1) {
          const angle = (index / 8) * Math.PI * 2;
          box(m.stoneEdge, Math.sin(angle) * 0.85, 0, Math.cos(angle) * 0.85, 0.26, 0.24, 0.26, angle);
        }
      }
      piece("cone1", m.ember, 0, 0.28, 0, 0, [0.85, 1.2, 0.85]);
    },
    estrado: () => piece("cube5", m.stoneSlabDark),
    brasas: () => piece("torus", m.char, 0, 0, 0, 0, [2.2, 1, 2.2]),
    sillas: () => prop("chair"),
    bancos: () => prop("chair"),
    cofres: () => prop("chest"),
    macetas: async () => {
      const barrel = await loadPlazaProp("barrel");
      if (!barrel) {
        box(m.stoneEdge, 0, 0, 0, 0.45, 0.5, 0.45);
        piece("cone2", m.moss, 0, 0.5, 0, 0, [0.42, 0.42, 0.42]);
        return;
      }
      const height = new THREE.Box3().setFromObject(barrel).max.y;
      group.add(barrel.clone(true));
      // Mismo arbusto que en la plaza; si no carga, el cono de musgo de antes.
      const bush = await loadPlazaProp("bush");
      if (!bush) {
        piece("cone2", m.moss, 0, height - 0.08, 0, 0.4, [0.42, 0.42, 0.42]);
        return;
      }
      const plant = bush.clone(true);
      plant.position.y += height - 0.12;
      group.add(plant);
    },
    antorchas: () => prop("torch"),
    faroles: () => prop("torch"),
    remates: () => prop("banner"),
    mesa: () => {
      // La mesa es geometría propia: tablero de 1,5 × 0,85 y cuatro patas.
      box(m.wood, 0, 0.75, 0, 1.5, 0.06, 0.85);
      for (const dx of [-0.65, 0.65]) {
        for (const dz of [-0.32, 0.32]) {
          box(m.woodDark, dx, 0, dz, 0.08, 0.78, 0.08);
        }
      }
    },
    "taburete-1": () => prop("stool"),
    "taburete-2": () => prop("stool"),
    lena: () => prop("logs"),
    camas: () => {
      // Se rellena en `draw` porque el GLB es asíncrono.
    },
  };

  // El cofre del campamento es el mismo modelo que el del ajuar.
  builders["cofre-campamento"] = builders.cofres;

  if (id === "camas") {
    await prop("bed");
    return group.children.length > 0 ? group : null;
  }
  const builder = builders[id];
  if (!builder) return null;
  await builder(group);
  // Sin geometría no hay miniatura: la ficha se queda con su nombre.
  return group.children.length > 0 ? group : null;
}

async function draw(id: string): Promise<string | null> {
  const { renderer, scene, camera, root } = stage();
  const group = await buildPreview(id);
  if (!group) return null;
  root.clear();
  root.add(group);
  group.updateMatrixWorld(true);

  const bounds = new THREE.Box3().setFromObject(group);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  group.position.x -= center.x;
  group.position.z -= center.z;
  group.position.y -= bounds.min.y;

  const span = Math.max(size.x, size.y, size.z, 0.5);
  camera.position.set(span * 1.4, span * 1.1 + size.y * 0.1, span * 1.75);
  camera.lookAt(0, size.y * 0.45, 0);
  camera.near = span * 0.02;
  camera.far = span * 30;
  camera.updateProjectionMatrix();

  renderer.render(scene, camera);
  return renderer.domElement.toDataURL("image/png");
}

const previews = new Map<string, Promise<string | null>>();
let queue: Promise<unknown> = Promise.resolve();

/** Devuelve (y cachea) la miniatura de un asset. Los renders van en serie. */
export function renderPlazaAssetPreview(id: string): Promise<string | null> {
  const cached = previews.get(id);
  if (cached) return cached;
  const job = queue.then(() => draw(id)).catch(() => null);
  queue = job;
  previews.set(id, job);
  return job;
}

/** Rellena las miniaturas de la ficha de la plaza (`data-plaza-thumb`) dentro
 *  de `root`. Si una pieza no tiene miniatura, la ficha deja su nombre. */
export function hydratePlazaPanelThumbs(root: ParentNode): void {
  root.querySelectorAll<HTMLImageElement>("img[data-plaza-thumb]").forEach((image) => {
    const id = image.dataset.plazaThumb;
    if (!id) return;
    void renderPlazaAssetPreview(id).then((url) => {
      if (url) image.src = url;
      image.closest("[data-plaza-piece]")?.classList.toggle("has-preview", Boolean(url));
    });
  });
}
