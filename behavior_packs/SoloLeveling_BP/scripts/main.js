// Solo Leveling - punto de entrada
import { world, system } from "@minecraft/server";
import { XP_POR_MOB, XP_POR_DEFECTO } from "./config.js";
import { ganarXp, obtenerCazador } from "./cazador.js";
import "./armas.js";
import "./sombras.js";
import "./interfaz.js";

// Al morir un mob, el jugador que lo mato gana XP
world.afterEvents.entityDie.subscribe((evento) => {
  const muerto = evento.deadEntity;
  const asesino = evento.damageSource?.damagingEntity;
  if (!asesino || asesino.typeId !== "minecraft:player") return;

  const xp = XP_POR_MOB[muerto.typeId] ?? XP_POR_DEFECTO;
  ganarXp(asesino, xp);
});

// Al entrar al mundo, se asegura de que el jugador tenga sus datos
world.afterEvents.playerSpawn.subscribe((evento) => {
  if (evento.initialSpawn) obtenerCazador(evento.player);
});
