declare const cond: boolean; declare function dec(...args: unknown[]): any; declare function mk(n: number): number;
class Base { n = 1; static s = 2; m(a?: number) { return this.n; } static sm() { return 1; } private p = 1; protected q = 2; }
interface I { a: number; f(): void }
// ---
class A1 implements I { a = 1; } 
class A2 implements I { a = "x"; f() {} }
class A3 implements Base { n = 1; m() { return 1; } }
class A4 extends Base { private n = 1; }
class A5 extends Base { p = 2; }
class A6 extends Base { m(a: string) { return 1; } }
class A7 extends Base { static sm = 5; }
class A8 extends Base { m = 5; }
class A9 extends Base { get n() { return 1; } }
new Base().p; new Base().q; Base.q; class B1 extends Base { t(b: Base) { return b.q; } }
class B2 { constructor(private a: number, a: string) {} }
class B3 { a = 1; a = 2; b() {} b() {} } // differs: as TypeScript 7.1 judges it
class B4 extends Missing {} 
class B5 extends I {}
class B6 implements Missing {}
class B7 extends B7 {}
class B8 extends B9 {} class B9 extends B8 {}
abstract class C1 { abstract a() {} } abstract class C2 { abstract a = 1; } class C3 { abstract x: number; }
abstract class C4 { abstract a(): void; } new C4(); class C5 extends C4 {} const c5: C4 = new (class extends C4 {})();
class C6 extends Base { override m() { return 1; } override zz() {} } class C7 { override x = 1; }
class C8 { constructor() {} constructor(a: number) {} }
class C9 { f(): void; g() {} } class D1 { f(a: number): void; f(a: string): void; }
class D2 { x: number; constructor() { if (cond) this.x = 1; } } class D3 { x: number; m() { this.x = 1; } }
class D4 extends Base { constructor() { this.n = 1; super(); } } class D5 extends Base { constructor() { } }
class D6 { readonly a = 1; m() { this.a = 2; } constructor() { this.a = 1; } } new D6().a = 3;
class D7 { static m() { return this.x; } x = 1; } class D8 { m() { return this.y; } static y = 1; }
Base(); new Base(1, 2); new Base().m("a"); new Base().zz();
const d9: Base = { n: 1, m() { return 1; } }; class E1 { n = 1; } const e1: Base = new E1();
class E2 { private x = 1; } class E3 { private x = 1; } const e2: E2 = new E3();
class E4<T> { v!: T; } const e4: E4<string> = new E4<number>(); new E4<string, number>(); let e5: E4;
class E6<T extends number> {} new E6<string>(); class E7 extends E4 {} class E8 extends E4<string> { v = 1; }
class E9 { m(this: string) {} } new E9().m(); const f0 = new Base().m; 
class F1 { get a() { return 1; } set a(v: number) {} } class F2 { get b() { return 1; } } new F2().b = 2;
class F3 { get __index() { return 1; } } class F4 { __index() {} } class F5 { __tostring = 1; __call() {} }
class F6 { new = 1; constructor2() {} } class F7 { static new = 1; } 
class F8 { m() {} static m() {} } class F9 { x = 1; static x = 1; y() {} static y = 2; }
class G1 { a = () => 1; b() { return 1; } } class G2 extends G1 { a() { return 1; } } class G3 extends G1 { b = () => 1; }
class G4 implements I { a = 1; f = () => {}; } class G5 implements I { a = 1; f() {} } 
class G6 extends Array<number> {} class G7 extends Map<string, number> {} class G8 extends Error {}
class G9 extends Instance {} class H1 extends Vector3 {} 
@dec abstract class H2 {} class H3 { @dec constructor() {} } class H4 { @dec get a() { return 1; } } class H5 { @dec abstract x: number; }
@(1) class H6 {} class H7 { @mk m() {} } function H8(@dec a: number) {}
class H9 { static { return; } } class J1 { static { await 1; } } class J2 { static { this.zz; } }
const j3 = Base.prototype; const j4 = Base.name; const j5 = new Base().constructor; const j6 = Base.length;
class J7 { "constructor" = 1; } class J8 { static constructor() {} } class J9 { get constructor() { return 1; } }
class K1 { async constructor() {} } class K2 { *constructor() {} } class K3 { static static = 1; static async *x() {} }
const k4 = class { a: number; }; const k5 = class extends Base { zz() { return this.p; } };
class K6 { delete() { delete this.x; } x = 1; } class K7 { a?: number; m() { delete this.a; } }
typeof Base; print(typeof Base); const k8 = Base == undefined; const k9 = "n" in new Base(); print(Base.toString());
new Base; new (Base); new cond(); new I(); new (mk(1))(); class L1 { [Symbol.iterator]() {} }
if (new Base()) {} if (Base) {} !Base; const l2 = { ...new Base() }; const { n, m } = new Base(); const l3 = new Base().m.name;
for (const x of new Base()) {} for (const x in new Base()) {} [...new Base()]; new Base() + 1; new Base() < new Base();
class L4 { private constructor() {} } new L4(); class L5 extends L4 {} class L6 { protected constructor() {} } new L6(); class L7 extends L6 {} new L7();
super.x; class L8 { m() { super.x; } } class L9 extends Base { constructor() { super(); super.n; super.zz(); } } function M1() { super(); }
class M2 { m<T>(this: T) { return this; } n(): this { return new M2(); } } class M3 { static x: M3 = new M3(1); }
class M4 { x = y; } const y = 1; class M5 { m() { return z9; } } let z9 = 1; new M6(); class M6 {} class M7 extends M8 {} class M8 {}
interface M9 { b: number } class M9 { a = 1; } const n1: string = new M9().b; class N2 {} interface N2 { a(): void } new N2().a();
class N3 { a: string = 1; b = undefined; c = null; d = []; e: number[] = ["a"]; static f: string = 2; }
class N4 { m(x) {} n = (x) => x; constructor(y) {} set s(v) {} }
var class1 = 1; class N5 { var = 1; let = 2; if() {} } var n6 = class {}; class await {} class let {} class N7 { constructor(readonly) {} }
