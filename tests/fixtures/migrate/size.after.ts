// `size()`: `length` of arrays and strings, `size` of maps and sets.
declare const list: Array<number>;
declare const fixed: ReadonlyArray<string>;
declare const text: string;
declare const map: Map<string, Array<string>>;
declare const seen: ReadonlySet<number>;
declare const maybe: Array<number> | undefined;
declare const anything: any;
declare function use(...values: Array<unknown>): void;

// Arrays and strings.
use(list.length, fixed.length, text.length, "abc".length, `a${text}`.length, [1, 2].length);
declare const pair: [string, number];
declare const row: readonly [string, number];
declare const several: LuaTuple<[number, string]>;
use(pair.length, row.length, several.length);

// Maps and sets, also the weak ones and those that cannot be written to.
declare const fixedMap: ReadonlyMap<string, number>;
declare const weak: WeakMap<object, number>;
declare const weakSet: WeakSet<object>;
use(map.size, seen.size, new Set<string>().size, fixedMap.size, weak.size, weakSet.size);

// Conditions and comparisons.
if (map.size) use(1);
if (map.size === 0 || !list.length) use(2);
for (let i = 0; i < list.length; i++) use(list[i]);

// Chains, `!`, parentheses and what stands around it.
use(maybe?.length, maybe!.length, (list).length, (list.length), list.length!, list.length);
use(map.get("a")?.length, map.get("a")!.length, -list.length, list.length as number, `${list.length}`);

// Comments and blanks stay.
use(list . length, list /* a */ . /* b */ length /* c */  /* d */ );
use(
	list
		.filter(x => x > 1) // some
		.length
			// none
		,
);

// Inside each other.
use(text.sub(1, text.sub(2, text.length).length), map.get(text.sub(1, list.length))!.length);
use([[[[[[[[[[[[[[list.length].length].length].length].length].length].length].length].length].length].length].length].length].length].length);

// Unions: only where each member has the same.
declare const either: string | Array<number>;
declare const both: Map<string, number> | Set<string>;
declare const mixed: Map<string, number> | Array<number>;
use(either.length, both.size, mixed.size());
if (typeIs(either, "string")) use(either.length);

// Type parameters.
function counted<T extends Array<unknown>, U extends string | Array<number>, V extends ReadonlyMap<string, T>>(a: T, b: U, c: V, d: Array<T>) {
	return a.length + b.length + c.size + d.length;
}
use(counted);

// What the program has itself is not touched.
class Stack {
	private readonly items = new Array<number>();
	size() {
		return this.items.length;
	}
	twice() {
		return this.size() * 2;
	}
}
class Heap extends Stack {
	size() {
		return super.size() + 1;
	}
}
interface Sized {
	size(): number;
}
interface Counted extends Map<string, number> {
	size(): number;
}
interface Names extends Array<string> {
	first: string;
}
declare const sized: Sized;
declare const own: Counted;
declare const names: Names;
declare const half: Sized | Array<number>;
function read<T extends Sized>(x: T) {
	return x.size();
}
use(new Stack().size(), new Heap().size(), sized.size(), own.size(), names.length, half.size(), read);
use({ size: () => 1 }.size());

// Nothing is known of the type.
use(anything.size(), anything.list.size(), anything.size);

// Quotes, and `size` that nothing calls.
use(list["size"](), map["size"](), sized["size"]());
use(list.size, [text].map(x => x.size));
{
	const { size } = list;
	const { size: count } = map;
	use(size, count);
}
function taken({ size }: Array<number>, [{ size: inner }]: [string]) {
	use(size, inner);
}
use(taken);

// Converted by hand before.
use(list.length, text.length, list.length + list.length, map.size);

// A chain over several lines.
declare const numbers: Array<number>;
use(numbers
	.filter(x => x > 0)
	.map(x => x * 2)
	.map(x => `${x}`)
	.length);

// A union with a part that has no `size`, also when that part is an intersection.
interface Named {
	name: string;
}
interface Aged {
	age: number;
}
declare const part: Array<number> | (Named & Aged);
use(part.size());

// What is shown of a long expression is cut, and on one line.
use(numbers
	.filter(x => x > 0)
	.map(x => x * 2)
	.filter(x => x < 100)
	.map(x => `${x}`)
	.size);

// `size` of a Map or a Set is a number and, until that goes, a function too: what reads it keeps its type.
if (map.size === 0) use(1);
if (map.size) use(2);
use(map.size + map.size, seen.size + 1);

// In an array pattern `size` is only the name of a variable: nothing is taken by it.
declare function measure(): LuaTuple<[number, number]>;
declare const rows: Array<[number, number]>;
{
	const [size, other] = measure();
	use(size, other);
	let [first, second] = [size, other];
	[first, size] = measure();
	use(first, second);
}
for (const [x, size] of rows) use(x, size);
use(rows.map(([x, size]) => x + size));
function spread([size]: Array<number>) {
	use(size);
}
use(spread);

// An object pattern inside one takes it all the same.
declare const lists: Array<Array<number>>;
for (const [{ size }] of [lists]) use(size);

// In a class: the first value of a field, and an index from the end.
class History {
	private readonly past = new Array<string>();
	private count = this.past.length;
	last() {
		return this.past[this.past.length - 1];
	}
}
use(History);
for (const i of $range(list.length - 1, 0, -1)) use(list[i]);
