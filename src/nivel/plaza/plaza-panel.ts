import { PLAZA_LEVELS, type PlazaLevel, type PlazaLevelSpec } from "./index";
import {
  PLAZA_ASSET_GROUP_LABELS,
  plazaAssetRows,
  plazaUpgradeCarriedRows,
  plazaUpgradePieces,
  plazaUpgradeRetiredRows,
  type PlazaAssetGroup,
  type PlazaAssetRow,
  type PlazaUpgradePiece,
} from "./plaza-assets";
import {
  plazaBuildProgress,
  plazaBuildSteps,
  type PlazaBuildStep,
} from "./plaza-build";
import {
  clampPlazaLevel,
  MAX_PLAZA_LEVEL,
  plazaIsPreview,
  plazaUpgradeStep,
} from "./plaza-upgrades";

/**
 * Ficha de selección de la plaza: el HTML que comparten el juego y el taller.
 *
 * No guarda estado. Recibe el nivel, la madera disponible, la pestaña activa y
 * las piezas ya construidas, y devuelve el cuerpo del panel. Los costes que no
 * están decididos se muestran como «por definir» y bloquean el paso; no se
 * rellenan con cifras inventadas.
 *
 * El nivel se completa construyendo sus novedades de ajuar (`plaza-build.ts`).
 * La estructura llega con la subida; solo cuando la obra está terminada se
 * desbloquea el nivel siguiente.
 */

export type PlazaPanelTab = "resumen" | "subir" | "niveles";

/** Qué añade cada nivel, en orden: estructura e interior en la misma subida. */
export const PLAZA_LEVEL_NOTES: Record<number, readonly string[]> = {
  1: ["Plataforma 12 × 12", "Dos camas y un cofre", "Hoguera de rocas y troncos"],
  2: ["Anillo de losas · 14 × 14", "Pilares y arranques en esquina", "2 sillas", "3 macetas"],
  3: ["Postes y arcos en los accesos", "Remate sobre las esquinas", "8 sillas"],
  4: ["Cerca completa", "Estrado de 6 × 6", "Aro de brasas", "Hoguera mayor", "16 × 16"],
  5: ["Columnata de 8", "Vigas de madera", "Anillo interior cubierto"],
  6: ["Accesos más anchos", "18 × 18", "10 sillas", "6 macetas"],
  7: ["8 antorchas", "4 banderolas en esquina", "2 aros de brasas", "10 sillas"],
  8: ["Peldaño de llegada", "Estrado de dos alturas", "20 × 20", "12 sillas"],
  9: ["Capiteles en esquina", "8 banderolas", "8 macetas", "Torres de esquina"],
  10: ["Columnata de 12", "3 aros de brasas", "Cerca y columnata completas", "Plaza mayor"],
};

export function plazaHeightFact(spec: PlazaLevelSpec): string {
  if (spec.rail === "none") return "2";
  const pillarHeight = spec.cornerPillar === "pillar" ? 2 : 4;
  return `2 + ${(pillarHeight * spec.cornerHeight).toFixed(1).replace(".", ",")}`;
}

/** Coste de entrar en `level`; `null` si aún no está decidido o es el origen. */
function plazaEntryCost(level: number): number | null {
  if (level <= 1) return null;
  return plazaUpgradeStep(level - 1)?.cost ?? null;
}

export function plazaPanelMeta(level: number): string {
  const current = clampPlazaLevel(level);
  const spec = PLAZA_LEVELS[current];
  const side = spec.half * 2;
  return `Nv. ${current} · ${spec.name} · ${side} × ${side}`;
}

/** Miniaturas que caben en la tira del resumen y en el árbol de niveles. */
const PIECE_PREVIEW_LIMIT = 5;
const PIECE_NODE_LIMIT = 4;

/** Miniatura suelta: la rellena `hydratePlazaPanelThumbs()` al pintar el cuerpo. */
function renderPieceThumb(row: PlazaAssetRow): string {
  return `<span class="pueblo-node-thumb" data-plaza-piece="${row.id}"><img data-plaza-thumb="${row.id}" alt="" loading="lazy" decoding="async" /></span>`;
}

