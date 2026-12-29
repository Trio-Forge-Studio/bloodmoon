import { deep, kind, makeRef } from "@rbxts/whole";
import { box } from "./shapes/own";

export const ref = makeRef(1);
export function use<T>(value: T) {
	return makeRef(value);
}
export const below = deep();
export let some = kind();
export const refs = [makeRef("a")];
export const own = box();
