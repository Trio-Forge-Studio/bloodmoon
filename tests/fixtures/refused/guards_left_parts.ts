// What a guard leaves of a union whose members are intersections with what it is a guard for.
// ---
// a name that none of them has, where they share only functions, as the enums of Roblox do⏎interface Item { Name: string; IsA<T extends keyof typeof Kinds>(name: T): this is (typeof Kinds)[T][keyof (typeof Kinds)[T]] } declare namespace Kinds { namespace X { const X1: 1; function From(name: string): "X"; function At(at: number): "X"; } namespace Y { const Y1: 1; function From(name: string): "Y"; function At(at: number): "Y"; } }⏎declare const all: Item[];⏎export const left: 0 = all.filter((x) => x.IsA("Nope"));
// ---
interface Item { Name: string; IsA<T extends keyof typeof Kinds>(name: T): this is (typeof Kinds)[T][keyof (typeof Kinds)[T]] } declare namespace Kinds { namespace X { const X1: 1; function From(name: string): "X"; function At(at: number): "X"; } namespace Y { const Y1: 1; function From(name: string): "Y"; function At(at: number): "Y"; } }⏎declare const all: Item[];⏎export const left = all.filter((x) => x.IsA("Nope"));
// ---
interface Item { Name: string; IsA<T extends keyof typeof Kinds>(name: T): this is (typeof Kinds)[T][keyof (typeof Kinds)[T]] } declare namespace Kinds { namespace X { const X1: 1; function From(name: string): "X"; function At(at: number): "X"; } namespace Y { const Y1: 1; function From(name: string): "Y"; function At(at: number): "Y"; } }⏎function f(x: Item) { return x.IsA("Nope"); }⏎export const one: 0 = f;
// ---
// nothing is left of intersections that each have a member of the guard⏎interface A { a: string } interface B { b: number } interface T { t: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (T & A) | (T & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
// one of them has none⏎interface A { a: string } interface B { b: number } interface T { t: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (T & A) | (T & { c: 1 })) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
interface A { a: string } interface B { b: number } interface T { t: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (T & A) | B) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
interface A { a: string } interface B { b: number } interface T { t: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (T & A) | (A & B) | A) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
// the same parts in another order⏎interface A { a: string } interface B { b: number } interface T { t: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (T & A) | (A & T)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
interface A { a: string } interface B { b: number } interface T { t: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (T & A) | (A & T) | (B & T) | (T & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
// a part like one of the guard, and not that one⏎interface A { a: string } interface B { b: number } interface T { t: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (T & { a: string }) | (T & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
// optional properties⏎interface A { a?: string } interface B { b?: number } interface T { t: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (T & A) | (T & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
interface A { a?: string } interface B { b?: number } interface T { a?: string; b?: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (T & A) | (T & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
interface A { a: string } interface B { b: number } interface T { a?: string; b?: number }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (T & A) | (T & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
// `any` in a part⏎interface A { a: any } interface B { b: any } interface T { a: any; b: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (T & A) | (T & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
interface A { a: string } interface B { b: number } interface T { [key: string]: any }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (T & A) | (T & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
interface A { a: string } interface B { b: number } interface T { t: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (any & A) | (T & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
interface A { a: string } interface B { b: number } interface T { t: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: ({} & A) | ({} & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
// parts that exclude each other⏎interface A { k: 1; a: string } interface B { b: number } interface T { t: 1 } interface K { k: 2 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (K & A) | (T & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
interface A { a: string } interface B { a: number } interface T { a: string }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (T & A) | (T & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
// functions⏎type A = (x: number) => string; type B = (x: string) => number; interface T { t: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (T & A) | (T & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
type A = () => string; type B = () => string | undefined; interface T { t: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f(x: (T & A) | (T & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
// what waits for a type parameter⏎interface A { a: string } interface B { b: number } interface T { t: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f<P>(x: (P & A) | (T & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
interface A { a: string } interface B { b: number } interface T { t: 1 }⏎declare function is(x: unknown): x is A | B;⏎export function f<P extends T>(x: (P & A) | (T & B)) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
interface A { a: string } interface B { b: number } interface T { t: 1 }⏎declare function is<P>(x: unknown, y: P): x is A | P;⏎export function f<P extends B>(x: (T & A) | (T & P), y: P) { if (is(x, y)) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
// classes, and `instanceof`⏎class A { a = 1 } class B { b = 1 } interface T { t: 1 }⏎declare const made: typeof A | typeof B;⏎export function f(x: (T & A) | (T & B)) { if (x instanceof made) { const one: 0 = x; } else { const two: 0 = x; } }
// ---
// more than ten, told apart by a literal⏎type Of<K extends string> = K extends string ? { kind: K } : never;⏎type All = "a" | "b" | "c" | "d" | "e" | "f" | "g" | "h" | "i" | "j" | "k";⏎type With<K> = K extends object ? K & { t: 1 } : never;⏎declare function is(x: unknown): x is Of<All>;⏎export function f(x: With<Of<All>>) { if (is(x)) { const one: 0 = x; } else { const two: 0 = x; } } // wording: as TypeScript 7.1 says it
