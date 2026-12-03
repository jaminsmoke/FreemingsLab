/**
 * Geometría de la plaza principal.
 *
 * Cada constructor conoce las medidas de sus módulos y sus conexiones con los
 * vecinos: losas, base, accesos, barandilla, columnata, hoguera, estrado,
 * campamento y ajuar. Todos escriben en el mismo cubo de materiales, que luego
 * se vuelca en un mesh por material.
 *
 * La rampa no viene del pack FBX: se genera como prisma y se coloca con la
 * misma matriz que las demás piezas.
 */

import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

import {
  CORNER_SIGNS,
  PAIR_SIGNS,
  STUB_SIDES,
  plazaDaisSpots,
  plazaWallSegments,
  type PlazaLevel,
  type PlazaLevelSpec,
} from "./plaza-levels";
import { projectPlazaUvs, type PlazaMaterials } from "./plaza-materials";
import type { PieceName, PieceTemplate, PlazaProps } from "./plaza-props";

export const INK = 0x10181c;
const MODULE = 2;
export const PLATFORM_Y = 2;
/** Las losas quedan 0,02 por encima del resto de piezas para que ninguna cara
 *  horizontal sea coplanar con ellas (evita el parpadeo entre materiales). */
const GROUND_Y = PLATFORM_Y + 0.02;
/** Los muros, esquinas y accesos quedan 0,02 por debajo: su tapa nunca
 *  coincide con el plano de las losas. */
const BASE_Y = -0.02;

export type Bucket = Map<THREE.Material, THREE.BufferGeometry[]>;



export function place(
  buckets: Bucket,
  template: PieceTemplate,
  material: THREE.Material,
  x: number,
  y: number,
  z: number,
  rotationY = 0,
  scale: [number, number, number] = [1, 1, 1],
): void {
  const bucket = buckets.get(material) ?? [];
  const matrix = new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rotationY),
    new THREE.Vector3(scale[0], scale[1], scale[2]),
  );
  for (const geometry of template) {
    const placed = geometry.clone();
    placed.applyMatrix4(matrix);
    projectUvs(placed);
    bucket.push(placed);
  }
  buckets.set(material, bucket);
}

const projectUvs = projectPlazaUvs;

export function addBucket(parent: THREE.Object3D, material: THREE.Material, geometries: THREE.BufferGeometry[]): void {
  if (geometries.length === 0) return;
  const merged = mergeGeometries(geometries, false);
  if (!merged) return;
  merged.computeBoundingSphere();
  const mesh = new THREE.Mesh(merged, material);
  // Las losas no se proyectan sobre sí mismas: evita el moteado de sombra.
  mesh.castShadow = material.userData.castShadow !== false;
  mesh.receiveShadow = true;
  parent.add(mesh);
}

function makeGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  if (context) {
    const gradient = context.createRadialGradient(64, 64, 4, 64, 64, 64);
    gradient.addColorStop(0, "rgba(255, 214, 128, 0.9)");
    gradient.addColorStop(0.28, "rgba(255, 150, 42, 0.48)");
    gradient.addColorStop(1, "rgba(255, 100, 20, 0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function addFire(templates: Record<PieceName, PieceTemplate>, fireScale = 1): THREE.Group {
  const fire = new THREE.Group();
  fire.position.set(0, PLATFORM_Y, 0);

  const outer = new THREE.MeshBasicMaterial({
    color: 0xf06b1f,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
    fog: false,
  });
  const middle = new THREE.MeshBasicMaterial({
    color: 0xffa62b,
    transparent: true,
    opacity: 0.86,
    side: THREE.DoubleSide,
    depthWrite: false,
    fog: false,
  });
  const core = new THREE.MeshBasicMaterial({
    color: 0xffe6a0,
    transparent: true,
    opacity: 0.94,
    side: THREE.DoubleSide,
    depthWrite: false,
    fog: false,
  });

  const flames: THREE.Mesh[] = [];
  const flameData = [
    { piece: "cone1" as PieceName, material: outer, scale: [0.34, 0.92, 0.34] as [number, number, number], y: 0.24, phase: 0, offset: 0.1 },
    { piece: "cone2" as PieceName, material: middle, scale: [0.24, 0.7, 0.24] as [number, number, number], y: 0.2, phase: 1.8, offset: 0.16 },
    { piece: "cone2" as PieceName, material: core, scale: [0.13, 0.48, 0.13] as [number, number, number], y: 0.18, phase: 3.4, offset: 0 },
    { piece: "cone2" as PieceName, material: middle, scale: [0.1, 0.3, 0.1] as [number, number, number], y: 0.2, phase: 2.4, offset: 0.22 },
    { piece: "cone2" as PieceName, material: middle, scale: [0.09, 0.26, 0.09] as [number, number, number], y: 0.2, phase: 5.1, offset: 0.18 },
  ];

  for (const data of flameData) {
    for (const geometry of templates[data.piece]) {
      const mesh = new THREE.Mesh(geometry.clone(), data.material);
      mesh.position.set(Math.sin(data.phase) * data.offset, data.y, Math.cos(data.phase) * data.offset);
      mesh.scale.set(data.scale[0] * fireScale, data.scale[1] * fireScale, data.scale[2] * fireScale);
      mesh.rotation.y = data.phase;
      mesh.userData.baseY = data.y;
      mesh.userData.phase = data.phase;
      mesh.userData.baseScaleY = data.scale[1] * fireScale;
      fire.add(mesh);
      flames.push(mesh);
    }
  }

  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: makeGlowTexture(),
      color: 0xffa23a,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    }),
  );
  glow.position.y = 0.95;
  glow.scale.set(3.8, 3.8, 1);
  fire.add(glow);

  const pool = new THREE.Mesh(
    new THREE.CircleGeometry(1.05, 32),
    new THREE.MeshBasicMaterial({
      color: 0xff8a25,
      transparent: true,
      opacity: 0.09,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    }),
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = 0.06;
  fire.add(pool);

  fire.userData.flames = flames;
  fire.userData.glow = glow;
  fire.userData.pool = pool;
  return fire;
}

