// A key of type `any` goes through an index signature, or finds nothing.
export {};
declare const k: any;
declare const o: { a: boolean };
declare const u: unknown;
declare const both: { a: 1 } | { b: 5 };
declare const named: { [k: string]: number };
declare const list: number[];
declare const pair: [1, 5];
declare const by_number: { [k: number]: string };
declare const mixed: { [k: number]: 1; [k: string]: 1 | 5 };
declare const lua: LuaTuple<[1, "a"]>;
declare const nothing: { a: 1 } | undefined;
interface I { x: 1 }
declare const i: I;
declare const f: () => void;
declare const s: string;
declare const g: { get(k: string): 1; set(k: string, v: 1): void };
enum E { A }
const enum C { A }
// ---
const x = o[k];
const x: 5 = named[k];
const x: 5 = list[k];
const x: 7 = pair[k];
const x: 5 = by_number[k];
const x: 5 = mixed[k];
const x: 5 = lua[k];
const x = u[k];
const x = both[k];
const x = nothing[k];
const x = i[k];
const x = f[k];
const x = s[k];
const x = g[k];
g[k] = 1;
const x = E[k];
const x = C[k];
function q<T extends { a: 1 }>(x: T) { return x[k]; }
o[k] = 1;
list[k] = "a";
const { [k]: z } = o;
const { [k]: z } = named;
let z; ({ [k]: z } = o);
const x = { a: 1 }[k];
const x = [1][k];
class K { a = 1; m() { return this[k]; } }
const x = o[missing];
const x = o[k]?.a;
const x = k[k];
const x = pair[k];
const x = list[k];
const x = k.length;
const { length: x } = k;
const { [k]: x } = pair;
let z; ({ [k]: z } = pair);
const x = k["other"];
