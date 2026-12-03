import { BLOCK_MATERIALS } from '@freemings/engine';
import {
  PLAZA_LEVELS,
  plazaDaisSpots,
  plazaRailModules,
  plazaWallSegments,
  type PlazaLevel,
  type PlazaLevelSpec,
} from "./index";

/**
 * Lista de assets que se colocan en una variante de la plaza, derivada de la
 * especificación del nivel. La usan el taller y la documentación para ver qué
 * entra en cada fase; los costes no se inventan aquí: la columna queda vacía
 * hasta que la economía esté decidida.
 *
 * Cada ficha dice también **de qué material del juego sale la superficie** de la
 * pieza: el bloque del catálogo (`packages/engine/src/blocks.ts`) con su id y la cara que
 * usa, o que la textura viene con el modelo.
 */

export type PlazaAssetGroup = "estructura" | "ajuar" | "campamento";

/** Bloque del catálogo del que sale una superficie de la plaza. */
type PlazaBlockKey = keyof typeof BLOCK_MATERIALS;

/** Cara del bloque: su tapa o sus paredes. */
type PlazaBlockFace = "tapa" | "pared";

/**
 * De dónde sale la superficie de una pieza:
 *  · `bloque` — un bloque del juego, con la cara que se le pone;
 *  · `modelo` — el modelo del pack trae su propia textura o sus colores;
 *  · `paleta` — color plano del proyecto (musgo, carbón, brasas y fuego).
 */
export type PlazaAssetSurface =
  | { readonly kind: "bloque"; readonly block: PlazaBlockKey; readonly face: PlazaBlockFace }
  | { readonly kind: "modelo" }
  | { readonly kind: "paleta" };

const block = (key: PlazaBlockKey, face: PlazaBlockFace): PlazaAssetSurface => ({
  kind: "bloque",
  block: key,
  face,
});
const MODEL = { kind: "modelo" } as const satisfies PlazaAssetSurface;
const PALETTE = { kind: "paleta" } as const satisfies PlazaAssetSurface;

/** Texto para la ficha: «Piedra · pared (freemings_stone)». */
export function plazaSurfaceLabel(surface: PlazaAssetSurface): string {
  if (surface.kind === "bloque") {
    const material = BLOCK_MATERIALS[surface.block];
    return `${material.name} · ${surface.face} (${material.id})`;
  }
  return surface.kind === "modelo" ? "textura del modelo" : "color de la plaza";
}

export type PlazaAssetRow = {
  readonly id: string;
  readonly group: PlazaAssetGroup;
  readonly label: string;
  readonly model: string;
  readonly qty: string;
  readonly facts: string;
  /** Material del juego del que sale la superficie; vacío solo si se desconoce. */
  readonly surfaces: readonly PlazaAssetSurface[];
  /** `true` si la variante lo añade o lo cambia respecto al nivel anterior. */
  readonly isNew: boolean;
};

export const PLAZA_ASSET_GROUP_LABELS: Record<PlazaAssetGroup, string> = {
  estructura: "Estructura",
  ajuar: "Ajuar de la plaza",
  campamento: "Campamento del Nv. 1",
};

/** Números con coma decimal, como el resto de la documentación. */
const num = (value: number): string => String(value).replace(".", ",");

const STAIRS_FACTS: Record<PlazaLevelSpec["stairs"], string> = {
  ramp: "rampa de madera · 2,4 de ancho · 3 de fondo",
  single: "simples · 2 de ancho",
  wide: "anchas · 3,6 de ancho",
  landing: "con peldaño de llegada",
};

