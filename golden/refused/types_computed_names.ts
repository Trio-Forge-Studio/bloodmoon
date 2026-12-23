// Members whose names are only known at run time, which stand for an index signature.
declare const key: string; declare const nk: number; declare const names: { inner: string; n: number };
declare const u: "a" | "b"; declare const sy: unique symbol; declare const anySy: symbol;
// ---
class A2 { [key] = 1; b = "x"; }
class A3 { [key] = 1; ["b"] = "x"; }
class A4 { [key] = 1; b() { return 1; } }
class A5 { [key]() { return 1; } b = 1; }
class A6 { [key] = 1; } const a6: string = new A6().foo;
class A7 { [key] = 1; } const a7: string = new A7()["foo"];
class A8 { [nk] = 1; b = "x"; } const a8: string = new A8()[1];
class A9 { [nk] = 1; ["1"] = "x"; }
class B1 { static [key] = 1; static b = "x"; }
class B2 { static [key] = 1; } const b2: string = B2.foo;
class B3 { [u] = 1; b = "x"; } const b3: string = new B3().foo;
class B4 { [key]: string = "a"; [names.inner]: number = 1; } const b4: boolean = new B4().foo;
class B8 extends A6x { b = "x"; } declare class A6x { [x: string]: number; }
class B9 { [key] = 1; } class C1 extends B9 { b = "x"; }
class C2 { [key + "x"]() { return 1; } } const c2: string = new C2().foo;
class C4 { [key]?: number; } const c4: string = new C4().foo;
class C5 { [key] = 1; private b = 2; } class C6 { [key]: number = 1; b: string = "x"; }
interface I { [x: string]: number } class C7 implements I { [key] = 1; } class C8 implements I { [key] = "x"; }
const c9: Record<string, number> = new (class { [key] = "s"; })(); // wording: the message
class D1 { [nk]() { return 1; } } const d1: string = new D1()[4];
class D2 { [names.n] = 1; [key] = "x"; }
class D3 { [key] = 1; [nk] = "x"; }
const o1 = { [key]: 1, b: "x" }; const o2: boolean = o1.foo;
class A1 { [key] = 1; b = "x"; constructor() {} } const a1: { q: 1 } = new A1().foo;
class A2<T> { [key] = 1; b = "x"; } const a2: { q: 1 } = new A2<string>().foo;
class A3 { [key] = 1; b = "x"; f() { return true; } } const a3: { q: 1 } = new A3().foo;
class A4 { static [key] = 1; b = "x"; static c = "x"; } const a4: { q: 1 } = A4.foo;
class A5 { [key] = 1; b = "x"; static c = true; } const a5: { q: 1 } = new A5().foo;
class A6 { [key] = 1; f() { return this.g(); } g() { return this.b; } b = 2; } const a6: { q: 1 } = new A6().foo;
class A7 { [key] = 1; b = this.c; c = 2; } const a7: { q: 1 } = new A7().foo;
class A8 { [key] = 1; b = this.foo; } const a8: { q: 1 } = new A8().foo; // differs: the message or its place
class A9 { [key] = 1; f() { return this.foo; } } const a9: { q: 1 } = new A9().foo; // wording: the message
class B1 { [nk] = 1; b = "x"; ["4"] = true; } const b1: { q: 1 } = new B1()[3];
class B2 { [nk] = 1; b = "x"; [key] = true; } const b2: { q: 1 } = new B2()[3]; const b22: { q: 1 } = new B2().foo;
class B3 { [key]() { return 1; } } const b3: { q: 1 } = new B3().foo;
class B4 { [key] = 1; [names.inner] = "x"; readonly b = 1; } new B4().foo = 3;
class B5 { readonly [key] = 1; [names.inner] = "x"; } new B5().foo = 3;
class B7 { [key]?: number; b?: string; } const b7: { q: 1 } = new B7().foo;
class B8 { [key] = 1; private b = "x"; protected c = true; } const b8: { q: 1 } = new B8().foo;
class B9 { [key] = 1; } class C1 extends B9 { [key] = "x"; } const c1: { q: 1 } = new C1().foo;
class C2 { [key] = 1; } class C3 extends C2 { [key] = 2; b = 3; } const c3: { q: 1 } = new C3().foo;
class C4 { [key] = 1; get b() { return "x"; } } const c4: { q: 1 } = new C4().foo;
class C5 { [key] = 1; constructor(public b: string) {} } const c5: { q: 1 } = new C5("").foo;
declare const lit: "a" | "b"; class C6 { [lit] = 1; b = "x"; } const c6: { q: 1 } = new C6().foo;
declare const mix: string | number; class C7 { [mix] = 1; b = "x"; } const c7: { q: 1 } = new C7().foo; const c77: { q: 1 } = new C7()[2];
class C8 { [names.inner + "x"]() { return 1; } } const c8: { q: 1 } = new C8().foo;
class C9 { get [key]() { return 1; } } const c9: { q: 1 } = new C9().foo;
interface D1 { [key]: number } const d1: { q: 1 } = (undefined! as D1).foo;
class D2 { [key]: number; b = 1; } const d2: Record<string, number> = new D2();
class D3 { [key] = 1; f() { return 2; } } const d3: { q: 1 } = new D3().f;
class D4 { [key] = 1; f() { return new D4().foo; } } const d4: { q: 1 } = new D4().f(); // wording: the message
interface A1 { [key]: number; b: string } const a1: { q: 1 } = (undefined! as A1).foo;
interface A2<T> { [key]: number; b: T } const a2: { q: 1 } = (undefined! as A2<string>).foo;
type A3 = { [key]: number; b: string }; const a3: { q: 1 } = (undefined! as A3).foo;
interface A4 { [key](): number; b: string } const a4: { q: 1 } = (undefined! as A4).foo;
interface A5 { [names.inner + "x"]: number }
interface A6 { [names.inner + "x"](): number }
interface A9 { [key]: number; [x: string]: string }
interface B1 { [x: string]: string; [key]: number }
interface B2 { [x: number]: string; [nk]: number }
class B7 { [true as boolean] = 1; }
class B8 { [anySy] = 1; b = "x"; }
class B9 { [sy] = 1; [key] = "x"; } const b9: { q: 1 } = new B9().foo;
interface C2 { [key]?: number } const c2: { q: 1 } = (undefined! as C2).foo;
interface C4 { [key]: number } interface C4 { b: string } const c4: { q: 1 } = (undefined! as C4).foo;
class C5 { [key + "a"] = 1; }
class C6 { [key](): void; [key](a: number): void; [key](a?: number) {} }
declare class C7 { [key]: number; [key](): void; } const c7: { q: 1 } = new C7().foo;
declare class C8 { [key + "x"](): void; }
abstract class C9 { abstract [key]: number; abstract [names.inner](): void; } const c9: { q: 1 } = (undefined! as C9).foo;
class D1 { [undefined! as any] = 1; b = "x"; } const d1: { q: 1 } = new D1().foo;