/** Ficha con miniatura de una pieza que entra o cambia en el nivel siguiente. */
function renderPieceCard(row: PlazaUpgradePiece): string {
  return `
    <figure class="pueblo-piece${row.isChange ? " is-change" : ""}" data-plaza-piece="${row.id}">
      <span class="pueblo-piece-thumb">
        <span class="pueblo-piece-fallback">${row.label}</span>
        <img data-plaza-thumb="${row.id}" alt="" loading="lazy" decoding="async" />
      </span>
      <figcaption>
        <strong>${row.label}</strong>
        <span>${row.qty}</span>
      </figcaption>
      <span class="pueblo-piece-badge">${row.isChange ? "Cambia" : "Nuevo"}</span>
    </figure>`;
}

/** Tira de miniaturas de lo que entra en el nivel siguiente, para el resumen. */
function renderNextPieces(level: PlazaLevel): string {
  const pieces = plazaUpgradePieces(level);
  if (pieces.length === 0) return "";
  const shown = pieces.slice(0, PIECE_PREVIEW_LIMIT);
  const rest = pieces.length - shown.length;
  return `
    <div class="pueblo-next-strip" aria-hidden="true">
      ${shown.map(renderPieceThumb).join("")}
      ${rest > 0 ? `<span class="pueblo-node-more">+${rest}</span>` : ""}
    </div>`;
}

/** Qué entra en el nivel siguiente, agrupado y con la miniatura de cada pieza.
 *  La lista sale de `PLAZA_LEVELS`, así que la ficha no puede desviarse de la
 *  escena; las piezas que dejan de estar se listan aparte. */
function renderUpgradeGallery(level: PlazaLevel): string {
  const pieces = plazaUpgradePieces(level);
  const retired = plazaUpgradeRetiredRows(level);
  if (pieces.length === 0 && retired.length === 0) return "";

  const groups = (Object.keys(PLAZA_ASSET_GROUP_LABELS) as PlazaAssetGroup[])
    .map((group) => {
      const items = pieces.filter((row) => row.group === group);
      if (items.length === 0) return "";
      return `
        <div class="pueblo-piece-group">
          <span class="pueblo-select-label">${PLAZA_ASSET_GROUP_LABELS[group]} · ${items.length}</span>
          <div class="pueblo-piece-row">${items.map(renderPieceCard).join("")}</div>
        </div>`;
    })
    .join("");

  const fresh = pieces.filter((row) => !row.isChange).length;
  const changed = pieces.length - fresh;
  const retiredBlock =
    retired.length === 0
      ? ""
      : `
    <div class="pueblo-retired">
      <span class="pueblo-select-label">Deja de estar</span>
      <div class="pueblo-retired-row">
        ${retired.map((row) => `<span class="pueblo-retired-chip">${row.label}</span>`).join("")}
      </div>
    </div>`;

  return `
    <div class="pueblo-upgrade-gallery">
      <div class="pueblo-upgrade-counts">
        <span class="pueblo-select-label">Lo que entra en el Nv. ${level + 1}</span>
        <span class="pueblo-count-badge is-new">${fresh} ${fresh === 1 ? "pieza nueva" : "piezas nuevas"}</span>
        ${changed > 0 ? `<span class="pueblo-count-badge is-change">${changed} ${changed === 1 ? "cambio" : "cambios"}</span>` : ""}
      </div>
      ${groups}
      ${retiredBlock}
    </div>`;
}

/** Barra de obra del nivel: cuántas de sus novedades están construidas. */
function renderBuildBar(
  level: PlazaLevel,
  progress: { built: number; total: number; complete: boolean },
): string {
  const pct = progress.total === 0 ? 100 : Math.round((progress.built / progress.total) * 100);
  return `
    <div class="pueblo-build-bar${progress.complete ? " is-complete" : ""}">
      <div
        class="pueblo-build-track"
        role="progressbar"
        aria-valuemin="0"
        aria-valuemax="${progress.total}"
        aria-valuenow="${progress.built}"
        aria-label="Muebles del Nv. ${level}"
      ><span style="width: ${pct}%"></span></div>
      <span class="pueblo-build-label">${progress.built} / ${progress.total} ${progress.total === 1 ? "pieza" : "piezas"}${progress.complete ? " · completo" : ""}</span>
    </div>`;
}

/** Tarjeta de una novedad del nivel, con su coste y su botón de construir.
 *  `own` son las construidas en este nivel: una pieza hecha que no está en
 *  `own` se conserva del nivel anterior y se marca «Heredada». */
