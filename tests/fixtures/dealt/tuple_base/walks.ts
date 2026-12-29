import { world, type World } from "./world";

export function walk(other: World) {
	for (const [id, name] of other) print(id, name);
}
for (const [id, name] of world) print(id, name);
export const all = [...world];
