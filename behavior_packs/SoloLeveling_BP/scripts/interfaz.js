// Interfaz de cazador: se abre escribiendo !estado en el chat
import { world } from "@minecraft/server";
import { obtenerCazador, guardarCazador, rangoDe } from "./cazador.js";
import { xpParaSubir } from "./config.js";

const COMANDO = "!estado";
const STATS = ["fuerza", "agilidad", "resistencia", "inteligencia"];

function mostrarEstado(jugador) {
  const datos = obtenerCazador(jugador);
  const rango = rangoDe(datos.nivel);
  jugador.sendMessage(
    [
      "§l§5=== Estado de Cazador ===",
      `§fRango: ${rango.color}${rango.nombre}`,
      `§fNivel: §e${datos.nivel}`,
      `§fXP: §a${datos.xp}§f/§a${xpParaSubir(datos.nivel)}`,
      `§fPuntos disponibles: §e${datos.puntos}`,
      `§fFuerza: ${datos.stats.fuerza} | Agilidad: ${datos.stats.agilidad}`,
      `§fResistencia: ${datos.stats.resistencia} | Inteligencia: ${datos.stats.inteligencia}`,
      "§7Usa !subir <stat> para repartir puntos (fuerza, agilidad, resistencia, inteligencia)."
    ].join("\n")
  );
}

function subirStat(jugador, nombre) {
  const datos = obtenerCazador(jugador);
  if (!STATS.includes(nombre)) {
    jugador.sendMessage("§cEstadistica no valida.");
    return;
  }
  if (datos.puntos <= 0) {
    jugador.sendMessage("§cNo tienes puntos disponibles.");
    return;
  }
  datos.puntos -= 1;
  datos.stats[nombre] += 1;
  guardarCazador(jugador, datos);
  jugador.sendMessage(`§aTu ${nombre} sube a ${datos.stats[nombre]}.`);
}

// Cancela el mensaje del chat cuando es un comando del mod
world.beforeEvents.chatSend.subscribe((evento) => {
  const texto = evento.message.trim();
  if (texto === COMANDO) {
    evento.cancel = true;
    mostrarEstado(evento.sender);
  } else if (texto.startsWith("!subir ")) {
    evento.cancel = true;
    subirStat(evento.sender, texto.split(" ")[1]?.toLowerCase());
  }
});
