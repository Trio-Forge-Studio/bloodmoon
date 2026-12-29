// The members that `packages/types/language/lists.d.ts` gives a list, which no project reads yet: what is used here
// is declared as it is there.
declare global {
	interface ArrayLike<T> {
		readonly length: number;
	}
	interface ReadonlyArray<T> {
		at(this: ReadonlyArray<defined>, index: number): T | undefined;
		slice(this: ReadonlyArray<defined>, start?: number, end?: number): Array<T>;
		findLast(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): T | undefined;
		findLastIndex(this: ReadonlyArray<defined>, test: (value: T, index: number, list: ReadonlyArray<T>) => boolean | undefined): number;
		lastIndexOf(this: ReadonlyArray<defined>, value: T): number;
		lastIndexOf(this: ReadonlyArray<defined>, value: T, from: number): number;
		toSorted(this: ReadonlyArray<defined>, compare?: (a: T, b: T) => number | boolean): Array<T>;
		toReversed(this: ReadonlyArray<defined>): Array<T>;
		toSpliced(this: ReadonlyArray<defined>, start: number): Array<T>;
		toSpliced(this: ReadonlyArray<defined>, start: number, count: number, ...items: ReadonlyArray<T>): Array<T>;
		with(this: ReadonlyArray<defined>, index: number, value: T): Array<T>;
		concat<U extends ReadonlyArray<defined>>(this: ReadonlyArray<defined>, ...items: U): Array<T | Spread<U[number]>>;
		flat(this: ReadonlyArray<defined>): Array<Spread<T>>;
		flatMap<U extends defined>(this: ReadonlyArray<defined>, run: (value: T, index: number, list: ReadonlyArray<T>) => U): Array<Spread<U>>;
	}
	interface Array<T> {
		sort(this: Array<defined>, compare?: (a: T, b: T) => number): Array<T>;
		splice(this: Array<defined>, start: number): Array<T>;
		splice(this: Array<defined>, start: number, count: number, ...items: ReadonlyArray<T>): Array<T>;
		reverse(this: Array<defined>): Array<T>;
		fill(this: Array<defined>, value: T, start?: number, end?: number): Array<T>;
	}
	type Spread<T> = T extends ReadonlyArray<infer U> ? U : T;
}

let reads = 0;
function list(): number[] {
	reads += 1;
	return [10, 20, 30];
}
function index(value: number): number {
	print("index", value);
	return value;
}

export function written(values: number[]) {
	print(values.at(0), values.at(2), values.at(3), values.at(-1), values.at(-3), values.at(-4));
	print(values.at(1.5), values.at(-0.5), values.at(-1.5), values.at(1e10), values.at(-1e10));
	print(list().at(-1), list().at(1), reads);
}

export function asked(values: number[], indices: number[]) {
	for (const i of indices) print(i, values.at(i));
	print(values.at(0 / 0), values.at(math.huge), values.at(-math.huge));
	print(values.at(index(-1)));
}

export function sliced(values: number[]) {
	const all = values.slice();
	all.push(99);
	print(all.join(","), values.join(","), all === values);
	const bounds = [-9, -3, -2, -1, 0, 1, 2, 3, 9];
	for (const start of bounds) {
		print(start, values.slice(start).join(","));
		for (const stop of bounds) print(start, stop, values.slice(start, stop).join(","));
	}
	print(values.slice(1.5).join(","), values.slice(-1.5).join(","), values.slice(0 / 0, math.huge).join(","));
	print(values.slice(undefined, 2).join(","), values.slice(1, undefined).join(","));
	const frozen: ReadonlyArray<number> = table.freeze([1, 2]);
	const copy = frozen.slice();
	copy.push(3);
	const part = frozen.slice(1);
	part.push(4);
	print(copy.join(","), part.join(","), frozen.join(","));
}

interface Sized {
	length: number;
}
function sizeOf(of: Sized): number {
	return of.length;
}
function sizeOfAny<T extends { length: number }>(of: T): number {
	const { length } = of;
	return length;
}
function either(of: string[] | Sized): number {
	return of.length + of["length"];
}

class Queue {
	length = 0;
	add() {
		this.length += 1;
		return this;
	}
}

export function lengths(values: number[], empty: number[]) {
	print(values.length, empty.length, [1].length, values["length"]);
	values.push(4);
	print(values.length, values.length - 1, values[values.length - 1]);
	const { length } = values;
	print(length, sizeOf(values), sizeOf(empty), sizeOf({ length: 7 }), sizeOf({ length: 0 }));
	print(sizeOfAny(values), sizeOfAny({ length: 9 }), either(["a", "b"]), either({ length: 5 }));
	print(new Queue().add().add().length);
	while (values.length > 1) values.pop();
	print(values.length, values.length === 0, empty.length === 0);
	let maybe: number[] | undefined;
	print(maybe?.length, maybe?.at(0), maybe?.slice(1));
	maybe = values;
	print(maybe?.length, maybe?.at(0));
}

