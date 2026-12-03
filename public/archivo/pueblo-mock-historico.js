/**
 * Mock 2D del pueblo: solo la plaza nace despierta.
 * El resto del plano ya está construido debajo de la niebla y se abre
 * despejando caminos con rescates y materiales. No toca el juego ni la simulación.
 */

import {
  INITIAL_PUEBLO_RESOURCES,
  PUEBLO_RESOURCES,
} from "/src/game/pueblo/resources.ts";

const ORDER = ["plaza", "hogar", "taller", "cantera"];
const RES = Object.fromEntries(
  PUEBLO_RESOURCES.map((resource) => [resource.id, resource]),
);
const RANKS = { 1: "Refugio", 2: "Hogar", 3: "Taller", 4: "Cantera" };

const CAPS = {
  senal: "Señal de giro",
  pico: "Pico",
  martillo: "Martillo",
  pala: "Pala",
  piedra: "Piedra bruta",
  "piedra-labrada": "Piedra labrada",
};

const BUILDINGS = {
  plaza: {
    name: "Plaza de la hoguera",
    kind: "Centro",
    blurb: "El único fuego despierto. Reúne a los rescatados y abre las señales de giro.",
    crewMax: 2,
    unlock: null,
    levels: [
      {
        level: 1,
        title: "Plaza construida",
        effect: "Hoguera, cuatro accesos y sitio para rodearla.",
      },
    ],
  },
  hogar: {
    name: "Hogar",
    kind: "Población",
    blurb: "Las camas que aún duermen bajo la niebla. Abre el cupo del pueblo.",
    crewMax: 2,
    unlock: {
      rescues: 3,
      cost: { madera: 6, piedra: 2 },
      title: "Cupo 10",
      effect: "Despeja el camino y abre cuatro camas más.",
      capacity: 10,
    },
    levels: [
      { level: 1, title: "Cupo 10", effect: "Diez Freemings en el pueblo." },
      {
        level: 2,
        cost: { madera: 12, piedra: 6, musgo: 2 },
        title: "Cupo 14",
        effect: "Cuatro camas más.",
        capacity: 14,
      },
    ],
  },
  taller: {
    name: "Taller",
    kind: "Herramientas",
    blurb: "El banco de trabajo, cerrado por un derrumbe. Abre los verbos de guiado.",
    crewMax: 2,
    unlock: {
      rescues: 6,
      requires: "hogar",
      cost: { madera: 10, piedra: 6, musgo: 2 },
      title: "Pico",
      effect: "Despeja el camino y abre el pico: cavar túneles rectos.",
      unlock: "pico",
    },
    levels: [
      { level: 1, title: "Pico", effect: "Cavar túneles rectos de dos bloques." },
      {
        level: 2,
        cost: { madera: 16, piedra: 10, musgo: 4 },
        title: "Martillo",
        effect: "Escaleras y peldaños para subir.",
        unlock: "martillo",
      },
      {
        level: 3,
        cost: { madera: 12, piedra: 14, musgo: 8 },
        title: "Pala",
        effect: "Rampas y túneles descendentes.",
        unlock: "pala",
      },
    ],
  },
  cantera: {
    name: "Cantera",
    kind: "Materiales",
    blurb: "La cantera sigue tapada. Corta la piedra del botín y la convierte en piezas.",
    crewMax: 2,
    unlock: {
      rescues: 9,
      requires: "taller",
      cost: { madera: 8, piedra: 10, musgo: 4 },
      title: "Piedra bruta",
      effect: "Despeja el camino y abre la piedra como material de obra.",
      unlock: "piedra",
    },
    levels: [
      { level: 1, title: "Piedra bruta", effect: "Piedra para obra pesada." },
      {
        level: 2,
        cost: { madera: 8, piedra: 20, musgo: 6 },
        title: "Piedra labrada",
        effect: "Puentes y escaleras de piedra.",
        unlock: "piedra-labrada",
      },
    ],
  },
};

