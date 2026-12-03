/**
 * Fichas del escenario: la columna lateral (`ficha`) y el panel de laboratorio
 * (`under-stage`) de cada sección, incluida la del colono con sus clases y
 * animaciones.
 */
import { el, state } from "../estado.js";
import { COLONO_ANIMS, COLONO_KINDS } from "../datos/colonos.js";
import { SECTIONS } from "../datos/secciones.js";

export function colonoKindData() {
  return COLONO_KINDS.find((kind) => kind.id === state.colonoKind) ?? COLONO_KINDS[1];
}

// Asset de la herramienta dentro de su casilla, no en el escenario.
function toolShot(kind) {
  if (kind.id === "base") {
    return `<span class="pose-file">Sin asset · no lleva herramienta</span>`;
  }
  const shot = state.toolShots[kind.id];
  const image = shot
    ? `<img class="pose-tool" src="${shot}" alt="${kind.tool}" width="256" height="256" />`
    : `<span class="pose-tool is-loading">Cargando…</span>`;
  return `${image}<span class="pose-file">${kind.asset}</span>`;
}

const ROWS = {
  colono: () => {
    const kind = colonoKindData();
    return [
      ["Tipo", kind.label],
      ["Vestimenta", kind.outfit],
      ["Tocado", kind.head],
      ["Herramienta", kind.tool],
      ["Trabajo", kind.job],
      ["Gesto", kind.gesture],
      ["Escala", kind.size],
      ["Animación", "idle / andar / trabajar / caer / aterrizar / celebrar / sentado"],
      ["Transición", "0,2 s"],
      ["Aterrizaje", "0,22 s"],
    ];
  },
  pico: () => [
    ["Autor", "Kay Lousberg"],
    ["Licencia", "CC0 1.0"],
    ["BBox", state.picoBBox],
    ["Material", state.picoMaterials],
    ["Formato", "GLTF + atlas"],
    ["Escala juego", "0,70"],
    ["Draw calls", "1 instancia"],
  ],
  silueta: () => [
    ["Caja", "64 × 64 px"],
    ["Tinta", `${state.sil.width} × ${state.sil.height}`],
    ["Píxeles", state.sil.pixels],
    ["Caja usada", `${state.sil.percent}%`],
    ["Fondo", "hueso"],
    ["Criterio", "casco + pico"],
  ],
  cien: () => [
    ["Agentes", "100"],
    ["CPU / frame", state.bench.cpu],
    ["rAF", state.bench.fps],
    ["Frames", state.bench.frames],
    ["Alcance", "sin mundo"],
    ["Mínimo", "60 fps"],
  ],
};

export function buildFicha(id) {
  const section = SECTIONS[id];
  if (!section?.ficha || !ROWS[id]) return "";
  if (id === "colono") {
    const kind = colonoKindData();
    const rows = ROWS[id]()
      .map(
        ([label, value]) =>
          `<div class="ficha-row"><dt>${label}</dt><dd>${value}</dd></div>`,
      )
      .join("");
    const toolLink = kind.id === "miner"
      ? `<div class="ficha-foot"><p>Herramienta del minero · <a class="text-link" href="#pico" data-pico-link>Ver pico 1:1</a>.</p></div>`
      : "";
    return `
      <div class="ficha-top">
        <span class="eyebrow">Ficha · ${kind.label}</span>
        <h2>Silueta A</h2>
        <p>${kind.head}, ${kind.hands} ${kind.id === "base" ? "y sin herramienta" : `y ${kind.tool.split(" · ")[0].toLowerCase()}`}. Solo hace su trabajo: ${kind.job.toLowerCase()}.</p>
      </div>
      <dl>${rows}</dl>
      ${toolLink}
      <div class="ficha-foot"><p>Los assets están registrados en documentacion/assets.md; el casco y la lámpara son geometría propia.</p></div>
    `;
  }
  const rows = ROWS[id]()
    .map(
      ([label, value, accent]) =>
        `<div class="ficha-row"><dt>${label}</dt><dd${accent ? ' class="is-accent"' : ""}>${value}</dd></div>`,
    )
    .join("");
  const foot = section.ficha.foot
    ? `<div class="ficha-foot"><p>${section.ficha.foot}</p></div>`
    : "";
  return `
    <div class="ficha-top">
      <span class="eyebrow">${section.ficha.kicker}</span>
      <h2>${section.ficha.title}</h2>
      <p>${section.ficha.note}</p>
    </div>
    <dl>${rows}</dl>
    ${foot}
  `;
}

