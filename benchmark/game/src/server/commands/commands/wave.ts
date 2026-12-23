import { defineCommand } from "../registry";

export const wave = defineCommand({
	name: "wave",
	description: "Jump the round to a wave.",
	args: [{ name: "wave", kind: "integer" }] as const,
	run({ host, reply }, [number]) {
		if (number < 1) {
			reply("Waves start at 1", "error");
			return;
		}
		host.forceWave(number);
		reply(`Started wave ${number}`, "success");
	},
});

export const skip = defineCommand({
	name: "skip",
	description: "End the current phase of the round now.",
	args: [] as const,
	run({ host, reply }) {
		host.skipPhase();
		reply("Skipped", "info");
	},
});
