import { world } from "@minecraft/server";

world.afterEvents.playerSpawn.subscribe(({ player, initialSpawn }) => {
    if (!initialSpawn) return;

    player.sendMessage("§c§lMARVEL: DOOMSDAY");
    player.sendMessage("§aSistema iniciado com sucesso!");
});