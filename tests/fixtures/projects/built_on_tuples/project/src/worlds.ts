import type { World } from "@rbxts/worlds";

export function walk(world: World) {
	for (const [id, parts] of world) print(id, parts.size());
}
