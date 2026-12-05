/**
 * Materiales y UV de la plaza principal.
 *
 * Las superficies salen del catálogo de bloques (`packages/engine/src/blocks.ts`): las
 * losas y el estrado usan la tapa del bloque de piedra, y muros, esquinas,
 * pilares y escaleras su pared. La madera usa el tablón. Las texturas se
 * cargan una sola vez por sesión y se comparten entre el juego, el taller y
 * las miniaturas.
 *
 * Las UV se proyectan en caja sobre las coordenadas de mundo para que la
 * textura mantenga la misma escala en cualquier pieza y con cualquier escala,
 * en lugar del atlas de un color por cara del pack.
 */

import * as THREE from "three";
import { assetUrl } from '@freemings/engine';
import { BLOCK_MATERIALS, type BlockMaterial } from '@freemings/data';

/** Media vuelta de textura por unidad de juego: la piedra y el tablón se leen
 *  a escala de plaza. A una vuelta por unidad, la sillería del muro queda en
 *  grano fino y no se distingue la hilada. */
const TEXTURE_TILE = 0.5;

/** Paleta plana de la plaza: musgo, brasas y fuego. */
const PLAZA_COLORS = {
  stone: 0x76807a,
  stoneDark: 0x4d5a59,
  stoneWarm: 0x8a7b65,
  stoneEdge: 0x5c6661,
  wood: 0x7c583d,
  woodDark: 0x4f3627,
  moss: 0x637d4a,
  char: 0x2a241f,
  ember: 0xff6b1a,
  lamp: 0xffc46a,
} as const;

/**
 * Proyección de caja en coordenadas de mundo: cada cara toma el plano que
 * mira (arriba → XZ, lateral → el que corresponda), así la textura mantiene la
 * misma escala en cualquier pieza y con cualquier escala. Sustituye las UV del
 * atlas de paleta del pack, que solo servían para pintar un color por cara.
 */
export function projectPlazaUvs(geometry: THREE.BufferGeometry): THREE.BufferGeometry {
  const position = geometry.getAttribute("position");
  const normal = geometry.getAttribute("normal");
  const uv = new Float32Array(position.count * 2);
  for (let index = 0; index < position.count; index += 1) {
    const x = position.getX(index);
    const y = position.getY(index);
    const z = position.getZ(index);
    const nx = Math.abs(normal ? normal.getX(index) : 0);
    const ny = Math.abs(normal ? normal.getY(index) : 0);
    const nz = Math.abs(normal ? normal.getZ(index) : 1);
    let u = x;
    let v = y;
    if (ny >= nx && ny >= nz) {
      u = x;
      v = z;
    } else if (nx >= nz) {
      u = z;
      v = y;
    }
    uv[index * 2] = u * TEXTURE_TILE;
    uv[index * 2 + 1] = v * TEXTURE_TILE;
  }
  geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return geometry;
}


export interface PlazaMaterials {
  /** Piedra de sillería en sombra: núcleo oculto de la base. */
  stoneDark: THREE.Material;
  /** Escaleras, peldaños y remates de piedra. */
  stoneWarm: THREE.Material;
  /** Losas de la plataforma: tapa del bloque de piedra (losa irregular). */
  deck: THREE.Material;
  /** Losas en tono oscuro (una de cada diecisiete). */
  deckDark: THREE.Material;
  /** Losas en tono cálido. */
  deckWarm: THREE.Material;
  /** Tapa de piedra del estrado alto y de los capiteles. */
  stoneSlab: THREE.Material;
  /** Tapa de piedra en tono oscuro: estrado bajo. */
  stoneSlabDark: THREE.Material;
  /** Tapa de piedra en tono cálido: capiteles y estrado alto. */
  stoneSlabWarm: THREE.Material;
  /** Muro de contención, esquinas, pilares y columnas. */
  stoneEdge: THREE.Material;
  /** Barandilla, vigas y dinteles. */
  wood: THREE.Material;
  /** Postes de los accesos. */
  woodDark: THREE.Material;
  /** Musgo de reserva de las jardineras. */
  moss: THREE.Material;
  /** Carbón y brasas de los aros. */
  char: THREE.Material;
  /** Brasas del centro de la hoguera. */
  ember: THREE.Material;
  /** Cabeza emisiva de los faroles. */
  lamp: THREE.Material;
}


const textureLoader = new THREE.TextureLoader();
const textureJobs = new Map<string, Promise<THREE.Texture | null>>();

