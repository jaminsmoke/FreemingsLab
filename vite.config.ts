import { defineConfig } from "vite";

/**
 * El lab se publica en GitHub Pages bajo /FreemingsLab/; en local, en la raíz.
 * `BASE_PATH` lo fija el workflow de despliegue.
 */
export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  build: {
    outDir: "dist",
    assetsDir: "bundle",
    rollupOptions: {
      input: {
        launcher: "index.html",
        escena: "escena.html",
        bloque: "bloque.html",
        portada: "portada.html",
        documentacion: "documentacion.html",
        legacy: "legacy.html",
      },
    },
  },
});
