/**
 * Visor de un bloque de la biblioteca: el cubo de 1 × 1 × 1 con su tapa y sus
 * paredes, en un estudio de papel. También sirve para generar el PNG de la ficha.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { assetUrl } from "@freemings/engine";
import { BLOCKS } from "../datos/bloques.js";
import {
  INK,
  PAPER,
  capture,
  createRenderer,
  placeCamera,
  readCamera,
  softShadow,
  wireOrbit,
} from "./lab-comun.js";

const VIEWS = {
  perspectiva: { yaw: 0.82, pitch: 0.42, distance: 3.4 },
  tapa: { yaw: 0, pitch: 1.5, distance: 2.7 },
  paredes: { yaw: 0.05, pitch: 0.12, distance: 3.4 },
};

const loadTexture = async (url, colorSpace) => {
  if (!url) return null;
  try {
    const texture = await new THREE.TextureLoader().loadAsync(assetUrl(url));
    texture.colorSpace = colorSpace;
    texture.anisotropy = 4;
    return texture;
  } catch (error) {
    console.warn(`Sin textura ${url}`, error);
    return null;
  }
};

async function faceMaterial(block, face) {
  const top = face === "top";
  const material = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: block.roughness,
    metalness: block.metalness,
    normalScale: new THREE.Vector2(block.normalScale, block.normalScale),
    emissive: block.emissive || 0x000000,
    emissiveIntensity: block.emissiveIntensity ?? 1,
    anisotropy: block.anisotropy ?? 0,
    anisotropyRotation: block.anisotropyRotation ?? 0,
    clearcoat: block.clearcoat ?? 0,
    clearcoatRoughness: block.clearcoatRoughness ?? 0,
    sheen: block.sheen ?? 0,
    sheenColor: block.sheenColor ?? 0xffffff,
    sheenRoughness: block.sheenRoughness ?? 1,
    ior: block.ior ?? 1.5,
  });

  const albedo = top ? block.topTexture : block.wallTexture;
  if (albedo) {
    const texture = await loadTexture(albedo, THREE.SRGBColorSpace);
    if (texture) material.map = texture;
  } else {
    material.color.set(top ? block.top : block.wall);
  }

  const normal = top ? block.topNormal : block.wallNormal;
  const rough = top ? block.topRoughnessMap : block.wallRoughnessMap;
  const [normalMap, roughnessMap] = await Promise.all([
    loadTexture(normal, THREE.NoColorSpace),
    loadTexture(rough, THREE.NoColorSpace),
  ]);
  if (normalMap) material.normalMap = normalMap;
  if (roughnessMap) material.roughnessMap = roughnessMap;
  if (block.emissive) {
    const emissiveMap = await loadTexture(block.emissiveMap, THREE.SRGBColorSpace);
    if (emissiveMap) material.emissiveMap = emissiveMap;
  }
  material.needsUpdate = true;
  return material;
}

export async function createScene({ canvas, api, block: requested = "grass", view: initialView = "perspectiva" }) {
  const block = BLOCKS.find((entry) => entry.key === requested) ?? BLOCKS[0];
  const renderer = createRenderer(canvas);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.45;
  pmrem.dispose();

  scene.add(new THREE.HemisphereLight(0xffffff, 0x3a4448, 1.1));
  const key = new THREE.DirectionalLight(0xfff3df, 1.9);
  key.position.set(3, 5, 4);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xc9d8dd, 0.55);
  fill.position.set(-4, 2, -3);
  scene.add(fill);

  const [top, wall] = await Promise.all([
    faceMaterial(block, "top"),
    faceMaterial(block, "wall"),
  ]);
  const cube = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    [wall, wall, top, wall, wall, wall],
  );
  scene.add(cube);

  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), softShadow(0.26));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.502;
  scene.add(shadow);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 30);
  const target = new THREE.Vector3(0, 0, 0);
  const view = { yaw: 0.82, pitch: 0.42, distance: 3.4, min: 1.6, max: 8 };

  function applyView(name) {
    const preset = VIEWS[name] ?? VIEWS.perspectiva;
    view.yaw = preset.yaw;
    view.pitch = preset.pitch;
    view.distance = preset.distance;
    placeCamera(camera, view, target);
  }

  function applyBackground(mode) {
    const transparent = mode === "transparent";
    renderer.setClearColor(mode === "ink" ? INK : transparent ? 0x000000 : PAPER, transparent ? 0 : 1);
    scene.background = null;
    api?.setBackgroundLabel(mode === "ink" ? "Fondo tinta" : transparent ? "Transparente" : "Fondo papel");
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

  wireOrbit({ canvas, camera, view, target, render, api });

  resize(canvas.clientWidth, canvas.clientHeight);
  applyBackground("paper");
  applyView(initialView);
  api?.setCameraInfo(readCamera(view));

  return {
    animated: false,
    block,
    setBackground: applyBackground,
    setLight() {},
    setView: applyView,
    resetView() {
      applyView(initialView);
      api?.setCameraInfo(readCamera(view));
    },
    resize,
    render,
    readCamera: () => readCamera(view),
    capture: (width, height) => capture(renderer, scene, camera, canvas, width, height),
    setBlock() {
      // La página recarga con ?bloque=<key>; el montaje ya trae el bloque elegido.
    },
  };
}
