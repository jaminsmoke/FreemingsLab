/** Paleta del kit: copia el hex de cada muestra y lo avisa junto a la paleta. */
import { el } from "../estado.js";

export function initKitPalette() {
  document.querySelectorAll("[data-hex]").forEach((button) => {
    button.addEventListener("click", async () => {
      const hex = button.dataset.hex;
      try {
        await navigator.clipboard?.writeText(hex);
        el.copyNote.textContent = `Copiado ${hex}`;
      } catch {
        el.copyNote.textContent = hex;
      }
      window.setTimeout(() => {
        el.copyNote.textContent = "";
      }, 2200);
    });
  });
}
