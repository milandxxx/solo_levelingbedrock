// Datos del cazador: nivel, XP, rango y estadisticas
import { world } from "@minecraft/server";
import { RANGOS, xpParaSubir, PUNTOS_POR_NIVEL } from "./config.js";

const CLAVE = "cazador";

// Devuelve los datos del jugador, creandolos si no existen
export function obtenerCazador(jugador) {
  const dato = jugador.getDynamicProperty(CLAVE);
  if (dato) return JSON.parse(dato);

  const nuevo = {
    nivel: 1,
    xp: 0,
    puntos: 0,
    stats: { fuerza: 0, agilidad: 0, resistencia: 0, inteligencia: 0 }
  };
  guardarCazador(jugador, nuevo);
  return nuevo;
}

export function guardarCazador(jugador, datos) {
  jugador.setDynamicProperty(CLAVE, JSON.stringify(datos));
}

// Rango segun el nivel actual
export function rangoDe(nivel) {
  let actual = RANGOS[0];
  for (const rango of RANGOS) {
    if (nivel >= rango.nivelMinimo) actual = rango;
  }
  return actual;
}

// Suma XP y sube de nivel si alcanza lo necesario
export function ganarXp(jugador, cantidad) {
  const datos = obtenerCazador(jugador);
  datos.xp += cantidad;

  while (datos.xp >= xpParaSubir(datos.nivel)) {
    datos.xp -= xpParaSubir(datos.nivel);
    datos.nivel += 1;
    datos.puntos += PUNTOS_POR_NIVEL;
    jugador.sendMessage(`§e¡Has subido al nivel ${datos.nivel}!`);
    const anterior = rangoDe(datos.nivel - 1);
    const nuevo = rangoDe(datos.nivel);
    if (nuevo.nombre !== anterior.nombre) {
      jugador.sendMessage(`${nuevo.color}Nuevo rango: ${nuevo.nombre}`);
    }
  }

  guardarCazador(jugador, datos);
  return datos;
}
