// A conditional type on a function whose return type nobody wrote waits for the type parameters its body names.
type Gives<F> = F extends () => infer R ? R : "none";
// ---
// not asked for before, with a name and in brackets⏎export function outer<T>(y: T) { const get = () => y; const s: 0 = null! as (typeof get extends () => string ? 1 : 2); const t: 0 = null! as ([typeof get] extends [() => string] ? 1 : 2); }
// ---
export function outer<T>(y: T) { const list = () => [{ y }]; const s: 0 = null! as (typeof list extends () => { y: string }[] ? 1 : 2); const t: 0 = null! as Gives<typeof list>; }
// ---
// asked for before⏎export function outer<T>(y: T) { const get = () => y; const g: 0 = get(); const s: 0 = null! as (typeof get extends () => string ? 1 : 2); }
// ---
// once it is filled in⏎export function outer<T>(y: T) { const get = () => y; return null! as (typeof get extends () => string ? 1 : 2); }⏎export const one: 0 = outer("a" as string);⏎export const two: 0 = outer(5);
// ---
// for the second type parameter, where only the first is written⏎export function outer<S, T>(y: T, z: S) { const get = (w: S) => y; const s: 0 = null! as (typeof get extends (w: S) => string ? 1 : 2); return null! as (typeof get extends (w: S) => string ? 1 : 2); }⏎export const one: 0 = outer("a" as string, 5);⏎export const two: 0 = outer(5, "a" as string);
// ---
// in a method, for a type parameter of the class and for `this`⏎export class K<T> { y!: T; of() { const get = () => this.y; const me = () => this; const s: 0 = null! as (typeof get extends () => string ? 1 : 2); const t: 0 = null! as (typeof me extends () => string ? 1 : 2); } }
// ---
// a function in a function, and a declared one⏎export function outer<T>(y: T) { const make = () => () => y; function late() { return y; } const s: 0 = null! as (typeof make extends () => () => string ? 1 : 2); const t: 0 = null! as (typeof late extends () => string ? 1 : 2); }
// ---
// filled in from outside, with a type that waits itself⏎function made<T>(y: T) { return () => y; }⏎export function more<U>(u: U) { const get = made(u); const s: 0 = null! as (typeof get extends () => string ? 1 : 2); return null! as (typeof get extends () => string ? 1 : 2); }⏎export const one: 0 = more("a" as string);
// ---
// what waits can still be called⏎export function outer<T>(y: T) { const get = () => y; const some = null! as Extract<typeof get, () => string>; const s: 0 = some(); const none: 0 = null! as Exclude<typeof get, () => string>; }
// ---
// a function that gives nothing of it waits for nothing⏎export function outer<T>(y: T) { const get = () => 5; const s: 0 = null! as (typeof get extends () => string ? 1 : 2); }
// ---
// a method, a property that holds a function, and an accessor⏎export class K<T> { constructor(public y: T) {} get() { return this.y; } held = () => this.y; get now() { return () => this.y; } of() { const s: 0 = null! as (K<T>["get"] extends () => string ? 1 : 2); const t: 0 = null! as (this["get"] extends () => string ? 1 : 2); const u: 0 = null! as (K<T>["held"] extends () => string ? 1 : 2); const v: 0 = null! as (this["held"] extends () => string ? 1 : 2); const w: 0 = null! as (K<T>["now"] extends () => string ? 1 : 2); } }
// ---
export class K<T> { constructor(public y: T) {} get() { return this.y; } held = () => this.y; }⏎export const one: 0 = null! as (K<string>["get"] extends () => string ? 1 : 2);⏎export const two: 0 = null! as (K<number>["held"] extends () => string ? 1 : 2);⏎export type Of<U> = K<U>["get"] extends () => string ? 1 : 2;⏎export function f<U>() { const s: 0 = null! as Of<U>; const t: 0 = null! as Of<string>; }
// ---
// a method of an object, and the object as a whole⏎export function outer<T>(y: T) { const o = { get() { return y; }, held: () => y }; const s: 0 = null! as (typeof o.get extends () => string ? 1 : 2); const t: 0 = null! as (typeof o extends { get(): string } ? 1 : 2); const u: 0 = null! as (typeof o extends { held: () => string } ? 1 : 2); }
// ---
// what it gives, by itself⏎export function outer<T>(y: T) { const get = () => y; const s: 0 = null! as ReturnType<typeof get>; const t: 0 = null! as Gives<typeof get>; const u: 0 = null! as (ReturnType<typeof get> extends string ? 1 : 2); const v: 0 = null! as (typeof get extends () => infer R ? R : "none"); }
// ---
// no type parameter around⏎export function outer(y: string, n: number) { const get = () => y; const num = () => n; const s: 0 = null! as (typeof get extends () => string ? 1 : 2); const t: 0 = null! as (typeof num extends () => string ? 1 : 2); const u: 0 = null! as Gives<typeof get>; }
// ---
// a constructor and a generic function of its own⏎export function outer<T>(y: T) { class C { held = y; } const id = <U>(u: U) => [u, y] as const; const s: 0 = null! as (typeof C extends new () => { held: string } ? 1 : 2); const t: 0 = null! as (typeof id extends (u: number) => readonly [number, string] ? 1 : 2); }
// ---
// a class in a generic function, what its static members give, and one made of it⏎export function outer<T>(y: T) { class C { static get = () => y; static held = y; made = y; } const s: 0 = null! as (typeof C extends { get: () => string } ? 1 : 2); const t: 0 = null! as (typeof C extends { held: string } ? 1 : 2); const u: 0 = null! as (C extends { made: string } ? 1 : 2); const v: 0 = null! as (typeof C.get extends () => string ? 1 : 2); } // wording: the class is shown with the T of the function
