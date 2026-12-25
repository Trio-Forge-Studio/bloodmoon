// A conditional type in the first branch of another that checks the same type parameter does not go over the members of a union.
declare function made<T>(): T;
export {};
// ---
type F<T> = [T] extends [string] ? T extends "a" ? 1 : 2 : 3; const x: null = made<F<"a" | "b">>();
type F<T> = [T] extends [string] ? T extends "a" ? 1 : 2 : 3; const x: null = made<F<"a">>(); const y: null = made<F<1>>(); const z: null = made<F<never>>();
type F<T> = T extends string | number ? T extends "a" ? 1 : 2 : 3; const x: null = made<F<"a" | "b" | true>>();
type F<T> = [T] extends [any] ? T extends "a" ? 1 : 2 : 3; const x: null = made<F<"a" | "b">>();
type F<T> = [T] extends [unknown] ? T extends "a" ? 1 : 2 : 3; const x: null = made<F<"a" | "b">>();
type F<T> = [T] extends [any] ? [T] extends [string] ? T extends "a" ? 1 : 2 : 3 : 4; const x: null = made<F<"a" | "b">>();
type F<T> = [T] extends [string] ? { x: T extends "a" ? 1 : 2 } : 3; const x: null = made<F<"a" | "b">>();
type F<T> = [T] extends [string] ? (x: T extends "a" ? 1 : 2) => void : 3; const x: null = made<F<"a" | "b">>();
type F<T> = [T] extends [number] ? 3 : T extends "a" ? 1 : 2; const x: null = made<F<"a" | "b">>();
type F<T> = [[T]] extends [[string]] ? T extends "a" ? 1 : 2 : 3; const x: null = made<F<"a" | "b">>();
type F<T> = [T, 1] extends [string, 1] ? T extends "a" ? 1 : 2 : 3; const x: null = made<F<"a" | "b">>();
type F<T> = [T] extends [infer U] ? T extends "a" ? 1 : 2 : 3; const x: null = made<F<"a" | "b">>();
type F<T> = [T] extends [infer U] ? U extends "a" ? 1 : 2 : 3; const x: null = made<F<"a" | "b">>();
type F<T, U> = [T] extends [U] ? U extends "a" ? 1 : 2 : 3; const x: null = made<F<"a" | "b", "a" | "b">>();
type F<T, U> = [T] extends [U] ? T extends U ? 1 : 2 : 3; const x: null = made<F<"a" | "b", "a" | "b">>();
type F<T> = [T] extends [string] ? G<T> : 3; type G<T> = T extends "a" ? 1 : 2; const x: null = made<F<"a" | "b">>();
type F<T> = [T] extends [string] ? Array<T extends "a" ? T : 2> : 3; const x: null = made<F<"a" | "b">>();
type F<T> = [T] extends [string] ? [T] extends ["a" | "b"] ? T extends "a" ? 1 : T : 4 : 3; const x: null = made<F<"a" | "b">>();
type F<T> = [T] extends [string] ? T extends "a" ? 1 : T extends "b" ? 2 : 5 : 3; const x: null = made<F<"a" | "b">>(); const y: null = made<F<"b" | "c">>();
type F<T> = [T] extends [object] ? { [K in keyof T]: T[K] extends string ? 1 : 2 } : 3; const x: null = made<F<{ a: string; b: 1 | "" }>>();
type F<T> = [T] extends [object] ? { [K in keyof T]: K extends "a" ? 1 : 2 }[keyof T] : 3; const x: null = made<F<{ a: string; b: 1 }>>();
type F<T> = T extends (infer E)[] ? E extends string ? 1 : 2 : 3; const x: null = made<F<("a" | 1)[]>>();
type F<T> = T extends (infer E extends string | number)[] ? E extends string ? 1 : 2 : 3; const x: null = made<F<("a" | 1)[]>>();
type F<T extends string> = [T] extends ["a" | "b"] ? T extends "a" ? T : never : 3; const x: null = made<F<"a" | "b">>(); const y: null = made<F<"a">>();
interface Q<T> { f: [T] extends [string] ? T extends "a" ? 1 : 2 : 3 } const x: null = made<Q<"a" | "b">>().f;
export function f<T>(x: [T] extends [string] ? T extends "a" ? 1 : 2 : 3) { const y: null = x; }
export function f<T extends "a" | "b">(x: [T] extends [string] ? T extends "a" ? 1 : 2 : 3) { const y: null = x; const z: 1 | 2 = x; const w: 2 = x; }
export function f<T extends "a" | "b">(x: T extends string ? T extends "a" ? 1 : 2 : 3) { const y: null = x; const z: 1 | 2 = x; const w: 2 = x; }
export function f<T>(item: T, cb: T extends string ? (T extends "a" ? T : 1) : 2) { const y: null = cb; const z: "a" | 1 | 2 = cb; }
export function f<T>(x: T extends string ? T extends "a" ? 1 : 2 : 3): T extends string ? T extends "a" ? 1 : 2 : 3 { return x; }
type Not<T> = [T] extends [string] ? Exclude<T, "a"> : 3; const x: null = made<Not<"a" | "b" | "c">>();
type Not<T, U> = [T] extends [U] ? T extends U ? never : T : 3; const x: null = made<Not<"a" | "b", string>>();
