/**
 * Montaje de la plaza principal.
 *
 * Reúne las piezas de `plaza-geometry.ts` en un grupo (base Y=0, tapa Y=2) y
 * añade, para el taller, la escena de laboratorio con su cámara orbital. El
 * juego coloca el grupo sobre la meseta del pueblo; el taller monta la escena
 * completa con `createPlazaScene`.
 */

import * as THREE from "three";

import { PLAZA_LEVELS, type PlazaLevel } from "./plaza-levels";
import { loadPlazaMaterials } from "./plaza-materials";
import {
  EMPTY_PROPS,
  loadPlazaProp,
  loadTemplates,
  type PieceName,
  type PieceTemplate,
  type PlazaProps,
} from "./plaza-props";
import {
  INK,
  PLATFORM_Y,
  addBucket,
  addFire,
  buildBanners,
  buildBase,
  buildBenches,
  buildCamp,
  buildChests,
  buildColonnade,
  buildFireplace,
  buildLanterns,
  buildPlanters,
  buildRailing,
  buildStairs,
  buildTiles,
  place,
  plazaRampGeometry,
  updatePlazaFire,
  type Bucket,
  type Put,
  type PutRamp,
} from "./plaza-geometry";

export type PlazaScene = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  moduleCount: number;
  /** Nivel de plaza montado. */
  level: PlazaLevel;
  /** Mitad del lado de la plataforma de este nivel. */
  half: number;
  update: (dt: number, now: number) => void;
  orbit: (dx: number, dy: number) => void;
  zoom: (delta: number) => void;
  resize: (width: number, height: number) => void;
  resetView: () => void;
  setAutoRotate: (enabled: boolean) => void;
};

/** Monta la plaza (base Y=0, tapa Y=2) en un grupo propio, sin luces ni suelo:
 *  el taller le añade su escena de laboratorio y el juego la coloca sobre la
 *  meseta del pueblo. */
