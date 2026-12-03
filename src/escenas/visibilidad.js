/**
 * Visibilidad de los escenarios del pueblo. Cada canvas se dibuja solo cuando
 * su escenario está en pantalla; la comprobación va por fotograma —dos rects,
 * sin observers ni estados que se queden desfasados—, así que al volver a la
 * vista el dibujo se reanuda solo. El margen de 120 px evita que el canvas
 * aparezca en blanco al asomarse.
 */
import { el } from "../estado.js";

export const visible = { plaza: false, ground: false };

const STAGE_MARGIN = 120;

function stageOnScreen(node) {
  if (!node) return false;
  const rect = node.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return false;
  return rect.bottom > -STAGE_MARGIN && rect.top < window.innerHeight + STAGE_MARGIN;
}

export function refreshStageVisibility() {
  visible.plaza = !el.plazaPanel.hidden && stageOnScreen(el.plazaStage);
  visible.ground = !el.groundPanel.hidden && stageOnScreen(el.groundStage);
}
