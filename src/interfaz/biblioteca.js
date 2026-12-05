/**
 * Biblioteca de bloques de la sección 01: lista de materiales, ficha del bloque
 * elegido y visor PBR de 160 px con un solo contexto WebGL.
 */
import "../arranque-assets.js";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { fmt, reduceMotion } from "../estado.js";
import { MATERIALS } from "../datos/bloques.js";
import { assetUrl } from "@freemings/engine";
import { BLOCK_MATERIALS } from "@freemings/data";

let matRenderer = null;
let matScene = null;
let matCamera = null;
let matCube = null;
let matCanvas = null;
let matFrame = 0;
const matBlockCubes = new Map();
const matBlockFaceMaterials = new Map();

/** Un solo contexto WebGL para toda la tabla, creado al desplegar la primera fila. */
function ensureMaterialStage() {
  if (matRenderer) return;
  matRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  matRenderer.setPixelRatio(1);
  matRenderer.setSize(160, 160, false);
  matRenderer.setClearColor(0x000000, 0);
  matRenderer.toneMapping = THREE.ACESFilmicToneMapping;
  matRenderer.toneMappingExposure = 0.6;

  matCanvas = matRenderer.domElement;
  matCanvas.className = "mat-canvas";
  matCanvas.setAttribute("role", "img");

  matScene = new THREE.Scene();
  matScene.add(new THREE.HemisphereLight(0xffffff, 0x3a4448, 0.5));
  const key = new THREE.DirectionalLight(0xffffff, 0.8);
  key.position.set(3, 5, 4);
  matScene.add(key);

  matCamera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
  matCamera.position.set(2.1, 1.8, 2.3);
  matCamera.lookAt(0, 0, 0);

  // Entorno neutro de estudio: sin él, el metal y las capas físicas no tienen
  // nada que reflejar y el PBR se lee plano.
  const pmrem = new THREE.PMREMGenerator(matRenderer);
  matScene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  matScene.environmentIntensity = 0.35;
  pmrem.dispose();

  matCube = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshPhysicalMaterial({ color: 0x4c5d6a, roughness: 1, metalness: 0 }),
  );
  matScene.add(matCube);
}

export function stopMaterialLoop() {
  if (matFrame) cancelAnimationFrame(matFrame);
  matFrame = 0;
}

function startMaterialLoop(paint) {
  stopMaterialLoop();
  if (reduceMotion) {
    paint(0.4);
    return;
  }
  const started = performance.now();
  const tick = (now) => {
    paint((now - started) / 2600);
    matFrame = requestAnimationFrame(tick);
  };
  matFrame = requestAnimationFrame(tick);
}

/** Una cara del bloque, con su albedo y sus mapas PBR; se pide una vez por bloque y cara. */
function blockFaceMaterial(entry, block, face) {
  const key = `${block.id}:${entry?.slug ?? "color"}:${face}`;
  const cached = matBlockFaceMaterials.get(key);
  if (cached) return cached;
  const normalUrl = face === "top" ? block.topNormal : block.wallNormal;
  const roughnessUrl = face === "top" ? block.topRoughnessMap : block.wallRoughnessMap;
  const normalScale = block.normalScale ?? 1;
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x4c5d6a,
    roughness: block.roughness,
    metalness: block.metalness,
    normalScale: new THREE.Vector2(normalScale, normalScale),
    emissive: block.emissive ?? 0x000000,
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
  const loadMap = (url, colorSpace, apply, label) => {
    if (!url) return;
    new THREE.TextureLoader().load(
      assetUrl(url),
      (texture) => {
        texture.colorSpace = colorSpace;
        texture.anisotropy = 4;
        apply(texture);
        material.needsUpdate = true;
      },
      undefined,
      () => console.warn(`Sin ${label} para el bloque ${block.id}: ${url}`),
    );
  };
  if (!entry) {
    material.color.set(face === "top" ? block.top : block.wall);
  } else {
    loadMap(entry.texture, THREE.SRGBColorSpace, (texture) => {
      material.color.setHex(0xffffff);
      material.map = texture;
    }, "albedo");
    loadMap(normalUrl, THREE.NoColorSpace, (texture) => { material.normalMap = texture; }, "normal");
    loadMap(roughnessUrl, THREE.NoColorSpace, (texture) => { material.roughnessMap = texture; }, "rugosidad");
  }
  loadMap(block.emissiveMap, THREE.SRGBColorSpace, (texture) => { material.emissiveMap = texture; }, "emisión");

  matBlockFaceMaterials.set(key, material);
  return material;
}