async function buildComposition(
  templates: Record<PieceName, PieceTemplate>,
  level: PlazaLevel = 1,
  props: PlazaProps = EMPTY_PROPS,
  built?: readonly string[],
): Promise<{ group: THREE.Group; moduleCount: number; fire: THREE.Group; light: THREE.PointLight }> {
  const spec = PLAZA_LEVELS[level];
  const group = new THREE.Group();
  const buckets: Bucket = new Map();
  let moduleCount = 0;
  const materials = await loadPlazaMaterials();

  /** Sin lista, la variante se monta completa. Con lista, solo las piezas
   *  construidas: es lo que permite ver la plaza desde vacía hasta acabada. */
  const builtSet = built ? new Set(built) : null;
  const isBuilt = (id: string): boolean => builtSet === null || builtSet.has(id);

  const put: Put = (
    name: PieceName,
    material: THREE.Material,
    x: number,
    y: number,
    z: number,
    rotationY = 0,
    scale: [number, number, number] = [1, 1, 1],
  ): void => {
    place(buckets, templates[name], material, x, y, z, rotationY, scale);
    moduleCount += 1;
  };

  // La rampa no viene del pack: se genera como prisma y se coloca con la misma
  // matriz que las demás piezas, para que entre en el mismo cubo de material.
  const rampTemplate = plazaRampGeometry();
  const putRamp: PutRamp = (material, x, y, z, rotationY = 0): void => {
    place(buckets, [rampTemplate], material, x, y, z, rotationY);
    moduleCount += 1;
  };

  // La plaza se compone por piezas, no de una vez: cada constructor conoce
  // las medidas de sus módulos y sus conexiones con los vecinos.
  buildTiles(put, materials, spec);
  buildBase(group, put, materials, spec);
  buildStairs(put, putRamp, materials, spec);
  buildRailing(put, materials, spec);
  buildColonnade(put, materials, spec);
  // Se llama primero y se suma después: `moduleCount += buildFireplace(...)`
  // leería el contador antes de que la hoguera coloque sus piezas.
  const fireModules = buildFireplace(group, put, materials, spec, props.campfire, {
    dais: isBuilt("estrado"),
    braziers: isBuilt("brasas"),
    fire: isBuilt("hoguera"),
  });
  moduleCount += fireModules;
  // Igual que la hoguera: se llama primero y se suma después. `moduleCount +=
  // buildPlanters(...)` leería el contador antes de que las jardineras
  // colocasen sus arbustos y se perderían esas piezas en el recuento.
  if (isBuilt("macetas")) {
    const planterModules = buildPlanters(group, props.barrel, props.bush, put, materials, spec);
    moduleCount += planterModules;
  }
  if (isBuilt("remates")) {
    const bannerModules = buildBanners(group, props.banner, templates, spec);
    moduleCount += bannerModules;
  }
  // Los constructores con GLB colocan clones y devuelven cuántos. Se suman
  // después porque `moduleCount += buildCamp(...)` leería el contador antes de
  // que el campamento colocase sus piezas.
  if (isBuilt("sillas")) moduleCount += buildBenches(group, props.chair, spec);
  if (isBuilt("cofres")) moduleCount += buildChests(group, props.chest, spec);
  if (isBuilt("antorchas")) moduleCount += buildLanterns(group, props.torch, spec);
  moduleCount += buildCamp(group, materials, props, isBuilt);

  // Un solo mesh por material: `stoneWarm` y `stoneEdge` comparten la sillería,
  // así que su geometría se vuelca una única vez.
  const ordered: THREE.Material[] = [
    materials.deck,
    materials.deckDark,
    materials.deckWarm,
    materials.stoneSlab,
    materials.stoneSlabDark,
    materials.stoneSlabWarm,
    materials.stoneEdge,
    materials.stoneDark,
    materials.wood,
    materials.woodDark,
    materials.moss,
    materials.char,
    materials.ember,
    materials.lamp,
  ];
  const flushed = new Set<THREE.Material>();
  for (const material of ordered) {
    if (flushed.has(material)) continue;
    flushed.add(material);
    addBucket(group, material, buckets.get(material) ?? []);
  }
  for (const [material, geometries] of buckets) {
    if (flushed.has(material)) continue;
    addBucket(group, material, geometries);
  }

  // La animación espera las llamas y el halo, así que la hoguera se monta
  // siempre: si no está construida se oculta, y su luz ni se añade.
  const fireLit = isBuilt("hoguera");
  const fire = addFire(templates, spec.fireScale);
  fire.visible = fireLit;
  group.add(fire);
  const light = new THREE.PointLight(0xffa23a, 16, 14, 2);
  light.position.set(0, PLATFORM_Y + 2.1, 0);
  if (fireLit) group.add(light);

  return { group, moduleCount, fire, light };
}

/** La plaza como grupo listo para montar en otra escena (base Y=0, tapa Y=2).
 *  El juego la coloca sobre la meseta del pueblo; el taller la monta en su
 *  propia escena de laboratorio con `createPlazaScene`. */
export async function createPlazaGroup(
  level: PlazaLevel = 1,
  built?: readonly string[],
): Promise<{
  group: THREE.Group;
  moduleCount: number;
  half: number;
  update: (dt: number, now: number) => void;
}> {
  const [templates, bed, chest, chair, stool, torch, logs, campfire, banner, barrel, bush] =
    await Promise.all([
      loadTemplates(),
      loadPlazaProp("bed"),
      loadPlazaProp("chest"),
      loadPlazaProp("chair"),
      loadPlazaProp("stool"),
      loadPlazaProp("torch"),
      loadPlazaProp("logs"),
      loadPlazaProp("campfire"),
      loadPlazaProp("banner"),
      loadPlazaProp("barrel"),
      loadPlazaProp("bush"),
    ]);
  const props: PlazaProps = { bed, chest, chair, stool, torch, logs, campfire, banner, barrel, bush };
  const { group, moduleCount, fire, light } = await buildComposition(templates, level, props, built);
  return {
    group,
    moduleCount,
    half: PLAZA_LEVELS[level].half,
    update: (dt, now) => updatePlazaFire(fire, light, dt, now),
  };
}

