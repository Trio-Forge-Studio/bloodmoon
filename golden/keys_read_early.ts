// What asks for the keys of a list or a tuple stands before the list does.
export const k: T3 = "size";
export const zero: T3 = "0";
export const n: T3 = 0;
export const push: ListKey = "push";
export const all: Mapped = undefined!;
export const mapped = (m: Mapped) => m.size;
export function take(key: T3): string { return `${key as string | number}`; }
export function pick(list: T4, key: "0" | "1") { return list[key]; }
export const taken = [take("size"), take("1"), take(1)];
export const some: Partial<Flags> = { 0: true };
export const held: { key: T3; at: Map<string, T3> } = { key: "1", at: new Map([["a", "0"]]) };
export const rest: Exclude<T3, number> = "1";
export function which(key: T3): string {
	if (key === "0") return "first";
	if (typeIs(key, "number")) return `at ${key}`;
	return "other";
}
export class Reader<K extends T3 = "0"> {
	constructor(readonly key: K) {}
	read(list: T4) { return list[this.key as "0"]; }
}
export const reader = new Reader("1").read([5, 4]);
// 0 is a key, and Luau takes it for true.
export function holds(key: T3) { return key ? "holds" : "zero"; }
export const both = [holds(0), holds("0")];
type Mapped = { [K in T3]: 1 };
type Flags = { [K in "0" | "1" as K & T3]: boolean };
type ListKey = keyof List;
type T3 = keyof T4;
type T4 = [number, 4];
type List = string[];