const INITIAL = {
  selected: "plaza",
  tab: "3d",
  showPlan: false,
  puebloLevel: 1,
  rescues: 2,
  resources: { ...INITIAL_PUEBLO_RESOURCES },
  population: 4,
  capacity: 6,
  buildings: {
    plaza: { level: 1, crew: 1 },
    hogar: { level: 0, crew: 0 },
    taller: { level: 0, crew: 0 },
    cantera: { level: 0, crew: 0 },
  },
  capabilities: ["senal"],
};

const el = {
  panel: document.getElementById("pueblo-panel"),
  res: document.getElementById("pueblo-res"),
  res3d: document.getElementById("pueblo-3d-res"),
  level: document.getElementById("pueblo-level"),
  side: document.getElementById("pueblo-side"),
  note: document.getElementById("pueblo-note"),
  map: document.getElementById("pueblo-map"),
  scene3d: document.getElementById("pueblo-3d"),
  expeditions: document.getElementById("pueblo-expeditions"),
  roadmap: document.getElementById("pueblo-roadmap"),
};

let state = clone(INITIAL);
let noteTimer = 0;

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function isUnlocked(key) {
  return state.buildings[key].level > 0;
}

function crewUsed() {
  return ORDER.reduce(
    (total, key) => total + (isUnlocked(key) ? state.buildings[key].crew : 0),
    0,
  );
}

function freeCrew() {
  return state.population - crewUsed();
}

function nextFor(key) {
  const building = BUILDINGS[key];
  if (!isUnlocked(key)) return { ...building.unlock, level: 1, isUnlock: true };
  return building.levels.find((entry) => entry.level === state.buildings[key].level + 1) ?? null;
}

function requirementMet(key) {
  const unlock = BUILDINGS[key].unlock;
  if (!unlock) return true;
  if (state.rescues < unlock.rescues) return false;
  if (unlock.requires && !isUnlocked(unlock.requires)) return false;
  return true;
}

function missingCost(cost) {
  return Object.entries(cost).filter(([resource, amount]) => state.resources[resource] < amount);
}

function costChips(cost) {
  const entries = Object.entries(cost).filter(([, amount]) => amount > 0);
  if (entries.length === 0) return `<p class="cost-free">Sin coste de materiales.</p>`;
  return `<div class="cost-list">${entries
    .map(([resource, amount]) => {
      const missing = state.resources[resource] < amount;
      return `<span class="cost-chip${missing ? " is-missing" : ""}"><i style="--res: ${RES[resource].color}"></i>${resource} ${amount}</span>`;
    })
    .join("")}</div>`;
}

function setNote(text) {
  if (!el.note) return;
  el.note.textContent = text;
  el.note.classList.add("is-visible");
  window.clearTimeout(noteTimer);
  noteTimer = window.setTimeout(() => el.note.classList.remove("is-visible"), 4200);
}

function grant(capability) {
  if (capability && !state.capabilities.includes(capability)) {
    state.capabilities.push(capability);
  }
}

function blueprints() {
  const items = ORDER.flatMap((key) =>
    BUILDINGS[key].levels
      .filter((entry) => entry.unlock)
      .map((entry) => ({ key, entry })),
  );
  return `
    <div class="pueblo-blueprints">
      <span class="eyebrow">Planos · ${state.capabilities.length} abiertos</span>
      <ul>
        ${items
          .map(({ key, entry }) => {
            const done = state.buildings[key].level >= entry.level;
            return `<li class="${done ? "is-done" : "is-locked"}"><span>${done ? "✓" : "·"}</span><p><strong>${CAPS[entry.unlock] ?? entry.title}</strong><small>${BUILDINGS[key].name} · Nv. ${entry.level}</small></p></li>`;
          })
          .join("")}
      </ul>
    </div>`;
}

function lockReason(key) {
  const unlock = BUILDINGS[key].unlock;
  if (!requirementMet(key)) {
    return state.rescues < unlock.rescues ? "Faltan rescates" : `Falta el ${BUILDINGS[unlock.requires].name}`;
  }
  return missingCost(unlock.cost).length ? "Faltan materiales" : "";
}