function renderBuildCard(
  step: PlazaBuildStep,
  built: readonly string[],
  own: readonly string[],
  wood: number,
): string {
  const done = built.includes(step.id);
  const inherited = done && !own.includes(step.id);
  const affordable = wood >= step.cost;
  return `
    <article class="pueblo-build${done ? " is-built" : ""}" data-plaza-piece="${step.id}">
      <span class="pueblo-piece-thumb">
        <span class="pueblo-piece-fallback">${step.label}</span>
        <img data-plaza-thumb="${step.id}" alt="" loading="lazy" decoding="async" />
      </span>
      <div class="pueblo-build-info">
        <strong><span class="pueblo-build-code">${step.code}</span> ${step.label}${step.kind ? ` <span class="pueblo-build-kind is-${step.kind}">${step.kind === "cambia" ? "Cambia" : "Nuevo"}</span>` : ""}</strong>
        <span class="pueblo-build-qty">${step.qty}</span>
        <span class="pueblo-build-cost">${step.cost} madera</span>
      </div>
      ${
        done
          ? `<span class="pueblo-build-done${inherited ? " is-inherited" : ""}">${inherited ? "Heredada" : "Construida"}</span>`
          : `<button
              class="pueblo-build-action"
              type="button"
              data-plaza-build="${step.id}"
              aria-label="Construir ${step.label} por ${step.cost} de madera"
              ${affordable ? "" : "disabled"}
            >${affordable ? "Construir" : `Faltan ${step.cost - wood}`}</button>`
      }
    </article>`;
}

/** Paso al nivel siguiente: plegado, visual y con el botón de subir. */
function renderNextStep(
  level: PlazaLevel,
  step: NonNullable<ReturnType<typeof plazaUpgradeStep>>,
  progress: { built: number; total: number; complete: boolean },
  wood: number,
): string {
  const missing = step.cost === null ? null : step.cost - wood;
  const ready = missing !== null && missing <= 0;
  const canUpgrade = progress.complete && ready && !step.preview;
  const costLabel = step.preview
    ? "En diseño"
    : step.cost === null
      ? "Coste por definir"
      : `${step.cost} madera`;
  const status = step.preview
    ? `El Nv. ${step.to} está en preview: su diseño aún cambiará y la subida queda bloqueada.`
    : !progress.complete
      ? `Completa la obra del Nv. ${level}: ${progress.built} de ${progress.total}.`
      : step.cost === null
        ? "El coste de este nivel todavía no está decidido: el paso queda bloqueado."
        : ready
          ? `Nivel completo y ${wood} madera. Listo para subir.`
          : `Nivel completo. Tienes ${wood} madera: faltan ${missing}.`;
  const nextSteps = plazaBuildSteps(step.to).length;

  return `
    <details class="pueblo-next-step"${progress.complete ? " open" : ""}>
      <summary>
        <span class="pueblo-select-label">Siguiente</span>
        <strong>Nv. ${step.to} · ${step.name}</strong>
        <span class="pueblo-next-cost${step.cost === null ? " is-open" : ""}">${costLabel}</span>
      </summary>
      <div class="pueblo-next-body">
        <dl class="pueblo-select-facts">
          <div><dt>Coste</dt><dd>${step.preview ? "Madera · en diseño" : step.cost === null ? "Madera · por definir" : `${step.cost} madera`}</dd></div>
          <div><dt>Huella</dt><dd>${step.footprint} × ${step.footprint} → ${step.nextFootprint} × ${step.nextFootprint}</dd></div>
          <div><dt>Muebles del Nv. ${step.to}</dt><dd>${nextSteps} ${nextSteps === 1 ? "pieza" : "piezas"}</dd></div>
          <div><dt>Requisito</dt><dd>${progress.complete ? `Nv. ${level} completo` : `Faltan ${progress.total - progress.built} del Nv. ${level}`}</dd></div>
        </dl>
        ${renderUpgradeGallery(level)}
        <p class="pueblo-status ${canUpgrade ? "is-ready" : "is-short"}">${status}</p>
        <button class="pueblo-action" type="button" data-plaza-upgrade${canUpgrade ? "" : " disabled"}>
          Subir a Nv. ${step.to}
        </button>
      </div>
    </details>`;
}

