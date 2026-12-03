import { PLAZA_LEVELS, plazaDaisSpots, type PlazaLevel } from "./index";
import { plazaAssetRows, type PlazaAssetGroup, type PlazaAssetRow } from "./plaza-assets";

/**
 * Obra de la plaza: qué se construye dentro de cada nivel.
 *
 * La estructura —losas, muro, accesos, cerca y columnata— llega con la subida
 * de nivel y no se compra pieza a pieza. Lo que se construye son las
 * **novedades de ajuar** del nivel: el Nv. 1 arranca sin muebles y hay que
 * levantarlos para llenar su barra; solo entonces se desbloquea el Nv. 2.
 *
 * Los costes son de primera pasada y **solo en madera**: es el único recurso
 * con fuente decidida (El desfiladero, +8 por partida). La piedra y el musgo
 * siguen en el inventario de arranque pero no se cobran hasta que exista su
 * fuente; no se inventa una cantera.
 */

export interface PlazaBuildStep {
  readonly id: string;
  readonly label: string;
  readonly qty: string;
  readonly group: PlazaAssetGroup;
  /** Madera que cuesta construirlo. */
  readonly cost: number;
  /** «nuevo» si no existía en el nivel anterior, «cambia» si lo sustituye o
   *  mejora; `null` en el Nv. 1, donde todo es nuevo por definición. */
  readonly kind: "nuevo" | "cambia" | null;
  /** Posición en la progresión del nivel: `1.1` es el primer mueble que se
   *  añade después del estado base `1.0` (la hoguera). */
  readonly code: string;
}

/** Props que ya están puestos al empezar el nivel: la hoguera es el origen de
 *  la plaza (estado 1.0) y no se compra ni cuenta como paso de obra. */
const INITIAL_PROPS: Partial<Record<PlazaLevel, readonly string[]>> = {
  1: ["hoguera"],
};

/** Props que vienen siempre con la plaza y no se construyen en ningún nivel. */
const BASE_PROPS: readonly string[] = ["hoguera"];

export function plazaInitialBuilt(level: PlazaLevel): string[] {
  return [...(INITIAL_PROPS[level] ?? [])];
}

/** Coste de las piezas que no escalan con el nivel. */
const FIXED_COST: Record<string, number> = {
  camas: 6,
  "cofre-campamento": 2,
  "taburete-1": 1,
  "taburete-2": 1,
  lena: 1,
  mesa: 3,
};

/** Coste por pieza de las familias que crecen con la especificación del nivel. */
function stepCost(level: PlazaLevel, row: PlazaAssetRow): number {
  const spec = PLAZA_LEVELS[level];
  switch (row.id) {
    case "sillas":
      return spec.benches;
    case "cofres":
      return spec.chests * 2;
    case "macetas":
      return spec.planters;
    case "estrado":
      return plazaDaisSpots(spec.dais).length;
    case "brasas":
      return spec.fireBraziers * 2;
    case "antorchas":
      return spec.lanterns;
    case "remates":
      return spec.banners;
    default:
      return FIXED_COST[row.id] ?? 2;
  }
}

/** Novedades construibles del nivel, en el orden en que se ofrecen. */
export function plazaBuildSteps(level: PlazaLevel): PlazaBuildStep[] {
  const previous =
    level > 1
      ? new Set(plazaAssetRows((level - 1) as PlazaLevel).map((row) => row.id))
      : null;
  return plazaAssetRows(level)
    .filter((row) => row.group !== "estructura" && !BASE_PROPS.includes(row.id))
    .map((row, index) => ({
      id: row.id,
      label: row.label,
      qty: row.qty,
      group: row.group,
      cost: stepCost(level, row),
      kind:
        previous === null || !row.isNew
          ? null
          : previous.has(row.id)
            ? "cambia"
            : "nuevo",
      code: `${level}.${index + 1}`,
    }));
}

export function plazaBuildProgress(
  level: PlazaLevel,
  built: readonly string[],
): { built: number; total: number; complete: boolean } {
  const steps = plazaBuildSteps(level);
  const done = steps.filter((step) => built.includes(step.id)).length;
  return { built: done, total: steps.length, complete: done === steps.length };
}

/** Piezas construidas hasta `level`, con las de los niveles anteriores: cada
 *  nivel mejora el anterior y el ajuar levantado se hereda. Solo el Nv. 1
 *  empieza de cero. */
export function plazaBuiltThrough(
  built: Record<string, readonly string[]>,
  level: number,
): string[] {
  const ids = new Set<string>();
  for (let node = 1; node <= level; node += 1) {
    for (const id of built[String(node)] ?? []) ids.add(id);
  }
  return [...ids];
}