function buildLockedDetail(key) {
  const building = BUILDINGS[key];
  const unlock = building.unlock;
  const reason = lockReason(key);
  const progress = Math.min(100, Math.round((state.rescues / unlock.rescues) * 100));
  return `
    <span class="eyebrow">Ficha · Bajo la niebla</span>
    <h2>${building.name}</h2>
    <p class="pueblo-blurb">${building.blurb}</p>
    <div class="pueblo-lock">
      <span class="eyebrow">Camino cortado</span>
      <p>Se abre con <strong>${unlock.rescues} rescates</strong>${
        unlock.requires ? ` y el ${BUILDINGS[unlock.requires].name} despierto` : ""
      }.</p>
      <div class="pueblo-progress"><span>Rescates</span><strong>${state.rescues} / ${unlock.rescues}</strong></div>
      <div class="pueblo-progress-bar"><i style="--progress: ${progress}%"></i></div>
      <p class="pueblo-unlock-effect"><strong>${unlock.title}</strong> · ${unlock.effect}</p>
      ${costChips(unlock.cost)}
      <button class="btn primary" type="button" data-pueblo-unlock="${key}" ${reason ? "disabled" : ""}>${
        reason || "Despejar camino"
      }</button>
      ${
        reason
          ? `<p class="pueblo-reason">${
              reason === "Faltan rescates"
                ? "Trae Freemings en una expedición de reclutamiento."
                : reason === "Faltan materiales"
                  ? "El botín sale de una expedición de recursos."
                  : `Primero hay que abrir el ${BUILDINGS[unlock.requires].name}.`
            }</p>`
          : ""
      }
    </div>
    ${blueprints()}`;
}

function buildUnlockedDetail(key) {
  const building = BUILDINGS[key];
  const current = state.buildings[key];
  const level = current.level;
  const own = building.levels.find((entry) => entry.level === level);
  const next = nextFor(key);
  const missing = next ? missingCost(next.cost) : [];
  const reason = !next
    ? ""
    : current.crew < 1
      ? "Asigna un Freeming"
      : missing.length
        ? "Faltan materiales"
        : "";

  return `
    <span class="eyebrow">Ficha · ${building.kind}</span>
    <h2>${building.name}</h2>
    <p class="pueblo-blurb">${building.blurb}</p>
    <div class="pueblo-stat"><span>Nivel</span><strong>${level} / ${building.levels.length}</strong></div>
    <div class="pueblo-stat">
      <span>Freemings</span>
      <div class="crew-controls" role="group" aria-label="Freemings asignados">
        <button type="button" data-crew-delta="-1" data-building="${key}" ${
          current.crew <= 0 ? "disabled" : ""
        } aria-label="Retirar un Freeming">−</button>
        <strong>${current.crew} / ${building.crewMax}</strong>
        <button type="button" data-crew-delta="1" data-building="${key}" ${
          current.crew >= building.crewMax || freeCrew() <= 0 ? "disabled" : ""
        } aria-label="Asignar un Freeming">+</button>
      </div>
    </div>
    <div class="pueblo-now">
      <span class="eyebrow">Ahora</span>
      <strong>${own.title}</strong>
      <p>${own.effect}</p>
    </div>
    ${
      next
        ? `<div class="pueblo-next">
            <span class="eyebrow">Siguiente · Nv. ${next.level}</span>
            <strong>${next.title}</strong>
            <p>${next.effect}</p>
            ${costChips(next.cost)}
            <button class="btn primary pueblo-upgrade" type="button" data-upgrade="${key}" ${
              reason ? "disabled" : ""
            }>${reason || "Mejorar"}</button>
            ${
              reason
                ? `<p class="pueblo-reason">${
                    reason === "Asignar un Freeming"
                      ? "Un edificio necesita al menos 1 Freeming para mejorar."
                      : "Consigue el botín en una expedición de recursos."
                  }</p>`
                : ""
            }
          </div>`
        : `<p class="pueblo-max">Nivel máximo del mock.</p>`
    }
    ${blueprints()}`;
}