/** Las seis caras del cubo: tapa arriba, paredes en el resto. */
function blockCubeMaterials(block) {
  const cached = matBlockCubes.get(block.id);
  if (cached) return cached;
  const topEntry = block.topTexture ? materialByTexture(block.topTexture) : null;
  const wallEntry = block.wallTexture ? materialByTexture(block.wallTexture) : null;
  const top = blockFaceMaterial(topEntry, block, "top");
  const wall = blockFaceMaterial(wallEntry, block, "wall");
  const materials = [wall, wall, top, wall, wall, wall];
  matBlockCubes.set(block.id, materials);
  return materials;
}

function paintBlock(block, time) {
  matCube.material = blockCubeMaterials(block);
  matCube.rotation.set(0.44, 0.8 + time, 0.05);
  matRenderer.render(matScene, matCamera);
}

const toHex = (value) => `#${value.toString(16).padStart(6, "0")}`;

/**
 * Cada bloque usa sus dos texturas como caras, no como alternativas: una para
 * la tapa y otra para las paredes. La piedra usa losas y sillería de Poly Haven;
 * las caras de 1024 llevan normal y rugosidad y las de 64 no los tienen.
 * Color, acabado, texturas, id y dureza salen de BLOCK_MATERIALS, la misma
 * ficha que pinta el juego; aquí solo se le pone nombre de uso.
 */
const blockFaces = (block) => ({
  id: block.id,
  name: block.name,
  top: toHex(block.top),
  wall: toHex(block.side),
  roughness: block.roughness,
  metalness: block.metalness,
  dureza: block.dureza,
  topTexture: block.topTexture,
  wallTexture: block.sideTexture,
  topNormal: block.topNormal ?? null,
  wallNormal: block.sideNormal ?? null,
  topRoughnessMap: block.topRoughnessMap ?? null,
  wallRoughnessMap: block.sideRoughnessMap ?? null,
  emissive: block.emissive ?? 0,
  emissiveIntensity: block.emissiveIntensity ?? 1,
  emissiveMap: block.emissiveMap ?? null,
  anisotropy: block.anisotropy ?? 0,
  anisotropyRotation: block.anisotropyRotation ?? 0,
  clearcoat: block.clearcoat ?? 0,
  clearcoatRoughness: block.clearcoatRoughness ?? 0,
  sheen: block.sheen ?? 0,
  sheenColor: block.sheenColor ?? 0xffffff,
  sheenRoughness: block.sheenRoughness ?? 1,
  ior: block.ior ?? 1.5,
  normalScale: block.normalScale ?? 1,
});

const materialByTexture = (texture) => MATERIALS.find((entry) => entry.texture === texture);

/** Una ficha por bloque: todos los materiales de BLOCK_MATERIALS son bloques. */
const BLOCKS = Object.values(BLOCK_MATERIALS).map(blockFaces);

let selected = { key: BLOCKS[0].id };

/** Selector + ficha: se ve un bloque cada vez. */
function currentBlock() {
  return BLOCKS.find((block) => block.id === selected.key);
}

