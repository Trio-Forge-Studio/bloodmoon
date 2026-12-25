// The same where a union holds the type itself: the two unions are a pair of their own, which is told of once.
export {};
// ---
class Base { n: Base | string = "a"; fn() { return 10; } } class Derived extends Base { n: Derived | string = "a"; fn() { return 10 as number | string; } } // wording: `fn` gives `number | string`, in the order it is written
class Base { n: Base | string = "a"; fn() { return 10; } } class Other implements Base { n: Other | string = "a"; fn() { return 10 as number | string; } } // wording: `fn` gives `number | string`, in the order it is written
interface A { n: A | string; x: string } interface B { n: B | string; x: number } declare const a: A; const b: B = a;
interface A { n: A | string; x: string } interface B { n: B | string; x: number } declare const a: A | string; const b: B | string = a;
interface A { n: A | string; x: string } interface B { n: B | string; x: number } declare const a: A; const b: B | string = a;
interface A { n: A | string; x: string } interface B { n: B | string; x: number } declare const a: A | string; const b: B = a;
interface A { n?: A; x: string } interface B { n?: B; x: number } declare const a: A; const b: B = a; const c: B | undefined = a;
interface A { n?: A; x: string } interface B { n?: B; x: number } declare const a: A | undefined; const b: B | undefined = a;
interface A { n: (A | string)[]; x: string } interface B { n: (B | string)[]; x: number } declare const a: A; const b: B = a; const c: (B | string)[] = a.n;
interface A { n: A | string | number | boolean; x: string } interface B { n: B | string | number | boolean; x: number } declare const a: A; const b: B = a; const c: B["n"] = a.n;
interface A { n: A | C; x: string } interface C { n: A | C; y: string } interface B { n: B; x: number } declare const a: A | C; const b: B = a; const c: B = a.n;
interface A { n: A | C; x: string } interface C { n: A | C; x: string } interface B { n: B | D; x: number } interface D { n: B | D; x: boolean } declare const a: A | C; const b: B | D = a;
interface A { n: () => A | string; x: string } interface B { n: () => B | string; x: number } declare const a: A; const b: B = a;
interface A { n: (a: A | string) => void; x: string } interface B { n: (b: B | string) => void; x: number } declare const a: A; const b: B = a;
interface Tree<T> { kids?: Tree<T> | Tree<T>[]; value: T } declare const a: Tree<string>; const b: Tree<number> = a; const c: Tree<number> | Tree<number>[] = a;
type Json = string | Json[] | { [k: string]: Json }; interface A { n: A | string; x: () => void } declare const a: A; const j: Json = a; const k: Json = { a: [a] };
interface A { n: A | null; m: A | string; x: string } interface B { n: B | null; m: B | string; x: number } declare const a: A; const b: B = a;
interface A { n: { a: A | string }; x: string } interface B { n: { a: B | string }; x: number } declare const a: A; const b: B = a;
interface A { x: string; n: A | string } interface B { x: number; n: B | string } declare const a: A | string; const b: B | string = a; const c: B | string = [a][0];
interface A { n: A | string } interface B { n: B | number } declare const a: A; const b: B = a; declare const s: A | string; const t: B | number = s;
interface A { kind: "a"; n: A | C; x: string } interface C { kind: "c"; n: A | C } interface B { kind: "a"; n: B | D; x: number } interface D { kind: "c"; n: B | D } declare const a: A | C; const b: B | D = a; const c: B | D = a as A; // wording: the second error leaves out what the first one told
