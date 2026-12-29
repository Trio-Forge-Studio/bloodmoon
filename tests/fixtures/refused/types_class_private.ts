export {}; declare function print(...a: unknown[]): void;
// ---
class A { #x = 1; } const a = new A(); a.#x;
class A { #x = 1; } const a = new A(); print(a.#x);
class A { #x = 1; } new A().#y; class B { m(a: A) { return a.#x; } }
class A { #x = 1; m() { class B { #x = 2; n(a: A) { return a.#x; } } } }
class A { #x = 1; m(a: any) { return a.#x; } n(a: { x: 1 }) { return a.#x; } }
class A { #x = 1; m() { return #x in this; } } #x in new A(); 
class A { static #s = 1; static m() { return A.#s; } } A.#s;
class A { #m() {} n() { this.#m(); this.#m = undefined!; } }
class A { #a = 1; #a = 2; } class B { #constructor = 1; } // differs: as TypeScript 7.1 judges it
class A { private #x = 1; public #y = 2; readonly #z = 3; static #w = 4; abstract #v: number; }
class A { #x = 1; } class B extends A { m() { return this.#x; } }
class A { #x = 1; } class B { #x = 1; } const a: A = new B();
class A<T> { #x!: T; m(o: A<number>) { const n: string = o.#x; } }
class A { declare a: number; declare m(): void; declare constructor(); declare static s: number; }
abstract class A { declare abstract m(): void; abstract declare x: number; } // differs: as TypeScript 7.1 judges it
class A { m(); n() {} } class B { m(): void } class C { constructor(); } class D { static m(): void; m() {} }
class A { #x = 1; } class B extends A { #x = "a"; } const a: A = new B(); const b: B = new A();
class A { #x = 1; m(b: B) { return b.#x; } } class B extends A { #x = "a"; }
class A { #x = 1; } class B implements A { } class C implements A { #x = 1; }
class A { #x() {} static #x() {} } class B { static #y = 1; #y = 2; get #z() { return 1; } set #z(v) {} } // differs: as TypeScript 7.1 judges it
class A { #x = 1; m() { const { #x: y } = this; } } // differs: as TypeScript 7.1 judges it
class A { #x = 1; m() { #x; return #x + 1; } n = #x; }
class A { m(o: object) { return #q in o; } n(o: { a: 1 }) { return #q in o; } }
class A { #x = 1; m(o: number) { return #x in o; } }
function f(a: any) { return a.#x; } const o = { m(a: any) { return a.#y; } };
const C = class { #p = 1; }; new C().#p; const D = class Nm { #p = 1; }; new D().#p; // wording: as TypeScript 7.1 says it
class A<T> { #x!: T; } declare const g: A<string>; g.#x;
class A { #x = 1; m(a?: A) { return a.#x + a?.#x! + (a!.#x = 2); } }
class A { #x?: number; readonly #r = 1; m() { this.#r = 2; delete this.#x; this["#x"]; } }
class A { #m() { return 1; } n() { this.#m = () => 2; this.#m++; } static #s() {} static t() { A.#s = undefined!; } }
class A { protected #x = 1; declare #y: number; private static #z() {} public get #w() { return 1; } }
abstract class A { abstract #v: number; abstract #m(): void; }
class A { #constructor() {} } class B { #a = 1; m() { this.#constructor; } }
class A { constructor(#x: number) {} } class B { constructor(private #y: number) {} }
interface I { #x: number } type T = { #y(): void }; enum E { #a }
const o = { #x: 1 }; const { #x: z } = o as any; let #w = 1; // differs: TypeScript also says that #w is not assignable
class A { #x = 1; } type K = keyof A; const k: K = "x"; const u: { [P in keyof A]: 1 } = {};
class A { #x = 1; static eq(a: A, b: A) { return a.#x === b.#x; } } class Z { q = (a: A) => a.#x; }
class A { static #p = 1; static m() { return this.#p; } n() { return this.#p; } } class B extends A { static o() { return this.#p; } }
class Out { #o = 1; In = class { r(x: Out) { return x.#o; } }; }
class A { #x = 1; } const c: { "#x": number } = new A(); const d: A = { "#x": 1 }; const e: A = {}; // differs: "#x" is taken for the private name
