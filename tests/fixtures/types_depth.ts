// Values read and written by keys of types that wait for a type parameter, and tuples in intersections.

interface Row {
	name: string;
	size: number;
}
interface Wide extends Row {
	extra: string;
}
interface Rows {
	row: Row;
	wide: Wide;
}
type Same<T> = { [K in keyof T]: T[K] };
type Pair<T> = { [K in keyof Same<T>]: [K, Same<T>[K]] }[keyof Same<T>];

export function change<T extends keyof Rows>(row: Rows[T], entries: Array<Pair<Rows[T]>>) {
	for (const [key, value] of entries) {
		row[key] = value;
	}
	return row;
}

export function hold<T extends {}, K extends Exclude<keyof T, Symbol>>(object: T, property: K) {
	return property in object ? "held" : "missing";
}

declare function results(ok: boolean): LuaTuple<[true, string] | [false, ...undefined[]]>;
export function first(ok: boolean) {
	const [done, text] = results(ok);
	return done ? text.size() : 0;
}

export function second(pair: [number, string?]) {
	const [size, text] = pair;
	return text !== undefined ? text.size() + size : size;
}

enum Side {
	Left = 1,
	Right = 2,
}
type Names<T> = { [K in keyof T]?: string };
export function names() {
	const shown: Names<typeof Side> = { Left: "l" };
	return `${shown.Left ?? "none"} ${shown.Right ?? "none"}`;
}
