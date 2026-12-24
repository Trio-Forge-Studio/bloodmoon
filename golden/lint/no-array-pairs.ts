declare const list: Array<number>;
declare const fixed: readonly string[];
declare const pair: [number, string];
declare const map: Map<string, number>;
declare const obj: { a: number };
declare const anything: any;
declare const loose: unknown;
declare const nothing: never;
declare const text: string;
declare const maybe: Array<number> | undefined;
declare const either: Array<number> | Map<string, number>;
declare const both: Array<number> & { readonly _brand: "a" };
declare const arrayLike: ArrayLike<number>;
declare const voxels: ReadVoxelsArray<number>;
declare const lib: { pairs: typeof pairs; ipairs: typeof ipairs };
interface Numbers extends Array<number> {}
type Alias = Array<string>;
declare const numbers: Numbers;
declare const alias: Alias;

export function flagged() {
	for (const [i, v] of pairs(list)) {
	}
	for (const [i, v] of ipairs(list)) {
	}
	for (const [i, v] of pairs(fixed)) {
	}
	for (const [i, v] of pairs(pair)) {
	}
	for (const [i, v] of pairs(maybe!)) {
	}
	for (const [i, v] of pairs(maybe)) {
	}
	for (const [i, v] of pairs(either)) {
	}
	for (const [i, v] of pairs(both)) {
	}
	for (const [i, v] of pairs(voxels)) {
	}
	for (const [i, v] of ipairs(numbers)) {
	}
	for (const [i, v] of pairs(alias)) {
	}
	for (const [i, v] of (pairs)((list))) {
	}
	for (const [i, v] of pairs([1, 2])) {
	}
	for (const [i, v] of pairs(list as ReadonlyArray<number>)) {
	}
	for (const [i, v] of pairs<Array<number>>(list)) {
	}
	for (const [i, v] of ipairs(new Array<string>())) {
	}
	for (const [i, v] of pairs(nothing)) {
	}
	const [first] = pairs(list);
	pairs?.(list);
	pairs(list, map);
	print(pairs(pairs(list)));
}

export function left() {
	for (const [k, v] of pairs(map)) {
	}
	for (const [k, v] of pairs(obj)) {
	}
	for (const [k, v] of pairs(anything)) {
	}
	for (const [k, v] of pairs(loose)) {
	}
	for (const [k, v] of pairs(text)) {
	}
	for (const [k, v] of pairs(arrayLike)) {
	}
	for (const [k, v] of pairs({})) {
	}
	for (const [k, v] of lib.pairs(list)) {
	}
	for (const [k, v] of pairs!(list)) {
	}
	for (const [k, v] of pairs(missing)) {
	}
	pairs();
	next(list);
	new pairs(list);
}

export function generic<T, U extends Array<number>, K extends "a" | "b">(t: T, u: U, maybeU: U | undefined, lists: Array<T>, table: { a: Array<T>; b: Array<number> }, key: K) {
	pairs(t);
	pairs(u);
	pairs(maybeU);
	pairs(lists);
	pairs(table[key]);
}

export function narrowed(value: Array<number> | string) {
	if (typeIs(value, "string")) {
		pairs(value);
	} else {
		pairs(value);
	}
}

export function spread(all: [Array<number>], many: Array<Array<number>>) {
	pairs(...all);
	pairs(...many);
	pairs(...list);
}

export function dead() {
	return 0;
	pairs(list);
}

export function shadow(pairs: (list: Array<number>) => void) {
	pairs(list);
}
