// What is left of a union where a guard does not hold.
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
// for all classes of Roblox, by a name that does not exist⏎export function f(x: Instance) { return x.IsA("Nope"); }
// ---
export function f(x: Instance) { if (x.IsA("Nope")) { return x.Name; } return x.ClassName; }
