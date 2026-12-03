import { PLAZA_LEVELS, type PlazaLevel } from "./index";

/**
 * Coste de subir la plaza de nivel.
 *
 * De momento solo está decidido el Nv. 2: madera y nada más. El resto se irá
 * fijando cuando existan las mecánicas; hasta entonces el paso queda bloqueado
 * en lugar de inventar una cifra.
 */
const UPGRADE_COST: Partial<Record<PlazaLevel, number>> = {
  2: 30,
};

export const MAX_PLAZA_LEVEL = 10;

/** Desde este nivel la plaza todavía es un diseño provisional: se puede visitar
 *  en el taller, pero su contenido cambiará y la subida queda bloqueada. */
const PLAZA_PREVIEW_FROM = 3;

export function plazaIsPreview(level: number): boolean {
  return level >= PLAZA_PREVIEW_FROM;
}

export interface PlazaUpgradeStep {
  readonly from: PlazaLevel;
  readonly to: PlazaLevel;
  /** Nombre del nivel al que se sube. */
  readonly name: string;
  /** Madera necesaria, o `null` si el coste aún no está decidido. */
  readonly cost: number | null;
  readonly footprint: number;
  /** Huella del nivel al que se sube, de lado. */
  readonly nextFootprint: number;
  /** `true` si el nivel de destino aún está en diseño. */
  readonly preview: boolean;
}

export function clampPlazaLevel(level: unknown): PlazaLevel {
  const parsed = typeof level === "number" ? Math.round(level) : 1;
  if (!Number.isFinite(parsed)) return 1;
  return Math.min(MAX_PLAZA_LEVEL, Math.max(1, parsed)) as PlazaLevel;
}

/** Paso siguiente desde `level`, o `null` si la plaza ya está al máximo. */
export function plazaUpgradeStep(level: number): PlazaUpgradeStep | null {
  const from = clampPlazaLevel(level);
  if (from >= MAX_PLAZA_LEVEL) return null;
  const to = (from + 1) as PlazaLevel;
  return {
    from,
    to,
    name: PLAZA_LEVELS[to].name,
    cost: UPGRADE_COST[to] ?? null,
    footprint: PLAZA_LEVELS[from].half * 2,
    nextFootprint: PLAZA_LEVELS[to].half * 2,
    preview: plazaIsPreview(to),
  };
}
