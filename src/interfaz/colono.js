/**
 * Panel del colono: repinta ficha, laboratorio y escenario según la clase y la
 * animación activas, y atiende los clics de clases y animaciones.
 */
import { el, state } from "../estado.js";
import { COLONO_ANIMS, COLONO_KINDS } from "../datos/colonos.js";
import { buildFicha, buildUnder } from "./fichas.js";
import { resetColonoView } from "../escenas/colono.js";
import { hideAnimStool, resetAnimations } from "../escenas/animaciones.js";
import { renderStage } from "../escenas/indice.js";

/** Rehace ficha, panel y escenario del colono según la clase y la pestaña activas. */
export function refreshColono() {
  if (state.active !== "colono") return;
  const kind = COLONO_KINDS.find((item) => item.id === state.colonoKind) ?? COLONO_KINDS[1];
  const anims = state.colonoTab === "animaciones";
  el.ficha.innerHTML = buildFicha("colono");
  el.under.innerHTML = buildUnder("colono");
  el.stageLabel.textContent = `${anims ? "Animaciones" : "Clases"} · ${kind.label}`;
  el.stageSub.textContent = `${anims ? "estados de la vista" : kind.tool} · escala de juego`;
  if (anims) {
    // El taburete no debe quedar visible al cambiar de animación.
    if (state.colonoAnim !== "sit") hideAnimStool();
    // No se reinicia al pasar de «Sentado» a otra pose: así se ve levantarse.
    // Solo se limpian los estados que necesitan empezar de cero.
    if (
      state.colonoAnim === "fall" ||
      state.colonoAnim === "land" ||
      state.colonoAnim === "celebrate"
    ) {
      resetAnimations();
    }
    if (state.colonoAnim === "land") state.animLandAt = state.clockMs;
  } else {
    resetColonoView();
  }
  renderStage();
}

el.under.addEventListener("click", (event) => {
  const kindButton = event.target.closest("[data-colono-kind]");
  if (kindButton) {
    const id = kindButton.getAttribute("data-colono-kind");
    if (!COLONO_KINDS.some((kind) => kind.id === id)) return;
    state.colonoKind = id;
    state.colonoAnim = "idle";
    state.clockMs = 0;
    refreshColono();
    return;
  }
  const animButton = event.target.closest("[data-colono-anim]");
  if (!animButton) return;
  const anim = animButton.getAttribute("data-colono-anim");
  if (!COLONO_ANIMS.some((item) => item.id === anim)) return;
  const wasSit = state.colonoAnim === "sit";
  state.colonoAnim = anim;
  state.animLandAt = state.clockMs;
  if (anim === "sit" && !wasSit) state.animSitAt = state.clockMs;
  refreshColono();
});
