// `T.abc` where `T` is a type: when `abc` is one of its properties, and where TypeScript does not look for one.
type Tuple = [1, 2]; type Box = { abc: string; inner: { b: 1 } }; namespace N { export interface K { q: 1 } export type L = [1] }
// ---
let a: Box.abc; let b: Box.none; let c: Box.inner.b; let d: typeof Box.abc;
let a: Tuple.length; let b: Tuple.size; let c: Tuple.lenght;
type U = readonly [1]; let a: U.length; type V = [1, ...2[]]; let b: V.length; type W = number[]; let c: W.length;
function f<T extends [1]>(x: T.length) {} function g<T extends Box>(x: T.abc) {} function h<T>(x: T.abc) {}
type I = Tuple & { x: 1 }; let a: I.length; type U = [1] | [2]; let b: U.length; interface J extends Tuple {} let c: J.length;
interface I extends Box.abc {} // differs: as TypeScript 7.1 judges it
class C implements Box.abc {} // differs: as TypeScript 7.1 judges it
interface I extends Box.inner.b {} class C implements Tuple.length {} // differs: as TypeScript 7.1 judges it
interface I extends Array<Box.abc> {}
interface I<Q extends Box> extends Q.abc {} class C<Q extends Box> implements Q.abc {} // differs: as TypeScript 7.1 judges it
interface I extends N.K.q {} class C implements N.K.q {} let a: N.K.q; let b: N.L.length; // differs: as TypeScript 7.1 judges it
class C { x = 1; static s = 1; } let a: C.x; let b: C.s; class D extends Box.abc {}
type A = { abc: 1 }; namespace A { export type abc = 2; } const a: A.abc = 2; const b: Box["abc"] = "x"; const c: Tuple["length"] = 2; print(a, b, c);
interface I extends N.K { r: 2 } class C implements N.K { q: 1 = 1; } print(new C().q);
