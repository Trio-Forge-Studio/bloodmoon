import { createPart, createSlot, createStore } from "@rbxts/kit";
import plain, { tool } from "@rbxts/plain";
import * as make from "./make";

export const shape = make.shape();
export const round = make.round();
export const rounds = make.rounds();
export const kind = make.kind();
export const later = make.later();
export const hammer = make.hammer();
export const far = make.far();
export const farther = make.farther();
export function named() {
	return make.named();
}
export class Holder {
	public far = make.far();
	public list = [make.far()];
	public store = createStore();
}
export const store = createStore();
export const slot = createSlot();
export const part = createPart();
export const thing = plain();
export const used = tool();
