import { Left, lists, Marked, named, Params, part, Right, same, Values, whole, filled } from "./lib";
export const a = { ...new Values<number>() };
export const b = lists(new Values<number>());
export const c = same(new Values<number>());
export const d = part(new Values<number>());
export const e = named(new Values<number>());
export const f = whole(new Values<number>());
export function g<T>(x: T) {
	return { ...new Values<T>() };
}
export const h = { ...new Marked() };
export const i = same(new Marked());
export const j = part(new Marked());
export const k = { ...new Params([]) };
export const l = same(new Params([]));
export const m = whole(new Params([]));
export const n = lists(new Params([]));
export const o = { ...new Left(), ...new Right() };
export const p = same({ ...new Left(), ...new Right() });
export const q = { ...new Right(), ...new Left() };
export const r = filled([1]);
export const s = { ...filled([1]) };
export const t = { ...new Right(), ...new Right(), ...new Left(), ...new Right() };
