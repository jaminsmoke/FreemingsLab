import { defineConfig } from "vite";

/**
 * El taller se publica en GitHub Pages bajo /FreemingsLab/; en local, en la raíz.
 * `BASE_PATH` lo fija el workflow de despliegue.
 */
export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  build: {
    outDir: "dist",
    assetsDir: "bundle",
    rollupOptions: {
      input: {
        taller: "index.html",
        portada: "portada.html",
        documentacion: "documentacion.html",
      },
    },
  },
});
