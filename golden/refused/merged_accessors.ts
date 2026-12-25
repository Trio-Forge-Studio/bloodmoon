// ---
interface A { get x(): number; } interface A { set y(v: number); }⏎declare const a: A;⏎a.x = 1;⏎a.y = 2;⏎export {};
// ---
interface A { get x(): number; } interface A { set x(v: number); }⏎declare const a: A;⏎a.x = "";⏎export {};
// ---
interface A { get x(): number; } interface A { set x(v: string); }⏎declare const a: A;⏎a.x = "";⏎export {};
// ---
interface A { readonly x: number; } interface A { set y(v: number); get y(): number; }⏎declare const a: A;⏎a.y = 1;⏎a.x = 1;⏎export {};
// ---
interface A { get x(): number; } interface B extends A { set x(v: number); }⏎declare const b: B;⏎b.x = 1;⏎print(b.x);⏎export {};
// ---
interface A { get x(): number; } interface A { set x(v: number); }⏎declare const a: Readonly<A>;⏎a.x = 1;⏎export {};
// ---
interface A { get x(): number; } interface A { get x(): number; }⏎declare const a: A;⏎a.x = 1;⏎export {};
// ---
interface A<T> { get x(): T; } interface A<T> { set x(v: T | undefined); }⏎declare const a: A<number>;⏎a.x = undefined;⏎a.x = "";⏎export {};
// ---
interface A { set x(v: number | string); } interface A { get x(): number; }⏎declare const a: A;⏎a.x = "";⏎a.x = true;⏎const b: string = a.x;⏎export {};
