import { defineCommand } from "../registry";
import { expectItem } from "../../../shared/config/items";

export const give = defineCommand({
	name: "give",
	aliases: ["g"],
	description: "Give an item to a player.",
	args: [
		{ name: "player", kind: "player" },
		{ name: "item", kind: "item" },
		{ name: "amount", kind: "integer", optional: true },
	] as const,
	run(context, [player, item, amount = 1]) {
		const definition = expectItem(item);
		if (!context.host.give(player, item, amount)) {
			context.reply(`${player.Name} has no room for ${definition.name}`, "warning");
			return;
		}
		context.reply(`Gave ${amount} ${definition.name} to ${player.Name}`, "success");
		if (player !== context.caller) context.host.notify(player, "reward", `${context.caller.Name} gave you ${definition.name}`);
	},
});

export const coins = defineCommand({
	name: "coins",
	description: "Give coins to a player.",
	args: [
		{ name: "player", kind: "player" },
		{ name: "amount", kind: "integer" },
	] as const,
	run(context, [player, amount]) {
		context.host.addCoins(player, amount);
		context.reply(`Gave ${amount} coins to ${player.Name}`, "success");
	},
});
