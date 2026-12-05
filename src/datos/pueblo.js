/**
 * Cotas y vista del pueblo para el taller.
 *
 * La configuración y el terreno vienen de `@freemings/data`; el tinte de musgo
 * y hierba seca es propio del taller, igual que en el juego.
 */
import * as THREE from "three";
import { createWorld, noise2, smoothstep } from "@freemings/engine";
import {
  PUEBLO_GROUND,
  PUEBLO_PLAZA_Y,
  PUEBLO_SIZE,
  PUEBLO_TERRAIN,
  PUEBLO_WORLD_COLORS,
  TERRAIN_BLOCKS,
  TERRAIN_PALETTE,
  WORLD_PEDESTAL,
  createPuebloTerrain,
} from "@freemings/data";

export {
  PUEBLO_GROUND,
  PUEBLO_PLAZA_Y,
  PUEBLO_SIZE,
  PUEBLO_TERRAIN,
  createPuebloTerrain,
};

export const PUEBLO_PLAZA_RADIUS = 6;
export const PUEBLO_MESA_HALF = PUEBLO_TERRAIN.mesaHalf;
export const PUEBLO_ESCARPE_TOP = PUEBLO_TERRAIN.escarpeTop;
export const PUEBLO_ESCARPE_BOTTOM = PUEBLO_TERRAIN.escarpeBottom;
export const PUEBLO_ESCARPE_STEP = PUEBLO_TERRAIN.escarpeStep;

export const PUEBLO_TERRACE_LEVELS = PUEBLO_TERRAIN.terraces.map(
  (terrace) => PUEBLO_TERRAIN.plazaY + terrace.rise,
);

const MOSS = new THREE.Color(PUEBLO_WORLD_COLORS.moss);
const DRY = new THREE.Color(PUEBLO_WORLD_COLORS.dry);

export function createPuebloWorld(terrain) {
  return createWorld(terrain, {
    blocks: TERRAIN_BLOCKS,
    pedestal: WORLD_PEDESTAL,
    tint: (x, y, z, color) => {
      if (
        terrain.blockAt(x, y, z) === TERRAIN_PALETTE.rock ||
        terrain.surfaceAt(x, z) !== y + 1
      ) {
        return;
      }
      const patch = noise2(x * 0.09 + 7, z * 0.09 - 3);
      color.lerp(MOSS, patch * 0.5);
      color.lerp(DRY, smoothstep(0.55, 0.85, patch) * 0.35);
    },
  });
}