/** Animación de la hoguera: llamas, brillo del halo y luz. La comparten el
 *  taller (createPlazaScene) y el juego (createPlazaGroup). */
export function updatePlazaFire(fire: THREE.Group, light: THREE.PointLight, dt: number, now: number): void {
  const seconds = now / 1000;
  for (const flame of fire.userData.flames as THREE.Mesh[]) {
    const phase = flame.userData.phase as number;
    const baseY = flame.userData.baseY as number;
    const baseScaleY = flame.userData.baseScaleY as number;
    const flicker = 0.9 + Math.sin(seconds * 8.4 + phase) * 0.08 + Math.sin(seconds * 15.7 + phase * 1.7) * 0.035;
    flame.scale.y = baseScaleY * flicker;
    flame.position.y = baseY + Math.sin(seconds * 5.2 + phase) * 0.025;
    flame.rotation.y += dt * (0.6 + phase * 0.08);
  }
  light.intensity = 19 + Math.sin(seconds * 8.1) * 2.2 + Math.sin(seconds * 17.3) * 0.8;
  const glow = fire.userData.glow as THREE.Sprite;
  const glowScale = 3.7 + Math.sin(seconds * 7.3) * 0.14 + Math.sin(seconds * 12.1) * 0.06;
  glow.scale.set(glowScale, glowScale, 1);
  const pool = fire.userData.pool as THREE.Mesh;
  (pool.material as THREE.MeshBasicMaterial).opacity = 0.08 + Math.sin(seconds * 6.4) * 0.018;
}

export type Put = (
  name: PieceName,
  material: THREE.Material,
  x: number,
  y: number,
  z: number,
  rotationY?: number,
  scale?: [number, number, number],
) => void;

/** Losas de la plataforma: `tiles` de 2 × 2 por lado, encogidas un 0,5 %
 *  para dejar junta visible y que los bordes no sean coplanares. */
export function buildTiles(put: Put, m: PlazaMaterials, spec: PlazaLevelSpec): void {
  // Una losa de 2 por cada 2 unidades de lado: `half` losas por lado.
  const tiles = spec.half;
  for (let row = 0; row < tiles; row += 1) {
    for (let column = 0; column < tiles; column += 1) {
      const x = -spec.half + MODULE / 2 + column * MODULE;
      const z = -spec.half + MODULE / 2 + row * MODULE;
      const tone = (row * 7 + column * 3 + row * column) % 17;
      const material = tone === 0 ? m.deckDark : tone === 9 ? m.deckWarm : m.deck;
      put("ground", material, x, GROUND_Y, z, 0, [0.995, 1, 0.995]);
    }
  }
}

/** Base: núcleo oculto, muros de contención y bloques de esquina. Los tramos
 *  terminan en la cara interior de la esquina para no compartir volumen con
 *  el perpendicular. */
export function buildBase(parent: THREE.Object3D, put: Put, m: PlazaMaterials, spec: PlazaLevelSpec): void {
  const half = spec.half;
  const coreHeight = PLATFORM_Y - 0.07;
  const core = new THREE.Mesh(
    new THREE.BoxGeometry(half * 2 - 2.1, coreHeight, half * 2 - 2.1),
    m.stoneDark,
  );
  core.position.y = coreHeight / 2;
  // Está justo bajo las losas: no debe proyectar sombra sobre ellas.
  core.castShadow = false;
  core.receiveShadow = false;
  parent.add(core);

  // El muro se reparte en tramos iguales de la esquina a la esquina, así que
  // cualquier huella queda cerrada sin huecos ni solapes.
  const span = half * 2 - 1;
  const segments = plazaWallSegments(half);
  const width = span / segments;
  const wallScale = width / 4;
  for (let index = 0; index < segments; index += 1) {
    const offset = -half + 0.5 + width * (index + 0.5);
    put("wall", m.stoneEdge, offset, BASE_Y, -half + 0.5, 0, [wallScale, 0.5, 1]);
    put("wall", m.stoneEdge, offset, BASE_Y, half - 0.5, 0, [wallScale, 0.5, 1]);
    put("wall", m.stoneEdge, -half + 0.5, BASE_Y, offset, Math.PI / 2, [wallScale, 0.5, 1]);
    put("wall", m.stoneEdge, half - 0.5, BASE_Y, offset, Math.PI / 2, [wallScale, 0.5, 1]);
  }

  // Bloque de esquina de 1 × 2 × 1: cierra el encuentro sin solapar los muros.
  for (const x of [-half + 0.5, half - 0.5]) {
    for (const z of [-half + 0.5, half - 0.5]) {
      put("cube", m.stoneEdge, x, BASE_Y, z, 0, [0.5, 1, 0.5]);
    }
  }
}

/** Rampa de acceso: prisma recto de madera que sube del suelo a la
 *  plataforma. En el Nv. 1 la plaza todavía es un campamento y se entra
 *  andando; las escaleras empiezan en el Nv. 2. */
