/**
 * Niveles visuales de la plaza principal.
 *
 * Solo forma y posición: ni costes, ni economía, ni regla de subida. El
 * montaje (`plaza.ts`), la ficha y la tabla de assets leen de aquí, así que la
 * huella, la barandilla y el reparto de piezas no pueden divergir.
 */

/**
 * Especificación visual de un nivel de plaza: solo forma y posición. Ni costes,
 * ni economía, ni regla de subida — eso sigue sin definir.
 *
 * Cada nivel mueve dos familias a la vez:
 *  · estructura — huella, esquinas, accesos, barandilla y columnata;
 *  · interior   — bancos, cofres, hoguera, estrado, macetas, faroles y remates.
 */
export interface PlazaLevelSpec {
  /** Nombre de la lectura del nivel, para el taller y la documentación. */
  readonly name: string;
  /** Mitad del lado de la plataforma (Nv. 1: 6 → 12 × 12, 6 losas por lado). */
  readonly half: number;
  /** Barandilla: ninguna (Nv. 1), solo el arranque de las esquinas o el perímetro. */
  readonly rail: "none" | "corners" | "full";
  /** Campamento del Nv. 1: dos camas, un cofre, dos taburetes y leña. */
  readonly camp: boolean;
  /** Módulo de esquina: `pillar` (1,64 de alto) o `pillar2` (alto). */
  readonly cornerPillar: "pillar" | "pillar2";
  readonly cornerScale: number;
  readonly cornerHeight: number;
  /** Capitel de losa sobre el pilar de esquina. */
  readonly cornerCapital: boolean;
  /** Bancos alrededor de la hoguera (4, 6, 8, 10 o 12). */
  readonly benches: number;
  /** Reparto de las sillas: `ring` alrededor del fuego o `table` en la mesa. */
  readonly benchLayout: "ring" | "table";
  /** Multiplicador de las llamas. */
  readonly fireScale: number;
  /** Aros de brasas (`torus`) alrededor del estrado. */
  readonly fireBraziers: number;
  /** Altura del estrado central: 0, 0,5 o 1. */
  readonly dais: number;
  /** Macetas de piedra con arbusto (0, 4, 6 u 8). */
  readonly planters: number;
  /** Cofres de madera junto al borde; 0 en el Nv. 1. */
  readonly chests: number;
  /** Faroles de obra (0 u 8). */
  readonly lanterns: number;
  /** Remate esférico sobre las esquinas (0, 4 u 8). */
  readonly banners: number;
  /** Accesos: uno por lado, con rampa, escalera simple, ancha o con peldaño. */
  readonly stairs: "ramp" | "single" | "wide" | "landing";
  /** Arcos de madera sobre los cuatro accesos. */
  readonly gate: boolean;
  /** Columnas altas con vigas formando un anillo interior. */
  readonly colonnade: number;
  /** Remate superior de la barandilla. */
  readonly topRail: boolean;
  /** Altura de postes y vallas (1 = 2 unidades). */
  readonly railScale: number;
}

const BASE_LEVEL: PlazaLevelSpec = {
  name: "Hoguera",
  half: 6,
  rail: "none",
  camp: false,
  cornerPillar: "pillar",
  cornerScale: 0.7,
  cornerHeight: 0.82,
  cornerCapital: false,
  benches: 0,
  benchLayout: "ring",
  fireScale: 1,
  fireBraziers: 0,
  dais: 0,
  planters: 0,
  chests: 0,
  lanterns: 0,
  banners: 0,
  stairs: "single",
  gate: false,
  colonnade: 0,
  topRail: false,
  railScale: 0.75,
};

/** Diez niveles visuales. La huella crece despacio (12 → 20) y el acento está
 *  en la altura y la densidad: cada nivel añade algo de fuera y algo de dentro. */
