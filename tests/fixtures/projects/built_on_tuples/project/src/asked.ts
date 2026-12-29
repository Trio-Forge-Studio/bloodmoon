import type { Asked, Given, Gone } from "@rbxts/rows";

export function read(): Asked {
	return undefined!;
}
export class Reader {
	read(): Gone {
		return undefined!;
	}
}
export const all = (from: IterableFunction<Given>) => [...from];
