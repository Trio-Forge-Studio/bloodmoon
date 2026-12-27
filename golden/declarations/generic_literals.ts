// What generic functions make of literals, and of functions that take these.
declare const flag: boolean;
const state = "idle" as "idle" | "walk";
const one = 1;
enum Side {
	Left,
	Right,
}

declare function pick<V>(value: V, seen: (value: V) => void): V;
declare function pick2<V, C = any>(value: V, made: C | ((value: V) => C)): V;
declare function pick3<V, C>(value: V, made: { it: C | ((value: V) => C) }): C;
declare function pick4<V, C>(value: V, made: (value: V) => C): C;
export const seen = pick(state, s => print(s));
export const loose = pick2(state, s => print(s));
export const held = pick3(state, { it: 3 });
export const made = pick3(state, { it: s => s.upper() });
export const same = pick4(state, s => s);

// A function that asks what the value is settles it, and one that does not leaves it open.
export const asked = pick(1, n => print(n));
export const plain = pick(1, () => {});
export const typed = pick(1, (n: number) => print(n));
export const side = pick(Side.Left, s => print(s));
export const sides = pick(flag ? Side.Left : Side.Right, () => {});
export const some = pick(flag ? "a" : state, s => print(s));
export const both = pick(one, () => {});
export const given = pick(2 as 2, n => print(n));
export let later = pick(1, () => {});
export const back = pick4(1, () => 1);
export const several = pick4(1, () => (flag ? "x" : state));
export const list = pick4(state, s => [s, 1]);

export class Held {
	static readonly asked = pick(1, n => print(n));
	readonly plain = pick(1, () => {});
	readonly seen = pick(state, s => print(s));
	open = pick("a", () => {});
}
export const parts = { asked: pick(1, n => print(n)), plain: pick(1, () => {}), seen: pick(state, s => print(s)) };
export function gives() {
	return pick("a", () => {});
}

// An intersection keeps the literal for good.
declare function there<V>(value: V): NonNullable<V>;
declare function met<V>(value: V): V & {};
export const kept = there(1);
export let stays = there(true);
export const maybe = met(flag ? 1 : undefined);
declare function all<V>(value: V): NonNullable<V>[];
export const wholes = [all(Side.Left), all(flag ? Side.Left : Side.Right)];
export const halves = all(state);

// The first branch says more of the type parameter than that it is one, and the other one does not.
declare function text<V>(value: V): V extends string ? V : 0;
declare function other<V>(value: V): V extends string ? 1 : V;
declare function boxed<V>(value: V): [V] extends [string] ? V : 0;
declare function always<V>(value: V): V extends unknown ? V : 0;
type Text<T> = T extends string ? (T extends "b" ? 1 : T) : 0;
declare function named<V>(value: V): Text<V>;
export const texts = [text("a"), other("a")] as const;
export const first = text("a");
export const second = other(1);
export const third = boxed("a");
export const fourth = always("a");
export const fifth = named("a");
export const sixth = text(state);