export function searched(values: number[]) {
	const odd = (value: number) => value % 2 === 1;
	print(values.findLast(odd), values.findLastIndex(odd), values.findLast(value => value > 9), values.findLastIndex(value => value > 9));
	print(values.findLast((value, at, all) => at < all.size() - 1), [1, 2, 3].findLastIndex((value, at) => at === 1));
	for (const value of [1, 2, 7, 9]) print(value, values.lastIndexOf(value));
	for (const from of [-9, -2, -1, 0, 1, 1.5, -1.5, 9, 0 / 0, math.huge, -math.huge]) print(from, values.lastIndexOf(1, from));
}

// The function of a search that takes entries away: how many are visited is fixed at the start.
export function shrinking() {
	const values = [1, 2, 3, 4];
	print(values.findLast(value => {
		print("seen", value);
		values.pop();
		return false;
	}), values.join(","));
}

export function copied(values: number[]) {
	const before = values.join(",");
	print(values.toReversed().join(","), values.toSorted().join(","), values.toSorted((a, b) => b - a).join(","));
	print(values.toSpliced(1).join(","), values.toSpliced(-1, 1).join(","), values.toSpliced(1, 0, 7, 8).join(","));
	print(values.toSpliced(0, 99).join(","), values.toSpliced(1, -1, 5).join(","), values.join(",") === before);
	const frozen: ReadonlyArray<number> = table.freeze([3, 1, 2]);
	const sorted = frozen.toSorted();
	sorted.push(4);
	const reversed = frozen.toReversed();
	reversed.push(0);
	const spliced = frozen.toSpliced(0, 1);
	spliced.push(9);
	print(sorted.join(","), reversed.join(","), spliced.join(","), frozen.with(0, 5).join(","), frozen.join(","));
	for (const at of [0, 2, -1, -3, 1.5, -0.5, 0 / 0]) print(at, frozen.with(at, 8).join(","));
}

export function changed() {
	const of = () => [1, 2, 3, 4, 5];
	for (const [start, count] of [[1, 1], [-1, 1], [0, 99], [2, 0], [9, 1], [-9, 2], [1, -1], [1.5, 1.5]]) {
		const values = of();
		const taken = values.splice(start, count);
		print(start, count, taken.join(","), values.join(","));
		const more = of();
		print(more.splice(start, count, 6).join(","), more.join(","));
		const longer = of();
		print(longer.splice(start, count, 6, 7, 8).join(","), longer.join(","));
	}
	for (const start of [0, 1, -2, 5, 9]) {
		const values = of();
		print(start, values.splice(start).join(","), values.join(","));
	}
	const turned = of();
	print(turned.reverse() === turned, turned.join(","), turned.reverse().join(","), [1, 2].reverse().join(","));
	const empty: number[] = [];
	print(empty.reverse().size(), empty.splice(0).size(), empty.toReversed().size());
	print(of().fill(0).join(","), of().fill(0, 2).join(","), of().fill(0, -2).join(","), of().fill(0, 1, -1).join(","), of().fill(0, 3, 1).join(","));
}

export function ordered(values: number[]) {
	const by = (a: number, b: number) => (a % 10) - (b % 10);
	print(values.toSorted(by).join(","));
	print(values.sort(by).join(","), values.join(","));
	print(values.toSorted((a, b) => a > b).join(","));
}

interface Pet {
	name: string;
}

function names(pets: ReadonlyArray<Pet>): string {
	return pets.map(pet => pet.name).join(",");
}

function count(of: number): number | number[] {
	if (of === 0) return [];
	if (of === 1) return 1;
	return [of, of];
}

export function joined(values: number[], mixed: Array<number | number[]>) {
	print(values.concat([3, 4], 5, [], [6]).join(","), values.concat().join(","), values.concat(values).join(","), values.join(","));
	print([0].concat(count(0), count(1), count(2)).join(","));
	const pet: Pet = { name: "Rex" };
	const pets: Pet[] = [{ name: "Tom" }];
	print(names(pets.concat(pet)), names(pets.concat([pet, pet], [])), names(pets));
	print(mixed.flat().join(","), mixed.size());
	print([[1, 2], [3], []].flat().join(","), [1, 2].flat().join(","), [[[1], [2]], [[3]]].flat().size());
	const frozen: ReadonlyArray<number> = table.freeze([1, 2]);
	const flat = frozen.flat();
	flat.push(3);
	print(flat.join(","), frozen.concat(3).join(","), frozen.join(","));
}

export function opened(values: number[]) {
	print(values.flatMap(value => count(value)).join(","));
	print(values.flatMap(value => [value, value + 1]).join(","), values.flatMap((value, at) => value * 10 + at).join(","));
	print(values.flatMap((value, at, all) => (at === 0 ? all.toReversed() : [])).join(","));
	const grows = [1, 2, 3];
	print(grows.flatMap(value => {
		grows.push(value);
		return [value];
	}).join(","), grows.join(","));
}
