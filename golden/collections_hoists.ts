declare const list: Array<{ a?: () => number; b: number }>;
declare const map: Map<() => number, number>;
declare const pairs_of: IterableFunction<LuaTuple<[() => number, number]>>;
declare const loose: IterableFunction<LuaTuple<number[]>>;
export {};

for (const { a = () => b, b } of list) print(a(), b);
for (const [a = () => b, b] of map) print(a(), b);
for (const [a = () => b, b] of pairs_of) print(a(), b);
for (const [a = 1, b = () => a] of loose) print(a, b);
let i = 0;
for (const v of [1, i++]) print(v);
for (const [a = i++, b = i++] of loose) print(a, b);
declare const deep: Map<string, { f?: () => string; x: { y?: () => number; z: number }; s: string }>;
for (const [, { f = () => s, x: { y = () => z, z }, s }] of deep) print(f(), y(), z, s);
for (const [name, { f = () => name }] of deep) print(f());
declare const sets: Set<[(() => number) | undefined, number]>;
for (const [c = () => d, d] of sets) print(c(), d);
for (const [c, d = c ? c() : 1] of sets) print(d);
