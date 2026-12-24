declare class Lib { a: number; private b: string; protected c: boolean; static s: number; m(x: number): string; constructor(q: string); } declare abstract class Abs { abstract z: number; protected constructor(); protected static ps: number; }
// ---
new Lib(1); new Lib(); new Lib("a", 2); new Abs(); Lib("a");
class X extends Lib {} new X(); new X("a").b; new X("a").c; new X("a").d;
class X extends Lib { constructor() { this.a = 1; super("a"); } }
class X extends Lib { constructor() { super(); } }
class X extends Lib { constructor() { super("a"); this.b; this.c; super.m(1); super.a; super.q; } }
class X extends Lib { m(x: string) { return ""; } }
class X extends Lib { m() { return 1; } }
class X extends Lib { m = (x: number) => "a"; }
class X extends Lib { a() { return 1; } }
class X extends Lib { private a = 1; } class Y extends Lib { protected m(x: number) { return ""; } } class Z extends Lib { public c = true; }
class X extends Lib { b = "x"; } class Y extends Lib { static s = "a"; }
class X extends Abs {} class Y extends Abs { z = "a"; } class Z extends Abs { z = 1; static q() { return Z.ps + Abs.ps; } } Z.ps; new Z();
class X { constructor(private a: number) {} f(o: X) { return o.a; } } class Y { f(o: X) { return o.a; } } const y = (o: X) => o["a"];
class X { static a = 1; b = 1; f() { return a + b + this.a + X.b; } }
class X { readonly a = 1; static readonly s = 1; f() { this.a = 2; this.a++; delete this.a; X.s = 2; const { a } = this; [this.a] = [1]; ({ a: this.a } = { a: 1 }); for (this.a of [1]) {} } constructor() { this.a = 1; const f = () => { this.a = 1; }; } }
class X { get g() { return 1; } set s(v: number) {} f() { this.g = 2; return this.s; } }
class X { f() { return this.g(); } g() { return this.f(); } h = this.h; }
class X { a: number; b: number = this.a; c = this.d; d = 1; static e = X.f; static f = 1; }
class X<T> { a: T; constructor(a: T) { this.a = a; } } const x: X<string> = new X(1); new X<string>(1); new X<string, number>("a"); const z: X = new X(1); let w: X<number, 1>;
class X<T extends { a: number }> { constructor(t: T) { t.a; t.b; } } new X({ a: "a" }); new X({}); let w: X<string>;
let x: Lib = { a: 1, m: () => "a" }; let y: Lib = { a: 1, b: "a", c: true, m: () => "a" }; let z: { a: number } = new Lib("a"); let v: { b: string } = new Lib("a");
if (new Lib("a") instanceof 1) {} if (1 instanceof Lib) {} if ("a" in new Lib("a")) {} const q = {} instanceof Abs; ({}) instanceof (() => 1);
class X { m(): void; } class Y { m(): void; n() {} } class Z { m(): void; m(a: number) {} } class W { constructor(); }
class X { f(a: number): string; f(a: string): number; f(a: boolean) { return 1; } }
class X { async f(): number { return 1; } *g(): number { yield 1; } async *h() {} constructor(): X {} }
class X { static x = this; static y = () => this.z; static z = 1; [this.x] = 1; } class Y { a = super.b; static { super.c; } } // differs: what `this` is in a name is not looked at
class X extends (Lib as any) {} class Y extends (class { p = 1; }) { q = this.p + this.r; } class Z extends Lib<number> {}
class X { a = 1 b = 2 } 
class X { "a"; 1; [2]; get; set; static; async; readonly; declare; abstract; }
class X { a?: number; b!: number = 1; c?!: number; d!; static e!: number; f?() {} g!() {} }
export default class {} export default class Q {} new Q();
class X { private static a = 1; static b(o: typeof X) { return o.a; } } X.a; class Y extends X { static c = X.a; static d = this.a; }
type T1 = Lib["b"]; type T2 = X["a"]; class X { private a = 1; c: X["a"] = 2; } type T3 = keyof X; const k: T3 = "a"; type T4 = InstanceType<typeof Abs>; type T5 = ConstructorParameters<typeof Lib>; const t5: T5 = [1];
class X { x = 1; } class X {} let X = 1; interface X { y: string } new X().y.size();
class Y { q = this.r; } class Y1 { p = 1; q = this.p + this.r; } class Y2 extends (class { pp = 1; }) { qq = this.pq; } class Y3 { private qa = this.qb; }
