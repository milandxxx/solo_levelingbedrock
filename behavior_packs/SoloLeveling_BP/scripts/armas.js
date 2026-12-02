// Bonus de daño de las armas de cazador segun la estadistica de fuerza
import { world } from "@minecraft/server";
import { obtenerCazador } from "./cazador.js";

// Cada punto de fuerza suma 5% de daño extra
const BONUS_POR_FUERZA = 0.05;

const ARMAS_CAZADOR = ["solo:daga_cazador", "solo:espada_cazador"];

world.afterEvents.entityHurt.subscribe((evento) => {
  const atacante = evento.damageSource?.damagingEntity;
  if (!atacante || atacante.typeId !== "minecraft:player") return;

  const arma = atacante.getComponent("minecraft:equippable")
    ?.getEquipment("Mainhand")?.typeId;
  if (!ARMAS_CAZADOR.includes(arma)) return;

  const fuerza = obtenerCazador(atacante).stats.fuerza;
  const extra = Math.floor(evento.damage * fuerza * BONUS_POR_FUERZA);
  if (extra > 0) {
    evento.hurtEntity.applyDamage(extra, { cause: "entityAttack", damagingEntity: atacante });
  }
});
