// Mapped types and keys, from TypeScript's own tests.
// ---
type R = { [K in keyof R]: R[K] }; export type A = R;
// ---
type R1 = { [K in keyof R2]: R2[K] }; type R2 = { [K in keyof R1]: R1[K] }; export type A = R1;
// ---
type T = { [P in P]: string }; export type A = T;
// ---
type T = { [P in Date]: number }; export type A = T;
// ---
type F<T> = { [P in keyof T as T[P] extends Callback ? P : never]: T[P] }; export function f<T>(v: T) { const x: F<T> = v; return x; }
// ---
type F<T> = { [P in keyof T as T[P] extends Callback ? P : never]?: T[P] }; export function f<T>(v: T) { const x: F<T> = v; return x; }
// ---
type F<T> = { [P in keyof T as T[P] extends Callback ? P : never]: T[P] }; export function f<T>(v: F<T>) { const x: T = v; return x; }
// ---
type M<K extends string> = { [P in K as `get${P}`]: { a: P } }; export function f<K extends string>(o: M<K>, k: `get${K}`) { const x: { a: K } = o[k]; return x; }
// ---
type M<K extends string> = { [P in K as Uppercase<P>]: { a: P } }; export function f<K extends string>(o: M<K>, k: Uppercase<K>) { const x: { a: K } = o[k]; return x; }
// ---
type Foo<T extends string> = { [K in T as `get${T}`]: T }; export const g = <T extends string>(t: T, foo: Foo<T>): T => foo[`get${t}`];
// ---
export function f<T, U extends T>(x: T, y: Partial<U>, k: keyof T) { y[k] = x[k]; }
// ---
export function f<T, U extends T, K extends keyof T>(x: T, y: Partial<U>, k: K) { y[k] = x[k]; }
// ---
export function f<T, U extends T>(x: Partial<T>, y: Partial<U>, k: keyof T) { x[k] = y[k]; }
// ---
export function f<T>(x: T, y: Readonly<T>, k: keyof T) { x[k] = y[k]; y[k] = x[k]; }
// ---
export function f<T, U extends T, K extends keyof T>(x: T, y: Readonly<U>, k: K) { y[k] = x[k]; }
// ---
export function f<T, U, K extends keyof T & keyof U>(x: { [P in K]: T[P] }, y: { [P in K]: U[P] }) { y = x; return y; }
// ---
export function f<T>(p: Partial<T>, r: Readonly<T>, pr: Partial<Readonly<T>>, rp: Readonly<Partial<T>>) { const a: Partial<T> = pr; const b: Readonly<Partial<T>> = p; const c: Readonly<Partial<T>> = pr; const d: Partial<Readonly<T>> = rp; const e: Readonly<T> = rp; return [a, b, c, d, e, r]; }
// ---
type Non<T> = { [P in keyof T]: undefined extends T[P] ? never : P }[keyof T]; type Child<T> = { [P in Non<T>]: T[P] }; interface W { "type": "list"; size?: number; "each": Child<W> } declare const x: Child<W>; export const t = x.type; // differs: the keys of a written mapped type are only looked at after the statements
// ---
type PT = "b" | "c"; export type A = { model: "a"; [P in PT]: void }; export type B = { a: PT; b: 1; [P in PT]: void };
// ---
type PT = "b" | "c"; export interface I { [P in PT]: void } export interface J { a: 1; [P in PT]: void; b: 2 }
// ---
type PT = "b" | "c"; export class C { [P in PT]: any } // differs: as TypeScript 7.1 judges it
// ---
declare const k: "b"; export interface I { [k in "b"]: void; a: string; m(): void }
// ---
export function f<K extends string>(a: { [key: string]: number }, b: { [P in K]: number }) { b = a; return b; }
// ---
interface S { a: string; b: number } export type A = [S[boolean], S[string | number], S[string | boolean], string[][boolean], { [x: string]: 1 }[boolean], S["c" | "d"], any[boolean]];
// ---
type M6<K extends string> = { [P in K as `_${P}`]: P }; export function f6<K extends string>(obj: M6<K>, key: keyof M6<K>, k2: `_${K}`, k3: `_${string}`) { k2 = key; k3 = key; const v: 1 = obj[key]; return v; } // differs: as TypeScript 7.1 judges it
// ---
export function f<T, U extends T, A extends string, B extends A>(x: { [P in B as `p_${P}`]: T }, y: { [Q in A as `p_${Q}`]: U }, z: { [Q in A as `q_${Q}`]: U }) { x = y; y = x; x = z; return x; }
// ---
type Circular<T> = { [P in keyof T]: Circular<T> }; type Four = [number, number, number, number]; export function f(a: Circular<Four>): Four { return a; } // differs: as TypeScript 7.1 judges it
// ---
export function f<T extends { [K in keyof T]: string }>(k: keyof T) { k = 42; k = "hello"; }
// ---
type PT = "b" | "c"; export type A = { [P in PT]: void; m(): void; readonly a: 1 }; export interface I { m(): void; [P in PT]: void }
// ---
export function f<T, U>(a: keyof T | keyof U, b: keyof T & keyof U) { a = b; b = a; return b; }
// ---
export function f<T extends { [x: string]: number }, K extends string>(o: T, k: keyof T) { o[k] = 1; const n: number = o[k]; return n; }
// ---
export function f<T, K extends Extract<keyof T, string>>(o: T, k: K) { for (const i in o) { k = i; } }
// ---
export function f<T>(o: T) { let k: keyof T; for (k in o) { const v = o[k]; } for (const j in o) { const w: string = j; const u: number = o[j]; } }
