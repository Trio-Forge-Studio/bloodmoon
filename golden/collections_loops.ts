declare const map: Map<string, number[]>;
declare const set: Set<string>;
declare const list: number[];
declare const weak: ReadonlyMap<string, [number, number]>;
declare const pairs_of: IterableFunction<LuaTuple<[string, number]>>;
declare const loose: IterableFunction<LuaTuple<number[]>>;
declare const single: IterableFunction<number>;
declare const step: number;

export {};

for (const [key, [first]] of map) print(key, first);
for (const [, [, second]] of weak) print(second);
for (const [key] of map) print(key);
for (const [, value] of map) print(value);
for (const entry of map) print(entry);
for (const text of set) print(text);

for (const [key, value] of pairs_of) print(key, value);
for (const pair of pairs_of) print(pair);
for (const values of loose) print(values);
for (const [value] of loose) print(value);
for (const value of single) print(value);

for (const i of $range(1, 10)) print(i);
for (const i of $range(10, 1, -1)) print(i);
for (const i of $range(1, 10, 2)) print(i);
for (const i of $range(1, 10, step)) print(i);
for (const i of $range(1, 10, -step)) print(i);

const box = { at: 0, name: "" };
for (box.at of list) print(box.at);
for (box.at of $range(1, 3)) print(box.at);
for (box.name of set) print(box.name);

const names = new Set(["one", "two", "end", "not a name"]);
const numbers = new Set([1, 2, step]);
print(names, numbers);
print([...list, 1, ...set, ...list], [...map], [...pairs_of], [...loose], [..."text"]);