/** Carga (y cachea) un mapa del material; `null` si falta o da error. */
function loadMap(url: string | null | undefined, srgb = false): Promise<THREE.Texture | null> {
  if (!url) return Promise.resolve(null);
  const key = `${srgb ? "color" : "datos"}:${url}`;
  const cached = textureJobs.get(key);
  if (cached) return cached;
  const job = textureLoader
    .loadAsync(assetUrl(url))
    .then((texture) => {
      texture.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.anisotropy = 8;
      return texture;
    })
    .catch((error: unknown) => {
      console.warn(`Sin textura de bloque para la plaza: ${url}`, error);
      return null;
    });
  textureJobs.set(key, job);
  return job;
}

/** Material PBR de una cara del bloque: color, normal y rugosidad del catálogo. */
async function surfaceMaterial(
  block: BlockMaterial,
  face: "top" | "side",
  tint = 0xffffff,
): Promise<THREE.MeshStandardMaterial> {
  const [map, normalMap, roughnessMap] = await Promise.all([
    loadMap(face === "top" ? block.topTexture : block.sideTexture, true),
    loadMap(face === "top" ? block.topNormal : block.sideNormal),
    loadMap(face === "top" ? block.topRoughnessMap : block.sideRoughnessMap),
  ]);
  return new THREE.MeshStandardMaterial({
    map,
    normalMap,
    roughnessMap,
    color: tint,
    roughness: block.roughness,
    metalness: block.metalness,
  });
}

let plazaMaterialsJob: Promise<PlazaMaterials> | null = null;

/** Materiales del montaje: las texturas se cargan una sola vez por sesión y se
 *  comparten entre el juego, el taller y las miniaturas. */
export function loadPlazaMaterials(): Promise<PlazaMaterials> {
  plazaMaterialsJob ??= buildPlazaMaterials();
  return plazaMaterialsJob;
}

async function buildPlazaMaterials(): Promise<PlazaMaterials> {
  const stone = BLOCK_MATERIALS.stone;
  const planks = BLOCK_MATERIALS.planks;
  const [
    deck,
    deckDark,
    deckWarm,
    slab,
    slabDark,
    slabWarm,
    wall,
    wallDark,
    beam,
    beamDark,
  ] = await Promise.all([
    // Las losas de la plataforma van con la tapa del bloque de piedra, la misma
    // losa irregular del terreno. El muro enseña la cara de pared, así que
    // losado y sillería no comparten dibujo. Los tres tonos van cerca del blanco
    // porque en sRGB un tono medio se convierte en un parche oscuro.
    surfaceMaterial(stone, "top"),
    surfaceMaterial(stone, "top", 0xf3f5f2),
    surfaceMaterial(stone, "top", 0xfdf7ec),
    // Tapa de piedra: estrado y capiteles.
    surfaceMaterial(stone, "top"),
    surfaceMaterial(stone, "top", 0xf3f5f2),
    surfaceMaterial(stone, "top", 0xfdf7ec),
    // Sillería: muro, esquinas, pilares, columnas y escaleras.
    surfaceMaterial(stone, "side"),
    surfaceMaterial(stone, "side", 0xc4c9c3),
    // Tablón: barandilla, vigas, dinteles y postes.
    surfaceMaterial(planks, "top"),
    surfaceMaterial(planks, "top", 0xc0a17d),
  ]);
  // Las losas no se proyectan sobre sí mismas: evita el moteado de sombra.
  for (const material of [deck, deckDark, deckWarm]) {
    material.userData.castShadow = false;
  }
  const flat = (color: number): THREE.MeshLambertMaterial =>
    new THREE.MeshLambertMaterial({ color, flatShading: true });
  return {
    stoneDark: wallDark,
    stoneWarm: wall,
    stoneEdge: wall,
    deck,
    deckDark,
    deckWarm,
    stoneSlab: slab,
    stoneSlabDark: slabDark,
    stoneSlabWarm: slabWarm,
    wood: beam,
    woodDark: beamDark,
    moss: flat(PLAZA_COLORS.moss),
    char: flat(PLAZA_COLORS.char),
    ember: new THREE.MeshBasicMaterial({ color: PLAZA_COLORS.ember, fog: false }),
    lamp: new THREE.MeshBasicMaterial({ color: PLAZA_COLORS.lamp, fog: false }),
  };
}
