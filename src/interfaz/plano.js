/**
 * Plano cenital de la sección 01. Las cotas salen de las constantes del pueblo
 * (plano, meseta, plaza y niveles), no de números escritos en el HTML.
 */
import { el } from "../estado.js";
import { PLAZA_LEVELS } from "../nivel/plaza/index.ts";
import {
  PUEBLO_ESCARPE_STEP,
  PUEBLO_ESCARPE_TOP,
  PUEBLO_GROUND,
  PUEBLO_MESA_HALF,
  PUEBLO_PLAZA_RADIUS,
  PUEBLO_PLAZA_Y,
} from "../datos/pueblo.js";

export function renderGridPlan() {
  const size = PUEBLO_GROUND.size;
  const floor = PUEBLO_PLAZA_Y;
  const mesaSide = PUEBLO_MESA_HALF * 2;

  // Las viñetas de la tarjeta leen las mismas constantes que el plano.
  if (el.planSize) el.planSize.textContent = `Plano del pueblo: ${size} × ${size} celdas.`;
  if (el.planMesa) {
    el.planMesa.textContent = `Meseta llana de ${mesaSide} × ${mesaSide} a ${floor}; la plaza va en el centro.`;
  }
  if (el.planEscarpe) {
    el.planEscarpe.textContent = `Escarpe a pasos de ${PUEBLO_ESCARPE_STEP} hasta ${PUEBLO_ESCARPE_TOP}, con repisas llanas.`;
  }

  const svg = el.gridPlan;
  if (!svg || svg.childElementCount > 0) return;
  const plazaSide = PUEBLO_PLAZA_RADIUS * 2;
  const plazaMaxSide =
    Math.max(...Object.values(PLAZA_LEVELS).map((level) => level.half)) * 2;

  // Lienzo de 360: el plano ocupa 340 y deja margen para las cotas.
  const origin = 10;
  const span = 340;
  const centre = origin + span / 2;
  const k = span / size;
  const square = (cells) => {
    const side = cells * k;
    return { x: centre - side / 2, y: centre - side / 2, w: side, h: side };
  };
  const mesa = square(mesaSide);
  const plaza = square(plazaSide);
  const plazaMax = square(plazaMaxSide);

  const grid = [];
  for (let cells = 20; cells < size; cells += 20) {
    const p = (origin + cells * k).toFixed(1);
    grid.push(`M${p} ${origin}V${origin + span}`, `M${origin} ${p}H${origin + span}`);
  }

  const mesaLabelY = (mesa.y - 6).toFixed(1);
  const plazaLabelX = (mesa.x + mesa.w + 12).toFixed(1);
  const plazaLabelY = (mesa.y + 26).toFixed(1);

  svg.setAttribute(
    "aria-label",
    `Planta del pueblo: plano de ${size} por ${size} celdas, meseta de ${mesaSide} por ${mesaSide} y plaza de ${plazaSide} por ${plazaSide} en el centro`,
  );
  svg.innerHTML = `
    <rect class="plan-plane" x="${origin}" y="${origin}" width="${span}" height="${span}" />
    <path class="plan-grid" d="${grid.join("")}" />
    <path class="plan-axis" d="M${centre} ${centre}H${origin + span - 6}M${centre} ${centre}V${origin + span - 6}" />
    <rect class="plan-mesa" x="${mesa.x}" y="${mesa.y}" width="${mesa.w}" height="${mesa.h}" />
    <rect class="plan-plaza-max" x="${plazaMax.x}" y="${plazaMax.y}" width="${plazaMax.w}" height="${plazaMax.h}" />
    <rect class="plan-plaza" x="${plaza.x}" y="${plaza.y}" width="${plaza.w}" height="${plaza.h}" />
    <text class="plan-label plan-label-strong" x="${origin + 4}" y="${origin + 18}">PLANO ${size} × ${size}</text>
    <text class="plan-label" x="${centre}" y="${mesaLabelY}" text-anchor="middle">MESETA ${mesaSide} × ${mesaSide} · A ${floor}</text>
    <path class="plan-leader" d="M${plaza.x + plaza.w} ${plaza.y}L${Number(plazaLabelX) - 4} ${Number(plazaLabelY) - 2}" />
    <text class="plan-label" x="${plazaLabelX}" y="${plazaLabelY}">PLAZA ${plazaSide} × ${plazaSide}</text>
    <text class="plan-label plan-axis-label" x="${origin + span - 4}" y="${centre + 16}" text-anchor="end">X</text>
    <text class="plan-label plan-axis-label" x="${centre + 12}" y="${origin + span - 2}">Z</text>
  `;
}
