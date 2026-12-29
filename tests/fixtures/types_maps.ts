// The members that `packages/types/language/maps.d.ts` gives a map and a set, which no project reads yet: what is used here
// is declared as it is there, but for `Iterable`, which the types of today can't hold. `size` is not here: today's types have
// `size()` by that name.
declare global {
	interface ReadonlyMap<K, V> {
		keys(this: ReadonlyMap<K, V>): Array<K>;
		values(this: ReadonlyMap<K, V>): Array<V>;
		entries(this: ReadonlyMap<K, V>): Array<[K, V]>;
	}
	interface ReadonlySet<T> {
		keys(this: ReadonlySet<T>): Array<T>;
		values(this: ReadonlySet<T>): Array<T>;
		entries(this: ReadonlySet<T>): Array<[T, T]>;
		union<U>(this: ReadonlySet<T>, other: ReadonlySet<U>): Set<T | U>;
		intersection<U>(this: ReadonlySet<T>, other: ReadonlySet<U>): Set<T & U>;
		difference(this: ReadonlySet<T>, other: ReadonlySet<unknown>): Set<T>;
		symmetricDifference<U>(this: ReadonlySet<T>, other: ReadonlySet<U>): Set<T | U>;
		isSubsetOf(this: ReadonlySet<T>, other: ReadonlySet<unknown>): boolean;
		isSupersetOf(this: ReadonlySet<T>, other: ReadonlySet<unknown>): boolean;
		isDisjointFrom(this: ReadonlySet<T>, other: ReadonlySet<unknown>): boolean;
	}
	interface MapConstructor {
		new <K, V>(entries: ReadonlyMap<K, V>): Map<K, V>;
		groupBy<K extends defined, T extends defined>(list: ReadonlyArray<T> | ReadonlySet<T>, keyOf: (value: T, index: number) => K): Map<K, Array<T>>;
	}
	interface SetConstructor {
		new <T>(values: ReadonlySet<T>): Set<T>;
		new (values: string): Set<string>;
	}
	interface WeakSetConstructor {
		new <T extends object>(values: ReadonlySet<T>): WeakSet<T>;
	}
	interface ReadonlyArray<T> {
		entries(this: ReadonlyArray<defined>): Array<[index: number, value: T]>;
	}
	interface ArrayConstructor {
		from<K, V>(source: ReadonlyMap<K, V>): Array<[K, V]>;
		from<T extends defined>(source: ReadonlyArray<T> | ReadonlySet<T>): Array<T>;
		from<T extends defined, U extends defined>(source: ReadonlyArray<T> | ReadonlySet<T>, run: (value: T, index: number) => U): Array<U>;
	}
}

interface Pet {
	name: string;
	owner: string;
}

let reads = 0;
function prices(): Map<string, number> {
	reads += 1;
	return new Map([
		["apple", 3],
		["pear", 5],
		["plum", 7],
	]);
}

function sorted(words: string[]): string {
	return words.sort().join(",");
}

function ordered(numbers: number[]): string {
	return numbers.sort((a, b) => a < b).join(",");
}

export function built() {
	const map = prices();
	const copy = new Map(map);
	const again = new Map(map.entries());
	const spread = new Map([...map]);
	const doubled = new Map([
		["a", 1],
		["a", 2],
	]);
	copy.set("fig", 1);
	again.delete("apple");
	print(map, copy, again, spread, doubled);
	print(new Map([...map.entries()]), new Map(prices().entries()), reads);
	print(new Map(["x", "y"].entries()));
	const letters = new Set("hello");
	const numbers = new Set([1, 2, 2, 3]);
	const list = [4, 4, 5];
	const other = new Set(numbers);
	other.add(9);
	print(letters, numbers, other, new Set(list));
	print(new Set(map.keys()), new Set(map.values()), new Set(numbers.values()), new Set(new Set<number>()));
	const held = { name: "Rex", owner: "Ann" };
	print(new WeakSet(new Set([held])).has(held));
}

