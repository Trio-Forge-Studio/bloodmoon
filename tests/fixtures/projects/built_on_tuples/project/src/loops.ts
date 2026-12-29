import { Lines, lines } from "@rbxts/lines";

export function all(more: Lines) {
	const out = new Array<string>();
	for (const line of lines()) out.push(line);
	return more[0] + out[1];
}