function renderResources() {
  const resourceChips = Object.entries(RES).map(
    ([key, meta]) =>
      `<span class="res-chip"><i style="--res: ${meta.color}"></i>${meta.label} <strong>${state.resources[key]}</strong></span>`,
  );
  const chips = [...resourceChips];
  chips.push(
    `<span class="res-chip is-rescues"><i style="--res: var(--turquoise)"></i>Rescates <strong>${state.rescues}</strong></span>`,
  );
  chips.push(
    `<span class="res-chip is-people"><i style="--res: var(--bone)"></i>Freemings <strong>${state.population} / ${state.capacity}</strong><small>${freeCrew()} libres</small></span>`,
  );
  el.res.innerHTML = chips.join("");
  if (el.res3d) el.res3d.innerHTML = resourceChips.join("");
}

function renderNodes() {
  document.querySelectorAll("#pueblo-panel .pueblo-node").forEach((node) => {
    const key = node.dataset.building;
    const selected = key === state.selected;
    const unlocked = isUnlocked(key);
    const building = state.buildings[key];
    node.classList.toggle("is-selected", selected);
    node.classList.toggle("is-locked", !unlocked);
    node.setAttribute("aria-pressed", String(selected));
    node.setAttribute(
      "aria-label",
      `${BUILDINGS[key].name}, ${unlocked ? `nivel ${building.level}` : "bloqueado"}`,
    );
    const meta = node.querySelector("[data-node-meta]");
    if (meta) {
      meta.textContent = unlocked
        ? `Nv. ${building.level} · ${building.crew} ${building.crew === 1 ? "colono" : "colonos"}`
        : "Bajo la niebla";
    }
  });

  document.querySelectorAll("[data-fog]").forEach((fog) => {
    fog.classList.toggle("is-lifted", isUnlocked(fog.dataset.fog));
  });
  document.querySelectorAll("[data-path]").forEach((path) => {
    path.classList.toggle("is-open", isUnlocked(path.dataset.path));
  });
}

function render() {
  if (!el.panel || !el.res || !el.level || !el.side || !el.map || !el.expeditions) return;
  el.level.textContent = `Pueblo Nv. ${state.puebloLevel} · ${RANKS[state.puebloLevel] ?? "Refugio"}`;
  renderResources();
  renderNodes();
  el.map.classList.toggle("is-revealed", state.showPlan);
  el.side.innerHTML = isUnlocked(state.selected)
    ? buildUnlockedDetail(state.selected)
    : buildLockedDetail(state.selected);
}

function setTab(tab) {
  state.tab = tab;
  document.querySelectorAll("[data-pueblo-tab]").forEach((button) => {
    const active = button.dataset.puebloTab === tab;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });
  if (el.map) el.map.hidden = tab !== "plano";
  if (el.scene3d) el.scene3d.hidden = tab !== "3d";
  if (el.expeditions) el.expeditions.hidden = tab !== "expediciones";
  if (el.roadmap) el.roadmap.hidden = tab !== "roadmap";
  el.panel?.classList.toggle("is-roadmap", tab === "roadmap");
  el.panel?.dispatchEvent(new CustomEvent("pueblo:tab", { detail: tab }));
}

function syncPlanButton() {
  const button = el.panel?.querySelector("[data-pueblo-plan]");
  if (!button) return;
  button.textContent = state.showPlan ? "Ocultar mapa" : "Ver mapa completo";
  button.setAttribute("aria-pressed", String(state.showPlan));
}

function changeCrew(key, delta) {
  if (!isUnlocked(key)) return;
  const building = state.buildings[key];
  if (delta > 0 && (building.crew >= BUILDINGS[key].crewMax || freeCrew() <= 0)) return;
  if (delta < 0 && building.crew <= 0) return;
  building.crew += delta;
  render();
}

