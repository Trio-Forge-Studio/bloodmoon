// What a class may say of itself, and where: from TypeScript's own tests of classes and interfaces.
declare const loose: any;
declare function dec(target: object, key: string, descriptor?: unknown): void;
declare function on(target: unknown): (target: object, key: string) => void;
// ---
class A { @on(this) p = 1; }
class A { static q = 1; @on(this.q) m() {} }
class A { @dec #p = 1; }
class A { static [k: string]: number; } class B extends A { static x = "a"; }
class A { static [k: string]: number; static [n: number]: string; }
class A { [k: string]: number; static x = "a"; static f() { return A.x; } }
class A { constructor() { return 1 as never as { a: number }; } a = 1; }
class A { constructor() { return { b: 1 }; } a = 1; }
class A { get p() { return 1; } } new A().p();
class A { get p() { return "a"; } set p(v: number) {} }
class A { get p(): string { return "a"; } set p(v: number | string) {} } new A().p = 1;
class A { f(a: number): void; g() {} f(a: unknown) {} }
class A { static f(a: number): void; f(a: unknown) {} }
class A { abstract f(a: number): void; f(a: unknown) {} }
abstract class A { abstract f(a: number): void; f(a: string): void; f(a: unknown) {} }
abstract class A { abstract f(a: number): void; g() {} abstract f(a: string): void; } // differs: as TypeScript 7.1 judges it
class A { "p" = 1; p = 2; } class B { 1 = 1; "1" = 2; } // differs: as TypeScript 7.1 judges it
class A { async abstract f(): void; } abstract class B { async abstract f(): Promise<void>; } // differs: an overload's return type is not asked for a Promise
class A { #p = 1; get #q() { return 1; } f(o: any) { o.#p = 1; this.#q; } } 
class A { set #q(v: number) {} f() { return this.#q; } }
let n = loose; n++; const m = +loose; const k: string = m;
class A { x = 1; } class B implements A?.x {} // differs: only that no such name may stand there is said
interface I extends loose.x {} interface J extends (A) {} interface A { a: 1 }
class A { private x = 1; } interface I extends A { y: 1 } class C implements I { y = 1 as const; }
class A { private x = 1; } interface I extends A { x: number }
class A { protected x = 1; } interface I extends A {} class B extends A implements I { protected x = 2; }
class A { p = 1; static p = "a"; prototype = 1; } class B { static prototype = 1; }
class A<T> { static x: T; static f(a: T) {} }
class A { static name = "a"; static length = 1; static caller = 1; }
class C { #f = 1; g(v: any) { for (#f in v) {} for (let d in #f in v) {} } }
class C { #f = 1; g(v: any) { for (#f of v) {} } }
declare const u: unknown; declare const s: string | { a: 1 }; declare const n: { a: 1 } | undefined; for (const k in u) {} for (const k in s) {} for (const k in n) {} for (const k in 1) {} for (const k in undefined) {}
function f<T, U extends string, V extends keyof T>(a: T, b: U, c: T[V]) { for (const k in a) {} for (const k in b) {} for (const k in c) {} }
declare const x: Promise<string>; async function* t() { class C { [await x] = 1; [yield 1] = yield 2; } }
class C { static { let eval = 1; } static { await; } }
class A { accessor l?: number; accessor readonly m: number = 1; }
class A<T extends Missing> { y: T = undefined; z: T = 1; }
class A { ["a b"] = this["a b"]; "c d" = this["c d"]; e = this.e; }
abstract class A { abstract f(): void; ; abstract f(x: number): void; }
abstract class A { abstract f(): void; ; f() {} }
abstract class A { abstract f(): void; ; g() {} abstract f(x: number): void; }
abstract class A { abstract f(): void; abstract g(): void; ; abstract f(x: number): void; }
