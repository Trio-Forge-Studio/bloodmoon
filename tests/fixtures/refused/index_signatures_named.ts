// Which index signature an error names, and what a class or an enum adds to an interface that extends its type.
export {};
// ---
interface I { [n: number]: boolean; [s: string]: boolean } const o: I = { [1 as number]: "a" };
interface I { [s: string]: boolean } const o: I = { [1 as number]: "a" };
declare let x: { [k: string]: string }; declare let z: { [k: number]: number }; x = z;
declare let x: { [k: string]: string }; declare let y: { [k: string]: number }; x = y; declare let w: { [k: symbol]: number }; x = w; w = x;
class Base { foo = 1 } class Derived extends Base { bar = 1 } interface A { [x: number]: Derived } class B implements A { [x: string]: Base } // wording: as TypeScript 7.1 says it
class Base { foo = 1 } class Derived extends Base { bar = 1 } interface A { [x: string]: Derived } class B implements A { [x: number]: Base }
class Base { foo = 1 } class Derived extends Base { bar = 1 } class A { [x: number]: Derived } class B extends A { [x: string]: Base }
interface A { [x: number]: string } interface B extends A { [x: string]: number }
interface A { [x: string]: string } interface B extends A { [x: number]: number }
interface A { [x: number]: number } interface B { [x: string]: string } interface C extends A, B {}
interface A { [x: `a${string}`]: number } interface B extends A { [x: string]: string }
declare const s: unique symbol; interface I { [k: symbol]: "x"; [k: number]: "y" } const a: I = { [s]: "y" }; const b: I = { [s]: "x" };
declare const s: unique symbol; interface I { [k: symbol]: "x" } const a: I = { [s]: 1 }; const b: I = { [s]: "x", 1: 2 };
const N = 1 as number; const a: { [k: number]: "s" } = { [N]: "t" }; const b: { [k: string]: "s" } = { [N]: "t" }; // wording: TypeScript shows the name in brackets
declare let x: { [k: `a${string}`]: string }; declare let y: { [k: string]: number }; x = y; y = x;
declare let x: { [k: `a${string}`]: string }; declare let y: { [k: `a${string}`]: number }; x = y;
declare let x: { [k: `${number}`]: string }; declare let y: { [k: number]: number }; x = y; y = x;
declare class CX { static a: string } type TCX = typeof CX; interface I14 extends TCX { [x: string]: number }
declare enum EX { A, B } type TEX = typeof EX; interface I15 extends TEX { [x: string]: number }
declare enum EX { A, B } type TEX = typeof EX; interface I15 extends TEX { [x: string]: number | string } interface I16 extends TEX { [n: number]: string } interface I17 extends TEX { [n: number]: number }
declare class CX { static a: number } type TCX = typeof CX; interface I14 extends TCX { [x: string]: unknown } interface I15 extends TCX { [n: number]: string }
const e = { get: (key: string) => "", set: (key: string) => "" }; e["hello"]; e["hello"] = 1; e["hello"]++; e["hello"] += 1; delete e["hello"]; ++e["hello"]; [e["hello"]] = [1];
const e = { get: (key: string) => "" }; e["hello"]; e["hello"] = 1; e["hello"]++; const f = { set: (key: string, v: string) => {} }; f["hello"]; f["hello"] = ""; f["hello"]++;
const m = new Map<string, number>(); m["a"]; m["a"] = 1; m["a"]++; m["a"] += 1;
function f(o: { [k: string]: string }) {} f({ [1 as number]: 1 }); f({ a: 1 }); f([1]); f([""]); declare const n: number[]; f(n);
type R = Record<string, number>; declare let r: R; declare const q: Record<number, string>; r = q; declare const p: Partial<Record<string, string>>; r = p;
interface I { [k: string]: number; a: string; b: number; 1: string } interface J { [k: number]: string; [s: string]: string | number; x: boolean }
declare let a: { [k: string]: { [n: number]: string } }; declare let b: { [k: number]: { [s: string]: number } }; a = b;
declare let a: { readonly [k: string]: number }; declare let b: { [k: string]: number }; a = b; b = a; declare let c: number[]; a = c; b = c; declare let d: readonly string[]; a = d;
declare class CX { static a: string } interface I extends Readonly<typeof CX> { [x: string]: string } declare class CY {} type TY = typeof CY; interface J extends TY { [x: string]: CY } interface K extends TY { [x: string]: number; prototype: never }
declare enum E { A } type TE = typeof E; interface I extends TE { [x: string]: string | E } declare const i: I; const a: 1 = i[0]; declare enum F { A = "a" } type TF = typeof F; interface J extends TF { [x: string]: F }
class A { [k: string]: number } class B extends A { [k: string]: string } class C { [n: number]: string } class D implements C { [k: string]: string | number }
interface A { [k: string]: { a: number } } class B implements A { [k: string]: { a: string } } class C implements A { [n: number]: { a: string } }
class Base { foo = 1 } class Derived extends Base { bar = 1 } interface A { [x: number]: Derived } class B implements A { [x: number]: Base } // wording: as TypeScript 7.1 says it
class Base { foo = 1 } class Derived extends Base { bar = 1 } interface A { [x: string]: Derived } class B implements A { [x: string]: Base } // wording: as TypeScript 7.1 says it
class Base { foo = 1 } class Derived extends Base { bar = 1 } declare let x: { [k: number]: Derived }; declare let y: { [k: string]: Base }; x = y; declare let z: { [k: number]: Base }; x = z;
class Base { foo = 1 } class Derived extends Base { bar = 1 } interface A { [x: number]: Derived } interface B extends A { [x: string]: Base } interface C extends A { [x: number]: Base }
class Base { foo = 1 } class Derived extends Base { bar = 1 } interface A { [x: number]: Derived } class B implements A { [x: string]: Base; } declare let b: B; const a: A = b; function f(a: A) {} f(b); // wording: as TypeScript 7.1 says it
class Base { foo = 1 } class Derived extends Base { bar = 1; baz = 1 } interface A { [x: number]: Derived } class B implements A { [x: string]: Base } // wording: as TypeScript 7.1 says it
const a: 0 = -0; const b: 0 | 1 = -0; type T = -0; const c: 1 = undefined! as T; const d: 1 = -0; enum E { A = -0 } const e: 1 = E.A; const o = { 0: "a" }; const s: string = o[-0]; const t: [string] = ["a"]; print(t[-0]);
const o: { [k: string]: 0 } = { a: -0 }; let x = -0; const y: 1 = x; const z = -0; const w: 1 = z; print(-0, 1 / -0); function f(n: 0 | -1) { return n; } f(-0); f(-1); f(-2);
interface P { a: 1; b: 2 } interface Q { a: 1; b: 3 } interface R { a: 1; c: 3 } class A { [k: string]: P; } class B extends A { [k: string]: Q; } class C extends A { [k: string]: R; }
interface P { a: 1; b: 2 } interface Q { z: 1 } class A { [k: string]: P; } class B extends A { [k: string]: Q; } class C extends A { [k: string]: string; } class D extends A { [k: string]: () => void; }
class A { [k: string]: string | number; } class B extends A { [k: string]: boolean; } class C extends A { [k: string]: 1 | undefined; } class D extends A { [k: string]: { a: 1 }; }
class A { [k: string]: { a: string }; } class B extends A { [k: string]: { a: number }; } class C extends A { [k: string]: { b: number }; } class D extends A { [k: string]: { a?: string }; }
class A { [k: string]: () => string; } class B extends A { [k: string]: () => number; } class C extends A { [k: string]: (a: number) => string; } class D extends A { [k: string]: { a: 1 }; }
class A { [k: string]: string[]; } class B extends A { [k: string]: number[]; } class C extends A { [k: string]: { a: 1 }; } class D extends A { [k: string]: [number]; }
class A { [k: string]: "a" | "b"; } class B extends A { [k: string]: "c"; } class C extends A { [k: string]: string; } class D extends A { [k: number]: 5; } class E { [k: number]: "x"; } class F extends E { [k: number]: "y"; } class G extends E { [k: string]: "y"; }
class A { [k: string]: { b: { c: string } }; } class B extends A { [k: string]: { b: { c: number } }; } class C extends A { [k: string]: { b: {} }; } class D extends A { [k: string]: Record<string, 1>; }
class A<T> { [k: string]: T; } class B extends A<string> { [k: string]: 1; } class C<U> extends A<U> { [k: string]: 1; } class D<U extends string> extends A<U> { [k: string]: string; } class E<U> extends A<string> { [k: string]: U; }
class M { private x = 1; } class N { private x = 1; } class A { [k: string]: M; } class B extends A { [k: string]: N; } class C extends A { [k: string]: { y: 1 }; } class A2 { [k: string]: { a: 1, b: 1, c: 1 }; } class B2 extends A2 { [k: string]: { d: 1 }; }
class A { [k: string]: string; a = ""; } class B extends A { [k: string]: number; a = 1; } class C extends A { b = 1; }
interface P { a: 1; b: 2 } interface R { a: 1; c: 3 } interface A { [k: string]: P; } class C implements A { [k: string]: R; } // wording: as TypeScript 7.1 says it
interface P { a: 1; b: 2 } interface R { a: 1; c: 3 } class A { [k: string]: P; } class C implements A { [k: string]: R; } // wording: as TypeScript 7.1 says it
interface P { a: 1; b: 2 } interface R { a: 1; c: 3 } class A { [k: string]: P; } class C extends A { [k: string]: R; }
interface P { a: 1; b: 2 } interface R { a: 1; c: 3 } interface A { [k: string]: P; } interface C extends A { [k: string]: R; }
class P { a = 1; b = 2 } class R { a = 1; c = 3 } class A { [k: string]: P; } class C extends A { [k: string]: R; }
class P { a = 1; b = 2 } class R { a = 1; c = 3 } class A { [k: string]: P; } class C implements A { [k: string]: R; } // wording: as TypeScript 7.1 says it
interface A { [k: string]: { a: 1, b: 1, c: 1 }; } class B implements A { [k: string]: { d: 1 }; } class D implements A { [k: string]: string; } class E implements A { [k: string]: 1; } // wording: as TypeScript 7.1 says it
interface A { [k: string]: { b: { c: string } }; } class B implements A { [k: string]: { b: { c: number } }; } class C implements A { [k: string]: { b: {} }; } class D implements A { [k: string]: Record<string, 1>; } // wording: as TypeScript 7.1 says it
interface A { [k: string]: string[]; } class B implements A { [k: string]: number[]; } class C implements A { [k: string]: { a: 1 }; } class D implements A { [k: string]: [number]; } // wording: as TypeScript 7.1 says it
interface A { [k: string]: string | number; } class B implements A { [k: string]: boolean; } class C implements A { [k: string]: 1 | undefined; } class D implements A { [k: string]: { a: 1 }; }
interface A<T> { [k: string]: T; } class B implements A<string> { [k: string]: 1; } class C<U> implements A<U> { [k: string]: 1; } class E<U> implements A<string> { [k: string]: U; }
interface P { a: { b: { c: 1 } } } interface R { a: { b: { d: 3 } } } interface A { p: P; q: P; [k: string]: P; } class C implements A { p!: P; q!: P; [k: string]: R; } // wording: as TypeScript 7.1 says it
interface P { a: 1; b: 2 } interface R { a: 1; c: 3 } interface A { x: P } class Z { x!: R } class C extends Z implements A { } // wording: as TypeScript 7.1 says it
interface P { a: 1; b: 2 } interface R { a: 1; c: 3 } class A { x!: P } class Z { x!: R } class C extends Z implements A { } class Y { static x: P } class X extends Y { static x: R } // wording: as TypeScript 7.1 says it
interface P { a: 1; b: 2 } interface R { a: 1; c: 3 } interface A { x: { y: P } } class Z { x!: { y: R } } class C extends Z implements A { } class D implements A { x!: { y: R } } // wording: as TypeScript 7.1 says it
