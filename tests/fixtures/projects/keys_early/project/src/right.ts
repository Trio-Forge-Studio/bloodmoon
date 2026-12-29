import type { Key as Theirs, Longer as TheirLonger } from "./left";
export type Pair = [string, boolean, 1];
export type Key = keyof Pair;
export type Longer = [...Pair, "end"];
export const key: Theirs = "size";
export const place: Theirs = 0;
export const longer: TheirLonger = [1, 4, 5];
export function holds(k: Theirs) {
	if (k) return "holds";
	return "zero";
}
export function first(l: TheirLonger) {
	return l[0] ? "holds" : "zero";
}
