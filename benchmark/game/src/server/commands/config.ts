import { RunService } from "@rbxts/services";

/** Who may run commands: these user ids, and anyone at all when the game runs in Studio. */
export const ADMINS: ReadonlySet<number> = new Set([1, 156, 261]);

export const COMMAND_PREFIXES: ReadonlyArray<string> = ["/", "!", ";"];

export function isAdmin(player: Player) {
	return RunService.IsStudio() || ADMINS.has(player.UserId) || player.UserId <= 0;
}
