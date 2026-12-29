interface A { x: number; m(): void }
interface C { x: string }
interface N<T> { v: T }
interface Q { m(): number }
interface D { r: number }
interface I { [k: string]: number }
interface S { a: string }
interface MA { m(x: number): void }
interface MB { m(x: string): void }
interface F { [k: number]: string; [k: string]: string | number }
class U { private p = 1; q = 2 }
class V { protected p = 1; private q = 2; r = 3 }
class W { private q = 2 }
declare const K: unique symbol;
interface R { readonly [k: string]: number }
declare const r: R; declare const part: { readonly [k: string]: number; a: number };
// ---
interface B extends A { x: string }
interface B extends A { x: 1 }
interface B extends A { x?: number }
interface B extends A { y: string }
interface B extends A { m(): number }
interface B extends Q { m(): string }
interface B extends Q { m(a: number): number }
interface B extends Q { m: () => number }
interface B extends U { p: number }
interface B extends U { q: string }
interface B extends U {}
interface B extends Array<number> { length: string }
interface B<T> extends Array<T> { extra: T }
interface B<T> extends N<T> { v: string }
interface B extends N<string> { v: string }
interface B extends Partial<S> { a: number }
interface B extends F { [k: string]: boolean | string | number }
interface B extends Map<string, number> { size(): string }
interface B { (): number; a: string } interface E extends B { (): string }
interface B { chain(): this; eq(o: this): boolean } interface E extends B { more: string }
interface B { eq: (o: this) => boolean } interface E extends B { more: string }
interface B extends D { a: 1 } interface B extends S { r: string }
interface B extends A, C {}
interface B extends A, D {}
interface B extends D, D {}
interface B extends N<number>, N<string> {}
interface B extends N<number>, N<string> { v: never }
interface B extends N<number>, N<string> { v: number }
interface B extends V, W {}
interface L { r?: number } interface B extends L, D {}
interface L { readonly r: number } interface B extends L, D {}
interface B extends MA, MB {}
interface B extends MA, MB { m(x: string | number): void }
interface B extends MA, MB { m(x: boolean): void }
interface B<T> extends N<T>, N<string> {}
interface B extends B {}
interface B extends E {} interface E extends B {}
interface B extends E {} interface E extends L {} interface L extends E {} let x: B; x!.a;
interface B extends E {} type E = B;
interface B<T> extends N<B<T>> {}
interface B extends Pick<B, "x"> { x: number }
interface B extends number {}
interface B extends string {}
interface B extends boolean, unknown, never, any {}
interface B extends symbol {}
interface B extends object {}
interface B extends undefined {}
type E = { a: number } | string; interface B extends E {}
type E = { a: number } & { b: string }; interface B extends E {}
type E<T> = T; interface B<T> extends E<T> {}
type E<T> = T; interface B extends E<S> { b: number }
interface B<T> extends Partial<T> {}
interface B<T extends S> extends Pick<T, "a"> {}
interface B { x: number } interface B { x: string }
interface B { x: number } interface B { x: number }
interface B { x: number | string } interface B { x: string | number } interface B { x: boolean }
interface B<T> { x: T } interface B<T> { x: T }
interface B<T> { x: T } interface B<T> { x: T[] }
interface B { x: string[] } interface B { x: Array<string> }
interface B { x: B } interface B { x: B }
interface B { x?: number } interface B { x: number }
interface B { readonly x: number } interface B { x: number }
interface B { x?: number } interface B { x?: number }
interface B { readonly x: number } interface B { x: string }
interface B { x: number } interface B { x(): void }
interface B { x(): void } interface B { x: () => void } // missed: TypeScript 7.1 refuses it
interface B { x(): void } interface B { x: number } // differs: as TypeScript 7.1 judges it
interface B { x(): void } interface B { x(a: number): void }
interface B { a: number; a: string }
interface B { a: number; a: number }
interface B { a: number; a(): void }
interface B { a(): void; a: number } // differs: as TypeScript 7.1 judges it
interface B { get a(): number; a: number } // missed: TypeScript 7.1 refuses it
interface B { get a(): number; a: string } // differs: as TypeScript 7.1 judges it
interface B { get a(): number; set a(v: number) }
interface B { get a(): number; get a(): number }
interface B { 1: number; "1": number }
interface B { 'q-r': string; "q-r": string } // wording: as TypeScript 7.1 says it
type B = { x: number; x: number };
type B = { x: number; x: string };
{ interface B { a: number; a: string } }
declare class B { a: number } interface B { a: string }
declare class B { a: number } interface B { a: number; b: string }
declare class B { readonly a: number } interface B { a: number }
interface B { [k: string]: number; a: string; b: number; "c": boolean; 1: string; m(): void }
interface B { [k: number]: number; 0: string; a: string }
interface B { a?: number; [k: string]: number }
interface B { a?: number; [k: string]: number | undefined }
interface B { [K]: number; [k: string]: string }
interface B { [K]: number; [k: symbol]: string }
interface B { [k: `a${string}`]: string; ab: number; b: number; [k: string]: string | number }
interface B { [k: `a${string}`]: string; [k: string]: number }
interface B { [k: number]: string; [k: string]: number }
interface B { [k: number]: string; [k: string]: number | string }
interface B { [k: string]: number; [j: string]: number }
interface B { [k: string]: number } interface B { [j: string]: number }
interface B { [k: string | number]: string; [j: number]: string }
interface B extends I { a: string }
interface B extends I { a: 1 }
interface B extends S { [k: string]: number }
interface B extends A { [k: string]: number }
interface B extends I, S {}
interface B extends I { a: string } interface E extends B {}
interface B<T> { [k: string]: T; a: T; b: T[] }
type B = { [k: string]: number; a: string };
type B = { [k: string]: number; [k: number]: string };
type B = { [k: string]: number; [j: string]: string };
function f(x: { [k: string]: number; a: string }) {}
class B { [k: string]: number; a = "x"; m() {} }
class B { [k: string]: number; a = 1 }
class B { [k: string]: number; [j: string]: number }
class B extends V { [k: string]: string }
class B { constructor(public a: string) {} [k: string]: number }
class B { static [k: string]: number; static a = "x"; b = "y" }
class B { static [k: string]: number; b = "y" } const n: number = B.foo;
class B { static [k: string]: number; b = "y" } new B().foo;
class B { static [k: string]: number } class E extends B { static c = "x" } E.foo;
class B { static [k: string]: number; static m() {} }
class B { static readonly [k: string]: number } B.x = 1; B["y"] = 2;
class B { static [k: string]: number } B.x = 1; B["y"] = 2;
class B { readonly [k: string]: number } new B().x = 1;
r.x = 1;
r["x"] = 1; r["a" + "b"] = 1;
r.x += 1; r.x++;
[r.x] = [1];
({ a: r.x } = { a: 1 });
for (r.x of [1, 2]) {}
part.a = 1; part["a"] = 1;
part.b = 1;
declare const u: R | I; u.x = 1;
type B = B;
type B = B | string;
type B = E; type E = B; type L = E;
type B = { a: B };
type B = B[];
type B = keyof B;
interface B { [k: `a-${number}`]: number; "a-1": string; "a-b": string }
interface B { [k: number]: string } interface E extends B { [k: string]: number }
interface B { [k: string]: number } interface E extends B { [k: number]: string }
r["k"] ??= 1; delete r["k"]; [r["k"]] = [1];
for (r["k"] of [1]) {}
declare const list: readonly number[]; list[0]++; delete list[0];
