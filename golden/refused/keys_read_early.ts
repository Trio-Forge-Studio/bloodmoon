// The keys of a list or a tuple whose alias is only read when something asks for them, and what a spread of one gives: they are those of the list, wherever it stands.
// ---
declare const g: T3; export const h: { x: 1 } = g; type T3 = keyof T4; type T4 = [number, 4];
declare const g: T3; export const h: 0 = g; type T3 = keyof T4; type T4 = string[];
declare const g: T3; export const h: "length" = g; type T3 = keyof T4; type T4 = readonly string[];
declare const g: Map<string, T3>; export const h: { x: 1 } = g; type T3 = keyof T4; type T4 = [number, 4];
export const h: T3 = "size"; export const l: T3 = "size" as "0"; export const n: T3 = 3; type T3 = keyof T4; type T4 = [number, 4];
export const h: T3 = "nothing"; type T3 = keyof T4; type T4 = [a: number, b?: string, ...rest: T5[]]; type T5 = { x: 1 };
declare const g: { m: T3 }; export const h: 0 = g.m; type T3 = Exclude<keyof T4, "0">; type T4 = [number, 4];
declare const g: T3; export const h: 0 = g; type T3 = keyof (T4 & { own: 1 }); type T4 = number[];
declare const g: T3; export const h: 0 = g; type T3 = keyof (T4 | { length: 1 }); type T4 = number[];
declare const g: T3; export const h: 0 = g; type T3 = keyof T4[]; type T4 = { a: T3 };
declare const g: T3; export const h: 0 = g; type T3 = { k: keyof T4 }; type T4 = [T3, 1];
export type T3 = keyof T3[]; declare const g: T3; export const h: 0 = g; // differs: that the type arguments themselves go in a circle, TS4109, is not said beside it
declare const g: T3; export const h: 0 = g; type T3 = keyof T4; type T4 = [T3, 1]; // differs: that the type arguments themselves go in a circle, TS4110, is not said beside it
declare const g: T3; export const h: 0 = g; type T3 = T4 extends { length: infer N } ? N : "none"; type T4 = [number, 4];
declare const g: T3; export const h: 0 = g; type T3 = { [K in keyof T4]: 1 }; type T4 = [number, 4];
declare const g: T3; export const h: 0 = g; type T3 = T4 extends unknown[] ? 1 : 2; type T4 = number[];
declare const g: T3; export const h: 0 = g; type T3 = [...T4, 5]; type T4 = [number, 4];
interface I { m: T3 } declare const g: I; export const h: 0 = g.m; type T3 = keyof T4; type T4 = Map<string, T3>; // differs: that the type arguments themselves go in a circle, TS4109, is not said beside it
export const k: T3 = "length"; type T3 = keyof T4; type T4 = [number, 4];
export const k: T3 = "0"; export const n: T3 = 0; export const s: T3 = "size"; type T3 = keyof T4; type T4 = [number, 4];
export const k: T3 = "2"; type T3 = keyof T4; type T4 = [number, 4];
declare const m: M; export const a = m.size; export const b: 0 = m[0]; type M = { [K in T3]: 1 }; type T3 = keyof T4; type T4 = [number, 4];
export function f(k: T3) { print(k); } f("size"); f("0"); f(1); f("none"); type T3 = keyof T4; type T4 = [number, 4];
export function f(k: T3): 0 { return k; } type T3 = keyof T4; type T4 = string[];
declare const g: T3; export const h: 0 = g; type T3 = keyof T4; type T4 = T5[]; type T5 = keyof T6; type T6 = T3[]; // differs: that the type arguments themselves go in a circle, TS4109, is not said beside it
declare const g: T3; export const h: 0 = g; type T3 = keyof T4[]; type T4 = keyof T3[]; // differs: that the type arguments themselves go in a circle, TS4109, is not said beside it
declare const g: T3; export const h: 0 = g; type T3 = keyof T4[]; type T4 = { a: keyof T3[] };
type T3 = keyof [T4]; type T4 = keyof [T3]; export const h: T3 = "0"; export const i: T4 = "0"; // differs: that the type arguments themselves go in a circle, TS4110, is not said beside it
declare const g: T3<number>; export const h: 0 = g; type T3<A> = keyof T4<A>; type T4<A> = A[];
declare const g: T3<number>; export const h: 0 = g; type T3<A> = keyof T4<A>; type T4<A> = [A, T3<A>]; // differs: that the type arguments themselves go in a circle, TS4110, is not said beside it
declare const g: T3; export const h: 0 = g; type T3 = [0, ...T4]; type T4 = string[];
declare const g: T3; export const h: 0 = g; type T3 = [...T4, ...T5]; type T4 = [a: 1, b?: 2]; type T5 = readonly [3];
declare const g: T3; export const h: 0 = g; type T3 = [...T4]; type T4 = [T5, 1]; type T5 = { a: T3 };
declare const g: T3; export const h: 0 = g; type T3 = [...T4]; type T4 = [T3, 1]; // differs: that the type arguments themselves go in a circle, TS4110, is not said beside it
export const ok: T3 = [1, 4, 5]; type T3 = [...T4, 5]; type T4 = [number, 4];
export const bad: T3 = ["a", "b", 5]; type T3 = [...T4, 5]; type T4 = [number, 4];
export const k: Key = "size"; export const n: Key = 0; type Pair = [number, 4]; type Key = keyof Pair;
export const k: Key = "none"; type Pair = [number, 4]; type Key = keyof Pair;
declare const g: T3; export const h: { x: 1 } = g; type T4 = [number, 4]; type T3 = keyof T4;
declare const g: T3; export const h: 0 = g; type T4 = string[]; type T3 = keyof T4;
export function f(k: T3): 0 { if (k) { return k; } return 0; } type T4 = [number, 4]; type T3 = keyof T4;
export const ok: T3 = [1, 4, 5]; type T4 = [number, 4]; type T3 = [...T4, 5];
export const bad: T3 = ["a", 4, 5]; type T4 = [number, 4]; type T3 = [...T4, 5];
declare const g: T3; export const h: 0 = g; type T4 = [a: 1, b?: 2]; type T3 = [0, ...T4];
