/**
 * Rejilla y bloques: una porción del plano con su celda, un apoyo y un hueco.
 * Sirve para leer la unidad de 1 × 1 × 1 y las caras que se dibujan.
 */
import * as THREE from "three";
import {
  applyBackground,
  capture,
  createLights,
  createRenderer,
  placeCamera,
  readCamera,
  wireOrbit,
} from "./lab-comun.js";

const VIEWS = {
  perspectiva: { yaw: -0.78, pitch: 0.55, distance: 23, target: [0, 1.4, 0] },
  mapa: { yaw: 0, pitch: 1.5, distance: 26, target: [0, 1, 0] },
  detalle: { yaw: -0.55, pitch: 0.38, distance: 8, target: [2.8, 2.1, 2.4] },
};

const GRASS_TOP = 0x7c9a5e;
const GRASS_SIDE = 0x5f7f4d;
const STONE_TOP = 0xa39d8e;
const STONE_SIDE = 0x7d7a72;
const WOOD = 0x8a6a45;

export async function createScene({ canvas, api, view: initialView = "perspectiva" }) {
  const renderer = createRenderer(canvas);
  const scene = new THREE.Scene();
  const lights = createLights(scene);

  const group = new THREE.Group();
  scene.add(group);

  const grass = [
    new THREE.MeshLambertMaterial({ color: GRASS_SIDE }),
    new THREE.MeshLambertMaterial({ color: GRASS_SIDE }),
    new THREE.MeshLambertMaterial({ color: GRASS_TOP }),
    new THREE.MeshLambertMaterial({ color: GRASS_SIDE }),
    new THREE.MeshLambertMaterial({ color: GRASS_SIDE }),
    new THREE.MeshLambertMaterial({ color: GRASS_SIDE }),
  ];
  const stone = [
    new THREE.MeshLambertMaterial({ color: STONE_SIDE }),
    new THREE.MeshLambertMaterial({ color: STONE_SIDE }),
    new THREE.MeshLambertMaterial({ color: STONE_TOP }),
    new THREE.MeshLambertMaterial({ color: STONE_SIDE }),
    new THREE.MeshLambertMaterial({ color: STONE_SIDE }),
    new THREE.MeshLambertMaterial({ color: STONE_SIDE }),
  ];
  const wood = new THREE.MeshLambertMaterial({ color: WOOD });
  const geometry = new THREE.BoxGeometry(1, 1, 1);

  const addBlock = (x, y, z, materials) => {
    const mesh = new THREE.Mesh(geometry, materials);
    mesh.position.set(x + 0.5, y + 0.5, z + 0.5);
    group.add(mesh);
  };

  // Base de 12 × 12 con un hueco de 2 × 2.
  for (let x = -6; x < 6; x += 1) {
    for (let z = -6; z < 6; z += 1) {
      if (x >= 2 && x < 4 && z >= 2 && z < 4) continue;
      addBlock(x, 0, z, grass);
    }
  }

  // Terraza de 4 × 4 a dos bloques y un pilar de tres.
  for (let x = -5; x < -1; x += 1) {
    for (let z = -5; z < -1; z += 1) {
      addBlock(x, 1, z, stone);
    }
  }
  for (let x = -5; x < -3; x += 1) {
    for (let z = -5; z < -3; z += 1) {
      addBlock(x, 2, z, stone);
    }
  }
  addBlock(3, 1, -4, stone);
  addBlock(3, 2, -4, stone);
  addBlock(3, 3, -4, stone);

  // Puente de madera sobre el hueco: dos piezas que se sostienen por los lados.
  addBlock(2, 1, 2, wood);
  addBlock(2, 1, 3, wood);

  // Fondo del hueco: se lee como pozo, no como un hueco blanco en el papel.
  const pit = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.MeshBasicMaterial({ color: 0x10181c }),
  );
  pit.rotation.x = -Math.PI / 2;
  pit.position.set(3, 0.012, 3);
  group.add(pit);

  // Una celda marcada: la unidad 1 × 1 × 1.
  const cell = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)),
    new THREE.LineBasicMaterial({ color: 0x2fd3b6, depthTest: false, transparent: true, opacity: 0.95 }),
  );
  cell.position.set(0.5, 0.5, 0.5);
  cell.renderOrder = 2;
  group.add(cell);

  const cellTop = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ color: 0x2fd3b6, transparent: true, opacity: 0.28, depthWrite: false }),
  );
  cellTop.rotation.x = -Math.PI / 2;
  cellTop.position.set(0.5, 1.004, 0.5);
  group.add(cellTop);

  const grid = new THREE.GridHelper(12, 12, 0x8fb37a, 0x4f6a41);
  grid.position.y = 1.001;
  group.add(grid);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 120);
  const target = new THREE.Vector3(0, 1.4, 0);
  const view = { yaw: -0.78, pitch: 0.55, distance: 23, min: 4, max: 60 };
  let preset = VIEWS[initialView] ?? VIEWS.perspectiva;

  function applyView(name) {
    preset = VIEWS[name] ?? VIEWS.perspectiva;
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
    const half = 7.5;
    const aspect = width / height;
    const halfW = half * Math.max(1, aspect);
    const halfH = half * Math.max(1, 1 / aspect);
    const mapCamera = new THREE.OrthographicCamera(-halfW, halfW, halfH, -halfH, 0.1, 200);
    mapCamera.position.set(0, 30, 0);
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

  lights.setLight("tarde");
  applyBackground(scene, renderer, "ink", api, { fog: false });
  resize(canvas.clientWidth, canvas.clientHeight);
  applyView(initialView);
  api?.setCameraInfo(readCamera(view));

  return {
    animated: false,
    setBackground: (mode) => applyBackground(scene, renderer, mode, api, { fog: false }),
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
