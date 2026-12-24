declare const list: Array<number>;
declare const fixed: readonly string[];
declare const pair: [number, string];
declare const text: string;
declare const word: "word";
declare const tpl: `id-${string}`;
declare const map: Map<string, number>;
declare const frozen: ReadonlyMap<string, number>;
declare const weak: WeakMap<Instance, number>;
declare const set: Set<string>;
declare const frozenSet: ReadonlySet<string>;
declare const weakSet: WeakSet<Instance>;
declare const voxels: ReadVoxelsArray<number>;
declare const anything: any;
declare const loose: unknown;
declare const nothing: never;
declare const own: { length: number; size: number };
declare const maybeMap: Map<string, number> | undefined;
declare const maybeList: Array<number> | undefined;
declare const maybeText: string | undefined;
declare const mixed: string | number;
declare const either: Map<string, number> | Set<string>;
declare const half: Map<string, number> | { size: number };
declare const some: Array<number> | { length: number };
declare const branded: string & { readonly _brand: "a" };
declare const tagged: Array<number> & { readonly _brand: "a" };
declare const sized: Map<string, number> & { readonly _brand: "a" };
declare const arrayLike: ArrayLike<number>;
declare const nested: { list: Array<number>; map: Map<string, number>; inner?: { list: Array<number>; map: Map<string, number> } };
interface Names extends Array<string> {
	extra: number;
}
interface Table<V> extends Map<string, V> {}
interface Mine<T> {
	length: T;
	size: T;
}
type Alias = Map<string, number>;
declare const names: Names;
declare const table: Table<number>;
declare const mine: Mine<number>;
declare const alias: Alias;
enum Name {
	A = "a",
	B = "b",
}
declare const named: Name;

export function lengths() {
	return [
		list.length,
		fixed.length,
		pair.length,
		text.length,
		word.length,
		tpl.length,
		voxels.length,
		names.length,
		nested.list.length,
		maybeList.length,
		maybeText.length,
		mixed.length,
		some.length,
		branded.length,
		tagged.length,
		named.length,
		Name.A.length,
		nothing.length,
		[1, 2].length,
		"word".length,
		`a${text}`.length,
		new Array<number>().length,
	];
}

export function sizes() {
	return [
		map.size,
		frozen.size,
		weak.size,
		set.size,
		frozenSet.size,
		weakSet.size,
		table.size,
		alias.size,
		nested.map.size,
		maybeMap.size,
		either.size,
		half.size,
		sized.size,
		new Map<string, number>().size,
	];
}

export function others() {
	return [
		list.size,
		text.size,
		map.length,
		set.length,
		anything.length,
		anything.size,
		loose.length,
		own.length,
		own.size,
		mine.length,
		mine.size,
		arrayLike.length,
		missing.length,
		list["length"],
		map["size"],
		list.lengthy,
	];
}

export function calls() {
	list.size();
	map.size();
	(map.size)();
	map?.size();
	maybeMap?.size();
	print(map.size);
	list.length();
	list.length.foo();
}

export function shapes() {
	const a = (list).length;
	const c = maybeList!.length;
	const h = nested.inner?.list.length;
	const i = nested.inner?.map.size;
	const j = list
		// how many
		.length;
	const k = list . /* here */ length;
	const l = [[list.length].length];
	const m = maybeMap!.size;
	const { length } = list;
	if (list.length > 0 && map.size === 0) {
	}
	return [a, c, h, i, j, k, l, m, length];
}

export function generic<T, U extends Array<number>, M extends Map<string, number>, S extends string>(t: T, u: U, m: M, s: S, both: U | undefined, lists: Array<T>) {
	return [t.length, u.length, m.size, s.length, both.length, lists.length];
}

export function nullable<M extends Map<string, number>, K extends keyof typeof nested>(m: M | undefined, key: K, other: M | Set<string>) {
	return [m.size, nested[key].length, other.size];
}

export function narrowed(value: string | Array<number> | Map<string, number>) {
	if (typeIs(value, "string")) {
		return value.length;
	}
	return [value.length, value.size];
}

export function dead() {
	return 0;
	print(list.length, map.size);
}

export class Holder extends Map<string, number> {
	readonly count = this.size;
	total = () => super.size;
}
declare const holder: Holder;
print(holder.size, list.\u006cength, list . /* a */ length);

export type Length = typeof list.length;
export type Size = (typeof map)["size"];
export let typed: typeof map.size;
