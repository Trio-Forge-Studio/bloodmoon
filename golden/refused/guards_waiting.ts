// A conditional type waits for the type parameters that only the guard of a function names, written down or not.
declare function isT<T>(x: unknown, y: T): x is T;
type Held<F> = F extends (x: any) => x is infer G ? G : "none";
type Str<F> = F extends (x: unknown) => x is string ? 1 : 2;
// ---
export function outer<T>(y: T) { const is = (x: unknown) => isT(x, y); const r: 0 = null! as (typeof is extends (x: unknown) => x is string ? 1 : 2); }
// ---
export function outer<T>(y: T) { const is = (x: unknown) => isT(x, y); const s: 0 = null! as Str<typeof is>; const h: 0 = null! as Held<typeof is>; }
// ---
// asked for before⏎export function outer<T>(y: T, z: unknown) { const is = (x: unknown) => isT(x, y); if (is(z)) { const g: 0 = z; } const s: 0 = null! as Str<typeof is>; }
// ---
// once it is filled in⏎export function outer<T>(y: T) { const is = (x: unknown) => isT(x, y); return null! as Str<typeof is>; }⏎export const one: 0 = outer("a" as string);⏎export const two: 0 = outer(5);
// ---
export function outer<T>(y: T) { return (x: unknown) => isT(x, y); }⏎export const one: 0 = outer(5);⏎export const two: 0 = null! as Str<ReturnType<typeof outer<string>>>;⏎export const three: 0 = null! as Held<ReturnType<typeof outer<string>>>;
// ---
// written down⏎export function outer<T>(is: (x: unknown) => x is T) { const r: 0 = null! as (typeof is extends (x: unknown) => x is string ? 1 : 2); return null! as Str<typeof is>; }⏎declare function str(x: unknown): x is string;⏎export const one: 0 = outer(str);
// ---
// in an object, and in a function that a function gives⏎export function outer<T>(y: T) { const o = { is: (x: unknown) => isT(x, y), make: () => (x: unknown) => isT(x, y) }; const r: 0 = null! as (typeof o extends { is: (x: unknown) => x is string } ? 1 : 2); const s: 0 = null! as (typeof o extends { make: () => (x: unknown) => x is string } ? 1 : 2); }
// ---
// a function that is no guard waits for nothing⏎export function outer<T>(y: T) { const is = (x: unknown) => x === y || x === 1; const r: 0 = null! as (typeof is extends (x: unknown) => x is string ? 1 : 2); }
// ---
// for the second type parameter, where only the first is written⏎export function outer<S, T>(y: T, z: S) { const is = (x: unknown, w: S) => isT(x, y); type Is<F> = F extends (x: unknown, w: S) => x is string ? 1 : 2; const s: 0 = null! as Is<typeof is>; return null! as Is<typeof is>; }⏎export const one: 0 = outer("a" as string, 5);⏎export const two: 0 = outer(5, "a" as string); // wording: the alias is shown with the type parameters of the function
// ---
// in a method, for a type parameter of the class and for `this`⏎export class K<T> { y!: T; of(z: T) { const is = (x: unknown) => isT(x, z); const me = (x: unknown) => isT(x, this); const s: 0 = null! as Str<typeof is>; const t: 0 = null! as Str<typeof me>; } }
// ---
// filled in from outside, and still for one that waits⏎export function outer<T>(y: T) { return (x: unknown) => isT(x, y); }⏎export function more<U>(u: U) { const is = outer(u); const s: 0 = null! as Str<typeof is>; return null! as Str<typeof is>; }⏎export const one: 0 = more("a" as string);