export const PLAZA_LEVELS = {
  1: { ...BASE_LEVEL, camp: true, stairs: "ramp" },
  2: { ...BASE_LEVEL, rail: "corners", name: "Esquinas", half: 7, cornerPillar: "pillar2", cornerHeight: 0.7, benches: 2, benchLayout: "table", fireScale: 1.25, planters: 3, chests: 0 },
  3: { ...BASE_LEVEL, rail: "corners", name: "Puertas", half: 7, cornerPillar: "pillar2", cornerHeight: 0.7, benches: 8, fireScale: 1.3, planters: 4, chests: 2, gate: true, topRail: true, railScale: 0.85 },
  4: { ...BASE_LEVEL, rail: "full", name: "Estrado", half: 8, cornerPillar: "pillar2", cornerHeight: 0.7, benches: 8, fireScale: 1.35, fireBraziers: 1, dais: 0.5, planters: 4, chests: 2, gate: true, topRail: true, railScale: 0.85 },
  5: { ...BASE_LEVEL, rail: "full", name: "Columnata", half: 8, cornerPillar: "pillar2", cornerHeight: 0.7, benches: 8, fireScale: 1.35, fireBraziers: 1, dais: 0.5, planters: 4, chests: 2, gate: true, colonnade: 8, topRail: true, railScale: 0.85 },
  6: { ...BASE_LEVEL, rail: "full", name: "Atrios", half: 9, cornerPillar: "pillar2", cornerHeight: 0.7, benches: 10, fireScale: 1.45, fireBraziers: 1, dais: 0.5, planters: 6, chests: 2, stairs: "wide", gate: true, colonnade: 8, topRail: true, railScale: 0.9 },
  7: { ...BASE_LEVEL, rail: "full", name: "Faroles", half: 9, cornerPillar: "pillar2", cornerHeight: 0.7, benches: 10, fireScale: 1.5, fireBraziers: 2, dais: 0.5, planters: 6, chests: 2, lanterns: 8, banners: 4, stairs: "wide", gate: true, colonnade: 8, topRail: true, railScale: 0.9 },
  8: { ...BASE_LEVEL, rail: "full", name: "Escalinata", half: 10, cornerPillar: "pillar2", cornerHeight: 0.7, benches: 12, fireScale: 1.55, fireBraziers: 2, dais: 1, planters: 6, chests: 2, lanterns: 8, banners: 4, stairs: "landing", gate: true, colonnade: 8, topRail: true, railScale: 0.9 },
  9: { ...BASE_LEVEL, rail: "full", name: "Torres", half: 10, cornerPillar: "pillar2", cornerScale: 0.8, cornerHeight: 0.75, cornerCapital: true, benches: 12, fireScale: 1.6, fireBraziers: 2, dais: 1, planters: 8, chests: 2, lanterns: 8, banners: 8, stairs: "landing", gate: true, colonnade: 8, topRail: true, railScale: 0.95 },
  10: { ...BASE_LEVEL, rail: "full", name: "Plaza mayor", half: 10, cornerPillar: "pillar2", cornerScale: 0.85, cornerHeight: 0.8, cornerCapital: true, benches: 12, fireScale: 1.7, fireBraziers: 3, dais: 1, planters: 8, chests: 2, lanterns: 8, banners: 8, stairs: "landing", gate: true, colonnade: 12, topRail: true, railScale: 1 },
} as const satisfies Record<number, PlazaLevelSpec>;

export type PlazaLevel = keyof typeof PLAZA_LEVELS;

/** Tramos de muro por lado: reparten la base de esquina a esquina. */
export function plazaWallSegments(half: number): number {
  return Math.max(3, Math.round((half * 2 - 1) / 3.4));
}

/** Losas del estrado, en posiciones relativas a la plataforma: 3 × 3 en la
 *  base y 4 encima desde el Nv. 8. El montaje las coloca y la tabla de assets
 *  las cuenta desde esta misma lista. */
export function plazaDaisSpots(dais: number): Array<readonly [number, number, number]> {
  if (dais <= 0) return [];
  const spots: Array<readonly [number, number, number]> = [];
  for (let x = -2; x <= 2; x += 2) {
    for (let z = -2; z <= 2; z += 2) spots.push([x, 0, z]);
  }
  if (dais > 0.5) {
    for (const x of [-1, 1]) {
      for (const z of [-1, 1]) spots.push([x, 0.5, z]);
    }
  }
  return spots;
}

/** Esquinas de la plaza en signos de X y Z. La barandilla y la tabla de
 *  assets cuentan desde la misma lista. */
export const CORNER_SIGNS = [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const;

/** Un arranque por cada lado que sale de la esquina. */
export const STUB_SIDES = [0, 1] as const;

const PLAZA_SIDES = 4;
/** Los dos tramos de cada lado; también los dos postes de cada acceso. */
export const PAIR_SIGNS = [-1, 1] as const;

/** Módulos de cerca de un nivel. La barandilla los monta y la tabla de assets
 *  los cuenta con esta misma función. */
export function plazaRailModules(
  rail: PlazaLevelSpec["rail"],
  gate: boolean,
): {
  cornerPillars: number;
  fenceStubs: number;
  fenceRuns: number;
  gatePosts: number;
  gateArches: number;
} {
  return {
    cornerPillars: CORNER_SIGNS.length,
    fenceStubs: rail === "corners" ? CORNER_SIGNS.length * STUB_SIDES.length : 0,
    fenceRuns: rail === "full" ? PLAZA_SIDES * PAIR_SIGNS.length : 0,
    gatePosts: gate ? PLAZA_SIDES * PAIR_SIGNS.length : 0,
    gateArches: gate ? PLAZA_SIDES : 0,
  };
}
