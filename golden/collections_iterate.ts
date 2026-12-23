declare const m: Map<string, number>;
declare const pairsMap: Map<string, [number, string]>;
declare const objects: Map<string, { x: number; y?: number }>;
declare const s: Set<number>;
declare const tuples: Set<[number, string]>;
declare const text: string;
declare const iter: IterableFunction<string>;
declare function getIter(): IterableFunction<number>;
declare function gen(): Generator<number>;
declare const g: Generator<{ x: number }, string, undefined>;
declare const wm: WeakMap<object, string>;
declare const ws: WeakSet<object>;
declare function getMap(): ReadonlyMap<string, number>;
declare function many(...values: Array<unknown>): void;
declare const xs: Array<number>;
let i = 0;

for (const v of s) print(v);
for (const [a, b] of tuples) print(a, b);
for (const x of ws) print(x);
for (const c of text) print(c);
for (const c of "abc") print(c);
for (const f of iter) print(f);
for (const f of getIter()) {
	if (f > 1) continue;
	print(f);
}

for (const [k, v] of m) print(k, v);
for (const [k] of m) print(k);
for (const [, v] of m) print(v);
for (const [] of m) print("none");
for (const [k, v = 3] of m) print(k, v);
for (const [k, [a, b]] of pairsMap) print(k, a, b);
for (const [k, { x, y = 2 }] of objects) print(k, x, y);
for (const [k, v] of getMap()) print(k, v);
for (const [k, v] of wm) print(k, v);
for (const entry of m) print(entry[0], entry[1]);
for (let [k, v] of m) {
	v += 1;
	print(k, v);
}

for (const x of gen()) print(x);
for (const { x } of g) print(x);

let n = 0;
let entry: [string, number];
const box = { n: 0 };
for (n of s) print(n);
for (box.n of s) print(box.n);
for (n of gen()) print(n);
for (entry of m) print(entry);
for (const v of xs) print(v);

for (const x of $range(1, 10)) print(x);
for (const x of $range(1, 10, 2)) print(x);
for (const x of $range(10, 1, -1)) print(x);
for (const x of $range(1, 10, 1)) print(x);
for (const x of $range(i, i + 5, i)) print(x);
for (const x of $range(i++, xs.size(), i++)) print(x);
for (n of $range(1, 3)) print(n);
for (const x of $range(1, s.size())) {
	if (x > 2) break;
	print(x);
}

const a1 = [...s];
const a2 = [...m];
const a3 = [...text];
const a4 = [...iter];
const a5 = [...gen()];
const a6 = [...getMap()];
const b1 = [1, ...s, 2];
const b2 = [1, 2, ...m, ...m, ["x", 3] as [string, number]];
const b3 = ["a", ...text, "b", ...text, "c", "d"];
const b4 = [...xs, ...s, 1, ...xs, ...s];
const b5 = [...s, i++, ...gen(), i++];
const b6 = [1, ...gen(), 2, ...getIter(), 3];
many(...s);
many(1, ...m);
many(i++, i, ...text);
many(...gen());
many(...getIter());
print(...s);
print([...s].size(), [...m][0]);

function chained(sets: Array<Set<number>>, maps: Set<Map<string, Set<string>>>) {
	for (const set of sets) for (const v of set) print(v);
	for (const map of maps) {
		for (const [name, set] of map) {
			for (const v of set) print(name, v);
		}
	}
}
function generic<T extends Set<number>>(set: T) {
	for (const v of set) print(v);
	return [...set];
}
function either(set: Set<number> | ReadonlySet<string>) {
	for (const v of set) print(v);
}
chained([], undefined!);
generic(s);
either(s);