const RAMP_WIDTH = 2.4;
const RAMP_RUN = 3;

/** Rampa en coordenadas locales: pie en Z = 0 e Y = 0, cabeza en Z = -`run`
 *  e Y = `rise`. La usan el montaje y la miniatura del taller. */
export function plazaRampGeometry(
  width = RAMP_WIDTH,
  run = RAMP_RUN,
  rise = PLATFORM_Y,
): THREE.BufferGeometry {
  const w = width / 2;
  // Pie (A, B), cabeza (C, D) y las dos esquinas bajas de la cabeza (E, F).
  const a = [-w, 0, 0];
  const b = [w, 0, 0];
  const c = [w, rise, -run];
  const d = [-w, rise, -run];
  const e = [w, 0, -run];
  const f = [-w, 0, -run];
  const faces: ReadonlyArray<ReadonlyArray<ReadonlyArray<number>>> = [
    [a, b, c], [a, c, d], // pendiente
    [d, c, e], [d, e, f], // frente vertical
    [a, f, e], [a, e, b], // base
    [a, d, f], // lado izquierdo
    [b, e, c], // lado derecho
  ];
  const positions = new Float32Array(faces.length * 9);
  // UV planas: sin ellas la rampa no se puede fusionar con las piezas FBX del
  // mismo material, porque `mergeGeometries` exige los mismos atributos.
  const uvs = new Float32Array(faces.length * 6);
  faces.forEach((face, index) => {
    face.forEach((vertex, corner) => {
      positions.set(vertex, index * 9 + corner * 3);
      uvs[index * 6 + corner * 2] = (vertex[0] + w) / width;
      uvs[index * 6 + corner * 2 + 1] = -vertex[2] / run;
    });
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geometry.computeVertexNormals();
  return geometry;
}

export type PutRamp = (material: THREE.Material, x: number, y: number, z: number, rotationY?: number) => void;

/** Accesos, uno por lado. Su borde superior queda 0,02 bajo el borde de la
 *  plataforma para no ser coplanar con las losas.
 *
 *  · `ramp`    — 2,4 de ancho y 3 de fondo, de madera (Nv. 1).
 *  · `single`  — 2 unidades de ancho.
 *  · `wide`    — 3,6 de ancho, ocupa el hueco entre postes.
 *  · `landing` — 3,6 de ancho más un peldaño de llegada exterior. */
export function buildStairs(put: Put, putRamp: PutRamp, m: PlazaMaterials, spec: PlazaLevelSpec): void {
  const half = spec.half;
  const width = spec.stairs === "single" ? 1 : 1.8;
  const outer = half + 1;
  const sides: ReadonlyArray<readonly [number, number, number]> = [
    [0, outer, 0],
    [0, -outer, Math.PI],
    [outer, 0, Math.PI / 2],
    [-outer, 0, -Math.PI / 2],
  ];
  if (spec.stairs === "ramp") {
    // La rampa se apoya en el borde: su cabeza cae justo en el lado de la
    // plataforma y el pie, `run` más afuera.
    const reach = half + RAMP_RUN;
    for (const [x, z, rotation] of sides) {
      const rampX = Math.abs(x) > 0 ? Math.sign(x) * reach : 0;
      const rampZ = Math.abs(z) > 0 ? Math.sign(z) * reach : 0;
      putRamp(m.wood, rampX, BASE_Y, rampZ, rotation);
    }
    return;
  }
  for (const [x, z, rotation] of sides) {
    put("stairs", m.stoneWarm, x, BASE_Y, z, rotation, [width, 1, 1]);
    if (spec.stairs === "landing") {
      const stepOut = outer + 1;
      const stepX = Math.abs(x) > 0 ? Math.sign(x) * stepOut : 0;
      const stepZ = Math.abs(z) > 0 ? Math.sign(z) * stepOut : 0;
      put("stairs1", m.stoneWarm, stepX, BASE_Y, stepZ, rotation, [width, 1, 1.4]);
    }
  }
}

/**
 * Barandilla, separada de la base: pilares de piedra en las esquinas, postes
 * `fence-wood` enmarcando cada acceso y tramos `fence` medidos de poste a
 * pilar, con un solape de 0,02 en cada extremo para que nunca quede hueco.
 *
 * Medidas normalizadas (FBX × 0,01): poste 0,41 × 2 × 0,5 · pilar 1 × 2 × 1
 * · valla 4,003 × 2 × 0,5. Con escala Y 0,75, poste y valla miden 1,5 de alto.
 */
export function buildRailing(put: Put, m: PlazaMaterials, spec: PlazaLevelSpec): void {
  // El Nv. 1 no lleva barandilla: es la hoguera sobre la plataforma, sin cerca.
  if (spec.rail === "none") return;
  const half = spec.half;
  const RAIL_EDGE = half - 0.24; // eje de la barandilla
  const POST_CENTER = 1.8;
  const POST_HALF = 0.205; // mitad del ancho del poste (0,41)
  const POST_SCALE_Y = spec.gate ? Math.max(spec.railScale, 1.15) : spec.railScale;
  const PILLAR_CENTER = half - 0.5;
  const PILLAR_HALF = spec.cornerScale / 2;
  const OVERLAP = 0.02;
  const fenceInner = POST_CENTER + POST_HALF; // cara exterior del poste
  const fenceOuter = PILLAR_CENTER - PILLAR_HALF; // cara interior del pilar
  const fenceLength = fenceOuter - fenceInner + OVERLAP * 2;
  const fenceCenter = (fenceInner + fenceOuter) / 2;
  const fenceScaleX = fenceLength / 4.003;
  const railTop = PLATFORM_Y + spec.railScale * 2;

  // Pilares de piedra en las cuatro esquinas, con capitel de losa desde el Nv. 9.
  const pillarScale: [number, number, number] = [
    spec.cornerScale,
    spec.cornerHeight,
    spec.cornerScale,
  ];
  for (const [sx, sz] of CORNER_SIGNS) {
    const x = sx * (half - 0.5);
    const z = sz * (half - 0.5);
    put(spec.cornerPillar, m.stoneEdge, x, PLATFORM_Y, z, 0, pillarScale);
    if (spec.cornerCapital) {
      const capY = PLATFORM_Y + spec.cornerHeight * 4;
      put("cube5", m.stoneSlabWarm, x, capY, z, 0, [0.34, 1, 0.34]);
    }
  }

  // Postes y arco de cada acceso: solo cuando el nivel cierra los accesos.
  if (spec.gate) {
    // Postes de madera que enmarcan cada acceso (hueco central de ~3,6).
    for (const sign of PAIR_SIGNS) {
      const offset = sign * POST_CENTER;
      put("fence-wood", m.woodDark, offset, PLATFORM_Y, -RAIL_EDGE, 0, [1, POST_SCALE_Y, 1]);
      put("fence-wood", m.woodDark, offset, PLATFORM_Y, RAIL_EDGE, 0, [1, POST_SCALE_Y, 1]);
      put("fence-wood", m.woodDark, -RAIL_EDGE, PLATFORM_Y, offset, Math.PI / 2, [1, POST_SCALE_Y, 1]);
      put("fence-wood", m.woodDark, RAIL_EDGE, PLATFORM_Y, offset, Math.PI / 2, [1, POST_SCALE_Y, 1]);
    }

    // Arco de madera sobre cada acceso: dintel apoyado en los dos postes.
    const gateTop = PLATFORM_Y + POST_SCALE_Y * 2 + 0.06;
    for (const [x, z, rotation] of [
      [0, RAIL_EDGE, 0],
      [0, -RAIL_EDGE, 0],
      [RAIL_EDGE, 0, Math.PI / 2],
      [-RAIL_EDGE, 0, Math.PI / 2],
    ] as const) {
      put("box", m.wood, x, gateTop, z, rotation, [1.85, 0.07, 0.16]);
    }
  }

  if (spec.rail === "corners") {
    // Arranque de cerca: un tramo corto desde cada pilar hacia el centro del
    // lado. Los accesos y el resto del perímetro siguen abiertos.
    const STUB = 1.6;
    const stubScaleX = STUB / 4.003;
    const stubCenter = PILLAR_CENTER - PILLAR_HALF - STUB / 2 + OVERLAP;
    // El eje transversal de la cerca cae en el **centro del pilar**, no en el
    // borde exterior: así el tramo apoya centrado y no sobresale de la plaza.
    // La tabla de apoyo de la valla está en su extremo local −X: el giro se
    // elige para que ese extremo quede siempre del lado del pilar.
    const stubEdge = PILLAR_CENTER;
    for (const [sx, sz] of CORNER_SIGNS) {
      for (const axis of STUB_SIDES) {
        const alongX = axis === 0;
        const x = alongX ? sx * stubCenter : sx * stubEdge;
        const z = alongX ? sz * stubEdge : sz * stubCenter;
        const rotation = alongX
          ? sx > 0
            ? Math.PI
            : 0
          : sz < 0
            ? -Math.PI / 2
            : Math.PI / 2;
        put("fence", m.wood, x, PLATFORM_Y, z, rotation, [stubScaleX, spec.railScale, 1]);
        if (spec.topRail) {
          put("box", m.wood, x, railTop + 0.04, z, rotation, [STUB / 2, 0.04, 0.11]);
        }
      }
    }
    return;
  }

  // Cerca completa: tramos de valla de poste a pilar, sin extremos sueltos.
  for (const sign of PAIR_SIGNS) {
    const offset = sign * fenceCenter;
    put("fence", m.wood, offset, PLATFORM_Y, -RAIL_EDGE, 0, [fenceScaleX, spec.railScale, 1]);
    put("fence", m.wood, offset, PLATFORM_Y, RAIL_EDGE, 0, [fenceScaleX, spec.railScale, 1]);
    put("fence", m.wood, -RAIL_EDGE, PLATFORM_Y, offset, Math.PI / 2, [fenceScaleX, spec.railScale, 1]);
    put("fence", m.wood, RAIL_EDGE, PLATFORM_Y, offset, Math.PI / 2, [fenceScaleX, spec.railScale, 1]);
    // Remate superior: remata la barandilla como una balaustrada acabada.
    if (spec.topRail) {
      put("box", m.wood, offset, railTop + 0.04, -RAIL_EDGE, 0, [fenceLength / 2, 0.04, 0.11]);
      put("box", m.wood, offset, railTop + 0.04, RAIL_EDGE, 0, [fenceLength / 2, 0.04, 0.11]);
      put("box", m.wood, -RAIL_EDGE, railTop + 0.04, offset, Math.PI / 2, [fenceLength / 2, 0.04, 0.11]);
      put("box", m.wood, RAIL_EDGE, railTop + 0.04, offset, Math.PI / 2, [fenceLength / 2, 0.04, 0.11]);
    }
  }
}

/** Asiento: posición y hacia dónde mira quien se sienta. */
export interface PlazaSeat {
  readonly x: number;
  readonly z: number;
  readonly heading: number;
}

/** Las dos sillas del Nv. 2, en los lados libres de la mesa de campaña. El
 *  frente del modelo es −X; `rotation` las gira hacia la mesa y `heading` deja
 *  al Freeming mirando en la misma dirección. */
interface TableChairSeat extends PlazaSeat {
  readonly rotation: number;
}

const TABLE_CHAIR_SEATS: readonly TableChairSeat[] = [
  { x: 0, z: 1.55, heading: 0, rotation: Math.PI / 2 },
  { x: 0, z: 3.35, heading: Math.PI, rotation: -Math.PI / 2 },
];

/** Asientos alrededor del fuego: sillas `chair` de KayKit Dungeon, con el
 *  respaldo hacia fuera y el asiento mirando a la hoguera. */
export function buildBenches(
  parent: THREE.Object3D,
  chair: THREE.Object3D | null,
  spec: PlazaLevelSpec,
): number {
  if (spec.benches <= 0 || !chair) return 0;
  // El Nv. 2 no rodea la hoguera: la mesa y el campamento ya ocupan el centro y
  // el este. Las dos sillas van en los lados libres de la mesa de campaña, que
  // ya tiene dos taburetes en los extremos. Del Nv. 3 en adelante se reparten
  // alrededor de la hoguera.
  if (spec.benchLayout === "table") {
    // La mesa está en (0, 2.45) y mide 1,5 × 0,85: sus lados norte y sur quedan
    // libres. La tabla de asientos es la misma que usa el idle, así que el
    // Freeming se sienta donde está la silla y no en una coordenada paralela.
    let placed = 0;
    for (const spot of TABLE_CHAIR_SEATS.slice(0, spec.benches)) {
      const instance = chair.clone(true);
      instance.position.set(spot.x, PLATFORM_Y, spot.z);
      instance.rotation.y = spot.rotation;
      parent.add(instance);
      placed += 1;
    }
    return placed;
  }
  const angles =
    spec.benches === 6
      ? [0, Math.PI / 4, Math.PI / 2, Math.PI, -Math.PI / 2, -Math.PI / 4]
      : Array.from({ length: spec.benches }, (_, i) => (i / spec.benches) * Math.PI * 2);
  // Nunca dentro del estrado: la hoguera ocupa el centro y el aro de brasas
  // queda por fuera de las sillas.
  const radius = spec.half - 2.8;
  let placed = 0;
  for (const angle of angles) {
    const instance = chair.clone(true);
    instance.position.set(Math.sin(angle) * radius, PLATFORM_Y, Math.cos(angle) * radius);
    // El frente de la silla es −X: un cuarto de vuelta menos la deja mirando al
    // centro de la hoguera.
    instance.rotation.y = angle - Math.PI / 2;
    parent.add(instance);
    placed += 1;
  }
  return placed;
}

/** Cofre de KayKit Dungeon (`chest.glb`), la misma librería externa que la
 *  cama. Se clona por instancia; el frente del pack es +Z, el mismo que usan
 *  los constructores con `rotation.y`. */
function addChest(
  parent: THREE.Object3D,
  chest: THREE.Object3D | null,
  x: number,
  z: number,
  facing: number,
): number {
  if (!chest) return 0;
  const instance = chest.clone(true);
  instance.position.set(x, PLATFORM_Y, z);
  instance.rotation.y = facing;
  parent.add(instance);
  return 1;
}

/** Cofres del ajuar: cuentan como un módulo cada uno. La cerradura mira al
 *  fuego y quedan fuera de los ejes de los accesos. */
export function buildChests(
  parent: THREE.Object3D,
  chest: THREE.Object3D | null,
  spec: PlazaLevelSpec,
): number {
  if (spec.chests <= 0 || !chest) return 0;
  const radius = spec.half - 1.2;
  const angles = [10, 190, 100, 280];
  let placed = 0;
  for (let index = 0; index < Math.min(spec.chests, angles.length); index += 1) {
    const angle = (angles[index] * Math.PI) / 180;
    placed += addChest(
      parent,
      chest,
      Math.sin(angle) * radius,
      Math.cos(angle) * radius,
      angle + Math.PI,
    );
  }
  return placed;
}

/** Las dos camas forman un bloque en el lado este, donde ya estaba una de
 *  ellas. Se separan 1,75 para que no se solapen (cada cama mide 1,71 × 2). */
const BED_X = 2.7;
const BED_Z = -4.1;
const BED_STEP = 1.75;

/** Tres esquinas para la leña del Nv. 1; la noreste la ocupa el bloque de
 *  camas. En el Nv. 2 la leña se retira y su sitio lo ocupan las vallas y los
 *  pilares, así que estas tres pilas anuncian ese cambio. */
const LOG_SPOTS = [
  [-4.7, -4.7],
  [-4.7, 4.7],
  [4.7, 4.7],
] as const;

/** Los dos taburetes se construyen uno a uno; cada id ocupa un asiento. */
export const STOOL_BUILD_IDS = ["taburete-1", "taburete-2"] as const;

/** Los dos taburetes, uno a cada lado de la mesa de campaña. */
export const STOOL_SEATS: readonly PlazaSeat[] = [
  { x: -1.75, z: 2.45, heading: Math.PI / 2 },
  { x: 1.75, z: 2.45, heading: -Math.PI / 2 },
];

/** Asientos disponibles para el idle del pueblo. En el Nv. 2 mandan las dos
 *  sillas de la mesa; si no están construidas, quedan los taburetes heredados.
 *  Sin ninguno de los dos, los Freemings pasean. `built` sin definir es la
 *  variante completa de las fichas y del taller. */
export function plazaSeats(
  level: PlazaLevel,
  built?: readonly string[],
): PlazaSeat[] {
  const has = (id: string): boolean => !built || built.includes(id);
  if (level === 2 && has("sillas")) {
    return TABLE_CHAIR_SEATS.map(({ x, z, heading }) => ({ x, z, heading }));
  }
  return STOOL_SEATS.filter((_, index) => {
    const id = STOOL_BUILD_IDS[index];
    return id ? has(id) : false;
  }).map((seat) => ({ ...seat }));
}

/** Campamento del Nv. 1: lo justo para los dos Freemings con los que empieza
 *  la partida. Sus props se **conservan** en los niveles siguientes si están
 *  construidos: la estructura cambia con el nivel, el ajuar no se resetea.
 *  La cama, el cofre y la leña todavía no son mecánica; los taburetes ya son
 *  asiento del idle. */
export function buildCamp(
  parent: THREE.Object3D,
  m: PlazaMaterials,
  props: PlazaProps,
  isBuilt: (id: string) => boolean,
): number {
  let modules = 0;
  const { bed, chest, stool, logs } = props;
  // Dos camas juntas en el bloque este, formando un cuadro de descanso.
  if (isBuilt("camas") && bed) {
    for (let index = 0; index < 2; index += 1) {
      const instance = bed.clone(true);
      instance.position.set(BED_X + index * BED_STEP, PLATFORM_Y, BED_Z);
      parent.add(instance);
      modules += 1;
    }
  }
  // Cofre al sureste, lejos de las camas y fuera del paso de la rampa este.
  if (isBuilt("cofre-campamento")) {
    modules += addChest(parent, chest, 4.6, 2.6, -Math.PI / 2);
  }
  // Dos taburetes junto a la hoguera, cada uno con su propio paso de obra.
  if (stool) {
    for (const [index, seat] of STOOL_SEATS.entries()) {
      const id = STOOL_BUILD_IDS[index];
      if (!id || !isBuilt(id)) continue;
      const instance = stool.clone(true);
      instance.position.set(seat.x, PLATFORM_Y, seat.z);
      instance.rotation.y = index === 0 ? 0.4 : -0.4;
      parent.add(instance);
      modules += 1;
    }
  }
  // Leña: tres pilas en las esquinas, en diagonal, como anticipo de las vallas
  // y pilares que ocuparán esos mismos rincones en el Nv. 2.
  if (isBuilt("lena") && logs) {
    for (const [x, z] of LOG_SPOTS) {
      const instance = logs.clone(true);
      instance.position.set(x, PLATFORM_Y, z);
      instance.rotation.y = Math.PI / 4;
      parent.add(instance);
      modules += 1;
    }
  }
  // Mesa de campaña entre los dos taburetes: tablero y cuatro patas. Se monta
  // como una pieza propia (un módulo), no con `put`, para no contarla cinco
  // veces en el recuento de módulos.
  if (isBuilt("mesa")) {
    const table = new THREE.Group();
    table.position.set(0, PLATFORM_Y, 2.45);
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 0.85), m.wood);
    top.position.y = 0.78;
    top.castShadow = true;
    top.receiveShadow = true;
    table.add(top);
    for (const dx of [-0.65, 0.65]) {
      for (const dz of [-0.32, 0.32]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.78, 0.08), m.woodDark);
        leg.position.set(dx, 0.39, dz);
        leg.castShadow = true;
        leg.receiveShadow = true;
        table.add(leg);
      }
    }
    parent.add(table);
    modules += 1;
  }
  return modules;
}