export function plazaAssetRows(level: PlazaLevel): PlazaAssetRow[] {
  const spec = PLAZA_LEVELS[level];
  const prev: PlazaLevelSpec | null = level > 1 ? PLAZA_LEVELS[(level - 1) as PlazaLevel] : null;
  const side = spec.half * 2;
  const rail = plazaRailModules(spec.rail, spec.gate);
  const rows: PlazaAssetRow[] = [];
  const isFresh = prev === null;
  const add = (row: Omit<PlazaAssetRow, "isNew">, changed: boolean): void => {
    rows.push({ ...row, isNew: isFresh || changed });
  };

  // Estructura: lo que sostiene la plataforma y la cierra.
  add(
    {
      id: "losas",
      group: "estructura",
      label: "Losas de la plataforma",
      model: "ground.fbx",
      qty: `${spec.half ** 2} losas`,
      facts: `losas de 2 × 2 · ${side} × ${side} · tapa de piedra`,
      surfaces: [block("stone", "tapa")],
    },
    prev !== null && prev.half !== spec.half,
  );
  add(
    {
      id: "muro",
      group: "estructura",
      label: "Muro de contención",
      model: "wall.fbx · cube.fbx",
      qty: `${plazaWallSegments(spec.half) * 4} tramos`,
      facts: "muro de 2 de alto · 4 bloques de esquina",
      surfaces: [block("stone", "pared")],
    },
    prev !== null && prev.half !== spec.half,
  );
  const rampAccess = spec.stairs === "ramp";
  add(
    {
      id: rampAccess ? "rampas" : "escaleras",
      group: "estructura",
      label: rampAccess ? "Rampas de acceso" : "Escaleras",
      model: rampAccess ? "rampa propia" : "stairs.fbx",
      qty: "4",
      facts: STAIRS_FACTS[spec.stairs],
      surfaces: [rampAccess ? block("planks", "tapa") : block("stone", "pared")],
    },
    prev !== null && prev.stairs !== spec.stairs,
  );
  if (spec.rail !== "none") {
    const corners = spec.rail === "corners";
    add(
      {
        id: "cerca",
        group: "estructura",
        label: corners ? "Arranques de cerca" : "Cerca perimetral",
        model: "pillar2.fbx · fence.fbx",
        qty: corners
          ? `${rail.cornerPillars} pilares + ${rail.fenceStubs} arranques`
          : `${rail.cornerPillars} pilares + ${rail.fenceRuns} tramos`,
        facts: corners
          ? "arranque de 1,6 por lado · accesos abiertos"
          : "cierra el perímetro de poste a pilar",
        surfaces: [block("stone", "pared"), block("planks", "tapa")],
      },
      prev !== null && prev.rail !== spec.rail,
    );
  }
  if (spec.gate) {
    add(
      {
        id: "accesos",
        group: "estructura",
        label: "Postes y arcos de acceso",
        model: "fence-wood.fbx · box.fbx",
        qty: `${rail.gatePosts} postes + ${rail.gateArches} arcos`,
        facts: "hueco central de 3,6 por lado",
        surfaces: [block("planks", "tapa")],
      },
      prev !== null && !prev.gate,
    );
  }
  if (spec.colonnade >= 4) {
    add(
      {
        id: "columnata",
        group: "estructura",
        label: "Columnata",
        model: "pillar2.fbx · cube5.fbx · box.fbx",
        qty: `${spec.colonnade} columnas`,
        facts: "anillo interior con vigas entre columnas",
        surfaces: [block("stone", "pared"), block("stone", "tapa"), block("planks", "tapa")],
      },
      prev !== null && prev.colonnade !== spec.colonnade,
    );
  }

  // Ajuar: lo que se coloca sobre la plataforma.
  add(
    {
      id: "hoguera",
      group: "ajuar",
      label: "Hoguera",
      model: "campfire.glb · cone1.fbx · cone2.fbx",
      qty: "1",
      facts: `anillo de rocas y troncos · 1,45 de ancho · escala ${num(spec.fireScale)}`,
      surfaces: [MODEL, PALETTE],
    },
    prev !== null && prev.fireScale !== spec.fireScale,
  );
  if (spec.dais > 0) {
    add(
      {
        id: "estrado",
        group: "ajuar",
        label: "Estrado",
        model: "cube5.fbx",
        qty: `${plazaDaisSpots(spec.dais).length} losas`,
        facts: spec.dais > 0.5 ? "6 × 6 + 4 × 4" : "6 × 6",
        surfaces: [block("stone", "tapa")],
      },
      prev !== null && prev.dais !== spec.dais,
    );
  }
  if (spec.fireBraziers > 0) {
    add(
      {
        id: "brasas",
        group: "ajuar",
        label: "Aros de brasas",
        model: "torus.fbx",
        qty: String(spec.fireBraziers),
        facts: "fuera del estrado, sobre las losas",
        surfaces: [PALETTE, block("stone", "pared")],
      },
      prev !== null && prev.fireBraziers !== spec.fireBraziers,
    );
  }
  if (spec.benches > 0) {
    add(
      {
        id: "sillas",
        group: "ajuar",
        label: "Sillas",
        model: "chair.glb",
        qty: String(spec.benches),
        facts: "KayKit Dungeon · 0,41 de ancho · 0,68 de alto",
        surfaces: [MODEL],
      },
      prev !== null && prev.benches !== spec.benches,
    );
  }
  if (spec.chests > 0) {
    add(
      {
        id: "cofres",
        group: "ajuar",
        label: "Cofres del ajuar",
        model: "chest.glb",
        qty: String(spec.chests),
        facts: "KayKit Dungeon · 0,72 de largo",
        surfaces: [MODEL],
      },
      prev !== null && prev.chests !== spec.chests,
    );
  }
  if (spec.planters > 0) {
    add(
      {
        id: "macetas",
        group: "ajuar",
        label: "Macetas",
        model: "barrel_small.glb · Bush_1_C_Color1.gltf",
        qty: String(spec.planters),
        facts: "KayKit Dungeon · barril de 0,55 · KayKit Forest · arbusto de 0,72",
        surfaces: [MODEL],
      },
      prev !== null && prev.planters !== spec.planters,
    );
  }
  if (spec.lanterns > 0) {
    add(
      {
        id: "antorchas",
        group: "ajuar",
        label: "Antorchas",
        model: "torch_lit.glb",
        qty: String(spec.lanterns),
        facts: "KayKit Dungeon · 1,13 de alto · llama del pack",
        surfaces: [MODEL],
      },
      prev !== null && prev.lanterns !== spec.lanterns,
    );
  }
  if (spec.banners > 0) {
    add(
      {
        id: "remates",
        group: "ajuar",
        label: "Remates",
        model: "banner_brown.glb",
        qty: String(spec.banners),
        facts: "KayKit Dungeon · 0,60 × 1,28 · colgada de esquinas y accesos",
        surfaces: [MODEL],
      },
      prev !== null && prev.banners !== spec.banners,
    );
  }

  // Campamento: solo el Nv. 1, lo justo para los dos Freemings iniciales.
  if (spec.camp) {
    add(
      {
        id: "camas",
        group: "campamento",
        label: "Camas",
        model: "bed_decorated.glb",
        qty: "2",
        facts: "KayKit Dungeon · 2 de largo · 1,7 de ancho",
        surfaces: [MODEL],
      },
      false,
    );
    add(
      {
        id: "cofre-campamento",
        group: "campamento",
        label: "Cofre del campamento",
        model: "chest.glb",
        qty: "1",
        facts: "KayKit Dungeon · 0,72 de largo · al sureste, lejos de las camas",
        surfaces: [MODEL],
      },
      false,
    );
    add(
      {
        id: "taburete-1",
        group: "campamento",
        label: "Taburete izquierdo",
        model: "stool.glb",
        qty: "1",
        facts: "KayKit Dungeon · 0,60 de ancho · 0,40 de alto · asiento oeste",
        surfaces: [MODEL],
      },
      false,
    );
    add(
      {
        id: "taburete-2",
        group: "campamento",
        label: "Taburete derecho",
        model: "stool.glb",
        qty: "1",
        facts: "KayKit Dungeon · 0,60 de ancho · 0,40 de alto · asiento este",
        surfaces: [MODEL],
      },
      false,
    );
    add(
      {
        id: "lena",
        group: "campamento",
        label: "Leña",
        model: "Wood_Log_Stack.gltf",
        qty: "3 pilas",
        facts: "KayKit Resource Bits · 0,92 de ancho · 3 esquinas",
        surfaces: [MODEL],
      },
      false,
    );
    add(
      {
        id: "mesa",
        group: "campamento",
        label: "Mesa de campaña",
        model: "geometría propia (tablero y patas)",
        qty: "1 mesa",
        facts: "tablón · 1,5 × 0,85 · 0,78 de alto",
        surfaces: [block("planks", "tapa")],
      },
      false,
    );
  }

  return rows;
}

