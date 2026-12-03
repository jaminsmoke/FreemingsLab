/**
 * Árbol de navegación del taller: grupo > sección > subsección.
 *
 * Los textos de cada sección viven en SECTIONS; aquí solo se define la
 * jerarquía y la numeración que se muestra en el rail.
 */
export const NAV_GROUPS = [
  {
    id: "estructura",
    num: "01",
    label: "Estructura",
    sections: ["struct", "menu", "pausa"],
  },
  {
    id: "colono",
    num: "02",
    label: "El colono",
    sections: ["colono", "pico"],
  },
  {
    id: "pueblo",
    num: "03",
    label: "El pueblo",
    sections: [
      "pueblo-terreno",
      "pueblo-plaza",
      "pueblo-materiales",
      "pueblo-hud",
      "pueblo-seleccion",
      "pueblo-indice",
    ],
  },
  { id: "lectura", num: "04", label: "Lectura", sections: ["silueta"] },
  { id: "rendimiento", num: "05", label: "Rendimiento", sections: ["cien"] },
  { id: "lenguaje", num: "06", label: "Lenguaje", sections: ["kit"] },
];

export function groupOf(sectionId) {
  return NAV_GROUPS.find((group) => group.sections.includes(sectionId)) ?? null;
}

export function sectionNum(sectionId) {
  const group = groupOf(sectionId);
  if (!group) return "—";
  const index = group.sections.indexOf(sectionId);
  return `${group.num}.${index + 1}`;
}