/** Estrado, aros de brasas y hoguera. El fuego se eleva con el estrado, así
 *  que el hogar, el brasero y el anillo lo siguen.
 *
 *  La pila de rocas y troncos es un GLB externo: `campfire.glb`, el *Bonfire*
 *  de Quaternius (CC0), que ya viene montado con las rocas pegadas a los
 *  troncos. Antes se componía aquí: ocho rocas de Resource Bits a 1,45–1,9 de
 *  radio, demasiado lejos del fuego, y tres troncos de `box`. Las llamas, el
 *  halo y la luz siguen siendo del proyecto porque son la única animación de
 *  la plaza. Sin el GLB se cae al anillo de ocho cubos de piedra de antes. */
export function buildFireplace(
  parent: THREE.Object3D,
  put: Put,
  m: PlazaMaterials,
  spec: PlazaLevelSpec,
  campfire: THREE.Object3D | null,
  parts: { dais: boolean; braziers: boolean; fire: boolean },
): number {
  // El fuego sube con el estrado, pero solo si el estrado está construido.
  const baseY = PLATFORM_Y + (parts.dais ? spec.dais : 0);

  // Estrado: losa inferior de 6 × 6 y, desde el Nv. 8, una segunda de 4 × 4.
  if (parts.dais) {
    for (const [x, y, z] of plazaDaisSpots(spec.dais)) {
      put("cube5", y > 0 ? m.stoneSlabWarm : m.stoneSlabDark, x, PLATFORM_Y + y, z, 0, [1, 1, 1]);
    }
  }

  // Aros de brasas: siempre sobre el suelo, por fuera del estrado (3), para
  // que no queden hundidos dentro de las losas del centro.
  if (parts.braziers) {
    for (let index = 0; index < spec.fireBraziers; index += 1) {
      const radius = 3.6 + index * 0.75;
      put("torus", index % 2 === 0 ? m.char : m.stoneWarm, 0, PLATFORM_Y + 0.04, 0, 0, [radius / 1.25, 1, radius / 1.25]);
    }
  }

  // Sin hoguera no hay hogar ni llama; el nivel puede estar a medias.
  if (!parts.fire) return 0;

  let hearths = 0;
  if (campfire) {
    const instance = campfire.clone(true);
    // El prop llega centrado y con la base en Y = 0, pero ese ajuste vive en la
    // posición del envoltorio (aquí, +0,119): se suma, no se sobrescribe.
    instance.position.y += baseY;
    parent.add(instance);
    hearths += 1;
  } else {
    // Reserva sin GLB: ocho cubos de piedra pegados al fuego.
    for (let index = 0; index < 8; index += 1) {
      const angle = (index / 8) * Math.PI * 2;
      const radius = 0.85;
      put(
        "cube",
        index % 3 === 0 ? m.stoneDark : m.stoneWarm,
        Math.sin(angle) * radius,
        baseY + 0.13,
        Math.cos(angle) * radius,
        angle,
        [0.26, 0.24, 0.26],
      );
    }
  }
  put("cube", m.ember, 0, baseY + 0.17, 0, 0, [0.28, 0.05, 0.28]);
  return hearths;
}

