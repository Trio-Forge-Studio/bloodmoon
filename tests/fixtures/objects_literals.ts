// Names worked out while running, and what reads them back.
export function keys(k: string, i: number) {
	const byString = { [k]: 1, b: 2 };
	const byNumber = { [i]: "a", 2: "b", ["c"]: true };
	const made: { [name: string]: number } = { [k]: 1, ["x" + k]: 2, y: 3 };
	const list: { [n: number]: string } = { 1: "one", [2]: "two", [i]: "i" };
	return [byString[k] + 1, byNumber[i].size(), made[k], made.y, list[1].size(), byNumber[2], byNumber.c];
}
let n = 0;
export const counted = {
	first: n++,
	[n++]: n,
	[++n](x: 5) {
		return this.twice(x);
	},
	twice(x: 5) {
		return x * 2;
	},
	[`k${n}`]: () => n,
};

// A method after a spread, by name, by an odd name and by one worked out.
const base = { a: 1, b: "b" };
export const methods = {
	...base,
	plain() {
		return this.a;
	},
	"odd name"() {
		return this.b;
	},
	[n]() {
		return n;
	},
	free: () => 1,
};

// What may not be there is only copied when it is.
export function maybe(
	one: { a: number } | undefined,
	two: { a: number } | "",
	three: { b: string } | 0,
	four?: { a: string; c?: number },
	five?: false | { d: number },
) {
	const all = { a: "", ...one, ...two, ...three, ...four, last: true };
	const first = { ...one };
	const call = { ...one, ...give(), z: 1 };
	const flag = { ...(five !== undefined && five), ...(n > 1 && { e: 1 }) };
	return [all.a, all.b, all.c, first.a, call.a, flag.d, flag.e];
}
function give(): { a: number } | undefined {
	return undefined;
}
export function either(x: { kind: "a"; a: number } | { kind: "b"; b: string }) {
	const copy = { ...x, more: 1 };
	return copy.kind === "a" ? copy.a : copy.b.size();
}
export function rest<T extends object>(x: T) {
	return { ...x, extra: 1 }.extra;
}
