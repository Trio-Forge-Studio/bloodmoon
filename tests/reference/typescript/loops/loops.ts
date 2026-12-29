// node tests/reference/typescript/types.mjs --compare tests/reference/typescript/loops/tsconfig.json
// Every way to go over something: loops, spreads, patterns, `yield*`, and what is inferred from them. What
// library.mjs says of `Iterable` decides these types, so they have to be those of 5.9.3. The last line is all wrong.
// It ends with 1 all the same: no type differs, but 7.1.2 has another code for one error and another text for a second.
declare const map: Map<string, number>;
declare const readonlyMap: ReadonlyMap<string, {
	a: 1 | 2;
}>;
declare const weakMap: WeakMap<object, boolean>;
declare const set: Set<"x" | "y">;
declare const readonlySet: ReadonlySet<number>;
declare const weakSet: WeakSet<object>;
declare const array: number[];
declare const readonlyArray: readonly (string | undefined)[];
declare const tuple: [
	number,
	string,
	...boolean[]
];
declare const record: Record<string, Vector3>;
declare const partial: Partial<Record<"a" | "b", number>>;
declare const object: {
	one: number;
	two?: string;
};
declare const iterable: Iterable<Part>;
declare const iterator: IterableIterator<Part>;
declare const either: Map<string, number> | Set<boolean>;
declare const mixed: number[] | Set<string>;
declare const iterableFunction: IterableFunction<number>;
declare const iterableTuple: IterableFunction<LuaTuple<[
	number,
	string
]>>;
declare const anything: any;
for (const a1 of map) { }
for (const [a2, a3] of map) { }
for (const a4 of readonlyMap) { }
for (const [a5, { a: a6 }] of readonlyMap) { }
for (const [a7, a8] of weakMap) { }
for (const b1 of set) { }
for (const b2 of readonlySet) { }
for (const b3 of weakSet) { }
for (const c1 of array) { }
for (const c2 of readonlyArray) { }
for (const c3 of tuple) { }
for (const d1 of pairs(record)) { }
for (const [d2, d3] of pairs(record)) { }
for (const [d4, d5] of pairs(partial)) { }
for (const [d6, d7] of pairs(object)) { }
for (const [d8, d9] of pairs(map)) { }
for (const [d10, d11] of pairs(array)) { }
for (const [d12] of pairs(set)) { }
for (const e1 of ipairs(array)) { }
for (const [e2, e3] of ipairs(array)) { }
for (const [e4, e5] of ipairs(readonlyArray as readonly string[])) { }
for (const f1 of iterable) { }
for (const f2 of iterator) { }
for (const f3 of either) { }
for (const f4 of mixed) { }
for (const f5 of anything) { }
for (const g1 of iterableFunction) { }
for (const g2 of iterableTuple) { }
for (const [g3, g4] of iterableTuple) { }
for (const [h1] of string.gmatch("a b", "%a+")) { }
for (const h2 of "text") { }
for (const [h3, h4] of utf8.codes("text")) { }
function* counts() { yield 1 as number; yield "two" as string; return true as boolean; }
function* asks(): Generator<number, string, Vector3> { const i1 = yield 1; return "done"; }
function* inner() { const i2 = yield* asks(); const i3 = yield* counts(); const i4 = yield* map; const i5 = yield* array; const i6 = yield* set; return i2; }
function* infinite() { while (true)
	yield new Vector3(); }
function* empty() { }
function* onlyReturns() { return 5; }
for (const j1 of counts()) { }
for (const j2 of asks()) { }
for (const j3 of inner()) { }
for (const j4 of infinite()) { }
for (const j5 of empty()) { }
for (const j6 of onlyReturns()) { }
const k1 = counts();
const k2 = asks().next();
const k3 = asks().next(new Vector3());
const k4 = inner();
const k5 = infinite();
const k6 = empty();
const k7 = k1.next().value;
const l1 = [...map];
const l2 = [...set];
const l3 = [...array, ...set];
const l4 = [...counts()];
const l5 = [...iterable];
const l6 = [...tuple];
const l7 = [..."text"];
const l8 = [...pairs(record)];
const [m1, m2] = map;
const [m3, ...m4] = set;
const [m5, ...m6] = counts();
const [m7 = "none"] = readonlyArray;
const [[m8]] = pairs(record);
let m9: number;
[m9] = readonlySet;
function first<T>(from: Iterable<T>): T { for (const n0 of from)
	return n0; return undefined as never; }
const n1 = first(map);
const n2 = first(set);
const n3 = first(counts());
const n4 = first(pairs(record));
const n5 = first(iterableFunction);
const n6 = first(iterator);
function deeper<I extends Iterable<unknown>>(from: I) { for (const o1 of from)
	return o1; return from; }
const o2 = deeper(map);
type Item<I> = I extends Iterable<infer T> ? T : never;
const o3 = undefined! as Item<typeof map>;
const o4 = undefined! as Item<ReturnType<typeof counts>>;
const o5 = undefined! as Item<typeof iterableTuple>;
class Bag<T> implements Iterable<T> {
	constructor(private items: T[]) { }
	*[Symbol.iterator]() { for (const p0 of this.items)
		yield p0; }
}
for (const p1 of new Bag(["a", "b"])) { }
const p2 = new Bag([1])[Symbol.iterator]();
const p3 = first(new Bag([true]));
class Own {
	[Symbol.iterator](): Iterator<Color3> { return undefined!; }
}
for (const q1 of new Own()) { }
const q2 = first(new Own());
class Answer {
	[Symbol.iterator](): Iterator<Color3, string, number> { return undefined!; }
}
for (const q3 of new Answer()) { }
function* q0() { const q4 = yield* new Answer(); }
const r1 = map[Symbol.iterator]();
const r2 = set[Symbol.iterator];
const r3 = iterable[Symbol.iterator]();
const r4 = new Set(map);
const r5 = new Map([["a", 1]]);
const r6 = new Set(["a", "b"]);
const r7 = new Map(readonlyArray.map(s1 => [s1, 1] as const));
async function s0() { const s2 = await Promise.resolve(map); for (const [s3, s4] of s2) { } }
export const t1 = { iterable, iterator, counts, asks, inner, first, deeper, Bag };
export const wrong1: Iterable<string> = map;
export const wrong2: Iterable<number> = counts();
export const wrong3: string = first(map);
for (const wrong4 of 5) { }
for (const wrong5 of object) { }
export const wrong6: Generator<string> = asks();