/** Jardineras: barril pequeño de KayKit Dungeon con un arbusto del pack de
 *  bosque de KayKit encima, los dos CC0. El arbusto es `Bush_1_C` —1,20 de
 *  ancho en el pack— normalizado a **0,72** para que desborde la boca del barril
 *  (0,55) como una planta que ya no cabe; el cono de musgo del pack modular se
 *  retira. Las cuatro primeras van a las esquinas interiores; el resto, a los
 *  lados de los accesos.
 *
 *  Ninguno de los packs descargados trae maceta: el barril sigue siendo la
 *  jardinera. Cada una lleva un giro y un tamaño algo distintos para que las
 *  ocho no parezcan copias. Sin el barril cae al pedestal de piedra de antes y
 *  sin el arbusto, al cono de musgo. */
export function buildPlanters(
  parent: THREE.Object3D,
  barrel: THREE.Object3D | null,
  bush: THREE.Object3D | null,
  put: Put,
  m: PlazaMaterials,
  spec: PlazaLevelSpec,
): number {
  if (spec.planters <= 0) return 0;
  const at = spec.half - 1.6;
  // La esquina noreste queda al final: es la que ocupa el bloque de camas, así
  // que con tres macetas se salta y el resto de esquinas sigue ocupado.
  const spots: Array<readonly [number, number]> = [
    [-at, -at],
    [at, at],
    [-at, at],
    [at, -at],
    [-at, 0.9],
    [at, -0.9],
    [0.9, at],
    [-0.9, -at],
  ];
  const barrelTop = barrel ? new THREE.Box3().setFromObject(barrel).max.y : 0;
  // El arbusto se hunde en la boca 0,12: tapa la base del follaje y lo asienta
  // en el barril en vez de dejarlo flotando sobre el borde.
  const BUSH_SINK = 0.12;
  // Pedestal de reserva: `cube` de 1 de alto escalado a 0,5.
  const PEDESTAL_TOP = 0.5;
  let modules = 0;
  for (let index = 0; index < Math.min(spec.planters, spots.length); index += 1) {
    const [x, z] = spots[index];
    let potTop = PEDESTAL_TOP;
    if (barrel) {
      const instance = barrel.clone(true);
      instance.position.set(x, PLATFORM_Y, z);
      instance.rotation.y = 0.4 + index * 0.7;
      parent.add(instance);
      potTop = barrelTop;
      modules += 1;
    } else {
      put("cube", m.stoneEdge, x, PLATFORM_Y, z, 0, [0.45, 0.5, 0.45]);
    }
    if (bush) {
      const plant = bush.clone(true);
      // El envoltorio del prop lleva el centrado y la base en su posición: se
      // suma la del montaje, no se sobrescribe.
      plant.position.x += x;
      plant.position.y += PLATFORM_Y + potTop - BUSH_SINK;
      plant.position.z += z;
      plant.scale.multiplyScalar(0.94 + (index % 3) * 0.06);
      plant.rotation.y = 0.4 + index * 1.1;
      parent.add(plant);
      modules += 1;
    } else {
      put("cone2", m.moss, x, PLATFORM_Y + potTop - 0.08, z, 0.4, [0.42, 0.42, 0.42]);
    }
  }
  return modules;
}

