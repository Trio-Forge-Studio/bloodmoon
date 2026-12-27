export {};
interface Settings { timeout?: number }
interface Made { new (s: string): { timeout: number } }
interface Other { new (s: string): { other: number } }
declare const made: Made;
type Value<T extends { a: string; b: number }> = T["a" | "b"] extends unknown ? T["a" | "b"] : never;
// ---
const s: Settings = made;
declare const o: Other; const s: Settings = o;
interface I { new (...args: any[]): string } declare const tag: I; tag`x`;
interface I { new (...args: any[]): string } declare const tag: I; const all = [tag`x``y`];
const all = [`a` `b`];
declare const n: number; n`x`; const all = [n`x`];
function f<T extends { a: string; b: number }>(v: Value<T>, a: T["a"]) { const read: T["a"] | T["b"] = v; const write: Value<T> = a; } // wording: the intersection the place comes to is not told of
function f<T extends { a: string; b: number }>(v: T["a" | "b"], a: T["a"]) { const read: T["a"] | T["b"] = v; const write: T["a" | "b"] = a; const both: T["a" | "b"] = v; } // wording: the intersection the place comes to is not told of
function f<T extends { a: string; b: string }>(v: T["a" | "b"], a: T["a"] & T["b"]) { const w: T["a" | "b"] = a; const s: T["a" | "b"] = "x"; }
function f<T extends { a: string }, U extends { a: string }>(v: (T | U)["a"], a: T["a"], b: T["a"] & U["a"]) { const w: (T | U)["a"] = a; const x: (T | U)["a"] = b; }
declare function foo(): void; const foo = { bar: "a" }; const x = foo.bar;
declare function foo(): void; const foo = { bar: "a" } as const; declare const o: { a: number }; const { [foo.bar]: c } = o;
function foo() {} let foo = 1; foo();
import("./nowhere").then((m) => m);
declare function props<K, V>(x: PromiseLike<Map<K, PromiseLike<V> | V>>): Promise<Map<K, V>>; declare const input: Promise<Map<number, Promise<string>>>; const out: Promise<Map<number, string>> = props(input);
declare function props<V>(x: PromiseLike<PromiseLike<V> | V>): V; declare const input: Promise<Promise<string>>; const out: number = props(input);
declare function props<V>(x: Promise<Promise<V> | V>): V; declare const input: Promise<Promise<string>>; const out: number = props(input);
declare function props<V>(x: { a: { a: V | { a: V } } }): V; declare const input: { a: { a: { a: string } } }; const out: number = props(input);
interface Box<T> { get(): T; set(v: T): void } interface Case<T> { get(): T; set(v: T): void } declare function open<V>(x: Case<Case<V> | V>): V; declare const input: Box<Box<string>>; const out: number = open(input);
interface Box<T> { get(): T; inner: Box<T[]> } interface Case<T> { get(): T; inner: Case<T[]> } declare function open<V>(x: Case<V>): V; declare const input: Box<string>; const out: number = open(input);
interface Box<T> { at: T } interface Case<T> { at: T } declare function open<V>(x: Case<Case<Case<V>>>): V; declare const input: Box<Box<Box<string>>>; const out: number = open(input);
type Deep<T> = { [K in keyof T]: Deep<T[K]> }; declare function undo<T>(x: Deep<T>): T; const out: number = undo({ a: { b: { c: { d: 1 } } } });