export async function createPlazaScene(
  level: PlazaLevel = 1,
  built?: readonly string[],
): Promise<PlazaScene> {
  const [templates, bed, chest, chair, stool, torch, logs, campfire, banner, barrel, bush] =
    await Promise.all([
      loadTemplates(),
      loadPlazaProp("bed"),
      loadPlazaProp("chest"),
      loadPlazaProp("chair"),
      loadPlazaProp("stool"),
      loadPlazaProp("torch"),
      loadPlazaProp("logs"),
      loadPlazaProp("campfire"),
      loadPlazaProp("banner"),
      loadPlazaProp("barrel"),
      loadPlazaProp("bush"),
    ]);
  const props: PlazaProps = { bed, chest, chair, stool, torch, logs, campfire, banner, barrel, bush };

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(INK);
  scene.fog = new THREE.Fog(INK, 24, 48);

  scene.add(new THREE.HemisphereLight(0xfff1d6, 0x263328, 1.65));
  const key = new THREE.DirectionalLight(0xfff1d6, 2.1);
  key.position.set(8, 14, 9);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -16;
  key.shadow.camera.right = 16;
  key.shadow.camera.top = 16;
  key.shadow.camera.bottom = -16;
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 60;
  key.shadow.bias = -0.00008;
  key.shadow.normalBias = 0.08;
  key.shadow.camera.updateProjectionMatrix();
  key.target.position.set(0, PLATFORM_Y, 0);
  scene.add(key.target);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x8fb8a8, 0.75);
  fill.position.set(-9, 6, -7);
  scene.add(fill);

  const spec = PLAZA_LEVELS[level];
  // Solo el edificio: sin suelo de laboratorio. La plaza del juego apoya en el
  // terreno del pueblo; aquí se lee recortada sobre el fondo de tinta.
  const { group, moduleCount, fire, light } = await buildComposition(templates, level, props, built);
  scene.add(group);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.5, 90);
  const target = new THREE.Vector3(0, 2.25, 0);
  const view = { radius: 24, azimuth: 0.7, elevation: 0.6 };
  const defaultView = { ...view };
  let autoRotate = false;
  let frameScale = 1;

  const updateCamera = (): void => {
    const radius = view.radius * frameScale;
    const horizontal = Math.cos(view.elevation) * radius;
    camera.position.set(
      Math.sin(view.azimuth) * horizontal,
      target.y + Math.sin(view.elevation) * radius,
      Math.cos(view.azimuth) * horizontal,
    );
    camera.lookAt(target);
  };
  updateCamera();

  return {
    scene,
    camera,
    moduleCount,
    level,
    half: spec.half,
    update: (dt, now) => {
      if (autoRotate) {
        view.azimuth += dt * 0.11;
        updateCamera();
      }
      updatePlazaFire(fire, light, dt, now);
    },
    orbit: (dx, dy) => {
      view.azimuth -= dx * 0.006;
      view.elevation = THREE.MathUtils.clamp(view.elevation + dy * 0.0045, 0.28, 1.3);
      updateCamera();
    },
    zoom: (delta) => {
      view.radius = THREE.MathUtils.clamp(view.radius + delta * 5, 13, 32);
      updateCamera();
    },
    resize: (width, height) => {
      camera.aspect = width / height;
      frameScale = THREE.MathUtils.clamp(1.25 / camera.aspect, 1, 1.55);
      camera.updateProjectionMatrix();
      updateCamera();
    },
    resetView: () => {
      Object.assign(view, defaultView);
      updateCamera();
    },
    setAutoRotate: (enabled) => {
      autoRotate = enabled;
    },
  };
}
