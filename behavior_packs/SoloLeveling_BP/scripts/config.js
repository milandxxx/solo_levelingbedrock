// Configuracion general de Solo Leveling
// Rangos de cazador, XP necesaria y recompensas por subir de nivel

export const RANGOS = [
  { nombre: "E", nivelMinimo: 1,  color: "§7" },
  { nombre: "D", nivelMinimo: 10, color: "§a" },
  { nombre: "C", nivelMinimo: 20, color: "§b" },
  { nombre: "B", nivelMinimo: 35, color: "§9" },
  { nombre: "A", nivelMinimo: 50, color: "§5" },
  { nombre: "S", nivelMinimo: 70, color: "§6" }
];

// XP necesaria para pasar del nivel n al n+1
export const xpParaSubir = (nivel) => 100 + nivel * 50;

// XP que da cada tipo de mob al ser eliminado
export const XP_POR_MOB = {
  "minecraft:zombie": 10,
  "minecraft:skeleton": 12,
  "minecraft:spider": 12,
  "minecraft:creeper": 15,
  "minecraft:enderman": 25,
  "minecraft:wither_skeleton": 40,
  "minecraft:warden": 200
};

export const XP_POR_DEFECTO = 5;

// Puntos de estadistica que se ganan por nivel
export const PUNTOS_POR_NIVEL = 5;
