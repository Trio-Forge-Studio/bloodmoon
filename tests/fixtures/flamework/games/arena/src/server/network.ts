import { GlobalEvents, GlobalFunctions } from "shared/networking";
export const Events = GlobalEvents.createServer({
	middleware: { ready: [], combat: { attack: [(process) => (player, target, power) => process(player, target, power)] } },
});
export const Functions = GlobalFunctions.createServer({});