/** Antorchas alrededor de la plaza: `torch_lit` de KayKit Dungeon. La llama es
 *  geometría del pack, así que no suma luces dinámicas a la escena. */
export function buildLanterns(
  parent: THREE.Object3D,
  torch: THREE.Object3D | null,
  spec: PlazaLevelSpec,
): number {
  if (spec.lanterns <= 0 || !torch) return 0;
  const radius = spec.half - 1.3;
  let placed = 0;
  for (let index = 0; index < spec.lanterns; index += 1) {
    const angle = ((index + 0.5) / spec.lanterns) * Math.PI * 2;
    const instance = torch.clone(true);
    instance.position.set(Math.sin(angle) * radius, PLATFORM_Y, Math.cos(angle) * radius);
    instance.rotation.y = angle;
    parent.add(instance);
    placed += 1;
  }
  return placed;
}

/** Media huella horizontal de una pieza del pack modular: sirve para separar
 *  una pieza externa de la cara del módulo al que se cuelga. */
function templateReach(geometries: PieceTemplate): number {
  const box = new THREE.Box3();
  for (const geometry of geometries) {
    geometry.computeBoundingBox();
    if (geometry.boundingBox) box.union(geometry.boundingBox);
  }
  if (box.isEmpty()) return 0;
  return Math.max(-box.min.x, box.max.x, -box.min.z, box.max.z);
}

