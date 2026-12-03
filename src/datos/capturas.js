/**
 * Capturas anotadas de la interfaz.
 *
 * `x`/`y` son porcentajes relativos a la imagen; los números se pintan encima
 * y la leyenda de debajo explica cada marca. Las imágenes base las genera
 * `bun run capturas` desde tests/visual/interfaz.pw.ts.
 */
export const CAPTURAS = {
  "menu-principal": {
    src: "./documentacion/capturas/menu-principal.png",
    width: 680,
    height: 852,
    alt: "Menú principal de Freemings con las opciones Jugar, Cómo jugar, Ajustes, Ir al taller y Salir.",
    caption: "Menú principal · captura del juego real",
    size: "portrait",
    note: "El fondo original es la escena del pueblo en movimiento; para comparar píxeles se captura el panel sobre un fondo fijo.",
    marks: [
      { n: "1", x: 95, y: 35.6, title: "Jugar", text: "Entra en el pueblo y coloca la vista en la plaza. No salta al nivel." },
      { n: "2", x: 95, y: 46.7, title: "Cómo jugar", text: "Abre la ayuda con los controles y el objetivo. Se cierra con Esc o Volver." },
      { n: "3", x: 95, y: 57.8, title: "Ajustes", text: "Abre la misma hoja que la pausa: audio, pantalla completa y borrado de progreso." },
      { n: "4", x: 95, y: 68.9, title: "Ir al taller", text: "Enlace real al otro puerto; no pasa por las acciones del menú." },
      { n: "5", x: 95, y: 80.1, title: "Salir", text: "No cierra la pestaña: muestra «Cierra la pestaña para salir.» durante 3 s." },
      { n: "6", x: 95, y: 91.9, title: "Versión", text: "El pie fijo del prototipo: v0.1." },
    ],
  },
  "menu-como-jugar": {
    src: "./documentacion/capturas/menu-como-jugar.png",
    width: 920,
    height: 872,
    alt: "Panel Cómo jugar con el objetivo, la explicación del muro y la lista de teclas.",
    caption: "Cómo jugar · la ayuda completa",
    size: "medium",
    note: "La ayuda no marca el menú como inerte mientras está abierta.",
    marks: [
      { n: "1", x: 96, y: 20.2, title: "Base y expedición", text: "Explica de dónde sale la partida: el pueblo y su plaza central." },
      { n: "2", x: 96, y: 33, title: "Objetivo", text: "Llevar al colono a la meta y cavar el muro que bloquea el paso." },
      { n: "3", x: 96, y: 60.9, title: "Controles", text: "Selección, Tab, 3/4/5, Espacio, Esc, R y cámara. Faltan los atajos 1 y 2." },
      { n: "4", x: 96, y: 89.5, title: "Volver", text: "Cierra la ayuda y devuelve el foco al menú." },
    ],
  },
  "menu-ajustes": {
    src: "./documentacion/capturas/menu-ajustes.png",
    width: 880,
    height: 728,
    alt: "Panel Ajustes con los deslizadores de música y efectos, silenciar, pantalla completa, borrar progreso y volver.",
    caption: "Ajustes · la hoja compartida con la pausa",
    size: "wide",
    note: "Los valores viven en localStorage (`freemings.settings.v1`); hoy no hay pistas de audio en partida.",
    marks: [
      { n: "1", x: 97, y: 21.2, title: "Música", text: "Deslizador 0–100; arranca en 60 % y guarda al moverlo." },
      { n: "2", x: 97, y: 29.4, title: "Efectos", text: "Deslizador 0–100; arranca en 80 % y guarda al moverlo." },
      { n: "3", x: 97, y: 38.2, title: "Silenciar todo", text: "Casilla que se persiste con el resto de ajustes." },
      { n: "4", x: 97, y: 52.1, title: "Pantalla completa", text: "Se oculta si el navegador no la permite y cambia el texto al estar activa." },
      { n: "5", x: 97, y: 65.7, title: "Borrar progreso", text: "Pide confirmación y avisa «Progreso borrado.» durante 2,5 s." },
      { n: "6", x: 97, y: 87.5, title: "Volver", text: "Cierra la hoja y devuelve el foco al menú o a la pausa. «Idioma: español» es solo informativo." },
    ],
  },
  pausa: {
    src: "./documentacion/capturas/pausa.png",
    width: 600,
    height: 612,
    alt: "Menú de pausa con Reanudar, Reiniciar, Ajustes y Salir al pueblo.",
    caption: "Pausa · se abre con Esc en partida",
    size: "portrait",
    note: "El HUD se atenúa y el reloj de la simulación se congela; la retícula sigue calculándose.",
    marks: [
      { n: "1", x: 94, y: 28.7, title: "Reanudar", text: "Vuelve a playing sin perder el estado de la simulación." },
      { n: "2", x: 94, y: 44.2, title: "Reiniciar", text: "Cuenta el intento, reconstruye el mundo y devuelve el reloj a 2:00." },
      { n: "3", x: 94, y: 59.7, title: "Ajustes", text: "Abre ajustes encima y deja la pausa inerte mientras están abiertos." },
      { n: "4", x: 94, y: 75.2, title: "Salir al pueblo", text: "Pide confirmación: la expedición no se guarda." },
      { n: "5", x: 94, y: 88.8, title: "Pie", text: "Esc también reanuda. R no reinicia desde la pausa." },
    ],
  },
  "pausa-confirmacion": {
    src: "./documentacion/capturas/pausa-confirmacion.png",
    width: 720,
    height: 348,
    alt: "Confirmación Salir al pueblo con el aviso de que la expedición no se guarda y los botones Cancelar y Salir.",
    caption: "Confirmación · salir de la expedición",
    size: "wide",
    note: "La misma hoja se reutiliza para borrar el progreso con otros textos y el botón «Borrar».",
    marks: [
      { n: "1", x: 95, y: 23.8, title: "Título", text: "«Salir al pueblo»; el foco vuelve a la pausa al cerrar." },
      { n: "2", x: 95, y: 45, title: "Consecuencia", text: "«Volverás al pueblo. La expedición no se guarda.»" },
      { n: "3", x: 44, y: 73.5, title: "Cancelar", text: "Cierra el diálogo sin cambiar de pantalla." },
      { n: "4", x: 56, y: 73.5, title: "Salir", text: "Confirma la salida al pueblo." },
    ],
  },
};