/** Pieza del salto de nivel, con la lectura de si ya estaba antes. */
export interface PlazaUpgradePiece extends PlazaAssetRow {
  /** `true` si la pieza ya estaba en el nivel actual y cambia de cantidad o de tipo. */
  readonly isChange: boolean;
}

/** Piezas que entran o cambian al pasar de `level` a `level + 1`.
 *
 * Sale de la misma especificación que el montaje: la lista no se mantiene a
 * mano, así que la ficha del juego no puede desviarse de la escena. */
export function plazaUpgradePieces(level: PlazaLevel): PlazaUpgradePiece[] {
  const to = (level + 1) as PlazaLevel;
  if (!PLAZA_LEVELS[to]) return [];
  const before = new Set(plazaAssetRows(level).map((row) => row.id));
  return plazaAssetRows(to)
    .filter((row) => row.isNew)
    .map((row) => ({ ...row, isChange: before.has(row.id) }));
}

/** Props que se retiran al entrar en cada nivel. Por defecto todo lo construido
 *  se **conserva**: la ausencia en la tabla del nivel no implica retirada. La
 *  leña del Nv. 1 es la primera baja; en el Nv. 2 su sitio lo ocupan las vallas
 *  y los pilares de las esquinas. */
const PLAZA_RETIRED: Partial<Record<number, readonly string[]>> = {
  2: ["lena"],
};

