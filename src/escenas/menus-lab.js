/**
 * Menús: la primera pantalla, la pausa y los ajustes, con la hoja del juego.
 * Las tres vistas son capas estáticas sobre el fondo de tinta.
 */
export async function createScene({ screen }) {
  screen.innerHTML = `
    <div class="ui-stage menu-stage" data-view="principal">
      <div class="ui-world" aria-hidden="true"></div>
      <div class="ui-grid" aria-hidden="true"></div>

      <div class="game-layer menu-layer">
        <div class="menu-panel">
          <h1 class="menu-brand">
            <span class="menu-brand-tile" style="background-image: url('./assets/brand/freemings-icono.png')"></span>
            <span class="menu-brand-name">Freemings</span>
          </h1>
          <p class="tagline">Pequeños, tercos, libres</p>
          <nav class="menu-options" aria-label="Menú principal">
            <button class="menu-button is-focus" type="button">Jugar</button>
            <button class="menu-button" type="button">Cómo jugar</button>
            <button class="menu-button" type="button">Ajustes</button>
            <button class="menu-button" type="button">Salir</button>
          </nav>
          <p class="version">v0.1 · prototipo</p>
        </div>
      </div>

      <div class="game-layer pause-layer">
        <div class="screen-panel pause-panel">
          <h2>Pausa</h2>
          <button class="menu-button is-focus" type="button">Reanudar</button>
          <button class="menu-button" type="button">Reiniciar</button>
          <button class="menu-button" type="button">Ajustes</button>
          <button class="menu-button" type="button">Salir al pueblo</button>
          <p class="dim">Esc para reanudar</p>
        </div>
      </div>

      <div class="game-layer settings-layer">
        <div class="screen-panel settings-panel">
          <h2>Ajustes</h2>
          <div class="setting-row"><span>Música</span><input type="range" min="0" max="100" value="60" /><output>60</output></div>
          <div class="setting-row"><span>Efectos</span><input type="range" min="0" max="100" value="80" /><output>80</output></div>
          <div class="setting-row check"><span>Silenciar todo</span><input type="checkbox" /></div>
          <div class="setting-row check"><span>Pantalla completa</span><input type="checkbox" /></div>
          <button class="menu-button" type="button">Borrar progreso</button>
          <button class="menu-button" type="button">Volver</button>
          <p class="dim">Idioma: español</p>
        </div>
      </div>
    </div>
  `;

  const stage = screen.querySelector(".menu-stage");
  const allowed = ["principal", "pausa", "ajustes"];

  return {
    animated: false,
    setView(name) {
      if (stage) stage.dataset.view = allowed.includes(name) ? name : "principal";
    },
    setBackground() {},
    setLight() {},
    resize() {},
    render() {},
  };
}