function renderBlockList() {
  const list = document.getElementById("block-list");
  if (!list) return;
  const parts = [`<p class="block-group">Bloques · ${BLOCKS.length}</p>`];
  BLOCKS.forEach((block) => {
    const active = selected.key === block.id;
    const top = block.topTexture ? materialByTexture(block.topTexture) : null;
    const swatch = top
      ? `<img class="block-dot" src="${assetUrl(top.texture)}" alt="" width="18" height="18" loading="lazy" decoding="async" />`
      : `<i class="mat-face is-color" style="--face: ${block.top}"></i>`;
    parts.push(`
      <button class="block-item${active ? " is-active" : ""}" type="button" data-key="${block.id}" aria-current="${active ? "true" : "false"}">
        ${swatch}
        <span>${block.name}</span>
        <small class="mono">${block.id}</small>
      </button>`);
  });
  list.innerHTML = parts.join("");
}

function blockSheet(block) {
  const top = block.topTexture ? materialByTexture(block.topTexture) : null;
  const wall = block.wallTexture ? materialByTexture(block.wallTexture) : null;
  const mappedFaces = [];
  if (block.topNormal || block.topRoughnessMap) mappedFaces.push("tapa");
  if (block.wallNormal || block.wallRoughnessMap) mappedFaces.push("paredes");
  const mapLabel = mappedFaces.length
    ? `normal + rugosidad · ${mappedFaces.join(" y ")}`
    : "albedo";
  const caps = [];
  if (block.emissive) caps.push(`emisión ${fmt(block.emissiveIntensity)}`);
  if (block.anisotropy) caps.push(`anisotropía ${fmt(block.anisotropy)}`);
  if (block.clearcoat) caps.push(`barniz ${fmt(block.clearcoat)}`);
  if (block.sheen) caps.push(`sheen ${fmt(block.sheen)}`);
  const face = (entry, color) =>
    entry
      ? `<span class="sheet-face"><img class="face-thumb" src="${assetUrl(entry.texture)}" alt="" width="28" height="28" loading="lazy" decoding="async" /><span>${entry.name}<small>${entry.origin} · ${entry.slug}</small></span></span>`
      : `<span class="sheet-face"><i class="mat-face is-color" style="--face: ${color}"></i><span class="mono">${color}</span></span>`;
  return `
    <div class="sheet-head">
      <div>
        <p class="eyebrow">Bloque · catálogo</p>
        <h4>${block.name}</h4>
        <p class="sheet-id">${block.id}</p>
      </div>
      <span class="tag">Definido</span>
    </div>
    <div class="sheet-main">
      <div class="sheet-stage"></div>
      <dl class="mat-facts">
        <div><dt>Tapa</dt><dd>${face(top, block.top)}</dd></div>
        <div><dt>Paredes</dt><dd>${face(wall, block.wall)}</dd></div>
        <div><dt>Dureza</dt><dd>${block.dureza}</dd></div>
        <div><dt>PBR</dt><dd>rugosidad ${fmt(block.roughness)} · metal ${block.metalness === 0 ? "0" : fmt(block.metalness, 2)}</dd></div>
        <div><dt>Mapas</dt><dd>${mapLabel}</dd></div>
        ${caps.length ? `<div><dt>Capas</dt><dd>${caps.join(" · ")}</dd></div>` : ""}
      </dl>
    </div>
  `;
}

export function renderBlockSheet() {
  const sheet = document.getElementById("block-sheet");
  if (!sheet) return;
  const block = currentBlock();
  if (!block) return;
  sheet.innerHTML = blockSheet(block);
  ensureMaterialStage();
  const stage = sheet.querySelector(".sheet-stage");
  if (!stage) return;
  stage.append(matCanvas);
  matCanvas.setAttribute("aria-label", `Bloque ${block.name} en 3D`);
  startMaterialLoop((time) => paintBlock(block, time));
}

function selectLibraryItem(key) {
  selected = { key };
  document.querySelectorAll(".block-item").forEach((button) => {
    const active = button.dataset.key === key;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-current", active ? "true" : "false");
  });
  renderBlockSheet();
}

function initLibrary() {
  if (!document.getElementById("block-list")) return;
  renderBlockList();
  renderBlockSheet();
  document.getElementById("block-list").addEventListener("click", (event) => {
    const button = event.target.closest(".block-item");
    if (button) selectLibraryItem(button.dataset.key);
  });
}

initLibrary();