/** Remates: banderolas de KayKit Dungeon colgadas de los cuatro remates de
 *  esquina (Nv. 7+) y, desde el Nv. 9, también bajo los arcos de los accesos.
 *  El pack modela la banderola con la barra arriba y la tela colgando, así que
 *  se cuelga con la barra a la altura del montaje y la tela por debajo.
 *
 *  Cada banderola sustituye al mástil y la esfera de antes: dos piezas
 *  compuestas pasan a ser una sola del pack, que cuenta como un módulo. */
export function buildBanners(
  parent: THREE.Object3D,
  banner: THREE.Object3D | null,
  templates: Record<PieceName, PieceTemplate>,
  spec: PlazaLevelSpec,
): number {
  if (spec.banners <= 0 || !banner) return 0;
  const cornerTop = PLATFORM_Y + spec.cornerHeight * 4 + (spec.cornerCapital ? 0.5 : 0);
  const railEdge = spec.half - 0.24;
  const postScaleY = spec.gate ? Math.max(spec.railScale, 1.15) : spec.railScale;
  const gateTop = PLATFORM_Y + postScaleY * 2 + 0.1;
  // La tela cuelga pegada a la cara interior del pilar de esquina: se separa de
  // su centro media anchura, media tela y un dedo, así no lo atraviesa ni
  // parpadea contra la piedra.
  const gap = templateReach(templates[spec.cornerPillar]) * spec.cornerScale + 0.13;
  const spots: Array<{ x: number; y: number; z: number; facing: number }> = [];
  for (const [x, z] of [
    [-spec.half + 0.5, -spec.half + 0.5],
    [spec.half - 0.5, -spec.half + 0.5],
    [spec.half - 0.5, spec.half - 0.5],
    [-spec.half + 0.5, spec.half - 0.5],
  ] as const) {
    // Cara hacia dentro: se lee desde la hoguera y no roza la cerca.
    const inward = Math.atan2(-x, -z);
    spots.push({
      x: x + Math.sin(inward) * gap,
      y: cornerTop,
      z: z + Math.cos(inward) * gap,
      facing: inward,
    });
  }
  if (spec.banners >= 8) {
    // Bajo la viga de cada arco, en el centro del hueco de acceso.
    for (const [x, z] of [
      [0, railEdge],
      [0, -railEdge],
      [railEdge, 0],
      [-railEdge, 0],
    ] as const) {
      spots.push({ x, y: gateTop - 0.08, z, facing: Math.atan2(x, z) });
    }
  }
  let placed = 0;
  for (let index = 0; index < Math.min(spec.banners, spots.length); index += 1) {
    const spot = spots[index];
    const instance = banner.clone(true);
    // El pivote del pack queda 0,531 por debajo de la tela, así que la copia se
    // coloca por su caja medida y no por el pivote: la barra queda justo en el
    // punto de montaje.
    instance.position.set(0, 0, 0);
    instance.rotation.y = spot.facing;
    const box = new THREE.Box3().setFromObject(instance);
    instance.position.set(
      spot.x - (box.min.x + box.max.x) / 2,
      spot.y - box.max.y,
      spot.z - (box.min.z + box.max.z) / 2,
    );
    parent.add(instance);
    placed += 1;
  }
  return placed;
}

