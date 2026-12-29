// Modifiers of the members of interfaces and object types, and which name an interface that adds nothing goes by.
// ---
type A = { readonly f(): void };
interface A { readonly f(): void; }
interface A { readonly new (): A; }
interface A { readonly f?(): void; }
interface A { readonly "f"(): void; }
interface A { readonly ["f"](): void; }
interface A { readonly f<T>(x: T): void; }
interface A { readonly readonly f(): void; }
interface A { public readonly f(): void; }
interface A { readonly public f(): void; }
interface A { readonly get x(): number; }
interface A { readonly set x(v: number); }
interface A { public get x(): number; }
interface A { readonly get(): number; }
interface A { public f?(): void; }
interface A { x: number } type B = A & { y: string }; interface C extends B {} const c: C = { x: 1 };
type T<X> = { [K in keyof X]: X[K] }; interface A extends T<{ a: 1 }> {} const a: A = {}; // differs: as TypeScript 7.1 judges it
type T = { a: 1 }; interface A extends T {} const a: A = {}; // differs: as TypeScript 7.1 judges it
interface T { a: 1; } interface A extends T {} const a: A = {};
interface T { a: 1; m(): this; } interface A extends T {} const a: A = {}; // differs: as TypeScript 7.1 judges it
interface T { a: 1; m(): this; } interface A extends T {} interface B extends A {} const a: B = {}; // differs: as TypeScript 7.1 judges it
class T { a = 1; } interface A extends T {} const a: A = {}; // differs: as TypeScript 7.1 judges it
interface T<X> { a: X; } interface A extends T<1> {} const a: A = {}; // differs: as TypeScript 7.1 judges it
interface T<X> { a: X; } interface A extends T<1> {} declare const a: A; const b: string = a;
type T = { a: 1 }; interface A extends T {} declare const a: A; const b: string = a;
type T = { a: 1 }; interface A extends T {} declare const a: A; a.b;
type T = { a: 1 }; type U = { b: 1 }; interface A extends T, U {} const a: A = {};
namespace N { export type T = { a: 1 }; } interface A extends N.T {} const a: A = {}; // differs: as TypeScript 7.1 judges it
namespace N { export interface T { a: 1; } } interface A extends N.T {} const a: A = {};