function renderResumen(level: PlazaLevel, wood: number, built: readonly string[]): string {
  const spec = PLAZA_LEVELS[level];
  const side = spec.half * 2;
  const step = plazaUpgradeStep(level);
  const steps = plazaBuildSteps(level);
  const progress = plazaBuildProgress(level, built);
  const pending = steps.filter((item) => !built.includes(item.id));
  const pendingChips = progress.complete
    ? `<span>Todo construido</span>`
    : `${pending
        .slice(0, 4)
        .map((item) => `<span>${item.label}</span>`)
        .join("")}${pending.length > 4 ? `<span>+${pending.length - 4}</span>` : ""}`;
  const next = step
    ? `<span class="pueblo-next-name">Nv. ${step.to} · ${step.name}</span>
       <span class="pueblo-next-cost${step.preview || step.cost === null ? " is-open" : ""}">${step.preview ? "En diseño" : step.cost === null ? "Coste por definir" : `${step.cost} madera`}</span>
       ${renderNextPieces(level)}`
    : `<span class="pueblo-next-name">Plaza completa</span>
       <span class="pueblo-next-cost">Nv. ${MAX_PLAZA_LEVEL}</span>`;

  return `
    <div class="pueblo-level">
      <span class="pueblo-level-num">Nv. ${level}</span>
      <strong>${spec.name}</strong>
      <small>${side} × ${side} · 4 accesos · ${plazaHeightFact(spec)} de alto</small>
    </div>

    <div class="pueblo-select-group">
      <span class="pueblo-select-label">Muebles del Nv. ${level}</span>
      ${renderBuildBar(level, progress)}
      <div class="pueblo-adds">${pendingChips}</div>
    </div>

    <div class="pueblo-next-card">
      <span class="pueblo-select-label">Siguiente</span>
      ${next}
    </div>

    <dl class="pueblo-select-facts">
      <div><dt>Nivel</dt><dd>${level} / ${MAX_PLAZA_LEVEL}</dd></div>
      <div><dt>Huella</dt><dd>${side} × ${side}</dd></div>
      <div><dt>Altura</dt><dd>${plazaHeightFact(spec)}</dd></div>
      <div><dt>Madera disponible</dt><dd>${wood}</dd></div>
    </dl>
  `;
}

function renderSubir(
  level: PlazaLevel,
  wood: number,
  built: readonly string[],
  own: readonly string[],
  previousBuilt: readonly string[],
): string {
  const step = plazaUpgradeStep(level);
  const steps = plazaBuildSteps(level);
  const progress = plazaBuildProgress(level, built);
  const pendingCost = steps
    .filter((item) => !built.includes(item.id))
    .reduce((total, item) => total + item.cost, 0);
  const gallery =
    steps.length === 0
      ? `<p class="pueblo-upgrade-note">Este nivel no tiene ajuar que construir: su novedad es estructural y llega con la subida.</p>`
      : `<div class="pueblo-build-list">${steps
          .map((item) => renderBuildCard(item, built, own, wood))
          .join("")}</div>`;
  const carried =
    level > 1
      ? plazaUpgradeCarriedRows((level - 1) as PlazaLevel).filter((row) =>
          previousBuilt.includes(row.id),
        )
      : [];
  const retired =
    level > 1
      ? plazaUpgradeRetiredRows((level - 1) as PlazaLevel).filter((row) =>
          previousBuilt.includes(row.id),
        )
      : [];

  return `
    <div class="pueblo-upgrade">
      <div class="pueblo-upgrade-counts">
        <span class="pueblo-select-label">Muebles del Nv. ${level}</span>
        ${pendingCost > 0 ? `<span class="pueblo-count-badge is-new">${pendingCost} madera pendiente</span>` : ""}
        <span class="pueblo-count-badge">${progress.built} / ${progress.total} construidas</span>
      </div>
      ${renderBuildBar(level, progress)}
      ${gallery}
      ${
        carried.length > 0
          ? `<p class="pueblo-upgrade-note">Del Nv. ${level - 1} se conservan: ${carried.map((row) => row.label).join(", ")}.</p>`
          : ""
      }
      ${
        retired.length > 0
          ? `<p class="pueblo-upgrade-note">Del Nv. ${level - 1} no continúan: ${retired.map((row) => row.label).join(", ")}.</p>`
          : ""
      }
      ${
        step
          ? renderNextStep(level, step, progress, wood)
          : `<p class="pueblo-status is-ready">La plaza está al Nv. ${MAX_PLAZA_LEVEL}. No hay más pasos.</p>
             <p class="pueblo-upgrade-note">Los diez niveles están documentados; no se añaden variantes fuera de la tabla.</p>`
      }
    </div>
  `;
}

