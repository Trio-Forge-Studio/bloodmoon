// The members that `packages/types/language/lists.d.ts` gives a list, which no project reads yet: what is used here
// is declared as it is there.
declare global {
	interface ArrayLike<T> {
		readonly length: number;
	}
	interface ReadonlyArray<T> {
		at(this: ReadonlyArray<defined>, index: number): T | undefined;
		slice(this: ReadonlyArray<defined>, start?: number, end?: number): Array<T>;
	}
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
