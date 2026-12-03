/**
 * Plaza principal: fachada del elemento construido del pueblo.
 *
 * Solo se usa la geometría modular del pack CC0 de Rgsdev. El pack resuelve
 * un color por pieza, así que las partes de piedra y madera llevan los mismos
 * materiales de bloque que el terreno —losa, sillería y tablón— y el musgo y
 * el fuego, la paleta propia. No hay simulación ni economía: es una pieza
 * visual con cámara orbital.
 *
 * El elemento está partido por responsabilidades; este archivo es el único
 * punto de entrada para el juego y el taller:
 *  · `plaza-levels`   — niveles, huella y reparto de piezas;
 *  · `plaza-materials`— paleta, UV y materiales PBR;
 *  · `plaza-props`    — plantillas FBX y GLB externos;
 *  · `plaza-geometry` — constructores de las piezas;
 *  · `plaza-assembly` — montaje del grupo y escena del taller.
 */

export { PLAZA_LEVELS, plazaDaisSpots, plazaRailModules, plazaWallSegments } from "./plaza-levels";
export type { PlazaLevel, PlazaLevelSpec } from "./plaza-levels";

export { loadPlazaMaterials, projectPlazaUvs } from "./plaza-materials";

export { loadPlazaProp, loadPlazaPreviewTemplates } from "./plaza-props";
export type { PieceName, PlazaProp } from "./plaza-props";

export { plazaRampGeometry, plazaSeats, STOOL_BUILD_IDS, STOOL_SEATS } from "./plaza-geometry";
export type { PlazaSeat } from "./plaza-geometry";

export { createPlazaGroup, createPlazaScene } from "./plaza-assembly";
