declare function print(...args: unknown[]): void;
declare const cond: boolean; declare const maybe: { a?: { b?: string } } | undefined; declare function mk(): { a?: string }; declare const arr: (string | undefined)[];
class Base { n = 1; o?: { p: number }; f?: () => void; m() { return this.n; } protected p = 1; static s = 2; }
abstract class Abs { abstract a: number; abstract am(): void; }
class Pro { protected q = 1; }
declare const un: Base | Pro;
// ---
class B1 extends Base { constructor(a = this) { super(); } }
class B2 extends Base { constructor(a = this.n) { super(); } }
class B3 extends Base { constructor(a = () => this.n) { super(); } }
class B4 { x: number; constructor(a = this.x) { this.x = 1; } }
class B5 { x = 1; constructor(a = this.x) { print(a); } }
class B6 { v; constructor(a = this.v) { this.v = 1; } }
class B7 extends Base { constructor(public a = 1) { super(); this.a; } }
class B8 extends Base { constructor(a = super.n) { super(); } }
class B9 extends Base { constructor(a: number, b = a) { super(); } }
class C1 extends Base { k() { this.o.p; } }
class C2 extends Base { k() { this.f(); } }
new Base().o.p;
new Base().f();
maybe.a;
maybe!.a.b;
maybe!.a!.b.size();
mk().a.size();
arr[0].size();
(maybe).a;
maybe!.a.b?.size();
class C3 extends Base { k() { this.o!.p; this.o = undefined; this.o.p; } }
const { p } = new Base().o;
class B1 extends Base { constructor(a = this) { super(); } }
class B2 extends Base { constructor(a = 1) { super(); } }
class B3 extends Abs { a = 1; am() {} k() { return super.a; } }
class B4 extends Abs { a = 1; am() {} }
class B5 extends Abs { a = 1; am() { super.am(); } }
super.m();
function b6() { super.m(); }
const b7 = { f() { return super.toString(); } };
class B8 extends Base { static x = super.s; y = super.m(); }
class B9 extends Base { static { super.s; } }
class C1 { v; constructor() { this.v = 1; } }
class C2 { v; constructor(b: boolean) { if (b) this.v = 1; else this.v = "a"; } }
class C3 { v; constructor() {} }
class C4 { v; m() { this.v = 1; } }
class C5 { v; constructor() { this.v = 1; } k() { return this.v + 1; } }
print(Base.prototype);
Base.prototype.m();
class C6 { static { later; } } const later = 1;
class C7 { static x = later2; } const later2 = 1;
class C8 { x = later3; } const later3 = 1;
class C9 { [later4] = 1; } const later4 = "a";
un.p; 
un.q;
class D1 { static [k: string]: number; } D1.foo; // missed: ?
class D2 { static [k: string]: number; static z = 1; } D2.bar + D2["baz"]; // missed: ?
class D3 { static [k: string]: number; static z = "a"; } // differs: the message or its place
class D4 { [k: string]: number; } new D4().foo + 1;
class D5 extends A10 {} class A10 {}
class D6 { static readonly [k: string]: number; } D6.foo = 1; // differs: the message or its place
new D7(); class D7 {}
function d8() { return new D8(); } class D8 {}
class D9 extends D9 {}
class E1 { x = E1; static y = new E1(); }
const E2 = class { static z = 1; k() { return E2.z; } }; E2.z;
abstract class E3 { constructor() { this.t; } abstract t: number; }
class E4 { constructor(readonly a: number, private b = a) {} } new E4(1).b;
class E5 { a?: number; constructor() { this.a.foo; } }
class E6<T> { static x: T; }
class E7<T> { static m(t: T) {} }
class E8<T> { static m<T>(t: T) { return t; } } E8.m(1);
class C1 { private x = 1; go() { return this.x; } } declare const c1: C1 & { [k: number]: unknown }; (c1[1 as never] as (this: C1) => string)(); (c1[1]! as (this: C1) => string)(); const c2 = c1[1] as (this: C1) => string; c2();
class C1 { private x = 1; go() { return this.x; } } declare const c1: { [k: number]: unknown }; (c1[1] as (this: C1) => string)(); // wording: the message
