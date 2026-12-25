declare class A { constructor(x: number); }
declare const u: unknown;
declare const n: number;
declare const xs: number[];
declare const either: number[] | Map<string, number>;
declare const lists: number[] | string[];
declare let nums: number[];
declare let both: number[] | Map<string, number>;
declare const tuples: readonly string[] | [number, string];
declare const named: { readonly [k: string]: number } | { a: number };
declare const named2: { [k: string]: number } | { readonly a: number };
// ---
both = [...either, ...either];
nums = [...either];
nums = [...lists, "a"];
nums = ["a", ...lists];
nums = [...xs, "a"];
nums = [...xs, "a", ...xs];
nums = ["a", ...xs];
nums = [...[1, "a"]];
nums = [...(["a", 1] as [string, number])];
new Map([...either]);
new Map([...xs]);
new Map([...xs, n]);
tuples[0] = 1;
tuples[n] = "a";
[tuples[0], tuples[1]] = [tuples[1], tuples[0]];
named.a = 1; named["a"] = 1; named.b = 1;
named2.a = 1; named2["a"] = 1; named2.b = 1;
declare const v: readonly number[] | { [0]: number }; v[0] = 1; v[0]++; [v[0]] = [1]; // wording: the name is not told as it was declared, `[0]`
declare const v: [number, string] | LuaTuple<[number, string]>; delete v[0]; delete v[n];
declare const v: LuaTuple<[number, string]>; delete v[0];
declare const v: [number, string] | [string, number]; delete v[0];
declare const v: [number?] | number[]; delete v[0];
declare const v: ((x: number) => number) | typeof A; u instanceof v;
declare const v: (() => number) | (new () => object); u instanceof v;
declare const v: ((x: number) => number) | ((x: string) => string); u instanceof v;
declare const v: Function; u instanceof v;
function f<T extends (() => number) | typeof A>(v: T) { return u instanceof v; }
declare const v: typeof A | undefined; u instanceof v;
declare const v: never; u instanceof v;
declare const r: readonly [number, string]; [r[0], r[1]] = ["a", 1];
declare const r: { readonly a: number }; [r["a"]] = ["b"]; ({ a: r["a"] } = { a: "x" });
