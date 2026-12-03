/**
 * Clases de Freeming y animaciones que enseña la sección del colono.
 */
export const COLONO_KINDS = [
  { id: "base", label: "Base idle", tool: "Ninguna", job: "Estado neutro", gesture: "Respira, brazos abajo", asset: "—", size: "—", head: "Pelo corto, cabeza descubierta", hands: "manos de hueso", outfit: "Camisa de lino y pantalón de trabajo" },
  { id: "miner", label: "Minero", tool: "Pico · KayKit", job: "Cavar", gesture: "Sube el pico sobre el hombro y lo clava al frente", asset: "pickaxe.gltf", size: "0,70", head: "Casco-lámpara de latón", hands: "manos de hueso", outfit: "Ropa de mina en gris piedra" },
  { id: "lumberjack", label: "Leñador", tool: "Hacha · KayKit", job: "Talar", gesture: "Alza el hacha a dos manos y corta al frente", asset: "axe.fbx", size: "0,54", head: "Gorro de punto", hands: "manos de hueso", outfit: "Chaquetón de monte en verde" },
  { id: "builder", label: "Albañil", tool: "Martillo · KayKit", job: "Construir", gesture: "Martillo corto a una mano: golpe seco al frente", asset: "hammer.fbx", size: "0,30", head: "Gorra de obra", hands: "manos de hueso", outfit: "Ropa de obra en ocre y delantal de cuero" },
  { id: "explorer", label: "Explorador", tool: "Pala · KayKit", job: "Excavar", gesture: "Hunde la pala a dos manos y empuja", asset: "shovel.fbx", size: "0,66", head: "Sombrero de ala ancha", hands: "manos con guantes", outfit: "Ropa de camino en cuero, bolsa al cinturón y guantes" },
];

export const COLONO_ANIMS = [
  { id: "idle", label: "Idle", note: "Respira, brazos abajo" },
  { id: "walk", label: "Andar", note: "Piernas y brazos alternos" },
  { id: "work", label: "Trabajar", note: "El gesto de la clase activa" },
  { id: "fall", label: "Caer", note: "Brazos arriba, postura abierta" },
  { id: "land", label: "Aterrizar", note: "Squash de 0,22 s tras caer" },
  { id: "celebrate", label: "Celebrar", note: "Salto corto, 1,8 s" },
  { id: "sit", label: "Sentado", note: "Idle sobre el taburete" },
];