/** Columnata interior: anillo de columnas altas con vigas entre ellas. */
export function buildColonnade(put: Put, m: PlazaMaterials, spec: PlazaLevelSpec): void {
  if (spec.colonnade < 4) return;
  const radius = spec.half - 1.35;
  const height = 2.4;
  const chord = 2 * radius * Math.sin(Math.PI / spec.colonnade);
  for (let index = 0; index < spec.colonnade; index += 1) {
    const angle = (index / spec.colonnade) * Math.PI * 2;
    const x = Math.sin(angle) * radius;
    const z = Math.cos(angle) * radius;
    put("pillar2", m.stoneEdge, x, PLATFORM_Y, z, angle, [0.45, height / 4, 0.45]);
    put("cube5", m.stoneSlabWarm, x, PLATFORM_Y + height, z, angle, [0.3, 1, 0.3]);
    // Viga hacia la columna siguiente: cubre el vano y cierra el anillo.
    const midAngle = angle + Math.PI / spec.colonnade;
    put(
      "box",
      m.woodDark,
      Math.sin(midAngle) * radius,
      PLATFORM_Y + height + 0.3,
      Math.cos(midAngle) * radius,
      midAngle,
      [chord / 2, 0.07, 0.09],
    );
  }
}

/* — Materiales de superficie ————————————————————————————————————————————
 * Las partes estructurales no se pintan con la paleta plana: llevan las mismas
 * texturas que los bloques de «Características estructurales»
 * (`packages/engine/src/blocks.ts`). Los suelos y el estrado usan la **tapa** del bloque
 * de piedra (losa irregular) y muros, esquinas, pilares y escaleras, su
 * **pared** (sillería). La madera de la barandilla, las vigas y las rampas del
 * Nv. 1 usa el tablón. Así una losa de la plaza y una losa de
 * piedra del terreno se leen como el mismo material.
 */


