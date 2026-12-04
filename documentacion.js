import { marked } from "marked";

marked.setOptions({ gfm: true, breaks: false });

const DEFAULT_DOC = "documentacion/changelogs/indice-diario.md";

const state = {
  path: DEFAULT_DOC,
  url: "",
  loaded: false,
  request: 0,
};

const el = {
  path: document.getElementById("doc-path"),
  status: document.getElementById("doc-status"),
  content: document.getElementById("doc-content"),
  items: document.querySelectorAll("[data-doc]"),
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function docHash(path) {
  const encoded = String(path)
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `#${encoded}`;
}

/** Acepta la ruta nueva (#documentacion%2Fplaza.md) y la antigua del taller
 *  (#docs/documentacion%2Fplaza.md) para no romper enlaces guardados. */
function normalizePath(path) {
  if (!path) return null;
  let value = path;
  if (value === "docs") return DEFAULT_DOC;
  if (value.startsWith("docs/")) value = value.slice("docs/".length);
  return value || null;
}

function pathFromHash(hash = window.location.hash) {
  const raw = hash.replace(/^#/, "");
  if (!raw) return null;
  try {
    return normalizePath(decodeURIComponent(raw));
  } catch {
    return null;
  }
}

function docPathFromUrl(url) {
  const base = new URL("./", window.location.href);
  const relative = url.href.startsWith(base.href)
    ? url.href.slice(base.href.length)
    : url.pathname.replace(/^\/+/, "");
  return decodeURIComponent(relative.split(/[?#]/)[0]);
}

function setActiveItem(path) {
  el.items.forEach((item) => {
    item.classList.toggle("is-active", item.dataset.doc === path);
  });
}

function decorateDoc() {
  el.content.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || /^(https?:|mailto:)/i.test(href)) return;
    const target = new URL(href, state.url);
    if (target.pathname.endsWith(".md")) {
      link.dataset.docPath = docPathFromUrl(target);
      link.setAttribute("href", "#");
      link.classList.add("doc-internal");
      return;
    }
    link.href = target.href;
  });

  el.content.querySelectorAll("img[src]").forEach((image) => {
    const src = image.getAttribute("src");
    if (!src || /^(https?:|data:|\/)/i.test(src)) return;
    image.src = new URL(src, state.url).href;
  });

  el.content.querySelectorAll("table").forEach((table) => {
    const wrap = document.createElement("div");
    wrap.className = "doc-table-wrap";
    table.replaceWith(wrap);
    wrap.append(table);
  });
}

async function loadDoc(path) {
  if (!path) return;
  const request = ++state.request;
  const url = new URL(path, window.location.href);
  state.path = path;
  state.url = url.href;
  state.loaded = false;
  el.path.textContent = path;
  el.status.textContent = "Cargando…";
  el.content.innerHTML = `<p class="doc-loading">Cargando ${escapeHtml(path)}…</p>`;
  setActiveItem(path);

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = await response.text();
    if (request !== state.request) return;
    el.content.innerHTML = marked.parse(text);
    decorateDoc();
    el.status.textContent = "Markdown · renderizado";
    state.loaded = true;
    document.title = `${path.split("/").pop()} · Documentación · Freemings`;
  } catch (error) {
    if (request !== state.request) return;
    el.content.innerHTML = `<p class="doc-error">No se pudo cargar <code>${escapeHtml(path)}</code>.</p>`;
    el.status.textContent = "Error de carga";
    console.error("No se pudo cargar el documento", path, error);
  }
}

function openDoc(path) {
  if (!path) return;
  const hash = docHash(path);
  if (window.location.hash === hash) {
    if (!state.loaded || state.path !== path) void loadDoc(path);
    return;
  }
  window.location.hash = hash;
}

el.content.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-doc-path]");
  if (!link) return;
  event.preventDefault();
  openDoc(link.dataset.docPath);
});

el.items.forEach((item) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();
    openDoc(item.dataset.doc);
  });
});

window.addEventListener("hashchange", () => {
  const path = pathFromHash(window.location.hash);
  if (!path || path === state.path) return;
  void loadDoc(path);
});

function boot() {
  const path = pathFromHash(window.location.hash) ?? DEFAULT_DOC;
  if (window.location.hash !== docHash(path)) {
    history.replaceState(null, "", docHash(path));
  }
  void loadDoc(path);
}

boot();
