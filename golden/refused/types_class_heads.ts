declare const o: any;
// ---
class B extends null {}
class B extends null { constructor() { super(); } }
class B extends null { m() { return 1; } } print(new B());
class B extends (null) {}
class B extends undefined! {}
class B extends (undefined as never) {}
class B extends o {}
class B extends (o as unknown) {}
class B extends (1 as any as undefined | (new () => { a: 1 })) {}
class B extends string {} class C extends number {} class D extends any {} class E extends object {}
class B implements number, any {} class C implements object {} class D implements symbol {} class E implements undefined {} class F implements null {}
declare function F(x: number): string; declare class F { a: number; } class G extends F {} const g: number = F("a"); print(typeof F, F instanceof F);
declare function F(x: number): string; declare function F(x: string): number; declare class F { static s: number; } const n: number = F("a"); F.s; const k: (x: number) => string = F; const j: null = F;
declare namespace M1 { function F(): number; class F { b: number; } } print(M1.F(), new M1.F().b);
export declare function F(x: number): string; export declare class F { a: number; } print(F(1));
declare class F { a: number; } function F() { return 1; }
declare namespace A1.B1 { interface J {} type T = {}; class K {} } class B extends A1.B1.J {} class C extends A1.B1.T {} class D extends A1.B1.K {} class E extends A1.Z {}
function F(n: number) { return n; } declare class F { a: number; } print(F(1), F);
export function F(n: number) { return n; } export declare class F { a: number; } F(1);
namespace Q { export function F() { return G(); } export declare class F { a: number; } function G() { return 1; } } print(Q.F());
declare class F { a: number; } function F() { return 1; } export default F;
declare function F(): number; declare class F { static F: number; } declare namespace F { const q: string; } const n: null = F.q; const m: null = F.F; const p: null = F();
declare function F(): number; interface F { b: string } declare class F { a: number; } const n: null = new F().b;
class E extends string.Q {}
interface F { b: 1 } declare function F(): F; const x: null = F().b;
namespace Q { export declare function F(): number; export declare class F { a: number; } } print(Q.F(), new Q.F().a);
declare class F { a: number; } interface F { b: number } function F() { return 1; } const x: null = new F().b; export { F };
function F() { return 1; } declare class F { a: number; static z: string } const x: null = F.z; const { z } = F; print(F(), z);
declare function F(x: number): string; declare class F { a: number; } const s: string = F(1); const n: number = new F().a;
declare class F { a: number; } declare function F(): F; print(F().a);
class F { a = 1; } declare function F(): F; 
declare class F { a: number; } declare namespace F { const z: number; } print(F.z);
declare namespace NN { interface J { a: number } } class B extends NN.J {}
class A { static { arguments; } }
class A { static { return; } }
class A { static { super.x; } }
class A { a = arguments; }
class A { constructor() { return 1; } }
class A { constructor() { return { a: 1 }; } a = 1; }
class A { constructor() { return new A(); } }
class A { get a(): number { return 1; } set a(v: string) {} }
class A { static name = "a"; static length = 1; static caller = 1; static prototype = 1; }
class A { static name() {} static bind() {} static call = 1; }
class A extends undefined {} class B extends null {} class C extends 1 {}
class A extends A {} class B extends C {} class C extends B {}
class A { constructor(x) {} } class B extends A { constructor() { super(); } }
class A { private x = 1; } class B extends A { x = 2; } class C extends A { m() { return this.x; } }
class A { protected x = 1; } class B extends A { m(a: A, b: B) { return a.x + b.x; } } new A().x;
class A { m?(): void; f?: () => void; n() { this.m(); this.f(); } }
abstract class A { abstract m() { } abstract x = 1; abstract async q(): Promise<void>; private abstract z: number; static abstract s: number; }
abstract class A { abstract m(): void; } class B extends A { m() { super.m(); } } new A();
class A<T> { static x: T; static m(): T { return undefined!; } } let a: A;
class A { x: this = this; static y: this; m(): this { return new A(); } }
class A { public public x = 1; readonly public y = 1; static static z = 1; override o = 1; }
function f(this: string) { return class { m() { return this; } }; } f();
class A { "constructor"() {} } class B { ["constructor"]() {} } class C { get constructor() { return 1; } } class D { static constructor() {} }
new (class { constructor(a: number) {} })(); new (class A {})<number>(); class Q {} Q(); new Q; new Q().x;
class A implements B {} interface B { x: number; y(): void } class C implements C2 {} class C2 { private z = 1; } class D implements string {} class E implements 1 {}
class A { x = 1; m() { x; m(); } static s = 1; k() { s; this.s; A.x; } }
class A { constructor(readonly x) {} } class B { constructor(public ...x: number[]) {} } class C { constructor(public { a }: { a: 1 }) {} }