function renderNiveles(level: PlazaLevel, wood: number): string {
  const nodes: string[] = [];

  for (let node = 1; node <= MAX_PLAZA_LEVEL; node += 1) {
    const spec = PLAZA_LEVELS[node as PlazaLevel];
    const side = spec.half * 2;
    const entryCost = plazaEntryCost(node);
    const preview = plazaIsPreview(node);
    const notes = (PLAZA_LEVEL_NOTES[node] ?? []).slice(0, 2);
    const buildCount = plazaBuildSteps(node as PlazaLevel).length;
    let state: string;
    let label: string;
    let reason = "";

    if (node < level) {
      state = "is-done";
      label = "Hecho";
    } else if (node === level) {
      state = "is-now";
      label = "Ahora";
      reason = preview ? "Preview: diseño provisional" : "";
    } else if (preview) {
      state = "is-preview";
      label = "Preview";
      reason = "Diseño provisional";
    } else if (node === level + 1) {
      if (entryCost === null) {
        state = "is-locked";
        label = "Bloqueado";
        reason = "Coste por definir";
      } else if (entryCost > wood) {
        state = "is-locked";
        label = "Bloqueado";
        reason = `Faltan ${entryCost - wood} de madera`;
      } else {
        state = "is-next";
        label = "Disponible";
      }
    } else {
      state = "is-locked";
      label = "Bloqueado";
      reason = `Requiere Nv. ${node - 1}`;
    }

    const costText =
      node === 1
        ? "origen"
        : preview
          ? "en diseño"
          : entryCost === null
            ? "coste por definir"
            : `${entryCost} madera`;

    const added = plazaAssetRows(node as PlazaLevel).filter((row) => row.isNew);
    const thumbs =
      added.length === 0
        ? ""
        : `<div class="pueblo-node-thumbs">${added
            .slice(0, PIECE_NODE_LIMIT)
            .map(renderPieceThumb)
            .join("")}${added.length > PIECE_NODE_LIMIT ? `<span class="pueblo-node-more">+${added.length - PIECE_NODE_LIMIT}</span>` : ""}</div>`;

    nodes.push(`
      <li class="pueblo-node ${state}${preview ? " is-preview" : ""}">
        <span class="pueblo-node-mark">${node}</span>
        <div class="pueblo-node-card">
          <div class="pueblo-node-head">
            <strong>Nv. ${node} · ${spec.name}</strong>
            <span class="pueblo-node-state">${label}</span>
          </div>
          <span class="pueblo-node-meta">${side} × ${side} · ${costText} · ${buildCount} ${buildCount === 1 ? "mueble" : "muebles"}</span>
          ${thumbs}
          ${node <= level + 1 ? `<div class="pueblo-node-adds">${notes.map((note) => `<span>${note}</span>`).join("")}</div>` : ""}
          ${reason ? `<span class="pueblo-node-reason">${reason}</span>` : ""}
        </div>
      </li>
    `);
  }

  return `
    <div class="pueblo-legend">
      <span><i class="is-done"></i>Hecho</span>
      <span><i class="is-now"></i>Ahora</span>
      <span><i class="is-next"></i>Disponible</span>
      <span><i class="is-preview"></i>Preview</span>
      <span><i class="is-locked"></i>Bloqueado</span>
    </div>

    <div class="pueblo-source">
      <strong>El desfiladero · +8 madera</strong>
      <span>La única entrada de madera decidida: por partida completada.</span>
    </div>

    <ol class="pueblo-tree" aria-label="Diez niveles de la plaza">${nodes.join("")}</ol>
  `;
}

export function renderPlazaPanelBody(
  level: number,
  wood: number,
  tab: PlazaPanelTab,
  built: readonly string[] = [],
  own: readonly string[] = built,
  previousBuilt: readonly string[] = built,
): string {
  const current = clampPlazaLevel(level);
  if (tab === "subir") return renderSubir(current, wood, built, own, previousBuilt);
  if (tab === "niveles") return renderNiveles(current, wood);
  return renderResumen(current, wood, built);
}
