/**
 * Piezas compartidas por las escenas del taller: colores base, el renderer del
 * escenario y los ayudantes de escena, luces, suelo y agentes.
 */
import * as THREE from "three";

export const INK = 0x10181c;
export const BONE = 0xf0e4cc;

/** Renderer del escenario; se crea al abrir la primera vista con 3D. */
export const escenario = { renderer: null };

export function ensureMainRenderer() {
  if (escenario.renderer) return escenario.renderer;
  try {
    escenario.renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("stage-canvas"), antialias: true });
    escenario.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    escenario.renderer.setClearColor(INK, 1);
    escenario.renderer.setSize(1, 1, false);
  } catch (error) {
    console.error("No se pudo crear el contexto 3D del taller", error);
  }
  return escenario.renderer;
}

export function makeAgent(id, x, z, overrides = {}) {
  return {
    id,
    x,
    y: 0,
    z,
    prevX: x,
    prevY: 0,
    prevZ: z,
    heading: 0,
    prevHeading: 0,
    active: true,
    saved: false,
    mode: "walk",
    state: "walk",
    ...overrides,
  };
}

export function makeScene(fogNear, fogFar) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(INK);
  scene.fog = new THREE.Fog(INK, fogNear, fogFar);
  return scene;
}

export function addLights(scene, withRim = false) {
  scene.add(new THREE.HemisphereLight(0xf0e4cc, 0x4c5d6a, 2.1));
  const key = new THREE.DirectionalLight(0xfff1d6, 2.35);
  key.position.set(3, 6, 5);
  scene.add(key);
  if (withRim) {
    const rim = new THREE.DirectionalLight(0x2fd3b6, 0.7);
    rim.position.set(-5, 2, -4);
    scene.add(rim);
  }
}

export function addGround(scene, width, depth, grid = true) {
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    new THREE.MeshLambertMaterial({ color: 0x5f7f4d }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.01;
  scene.add(ground);
  if (grid) {
    const helper = new THREE.GridHelper(width, width, 0x7c9a5e, 0x4f6a41);
    helper.position.y = 0;
    scene.add(helper);
  }
}
