export {};
declare function print(...a: unknown[]): void;
declare class Lib<T = number> { constructor(x: number, y?: string); a: number; protected p: T; private q: string; static s: number; m(x: T): void; m(x: T, y: number): string; }
// ---
class A extends Lib { constructor() { super("a"); } } class B extends Lib<string> { m(x: string) { return "a"; } } class C extends Lib { m(x: number, y?: number): any { return super.m(x); } }
class A extends Lib { a = "x"; private p = 1; q = 1; static s = "x"; }
class A extends Lib { q = "a"; } class B extends Lib { private q = "a"; } class C extends Lib { p = 1; }
new Lib(); new Lib("x"); new Lib(1, 2); new Lib(1).p; new Lib(1).q; Lib.s = "x"; new Lib<string>(1).m(1); new Lib<string, number>(1);
let x: Lib = { a: 1, p: 1, q: "a", m() { return "" as never; } }; let y: { a: number } = new Lib(1); let z: { p: number } = new Lib(1); let w: Lib<string> = new Lib<number>(1);
class A { x = 1; } class B extends A { constructor(public x: string) { super(); } } class C extends A { constructor(private x: number) { super(); } }
class A { private constructor(x: number) {} static a = new A(); static b = new A(1); } class B extends A {} new A(1);
interface I { new (x: number): string; (y: string): number; } declare const i: I; new i(1).size(); i(1); new i("a"); class A extends i {} class A2 { constructor(...x: string[]) {} } const j: I = A2;
class A<T> { constructor(x: T, y: T) {} v?: T; } new A(1, "a"); new A<number>(1, "a"); const a: A<string> = new A(1, 2); new A<number>(1); class B<T extends A<T>> {} new B<number>();
abstract class A { abstract m(): void; abstract x: number; } const o = new (class extends A { m() {} })(); class B extends A { m = 1; x() {} } class C extends A { get m() { return 1; } x = "a"; }
class A { m() {} } const a = new A(); a.m = 1; a.m = () => {}; delete a.m; a.m++; a.m(1); a.n = 1; a["n"]; a["m"]; a?.m.x; const { m, n } = a;
class A { static m() { return this.x; } static x = 1; y = this.x; z = A.y; w = this.m(); } 
class A { m() { return n; } n = 1; o() { return this.n + p(); } p() { return x; } static x = 1; q = () => m(); }
class A { [k: string]: number | (() => void); x = 1; m() {} y = "a"; static z = "a"; } class B { static [k: string]: number; static a = "x"; b = "x"; }
class A { x = 1; } class B extends A { x: number; } class C extends A { declare x: 1; } class D extends A { x!: 2; }
class A { constructor(x: number, y: string); constructor(x: string); constructor(x: number) {} } new A(1); new A("a", 1); class B { constructor(x: number); }
class A { m(): void; m(x: number): void; n() {} } class B { m(): void; n(): void {} m() {} } class C { m(x: string): void; m(x: number) {} static o(): void; o() {} }
function f(this: A, x: number) {} class A { f = f; g() { f(1); f.call(this, 1); this.f(1); const h = this.f; h(1); } }
class A { x: this = this; y: A = this; m(o: this) { this.x = o; this.x = new A(); return new A() as this; } } class B extends A { m(o: B) { return this; } }
const A = class { x = 1; }; let a: A; let b: InstanceType<typeof A> = { x: "a" }; const B = class C { y: C = new C(); z: B; }; new C();
class A { x = y; } const y = 1; class B { x = z; static s = z; } const z = 1; class C extends D {} class D {} class E { @dec m() {} } const dec = () => {};
class A { private x = 1; } class B extends A { m() { return this.x; } } function f<T extends A>(t: T) { return t.x; } const { x } = new A(); type X = A["x"]; const k: keyof A = "x";
class A { protected x = 1; protected static s = 1; m(b: B, a: A) { return b.x + a.x; } } class B extends A { n(a: A, b: B) { return a.x + b.x + A.s + B.s; } } class C { m(a: A) { return a.x; } } A.s; type X = A["x"];
class A<out T> { x!: T; } class B extends A<number, string> {} class C<T> extends A<T> { y: T = 1; } class D<T> extends T {} class E extends A {} class F extends (A<number>) {}
class A { m() { class B extends A { x = this.y; } return B; } n(): B {} } class A3 extends A3.b { static b = class {}; }
class A<T> extends Lib { a = "x"; } class B<T> extends Lib<T> { private p = 1 as never; } class C<T> { private c!: T; m() { return new C<string>().c; } } new C<number>().c; class D<T> { private constructor() {} } new D<string>();
class A extends (undefined! as new () => number | string) {} class B extends (undefined! as new () => { a: 1 } & string) {} class C extends (undefined! as { new (): A; new (): Lib }) {} class D<T> extends (undefined! as new () => T) {}
class A extends (undefined! as new () => A) {} function mk<T>(x: T): new () => T { return undefined!; } class B<T> extends mk<T>(1 as never) {} class C extends mk({ a: 1 }) { a = "x"; }
class A extends A.B { static B: typeof Lib; } class C extends mix(C) {} function mix<T extends new () => object>(x: T) { return x; } class D extends mk(() => new D()) {} function mk<T>(x: T): new () => { t: T } { return undefined!; }
class A<T> { a!: T; } class B<T> extends A<B<T>> { b!: T; } class C extends A<C> { c = this.a.c; } class D extends A<typeof D> { static q = 1; d = this.a.q; } class E extends A<E["e"]> { e = 1; } new C().a.a.a.c; new D().a.q;
class A<T> extends (T) {} class B<T> { m() { class C extends T {} return class extends f<T>() {}; } } declare function f<T>(): new () => { x: T }; class D<U> extends f<U>() {}
class A extends Lib { protected p = "x"; private a = 1; } class B<T> implements Lib { a = 1; } class C { protected p = 1; } const l: { p: number } = new C(); class D extends C { m(c: C) { return c.p; } }
class B extends (() => B.x as never)() { static x = 1; } // differs: 7024 comes with it
class A extends f(() => A) {} function f<T>(x: T): new () => { x: T } { return undefined!; } class B extends f(() => new B()) {} class C extends f((x: C) => x.x) { y = 1; } class D extends f(class { d!: D; }) { static s = D.name2; }
