import type { Key as Theirs, Longer as TheirLonger } from "./right";
export type Pair = [number, 4];
export type Key = keyof Pair;
export type Longer = [...Pair, 5];
export const key: Theirs = "size";
export const place: Theirs = 0;
export const longer: TheirLonger = ["a", true, 1, "end"];
export function holds(k: Theirs) {
	if (k) return "holds";
	return "zero";
}
export function first(l: TheirLonger) {
	return l[0] ? "holds" : "empty";
}
