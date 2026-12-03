/**
 * Pinta las capturas anotadas dentro de `[data-captura]`.
 *
 * La imagen es la huella visual que compara el test de Playwright; los
 * números y la leyenda viven en HTML para poder cambiar el texto sin tocar
 * el PNG.
 */
import { CAPTURAS } from "../datos/capturas.js";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderFigure(data) {
  const marks = data.marks ?? [];
  return `
    <figure class="shot shot--${escapeHtml(data.size ?? "wide")}">
      <div class="shot-visual">
        <div class="shot-frame">
          <div class="shot-canvas">
            <img
              src="${escapeHtml(data.src)}"
              alt="${escapeHtml(data.alt)}"
              width="${data.width}"
              height="${data.height}"
              loading="lazy"
              decoding="async"
            />
            ${marks
              .map(
                (mark) =>
                  `<span class="shot-mark" style="--x:${mark.x}%;--y:${mark.y}%" aria-hidden="true">${escapeHtml(mark.n)}</span>`,
              )
              .join("")}
          </div>
        </div>
        <figcaption class="shot-caption">${escapeHtml(data.caption)}</figcaption>
      </div>
      <ol class="shot-legend">
        ${marks
          .map(
            (mark) => `
              <li>
                <span class="shot-num" aria-hidden="true">${escapeHtml(mark.n)}</span>
                <span><strong>${escapeHtml(mark.title)}</strong> ${escapeHtml(mark.text)}</span>
              </li>`,
          )
          .join("")}
      </ol>
      ${data.note ? `<p class="shot-note">${escapeHtml(data.note)}</p>` : ""}
    </figure>
  `;
}

export function initCapturas() {
  document.querySelectorAll("[data-captura]").forEach((mount) => {
    const data = CAPTURAS[mount.dataset.captura];
    if (!data) return;
    mount.innerHTML = renderFigure(data);
  });
}
