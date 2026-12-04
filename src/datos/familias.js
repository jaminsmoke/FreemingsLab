/**
 * Segunda clasificación de las escenas del lab, además de su formato (PNG/3D).
 *
 * La galería en vivo agrupa las fichas por familia; la ficha de cada escena
 * muestra la misma etiqueta.
 */
export const FAMILIAS = {
  mapa: { label: "Mapa", plural: "Mapas" },
  personaje: { label: "Personaje", plural: "Personajes" },
  asset: { label: "Asset", plural: "Assets" },
  interfaz: { label: "Interfaz", plural: "Interfaz" },
  bloque: { label: "Bloque", plural: "Bloques" },
};

export const FAMILIA_ORDER = ["mapa", "personaje", "asset", "interfaz"];
