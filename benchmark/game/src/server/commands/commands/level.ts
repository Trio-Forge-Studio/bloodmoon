import { defineCommand } from "../registry";
import { MAX_LEVEL, experienceForLevel } from "../../../shared/config/levels";

export const xp = defineCommand({
	name: "xp",
	description: "Give experience to a player.",
	args: [
		{ name: "player", kind: "player" },
		{ name: "amount", kind: "integer" },
	] as const,
	run({ host, reply }, [player, amount]) {
		host.addExperience(player, amount);
		reply(`${player.Name} is now level ${host.levelOf(player)}`, "success");
	},
});

export const level = defineCommand({
	name: "level",
	aliases: ["lvl"],
	description: "Raise a player to a level by giving the experience it takes.",
	args: [
		{ name: "player", kind: "player" },
		{ name: "level", kind: "integer" },
	] as const,
	run({ host, reply }, [player, target]) {
		const goal = math.clamp(target, 1, MAX_LEVEL);
		const current = host.levelOf(player);
		if (goal <= current) {
			reply(`${player.Name} is already level ${current}`, "warning");
			return;
		}
		let needed = 0;
		for (let l = current; l < goal; l++) needed += experienceForLevel(l);
		host.addExperience(player, needed);
		reply(`${player.Name} went from level ${current} to ${host.levelOf(player)}`, "success");
	},
});
