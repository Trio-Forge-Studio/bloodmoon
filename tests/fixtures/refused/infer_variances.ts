// Two uses of one interface or alias with other arguments. TypeScript tries once what happens to it
// with a wide and a narrow type, and then goes by the arguments, except where a mapped type over
// unknown keys, a template or the rest of a list makes that worth nothing.
// ---
class A { x = "A"; y = 0; } class B { x = "B"; z = true; } type T<X extends { x: any }> = Pick<X, "x">; declare let a: T<A>; declare let b: T<B>; b = a; a = b; export {};
// ---
class A { x = "A"; y = 0; } class B { x = "B"; z = true; } type T2<X extends { x: any }> = Pick<X, "x">; type C = T2<A>; type D = T2<B>; declare let c: C; declare let d: D; c = d; d = c; export {};
// ---
class A { x = "A"; y = 0; } class B { x = "B"; z = true; } type T3<X extends { x: any }> = { [K in "x"]: X[K] }; declare let e: T3<A>; declare let f: T3<B>; e = f; f = e; export {};
// ---
class A { x = "A"; y = 0; } class B { x = "B"; z = true; } type T4<X> = Pick<X, keyof X & "x">; declare let g: T4<A>; declare let h: T4<B>; g = h; h = g; export {};
// ---
class A { x = "A"; y = 0; } class B { x = "B"; z = true; } type T5<X extends { x: any }> = { x: X["x"] }; declare let i: T5<A>; declare let j: T5<B>; i = j; j = i; export {};
// ---
class A { x = "A"; y = 0; } class B { x = "B"; z = true; } type T6<X extends { x: any }, K extends keyof X> = Pick<X, K>; declare let k: T6<A, "x">; declare let l: T6<B, "x">; k = l; l = k; export {};
// ---
class A { x = "A"; y = 0; } class B { x = "B"; z = true; } type T7<X> = Omit<X, "y" | "z">; declare let m: T7<A>; declare let n: T7<B>; m = n; n = m; export {};
// ---
class A { x = "A"; y = 0; } class B { x = "B"; z = true; } type T8<X> = Partial<X>; declare let o: T8<A>; declare let p: T8<B>; o = p; p = o; export {};
// ---
class A { x = "A"; y = 0; } class B { x = "B"; z = true; } type T9<X extends { x: any }> = Partial<Pick<X, "x">>; declare let q: T9<A>; declare let r: T9<B>; q = r; r = q; export {};
// ---
class A { x = "A"; y = 0; } class B { x = "B"; z = true; } type U1<X extends { x: any }> = Readonly<Pick<X, "x">>; declare let s: U1<A>; declare let t: U1<B>; s = t; t = s; export {};
// ---
class A { x = "A"; y = 0; } class B { x = "B"; z = true; } type U2<X extends { x: any }> = X["x"][]; declare let u: U2<A>; declare let v: U2<B>; u = v; v = u; export {};
// ---
interface F1<X> { x: X extends string ? 1 : 2 } declare let a: F1<"a">; declare let b: F1<"b">; b = a; export {};
// ---
type F2<X> = { x: X extends string ? 1 : 2 }; declare let c: F2<"a">; declare let d: F2<"b">; d = c; export {};
// ---
interface F3<X> { x: keyof X } declare let e: F3<{ a: 1 }>; declare let f: F3<{ a: 2 }>; f = e; export {};
// ---
type F4<X> = { x: keyof X }; declare let g: F4<{ a: 1 }>; declare let h: F4<{ a: 2 }>; h = g; export {};
// ---
interface F5<X> { x: { [K in keyof X]: 1 } } declare let i: F5<{ a: 1 }>; declare let j: F5<{ a: 2 }>; j = i; export {};
// ---
type F6<X> = { x: { [K in keyof X]: 1 } }; declare let k: F6<{ a: 1 }>; declare let l: F6<{ a: 2 }>; l = k; export {};
// ---
interface F7<X extends { q: any }> { x: X["q"] } declare let m: F7<{ q: 1; a: 1 }>; declare let n: F7<{ q: 1; a: 2 }>; n = m; export {};
// ---
interface F8<X extends { q: any }> { x: { [K in "q"]: X[K] } } declare let o: F8<{ q: 1; a: 1 }>; declare let p: F8<{ q: 1; a: 2 }>; p = o; export {};
// ---
interface F9<X> { x: X extends { q: infer U } ? U : 2 } declare let q: F9<{ q: 1; a: 1 }>; declare let r: F9<{ q: 1; a: 2 }>; r = q; export {};
// ---
type G1<X> = { x: X extends { q: infer U } ? U : 2 }; declare let s: G1<{ q: 1; a: 1 }>; declare let t: G1<{ q: 1; a: 2 }>; t = s; export {};
// ---
type G2<X> = { [K in keyof X]?: X[K] }; declare let u: G2<{ q: 1; a: 1 }>; declare let v: G2<{ q: 1; b: 2 }>; v = u; export {};
// ---
type G3<X> = { [K in keyof X]-?: X[K] }; declare let w: G3<{ q?: 1; a: 1 }>; declare let x: G3<{ q: 1; a: 1 }>; w = x; x = w; export {};
// ---
type G4<X> = { a: X } | { b: X }; declare let y: G4<1>; declare let z: G4<2>; z = y; export {};
// ---
type G5<X> = (this: X, a: X) => void; declare let aa: G5<1>; declare let ab: G5<number>; aa = ab; ab = aa; export {};
// ---
type G6<X extends { q: any }> = { x: X["q"]; y: X["q"][] }; declare let ac: G6<{ q: 1; a: 1 }>; declare let ad: G6<{ q: 1; a: 2 }>; ad = ac; export {};
// ---
type G7<X> = { x: X extends string ? 1 : 2; y: X }; declare let ae: G7<"a">; declare let af: G7<string>; af = ae; ae = af; export {};
// ---
type G8<X extends { q: any }> = { [K in "q"]: X[K] }; interface H8<X extends { q: any }> { z: G8<X> } declare let ag: H8<{ q: 1; a: 1 }>; declare let ah: H8<{ q: 1; a: 2 }>; ah = ag; export {};
// ---
interface F1<X> { x: X extends string ? 1 : 2 } type F2<X> = { x: X extends string ? 1 : 2 }; type G8<X extends { q: any }> = { [K in "q"]: X[K] }; function ff<A, B extends A>(p: F2<A>, q: F2<B>, r: G8<{ q: A }>, s: G8<{ q: B }>, t: F1<A>, u: F1<B>) { p = q; q = p; r = s; s = r; t = u; u = t; } export { ff };
// ---
type G6<X extends { q: any }> = { x: X["q"]; y: X["q"][] }; type G8<X extends { q: any }> = { [K in "q"]: X[K] }; function fg<A extends { q: 1 }, B extends { q: 1 }>(r: G8<A>, s: G8<B>, t: G6<A>, u: G6<B>, v: Pick<A, "q">, w: Pick<B, "q">, x: { [K in "q"]: A[K] }, y: { [K in "q"]: B[K] }) { r = s; t = u; v = w; x = y; } export { fg };
// ---
interface Signal<T> { connect(cb: T extends unknown[] ? (...a: T) => void : (a: T) => void): void } declare let a: Signal<"a">; declare let b: Signal<string>; a = b; b = a; export {};
// ---
interface Signal<T> { connect: (cb: T extends unknown[] ? (...a: T) => void : (a: T) => void) => void } declare let a: Signal<"a">; declare let b: Signal<string>; a = b; b = a; export {};
// ---
type Fn<T> = T extends unknown[] ? (...a: T) => void : (a: T) => void; declare let a: Fn<"a">; declare let b: Fn<string>; a = b; b = a; export {};
// ---
type Tree<T> = { v: T extends string ? 1 : 2; kids: Tree<T>[] }; declare let a: Tree<"a">; declare let b: Tree<string>; a = b; b = a; export {};
// ---
type Box<T> = { v: T; next?: Box<Box<T>> }; declare let a: Box<"a">; declare let b: Box<string>; a = b; b = a; export {};
// ---
type A<T> = { v: Partial<T> }; type B<T> = { v: Required<T> }; declare let a: A<{ x: 1 }>; declare let b: A<{ x?: 1 }>; declare let c: B<{ x: 1 }>; declare let d: B<{ x?: 1 }>; a = b; b = a; c = d; d = c; export {};
// ---
type T<X> = Pick<X, keyof X>; declare let a: T<{ x: 1; y: 2 }>; declare let b: T<{ x: number; y: number }>; a = b; b = a; export {};
// ---
function f<A, B extends A>(a: Partial<A>, b: Partial<B>, c: Readonly<A>, d: Readonly<B>, e: Required<A>, g: Required<B>) { a = b; b = a; c = d; d = c; e = g; g = e; } export { f };
// ---
type V<T> = { x: void extends T ? 1 : 2 }; declare let a: V<void>; declare let b: V<number>; a = b; b = a; export {};
// ---
type V<T> = { f: () => T }; declare let a: V<void>; declare let b: V<number>; a = b; b = a; export {};
// ---
interface S1<T> { connect: (cb: T extends unknown[] ? (...a: T) => void : (a: T) => void) => void } declare let a: S1<"a">; declare let b: S1<string>; a = b; b = a; export {};
// ---
interface S2<T> { connect: (cb: T extends unknown[] ? 1 : (a: T) => void) => void } declare let c: S2<"a">; declare let d: S2<string>; c = d; d = c; export {};
// ---
interface S3<T> { connect: (cb: (a: T) => void) => void } declare let e: S3<"a">; declare let f: S3<string>; e = f; f = e; export {};
// ---
interface S4<T> { cb: T extends unknown[] ? 1 : (a: T) => void } declare let g: S4<"a">; declare let h: S4<string>; g = h; h = g; export {};
// ---
interface S5<T> { cb: T extends unknown[] ? (...a: T) => void : 1 } declare let i: S5<["a"]>; declare let j: S5<[string]>; i = j; j = i; export {};
// ---
declare let k: (cb: (a: string) => void) => void; declare let l: (cb: (a: "a") => void) => void; k = l; l = k; export {};
// ---
interface S6<T> { connect: (cb: [T] extends [1] ? 1 : (a: T) => void) => void } declare let m: S6<"a">; declare let n: S6<string>; m = n; n = m; export {};
// ---
interface S1<T> { x: T extends 1 ? 1 : (a: T) => void } declare let a: S1<"a">; declare let b: S1<string>; a = b; b = a; export {};
// ---
interface S2<T> { x: [T] extends [unknown[]] ? 1 : (a: T) => void } declare let c: S2<"a">; declare let d: S2<string>; c = d; d = c; export {};
// ---
interface S3<T> { x: T extends 1 ? 1 : T } declare let e: S3<"a">; declare let f: S3<string>; e = f; f = e; export {};
// ---
interface S4<T> { x: [T] extends [1] ? 1 : T } declare let g: S4<"a">; declare let h: S4<string>; g = h; h = g; export {};
// ---
interface S5<T> { x: T extends 1 ? T : 1 } declare let i: S5<"a">; declare let j: S5<string>; i = j; j = i; export {};
// ---
interface S6<T> { x: T extends 1 ? (a: T) => void : T } declare let k: S6<"a">; declare let l: S6<string>; k = l; l = k; export {};
// ---
interface S7<T> { x: T extends 1 ? { a: T } : { b: T } } declare let m: S7<"a">; declare let n: S7<string>; m = n; n = m; export {};
// ---
interface S8<T, U> { x: T extends 1 ? { a: U } : { b: U } } declare let o: S8<"a", "a">; declare let p: S8<"a", string>; o = p; p = o; export {};
