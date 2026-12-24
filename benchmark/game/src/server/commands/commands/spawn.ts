import { defineCommand } from "../registry";
import { getEnemy } from "../../../shared/config/enemies";

const MAX_AT_ONCE = 50;

function spotNear(player: Player): Vector3 | undefined {
	const root = player.Character?.FindFirstChild("HumanoidRootPart");
	if (!root?.IsA("BasePart")) return undefined;
	return root.CFrame.mul(new CFrame(0, 0, -12)).Position;
}

export const spawn = defineCommand({
	name: "spawn",
	description: "Spawn enemies in front of you.",
	args: [
		{ name: "enemy", kind: "enemy" },
		{ name: "count", kind: "integer", optional: true },
	] as const,
	run({ caller, host, reply }, [kind, count = 1]) {
		const at = spotNear(caller);
		if (!at) {
			reply("You need a character to spawn next to", "error");
			return;
		}
		const amount = math.clamp(count, 1, MAX_AT_ONCE);
		for (let i = 0; i < amount; i++) {
			const angle = (i / amount) * math.pi * 2;
			host.spawn(kind, at.add(new Vector3(math.cos(angle), 0, math.sin(angle)).mul(amount > 1 ? 4 : 0)));
		}
		reply(`Spawned ${amount} ${getEnemy(kind)?.name ?? kind}; ${host.aliveCount()} alive`, "success");
	},
});

export const clear = defineCommand({
	name: "clear",
	description: "Remove every enemy.",
	args: [] as const,
	run({ host, reply }) {
		const before = host.aliveCount();
		host.clearEnemies();
		reply(`Removed ${before} enemies`, "info");
	},
});