/** Ids que se retiran en `level`; el montaje, el guardado y el taller los
 *  filtran para que un prop retirado no se herede por error. */
export function plazaRetiredIds(level: PlazaLevel): string[] {
  return [...(PLAZA_RETIRED[level] ?? [])];
}

/** Props que dejan de estar al pasar de `level` a `level + 1`, solo si están
 *  declarados en `PLAZA_RETIRED`. Sin declaración, no hay retirada. */
export function plazaUpgradeRetiredRows(level: PlazaLevel): PlazaAssetRow[] {
  const to = (level + 1) as PlazaLevel;
  if (!PLAZA_LEVELS[to]) return [];
  const retired = new Set(PLAZA_RETIRED[to] ?? []);
  return plazaAssetRows(level).filter(
    (row) => row.group !== "estructura" && retired.has(row.id),
  );
}

/** Props del nivel que **se conservan** al subir aunque su tabla no los repita:
 *  siguen montados y no se cobran. Es el caso del campamento del Nv. 1 en el
 *  Nv. 2 (2.0 conserva todo lo de 1.5). */
export function plazaUpgradeCarriedRows(level: PlazaLevel): PlazaAssetRow[] {
  const to = (level + 1) as PlazaLevel;
  if (!PLAZA_LEVELS[to]) return [];
  const next = new Set(plazaAssetRows(to).map((row) => row.id));
  const retired = new Set(PLAZA_RETIRED[to] ?? []);
  return plazaAssetRows(level).filter(
    (row) =>
      row.group !== "estructura" && !next.has(row.id) && !retired.has(row.id),
  );
}
