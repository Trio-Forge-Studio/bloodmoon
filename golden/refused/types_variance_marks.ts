// `const`, `in` and `out` before type parameters, and what they say of the types they are written on.
interface Next<out T> { a: T; next?: Next<T> }
// ---
interface G1<in T> { a: T }
// ---
interface G2<out T> { f: (x: T) => void }
// ---
interface G3<in out T> { a: T }
// ---
interface G4<out T> { a: T; next: G4<T> }
// ---
interface G5<in T> { f: (x: T) => void; next?: G5<T> }
// ---
type A1<in T> = { a: T };
// ---
type A2<out T> = T;
// ---
type A3<out T> = T[];
// ---
type A4<out T> = (x: T) => void;
// ---
type A5<in T> = (x: T) => void;
// ---
type A6<in T> = { [K in "a" | "b"]: T };
// ---
type A7<in T> = { [K in keyof T]: T[K] }; // wording: the lines that say why
// ---
type A8<out T> = [T];
// ---
type A9<out T> = T extends string ? 1 : 2;
// ---
type A10<out T> = { a: T } | { b: T };
// ---
type A11<out T> = { a: T } & { b: T };
// ---
type A12<in T> = new () => T;
// ---
class C1<in T> { a!: T; }
// ---
class C2<out T> { f(x: T) {} }
// ---
class C3<out T> { private g!: (x: T) => void; }
// ---
class C4<in T, out U> { m!: (x: T) => U; }
// ---
class C5<in T, out U> { m!: (x: U) => T; }
// ---
interface G6<out T extends string> { f: (x: T) => void }
// ---
interface G7<in T = string> { a: { b: { c: T } } }
// ---
interface G8<in T> { (): T }
// ---
interface G9<in T> { [k: string]: T }
// ---
interface G10<in T> { a: T[] }
// ---
interface G11<in T> { a?: T | undefined; }
// ---
type A13<out T> = {};
// ---
type A14<out T> = string;
// ---
type A15<out T> = typeof undefined;
// ---
type A16<in T> = Array<T>;
// ---
type A17<in T> = Partial<{ a: T }>;
// ---
type A18<in T> = Next<T>;
// ---
function f<in T>(x: T) {}
// ---
type A<const T> = { a: T };
// ---
interface I<out in T> { a: T }
// ---
interface I<in in T> { a: T }
// ---
interface I<out out T> { a: T }
// ---
interface I<public T> { a: T }
// ---
class C<const T> { a!: T; }
// ---
class C { m<out T>(x: T) {} }
// ---
type F = <in T>(x: T) => void;
// ---
type F<in const T> = (x: T) => void;
// ---
class C<in const T> { a!: (x: T) => void; }
// ---
interface I<in out const T> { a: T }
// ---
type M = { m<const T>(x: T): void; n: <const T>(x: T) => void; new <const T>(x: T): 1 };
// ---
const f = <const T,>(x: T) => x;
// ---
interface I<in> { a: 1 }
// ---
interface I<out> { a: out }
// ---
interface I<out extends string> { a: out }
// ---
interface I<in
// ---
T> { a: (x: T) => void }
// ---
interface P<out T> { f(): void } declare const p1: P<1>; const p2: P<number> = p1; const p3: P<2> = p1; const p4: P<"a"> = p1;
// ---
interface Q<in out T> { f(): void } declare const q1: Q<1>; const q2: Q<number> = q1; const q3: Q<1> = q1;
// ---
type PA<out T> = { f(): void }; declare const a1: PA<1>; const a2: PA<number> = a1; const a3: PA<2> = a1;
// ---
type R<in T> = { a: number }; declare const r1: R<1>; const r2: R<number> = r1; const r3: R<2> = r1; declare const r4: R<number>; const r5: R<1> = r4;
// ---
interface M<in T> { a: number } interface M<T> { b: (x: T) => void } declare const m1: M<1>; const m2: M<number> = m1; declare const m4: M<number>; const m5: M<1> = m4;
// ---
interface S<in out T> { readonly a: T } declare const s1: S<1>; const s2: S<number> = s1; const s3: { a: number } = s1;
