import { CommandRegistry } from "./registry";
import { coins, give } from "./commands/give";
import { level, xp } from "./commands/level";
import { skip, wave } from "./commands/wave";
import { clear, spawn } from "./commands/spawn";
import { help } from "./commands/help";

export function createRegistry() {
	return new CommandRegistry().register(help, give, coins, xp, level, wave, skip, spawn, clear);
}