export function buildUnder(id) {
  if (id === "colono") {
    const kind = colonoKindData();
    if (state.colonoTab === "animaciones") {
      return `
        <div class="colono-anims" role="group" aria-label="Animaciones del Freeming">
          ${COLONO_ANIMS.map((anim) => `
            <button class="colono-anim${anim.id === state.colonoAnim ? " is-active" : ""}" type="button" data-colono-anim="${anim.id}" aria-pressed="${anim.id === state.colonoAnim}">
              <strong>${anim.label}</strong>
              <span>${anim.note}</span>
            </button>`).join("")}
        </div>
        <p class="lab-note">La clase activa es <strong>${kind.label}</strong>; su traje y su herramienta salen de ella. La animación se resuelve en la vista: <strong>Caer</strong> y <strong>Aterrizar</strong> encadenan el squash de 0,22 s; <strong>Celebrar</strong> dura 1,8 s; <strong>Sentado</strong> es la pose del idle en el pueblo.</p>
      `;
    }
    return `
      <div class="colono-classes" role="group" aria-label="Clases de Freeming">
        ${COLONO_KINDS.map((item) => `
          <button class="colono-class${item.id === kind.id ? " is-active" : ""}" type="button" data-colono-kind="${item.id}" aria-pressed="${item.id === kind.id}">
            <span class="colono-class-top"><strong>${item.label}</strong><span>${item.job}</span></span>
            <span class="colono-class-tool">${item.tool}</span>
            <span class="colono-class-outfit">${item.outfit}</span>
            <span class="colono-class-headwear">${item.head}</span>
            ${item.id === "base" ? "" : `<span class="colono-class-shot">${toolShot(item)}</span>`}
          </button>`).join("")}
      </div>
      <p class="lab-note">Cinco clases con el mismo cuerpo y la misma vista; la base no lleva herramienta. Elige una clase: el escenario, la ficha y la vista de animaciones usan su traje.</p>
    `;
  }
  if (id === "pico") {
    return `
      <div class="readout"><span>BBox</span><strong>${state.picoBBox}</strong><span>Material</span><strong>${state.picoMaterials}</strong><span>Escala</span><strong>1:1</strong></div>
      <p class="lab-note">Arrastra el modelo para girarlo; el auto-giro se controla desde el escenario. En juego mide 0,70 de alto y se instancia una sola vez.</p>
    `;
  }
  if (id === "silueta") {
    return `
      <div class="readout"><span>Tinta</span><strong>${state.sil.width} × ${state.sil.height}</strong><span>Píxeles</span><strong>${state.sil.pixels}</strong><span>Caja usada</span><strong>${state.sil.percent}%</strong></div>
      <p class="lab-note">Lectura esperada: figura alta, casco con badana, lámpara y pico por encima del hombro. La cabeza curva ya no se confunde con un brazo.</p>
    `;
  }
  if (id === "cien") {
    return `
      <div class="readout"><span>CPU / frame</span><strong class="live">${state.bench.cpu}</strong><span>rAF</span><strong>${state.bench.fps}</strong><span>Frames</span><strong>${state.bench.frames}</strong><span>Estado</span><strong>${state.bench.status}</strong></div>
      <p class="lab-note">Misma vista de D2/D2b, 100 agentes con el pico KayKit. No incluye el mundo del nivel, que ya se dibuja aparte con instancing.</p>
    `;
  }
  return "";
}

/** Repinta ficha y panel de las secciones que dependen de datos cargados. */
export function refreshActive() {
  if (state.active === "pico" || state.active === "silueta" || state.active === "cien") {
    el.ficha.innerHTML = buildFicha(state.active);
    el.under.innerHTML = buildUnder(state.active);
  }
}