function unlockBuilding(key) {
  if (isUnlocked(key) || !requirementMet(key)) return;
  const unlock = BUILDINGS[key].unlock;
  if (missingCost(unlock.cost).length) return;
  for (const [resource, amount] of Object.entries(unlock.cost)) {
    state.resources[resource] -= amount;
  }
  state.buildings[key].level = 1;
  state.buildings[key].crew = 0;
  if (unlock.capacity) state.capacity = unlock.capacity;
  grant(unlock.unlock);
  state.puebloLevel += 1;
  setNote(`${BUILDINGS[key].name} despejado · Pueblo Nv. ${state.puebloLevel} — ${unlock.title}`);
  render();
}

function upgradeBuilding(key) {
  if (!isUnlocked(key)) return;
  const next = nextFor(key);
  if (!next || state.buildings[key].crew < 1) return;
  if (missingCost(next.cost).length) return;
  for (const [resource, amount] of Object.entries(next.cost)) {
    state.resources[resource] -= amount;
  }
  state.buildings[key].level = next.level;
  if (next.capacity) state.capacity = next.capacity;
  grant(next.unlock);
  setNote(`${BUILDINGS[key].name} · Nv. ${next.level} — ${next.title}`);
  render();
}

function runRecruitment() {
  const rescued = 2;
  const room = Math.max(0, state.capacity - state.population);
  const arrived = Math.min(rescued, room);
  state.rescues += rescued;
  state.population += arrived;
  state.resources.musgo += 2;
  const waiting = rescued - arrived;
  setNote(
    `Reclutamiento: +${rescued} rescates, +${arrived} Freemings, +2 musgo.` +
      (waiting > 0 ? ` ${waiting} esperan en la puerta hasta que crezca el hogar.` : ""),
  );
  render();
}

function runResources() {
  state.resources.madera += 8;
  state.resources.piedra += 4;
  state.resources.musgo += 1;
  setNote("Recursos: +8 madera, +4 piedra, +1 musgo. La puerta vuelve a cerrarse.");
  render();
}

function resetDemo() {
  state = clone(INITIAL);
  setTab("3d");
  syncPlanButton();
  setNote("Demo reiniciada: solo la plaza está despierta.");
  render();
}

function onClick(event) {
  const node = event.target.closest(".pueblo-node");
  if (node) {
    state.selected = node.dataset.building;
    render();
    return;
  }
  const unlock = event.target.closest("[data-pueblo-unlock]");
  if (unlock) {
    unlockBuilding(unlock.dataset.puebloUnlock);
    return;
  }
  const crew = event.target.closest("[data-crew-delta]");
  if (crew) {
    changeCrew(crew.dataset.building, Number(crew.dataset.crewDelta));
    return;
  }
  const upgrade = event.target.closest("[data-upgrade]");
  if (upgrade) {
    upgradeBuilding(upgrade.dataset.upgrade);
    return;
  }
  const tab = event.target.closest("[data-pueblo-tab]");
  if (tab) {
    setTab(tab.dataset.puebloTab);
    return;
  }
  const expedition = event.target.closest("[data-pueblo-expedition]");
  if (expedition) {
    if (expedition.dataset.puebloExpedition === "reclutamiento") runRecruitment();
    else runResources();
    return;
  }
  if (event.target.closest("[data-pueblo-plan]")) {
    state.showPlan = !state.showPlan;
    syncPlanButton();
    render();
    return;
  }
  if (event.target.closest("[data-pueblo-reset]")) resetDemo();
}

export function mountPueblo() {
  if (!el.panel) return;
  el.panel.addEventListener("click", onClick);
  syncPlanButton();
  setTab(state.tab);
  render();
}

export function renderPueblo() {
  render();
}

export function setPuebloTab(tab) {
  setTab(tab);
}

export function isPueblo3DVisible() {
  return state.tab === "3d";
}

/** Radio de niebla compartido: el claro crece con cada solar despejado. */
export function puebloClearingRadius() {
  const unlocked = ORDER.filter((key) => isUnlocked(key)).length;
  return 20 + Math.max(0, unlocked - 1) * 6;
}
