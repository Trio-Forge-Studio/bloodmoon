// Guards nobody wrote, asked for by all who may, and what a guard leaves of a type.
// ---
// a guard nobody wrote: chosen by it, before it and after it⏎interface A { a: string } interface B { b: number }⏎declare const all: (A | B)[];⏎export const one: 0 = all.filter((x) => "a" in x);⏎export const two: 0 = all.filter((x) => typeof x === "string");
// ---
interface A { a: string } interface B { b: number }⏎export function f(x: A | B) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }⏎function is(x: A | B) { return "a" in x; }
// ---
interface A { a: string } interface B { b: number }⏎export function is(x: A | B) { return "a" in x; }⏎export function f(x: A | B) { if (is(x)) { const one: 0 = x; } }
// ---
// shown in a message⏎interface A { a: string } interface B { b: number }⏎function is(x: A | B) { return "a" in x; }⏎export const one: 0 = is;
// ---
interface A { a: string } interface B { b: number }⏎export const one: 0 = is;⏎function is(x: A | B) { return "a" in x; }
// ---
interface A { a: string } interface B { b: number }⏎export const one: 0 = { is: (x: A | B) => "a" in x, not: (x: A | B) => x !== undefined };
// ---
interface A { a: string } interface B { b: number }⏎class K { is(x: A | B) { return "a" in x; } static also = (x?: A) => x !== undefined; }⏎export const one: 0 = new K().is;⏎export const two: 0 = K.also;
// ---
interface A { a: string } interface B { b: number }⏎const make = () => (x: A | B) => "a" in x;⏎export const one: 0 = make;⏎export const two: 0 = make();
// ---
// where a signature with a guard is wanted⏎interface A { a: string } interface B { b: number }⏎declare function take(f: (x: A | B) => x is A): void;⏎take((x) => "a" in x); take((x) => "b" in x); take((x) => true); take((x: A | B): boolean => "a" in x);
// ---
interface A { a: string } interface B { b: number }⏎function is(x: A | B) { return "a" in x; }⏎export const one: (x: A | B) => x is B = is;⏎export const two: (x: A | B) => x is A = is;⏎export const three: (x: A | B) => boolean = is;
// ---
interface A { a: string } interface B { b: number }⏎interface Tester { test(x: A | B): x is A }⏎class K implements Tester { test(x: A | B) { return "a" in x; } }⏎class L implements Tester { test(x: A | B) { return "b" in x; } }⏎export const k: 0 = [new K(), new L()];
// ---
// inferred from⏎interface A { a: string } interface B { b: number }⏎declare function held<T>(f: (x: any) => x is T): T;⏎function is(x: A | B) { return "a" in x; }⏎export const one: 0 = held(is);⏎export const two: 0 = held((x: A | B) => "b" in x);
// ---
// generic, and by one another⏎function there<T>(x: T | undefined) { return x !== undefined; }⏎export const one: 0 = there;⏎export const two: 0 = [1, undefined].filter(there);⏎declare const v: string | undefined;⏎if (there(v)) { const three: 0 = v; } // wording: as TypeScript 7.1 says it
// ---
interface A { a: string } interface B { b: number }⏎function first(x: A | B) { return second(x); }⏎function second(x: A | B) { return third(x); }⏎function third(x: A | B) { return "a" in x; }⏎export const one: 0 = first;
// ---
interface A { a: string } interface B { b: number }⏎function self(x: A | B): boolean { return "a" in x && self(x); }⏎function loop(x: A | B) { return "a" in x && loop(x); }⏎export const one: 0 = loop;
// ---
interface A { a: string } interface B { b: number }⏎declare const all: (A | B)[];⏎let left: A | B | undefined = all[0];⏎while (left && is(left)) { left = all.find((y) => is(y)); }⏎export const one: 0 = left;⏎function is(x: A | B) { return "a" in x; }
// ---
interface A { a: string } interface B { b: number }⏎function is(x: A | B, flag: boolean) { return flag && "a" in x; }⏎function set(x: A | B) { x = { a: "" }; return "a" in x; }⏎function two(x: A | B) { if ("a" in x) return true; return false; }⏎export const one: 0 = [is, set, two];
// ---
// the classes of Roblox, by a name that exists and one that does not⏎export const one: 0 = (x: Instance) => x.IsA("Part");⏎declare const parts: Instance[];⏎export const two: 0 = parts.filter((x) => x.IsA("Part"));
// ---
export function f(x: Instance) { return x.IsA("Nope"); }
// ---
export function f(x: Instance) { if (x.IsA("Nope")) { return x.Name; } return x.ClassName; }
// ---
export function f(x: EnumItem) { return x.IsA("Nope"); }
// ---
export function f(x: EnumItem) { if (x.IsA("Nope")) { return x.Name; } return x.Value; }
// ---
export function h(x: EnumItem) { return x.IsA("NormalId"); }⏎export const one: 0 = h;
// ---
export function f(x: Enum.NormalId | Enum.Axis) { if (x.IsA("Axis")) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
// nothing is left where every member is one of the guard, and something where one is not⏎interface A { a: string } interface B { b: number }⏎interface C { c: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: A | B) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }⏎export function g(x: A | B | C) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
interface A { a: string } interface B { b: number }⏎interface Both { a: string; b: number }⏎declare function is(x: unknown): x is A;⏎export function f(x: A | Both) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }⏎export function g(x: A | B | Both) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
interface A { a: string } interface B { b: number }⏎declare function is(x: unknown): x is A | "a" | 1;⏎export function f(x: A | "a" | 1) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }⏎export function g(x: A | string) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
interface A { a: string } interface B { b: number }⏎declare function is<T>(x: unknown, y: T): x is A | T;⏎export function f<T>(x: A | T, y: T) { if (is(x, y)) { const one: 0 = x; } else { const two: 0 = x; } }⏎export function g<T extends B>(x: A | (T & { t: 1 }), y: T & { t: 1 }) { if (is(x, y)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
class A { a = 1 } class B { b = 1 } class C extends A { c = 1 }⏎declare const made: typeof A | typeof B;⏎export function f(x: A | B) { if (x instanceof made) { const one: 0 = x; } else { const two: 0 = x; } }⏎export function g(x: C | B) { if (x instanceof made) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
// shown where a type has a `?` too many, before anything asks and after it⏎const is = (x: unknown) => typeof x === "string";⏎export let a: (typeof is)?;⏎export const one: 0 = is;⏎export let b: ?(typeof is);