export function viewed() {
	const map = prices();
	const set = new Set([1, 2, 3]);
	const keys = new Array<string>();
	for (const key of map.keys()) keys.push(key);
	let total = 0;
	for (const value of map.values()) total += value;
	const lines = new Array<string>();
	for (const [key, value] of map.entries()) lines.push(`${key}=${value}`);
	for (const pair of map.entries()) lines.push(`${pair[0]}+${pair[1]}`);
	for (const [key] of map.entries()) lines.push(key);
	print(sorted(keys), total, sorted(lines), reads);
	const seen = new Array<number>();
	for (const value of set.keys()) seen.push(value);
	for (const value of set.values()) seen.push(value + 3);
	for (const [first, second] of set.entries()) seen.push(first + second + 10);
	print(ordered(seen));
	let held = "";
	for (held of map.keys()) {
		if (held === "pear") break;
	}
	print(held);
	print(found(map, 5), found(map, 4));
}

function found(map: Map<string, number>, price: number): string | undefined {
	for (const [key, value] of map.entries()) {
		if (value === price) return key;
	}
	return undefined;
}

function doubling(): (value: number) => number {
	reads += 1;
	return (value) => value * 2;
}

function count(...all: string[]): number {
	return all.size();
}

export function listed() {
	const map = prices();
	const set = new Set([5, 6]);
	print(sorted([...map.keys()]), ordered([...map.values()]), ordered([0, ...set.values(), 9]));
	print(sorted([...prices().keys(), "fig"]), reads);
	print(count(...map.keys()), count(...new Set<string>().values()));
	print(sorted(Array.from(map.keys())), ordered(Array.from(map.values(), (value) => value * 2)));
	// The type is named: our checker does not infer it from a set that has `symmetricDifference`, as TypeScript does.
	print(ordered(Array.from<number>(set)), ordered(Array.from(set.keys(), (value, at) => value * 10 + at - at)));
	print(ordered(Array.from(map.keys(), (_, at) => at)));
	print(Array.from(map).size(), [...set.entries()].size(), [...map.entries()].size());
	// The function is worked out once, after the source.
	print(ordered(Array.from(map.values(), doubling())), reads);
}

export function changed() {
	const map = prices();
	for (const key of map.keys()) map.delete(key);
	const other = prices();
	for (const [key, value] of other.entries()) {
		if (value < 6) other.delete(key);
	}
	const set = new Set([1, 2, 3]);
	for (const value of set.values()) set.delete(value);
	print(map.isEmpty(), other, set.isEmpty());
	map.set("a", 1).set("b", 2);
	map.forEach((value, key, whole) => print(key, value, whole === map) );
}

export function combined() {
	const a = new Set([1, 2, 3]);
	const b = new Set([2, 3, 4]);
	const none = new Set<number>();
	print(a.union(b), a.intersection(b), a.difference(b), a.symmetricDifference(b));
	print(a.union(none), none.union(a), a.intersection(none), none.difference(a), a.symmetricDifference(none));
	const same = a.union(a);
	same.add(99);
	print(same, a, a.union(a) === a, a.difference(a), a.symmetricDifference(a), a.intersection(a));
	print(a.isSubsetOf(a), a.isSubsetOf(b), none.isSubsetOf(a), a.isSubsetOf(none));
	print(a.isSupersetOf(a), a.isSupersetOf(none), none.isSupersetOf(a), a.union(b).isSupersetOf(b));
	print(a.isDisjointFrom(b), a.isDisjointFrom(none), a.isDisjointFrom(new Set([7])), none.isDisjointFrom(none));
}

export function grouped() {
	const pets: Pet[] = [
		{ name: "Rex", owner: "Ann" },
		{ name: "Tom", owner: "Bo" },
		{ name: "Kit", owner: "Ann" },
	];
	const teams = Map.groupBy(pets, (pet) => pet.owner);
	for (const owner of ["Ann", "Bo"]) {
		const team = teams.get(owner)!;
		print(owner, team.map((pet) => pet.name).join(","), team.size());
	}
	print(Map.groupBy([1, 2, 3, 4, 5], (value) => (value % 2 === 0 ? "even" : "odd")));
	print(Map.groupBy([10, 20, 30], (_, at) => at > 0));
	print(Map.groupBy(new Array<number>(), (value) => value));
	print(Map.groupBy(new Set([8]), (value) => value));
}
