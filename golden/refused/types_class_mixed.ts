export {};
declare function print(...a: unknown[]): void;
// ---
class A { x = 1; get y() { return 1; } } class B extends A { get x() { return 2; } y = 3; }
class A { m() {} } class B extends A { m = () => {}; } class C { m = () => {}; } class D extends C { m() {} }
class A { static m() {} } class B extends A { static m = 1; }
class A { constructor(private x: number) {} } class B extends A { constructor(private x: number) { super(x); } }
class A { constructor(public x: number) {} } class B extends A { constructor(readonly x: string) { super(1); } }
abstract class A { abstract x: number; constructor() { print(this.x); } } class B extends A { x = 1; }
abstract class A { abstract m(): void; } class B extends A {} class C extends A { m(x: number) {} } const c = class extends A {};
abstract class A { abstract a: number; abstract b: number; abstract c(): void; abstract d: 1; abstract e: 1; abstract f: 1; } class B extends A {}
class A { protected m() {} } class B extends A { private m() {} } class C extends A { public m() {} } class D extends A { m2(a: A, d: D) { a.m(); d.m(); } }
class A { readonly x = 1; m() { this.x = 2; this.x++; delete this.x; } } new A().x = 3; const { x } = new A(); 
class A<T> { static x: T; static m(t: T): T { return t; } y: T; }
class A { x: number; y?: number; z!: number; w: number | undefined; v: any; constructor(b: boolean) { if (b) this.x = 1; } }
class A { x: number; constructor() { const f = () => { this.x = 1; }; f(); print(this.x); } }
class A { a = this.b; b = 1; static c = A.d; static d = 1; }
class A extends A {} class B extends C {} class C extends B {}
class A { m(): number {} n(): number { if (os.clock() > 1) return 1; } get g() {} }
class A { constructor(): A { } } class B { constructor() { return 1; } } class C { constructor() { return { x: 1 }; } }
class A { set x(v) {} set y(v: number, w: number) {} get z(a: number) { return 1; } set w(): void {} set u(v?: number) {} }
class A { get x() { return 1; } set x(v: string) {} } const s: string = new A().x; new A().x = 1; // differs: a getter is not held against what its setter takes
class A { get x() { return 1; } } new A().x = 2; new A().x++; [new A().x] = [1];
new (class { private constructor() {} })(); class A { protected constructor() {} static m() { return new A(); } } new A(); class B extends A { static n() { return new A(); } } new B();
abstract class A {} new A(); const K = A; new K(); function f(c: typeof A) { return new c(); } f(A); const n: new () => A = A;
class A { x = 1; } class B { x = 1; private y = 1; } let a: A = new B(); let b: B = new A(); let c: B = { x: 1, y: 1 };
class A { private y = 1; } class B { private y = 1; } let a: A = new B(); class C extends A {} a = new C(); const c: C = new A();
class A { protected y = 1; } class B extends A { y = 2; } let a: A = new B(); let b: B = new A(); interface I extends A {} class D implements I { y = 1; }
class A implements B, C { } interface B { b: number } interface C { c(): void; d?: string } class D implements B { b = "x"; } class E implements C { c = 1; d = 2; }
class A { m() { super.m(); } } class B extends A { x = super.m; constructor() { this.x; super(); } } class C extends A { constructor() { print(1); } }
class A { constructor(x: number) {} } class B extends A { constructor() { super(); } } class C extends A {} new C(); new C("a"); new A(1, 2);
class A<T extends string> { x!: T; } new A<number>(); let a: A; let b: A<"a", "b">; class B extends A {} class C extends A<number> {}
const a = new A(); class A { x = 1; } class B extends D {} class D {} print(E.x); class E { static x = 1; }
class A { "constructor"() {} } class B { ["constructor"]() {} } class C { get constructor() { return 1; } } class D { static prototype = 1; static name = 1; static length = 2; }
class A { async constructor() {} } class B { *constructor() {} } class C { static constructor() {} constructor(); }
class A { override x = 1; } class B extends A { override x = 2; override z = 1; y = 1; } class C extends B { static override q = 1; }
class A { m<T>(x: T): T { return x; } } class B extends A { m<T>(x: T): number { return 1; } } class C extends A { m(x: string) { return x; } }
let x: A.B; class A { static B = class {}; } let y: typeof A.B; let z: InstanceType<typeof A.B>; let w: A["q"]; let v: (typeof A)["B"];
class A { static x = 1; y = 2; } A.y; new A().x; A.z; new A().z; A.prototype.y; A.prototype = new A(); 
class A { foo = 1; bar() {} } new A().Foo; new A().baz(); new A().foo(); A(); new (new A())(); A.call(1);
class A { m(this: void) { this; } n(this: B) {} } class B {} new A().n(); const f = new A().n; f();
if (true) class A {} 
class A { x: string = 1; static y: number = "a"; m(a: number = "b") {} } class A2 { [k: string]: number; x = "a"; m() {} }
class any {} class string {} interface A {} class A { x = 1; } enum E {} class E {} class Object {} 
class A { x = 1 y = 2; m() {} n } class B { x() }
class { } export default class { constructor(private) {} }
