// Sistema de sombras: aliados invocados con un item que siguen al cazador y atacan enemigos
import { world, system, EntityInitializationCause } from "@minecraft/server";

const ITEM_INVOCACION = "solo:sombra_invocacion";
const ETIQUETA_SOMBRA = "sombra";
const RADIO_ATAQUE = 12;
const DISTANCIA_SEGUIR = 4;
const MAX_SOMBRAS_POR_JUGADOR = 3;

// Invoca una sombra al usar el item
world.afterEvents.itemUse.subscribe((evento) => {
  if (evento.itemStack?.typeId !== ITEM_INVOCACION) return;
  const jugador = evento.source;

  const actuales = jugador.dimension.getEntities({
    tags: [`dueño:${jugador.id}`, ETIQUETA_SOMBRA]
  });
  if (actuales.length >= MAX_SOMBRAS_POR_JUGADOR) {
    jugador.sendMessage("§cYa tienes el máximo de sombras invocadas.");
    return;
  }

  const sombra = jugador.dimension.spawnEntity("minecraft:iron_golem", jugador.location);
  sombra.nameTag = `§8Sombra de ${jugador.name}`;
  sombra.addTag(ETIQUETA_SOMBRA);
  sombra.addTag(`dueño:${jugador.id}`);
  jugador.sendMessage("§5Una sombra ha sido invocada.");
});

// Cada segundo, las sombras siguen a su dueño o atacan al enemigo mas cercano
system.runInterval(() => {
  for (const jugador of world.getAllPlayers()) {
    const sombras = jugador.dimension.getEntities({
      tags: [`dueño:${jugador.id}`, ETIQUETA_SOMBRA]
    });

    for (const sombra of sombras) {
      const enemigos = sombra.dimension.getEntities({
        location: sombra.location,
        maxDistance: RADIO_ATAQUE,
        excludeTypes: ["minecraft:player", "minecraft:iron_golem"]
      });

      if (enemigos.length > 0) {
        const objetivo = enemigos[0];
        sombra.tryTeleport?.(objetivo.location);
      } else {
        const distancia = Math.hypot(
          sombra.location.x - jugador.location.x,
          sombra.location.z - jugador.location.z
        );
        if (distancia > DISTANCIA_SEGUIR) sombra.tryTeleport(jugador.location);
      }
    }
  }
}, 20);

// Al morir el dueño, sus sombras desaparecen
world.afterEvents.entityDie.subscribe((evento) => {
  if (evento.deadEntity.typeId !== "minecraft:player") return;
  const jugador = evento.deadEntity;
  for (const sombra of jugador.dimension.getEntities({ tags: [`dueño:${jugador.id}`] })) {
    sombra.remove();
  }
});
