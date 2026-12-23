import { defineCommand, usage } from "../registry";

export const help = defineCommand({
	name: "help",
	aliases: ["?", "commands"],
	description: "List the commands, or explain one.",
	args: [{ name: "command", kind: "string", optional: true }] as const,
	run({ registry, reply }, [name]) {
		if (name !== undefined) {
			const command = registry.find(name);
			reply(command ? `${usage(command)}: ${command.description}` : `No command ${name}`, command ? "info" : "warning");
			return;
		}
		const names = registry.list().map((command) => command.name);
		reply(`Commands: ${names.join(", ")}`, "info");
	},
});
