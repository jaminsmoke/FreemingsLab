/**
 * Catálogo de materiales del taller y acabados que la plaza sustituye por
 * bloques del juego.
 */
import { BLOCK_MATERIALS } from "@freemings/engine";

/** Una textura por material; cada bloque usa una o dos como caras. */
export const MATERIALS = [
  { name: "Roca seca", origin: "Poly Haven", use: "Piedra · roca", slug: "rock_boulder_dry", texture: "/assets/materials/rock_boulder_dry_thumb.jpg", res: "1024 × 1024" },
  { name: "Roca con musgo", origin: "Poly Haven", use: "Roca · musgo", slug: "mossy_rock", texture: "/assets/materials/mossy_rock_thumb.jpg", res: "1024 × 1024" },
  { name: "Barro con hojas", origin: "Poly Haven", use: "Tierra", slug: "brown_mud_leaves_01", texture: "/assets/materials/brown_mud_leaves_01_thumb.jpg", res: "1024 × 1024" },
  { name: "Hierba", origin: "Poly Haven", use: "Hierba", slug: "leafy_grass", texture: "/assets/materials/leafy_grass_thumb.jpg", res: "1024 × 1024" },
  { name: "Arena", origin: "Poly Haven", use: "Arena", slug: "sand_01", texture: "/assets/materials/sand_01_thumb.jpg", res: "1024 × 1024" },
  { name: "Corteza", origin: "Poly Haven", use: "Tronco", slug: "bark_brown_01", texture: "/assets/materials/bark_brown_01_thumb.jpg", res: "1024 × 1024" },
  { name: "Tablas", origin: "Poly Haven", use: "Madera construida", slug: "wood_planks", texture: "/assets/materials/wood_planks_thumb.jpg", res: "1024 × 1024" },
  { name: "Metal oxidado", origin: "ambientCG", use: "Metal oxidado", slug: "metal038", texture: "/assets/materials/metal038_thumb.jpg", res: "1024 × 1024" },
  { name: "Losas de piedra", origin: "Poly Haven", use: "Piedra · tapa", slug: "stone_tiles_02", texture: "/assets/materials/stone_tiles_02.jpg", res: "1024 × 1024" },
  { name: "Sillería", origin: "Poly Haven", use: "Piedra · paredes", slug: "stone_tile_wall", texture: "/assets/materials/stone_tile_wall.jpg", res: "1024 × 1024" },
  { name: "Hierba", origin: "PhobicPaul", use: "Hierba", slug: "pp_grass", texture: "/assets/materials/pp_grass.png", res: "64 × 64" },
  { name: "Tierra", origin: "PhobicPaul", use: "Tierra", slug: "pp_ground", texture: "/assets/materials/pp_ground.png", res: "64 × 64" },
  { name: "Roca", origin: "PhobicPaul", use: "Piedra · roca", slug: "pp_rocks", texture: "/assets/materials/pp_rocks.png", res: "64 × 64" },
  { name: "Madera", origin: "PhobicPaul", use: "Madera construida", slug: "pp_wood", texture: "/assets/materials/pp_wood.png", res: "64 × 64" },
  { name: "Metal", origin: "PhobicPaul", use: "Metal oxidado", slug: "pp_metal", texture: "/assets/materials/pp_metal.png", res: "64 × 64" },
  { name: "Hielo", origin: "PhobicPaul", use: "Hielo", slug: "pp_ice", texture: "/assets/materials/pp_ice.png", res: "64 × 64" },
  { name: "Magma", origin: "PhobicPaul", use: "Magma", slug: "pp_magma", texture: "/assets/materials/pp_magma.png", res: "64 × 64" },
  { name: "Tela", origin: "PhobicPaul", use: "Tela", slug: "pp_fabric", texture: "/assets/materials/pp_fabric.png", res: "64 × 64" },
  { name: "Gema", origin: "PhobicPaul", use: "Gema", slug: "pp_gem", texture: "/assets/materials/pp_gem.png", res: "64 × 64" },
  { name: "Escamas", origin: "PhobicPaul", use: "Escamas", slug: "pp_scales", texture: "/assets/materials/pp_scales.png", res: "64 × 64" },
];

/** Bloques del catálogo que aplica la escena, con la cara y el id de cada uno:
 *  el atlas del pack da un color por pieza y la escena lo cambia por estos. */
export const PLAZA_MATERIALS = [
  { label: "Losas", block: BLOCK_MATERIALS.stone, face: "top" },
  { label: "Estrado y capiteles", block: BLOCK_MATERIALS.stone, face: "top" },
  { label: "Muro y esquinas", block: BLOCK_MATERIALS.stone, face: "side" },
  { label: "Rampas del Nv. 1", block: BLOCK_MATERIALS.planks, face: "top" },
];

const fmt = (value, digits = 2) => value.toFixed(digits).replace(".", ",");

const materialByTexture = (texture) =>
  MATERIALS.find((entry) => entry.texture === texture) ?? null;

/** Los catorce bloques de la biblioteca, con la ficha que pinta la escena. */
export const BLOCKS = Object.entries(BLOCK_MATERIALS).map(([key, block], index) => {
  const top = materialByTexture(block.topTexture);
  const wall = materialByTexture(block.sideTexture);
  const mapped = [];
  if (block.topNormal || block.topRoughnessMap) mapped.push("tapa");
  if (block.sideNormal || block.sideRoughnessMap) mapped.push("paredes");
  return {
    key,
    order: index + 1,
    id: block.id,
    name: block.name,
    top: block.top,
    wall: block.side,
    topTexture: block.topTexture,
    wallTexture: block.sideTexture,
    topNormal: block.topNormal ?? null,
    wallNormal: block.sideNormal ?? null,
    topRoughnessMap: block.topRoughnessMap ?? null,
    wallRoughnessMap: block.sideRoughnessMap ?? null,
    topMaterial: top,
    wallMaterial: wall,
    hardness: block.dureza,
    roughness: block.roughness,
    metalness: block.metalness,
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
    maps: mapped.length ? `normal + rugosidad · ${mapped.join(" y ")}` : "albedo",
    pbr: `rugosidad ${fmt(block.roughness)} · metal ${block.metalness === 0 ? "0" : fmt(block.metalness, 2)}`,
  };
});

