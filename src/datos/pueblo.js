/**
 * Cotas del pueblo para el taller.
 *
 * Copia propia: el taller no importa contenido del juego. El algoritmo y el
 * volumen de bloques vienen de `@freemings/engine`.
 */
import {
  createPuebloGround,
  createPuebloHeight,
  createPuebloWorld as createPuebloWorldFromEngine,
} from "@freemings/engine";

export const PUEBLO_SIZE = 170;
export const PUEBLO_PLAZA_Y = 8;
export const PUEBLO_PLAZA_RADIUS = 6;
export const PUEBLO_MESA_HALF = 28;
export const PUEBLO_ESCARPE_TOP = PUEBLO_PLAZA_Y + 18;
export const PUEBLO_ESCARPE_BOTTOM = PUEBLO_PLAZA_Y + 4;
export const PUEBLO_ESCARPE_STEP = 2;

const ESCARPE_START = 38;

const TERRACES = [
  { half: 31, rise: 1 },
  { half: 34, rise: 2 },
  { half: ESCARPE_START, rise: 4 },
];

export const PUEBLO_TERRACE_LEVELS = TERRACES.map((terrace) => PUEBLO_PLAZA_Y + terrace.rise);

export const PUEBLO_GROUND = {
  size: PUEBLO_SIZE,
  height: 32,
};

const PUEBLO_TERRAIN = {
  size: PUEBLO_SIZE,
  plazaY: PUEBLO_PLAZA_Y,
  mesaHalf: PUEBLO_MESA_HALF,
  escarpeTop: PUEBLO_ESCARPE_TOP,
  escarpeBottom: PUEBLO_ESCARPE_BOTTOM,
  escarpeStep: PUEBLO_ESCARPE_STEP,
  escarpeStart: ESCARPE_START,
  terraces: TERRACES,
  groundHeight: PUEBLO_GROUND.height,
};

const PUEBLO_WORLD_COLORS = {
  moss: 0x6b8653,
  dry: 0x7f8757,
};

const puebloHeightAt = createPuebloHeight(PUEBLO_TERRAIN);

export function createPuebloTerrain() {
  return createPuebloGround({
    size: PUEBLO_GROUND.size,
    height: PUEBLO_GROUND.height,
    heightAt: puebloHeightAt,
  });
}

export function createPuebloWorld(terrain) {
  return createPuebloWorldFromEngine(terrain, PUEBLO_WORLD_COLORS);
}
