/**
 * HUD del pueblo: las piezas reales a tamaño 1:1 sobre un fondo de tinta.
 * Las tres vistas enseñan el conjunto, la fila de recursos y la ficha.
 */
export async function createScene({ screen }) {
  screen.innerHTML = `
    <div class="ui-stage hud-stage" data-view="conjunto">
      <div class="ui-world" aria-hidden="true"></div>
      <div class="ui-grid" aria-hidden="true"></div>
      <div class="hud-layer">
        <div class="hud-res" aria-hidden="true">
          <span class="pueblo-resource"><i style="--res: #a96843"></i><span>Madera</span><strong>24</strong></span>
          <span class="pueblo-resource"><i style="--res: #4c5d6a"></i><span>Piedra</span><strong>6</strong></span>
          <span class="pueblo-resource"><i style="--res: #7c9a5e"></i><span>Musgo</span><strong>4</strong></span>
        </div>

        <div class="pueblo-screen-head hud-head">
          <span class="pueblo-screen-kicker">El pueblo · plaza</span>
          <h1>Plaza central</h1>
          <p>Solo la plaza está despierta. El resto duerme bajo la niebla.</p>
          <p class="pueblo-screen-progress">Nv. 10 · Plaza mayor · 20 × 20</p>
        </div>

        <p class="pueblo-screen-hint hud-hint">Arrastra para orbitar · rueda para acercarte · toca la plaza para mejorarla</p>

        <div class="hud-sheet">
          <article class="pueblo-select is-dialog" aria-hidden="true">
            <header class="pueblo-select-head">
              <div>
                <span class="pueblo-screen-kicker">Ficha · plaza</span>
                <h2>Plaza central</h2>
                <p class="pueblo-select-meta">Nv. 10 · Plaza mayor · 20 × 20</p>
              </div>
              <span class="pueblo-select-close">×</span>
            </header>
            <div class="pueblo-tabs">
              <button class="pueblo-tab is-active" type="button">Resumen</button>
              <button class="pueblo-tab" type="button">Subir</button>
              <button class="pueblo-tab" type="button">Niveles</button>
            </div>
            <div class="pueblo-select-body">
              <div class="pueblo-select-group">
                <span class="pueblo-select-label">Nivel actual</span>
                <div class="pueblo-level">
                  <span class="pueblo-level-num">10</span>
                  <strong>Plaza mayor</strong>
                  <small>Columnata completa · hoguera central</small>
                </div>
              </div>
              <div class="pueblo-select-facts">
                <div><dt>Huella</dt><dd>20 × 20</dd></div>
                <div><dt>Accesos</dt><dd>4</dd></div>
                <div><dt>Estado</dt><dd>Completa</dd></div>
              </div>
              <div class="pueblo-upgrade">
                <h3>Siguiente nivel</h3>
                <p class="pueblo-upgrade-note">La plaza mayor es el último nivel previsto.</p>
                <button class="pueblo-action" type="button" disabled>Máximo</button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  `;

  const stage = screen.querySelector(".hud-stage");
  let current = "conjunto";

  return {
    animated: false,
    setView(name) {
      current = ["conjunto", "recursos", "panel"].includes(name) ? name : "conjunto";
      if (stage) stage.dataset.view = current;
    },
    setBackground() {},
    setLight() {},
    resize() {},
    render() {},
  };
}
