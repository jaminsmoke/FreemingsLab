/**
 * Fija la base de assets antes de que cualquier módulo cargue texturas o modelos
 * al importarse. Debe importarse el primero.
 */
import { setAssetBase } from "@freemings/engine";

setAssetBase(`${import.meta.env.BASE_URL}assets`);
