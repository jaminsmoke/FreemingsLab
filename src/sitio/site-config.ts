/**
 * Único sitio donde viven los puertos y las rutas de navegación del proyecto.
 * Si cambia un puerto de desarrollo, se cambia aquí y lo usan Vite y los enlaces.
 */
export const SITE = {
  ports: {
    game: 47831,
    taller: 47832,
  },
  paths: {
    game: "/",
    taller: "/docs/taller/",
    tallerPortada: "/docs/taller/portada.html",
    tallerDocs: "/docs/taller/documentacion.html",
  },
} as const;

export type SiteKey = keyof typeof SITE.ports;
