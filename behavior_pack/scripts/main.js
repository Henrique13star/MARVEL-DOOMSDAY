import { world, system } from "@minecraft/server";

system.run(() => {
    world.sendMessage("§c§lMARVEL: DOOMSDAY");
    world.sendMessage("§aSistema iniciado com sucesso!");
});