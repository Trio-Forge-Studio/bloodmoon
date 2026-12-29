// The last places where classes were told of unlike TypeScript: abstract members and constructors
// that others inherit, members that share a name, and what `?.`, `...` and an alias make of a type.
// ---
abstract class A { a = 1; } class B { b = 1; } declare const c: typeof A | typeof B; new c();
abstract class A { a = 1; } class B { b = 1; } declare const c: typeof B | typeof A; new c();
abstract class A { a = 1; } class B { b = 1; } [A, B].map(c => new c());
abstract class A { a = 1; } class B { b = 1; } [B, A].map(c => new c());
declare const c: (new () => object) | (abstract new () => object); new c();
declare const c: { new (): object } & (abstract new () => { a: 1 }); new c();
abstract class A { abstract p: string; } abstract class B extends A { constructor() { super(); print(this.p); } }
abstract class A { abstract p: string; } abstract class B extends A { q = this.p; }
abstract class A { abstract p: string; } class B extends A { p = ""; q = this.p; constructor() { super(); print(this.p); } }
abstract class A { abstract p: string; } abstract class B extends A { static q = 1; f = () => this.p; g() { return this.p; } }
abstract class A { abstract p: string; constructor() { const { p } = this; print(p); } }
abstract class A { abstract p: string; } abstract class B extends A { constructor() { super(); const { p } = this; print(p); } }
interface I { a: number } class A { private a!: number; } class B extends A implements I {}
interface I { a: number } class A { protected a!: number; } class B extends A implements I {}
interface I { a: number } class A { private a!: number; } class B extends A implements I { b = 1; }
interface I { a: string } class A { a!: number; } class B extends A implements I {}
interface I { a: string; b: 1 } class A { a!: string; } class B extends A {} class C extends B implements I {}
class A { private a!: number; } class B extends A {} class C { a!: number; } let c: C = new B();
class C { accessor; accessor accessor; } // differs: as TypeScript 7.1 judges it
class C { x; accessor x; } // differs: as TypeScript 7.1 judges it
class C { accessor x; x; } // differs: as TypeScript 7.1 judges it
class C { x; x; } // differs: as TypeScript 7.1 judges it
class C { x: number = 1; set x(v) { } }
class C { x: number = 1; get x() { return 1; } set x(v) { } } // differs: as TypeScript 7.1 judges it
class C { set x(v) { } x: number = 1; } // differs: as TypeScript 7.1 judges it
class C { x() {} set x(v) { } }
const b = Symbol(); class C { [b]: number; constructor() { this[b] = 1; } }
const b = "b"; class C { [b]: number; constructor() { this[b] = 1; } }
declare const b: unique symbol; class C { [b]: number; constructor() { this[b] = 1; } }
const b = Symbol(); class C { [b]: number; constructor() { print(this[b]); this[b] = 1; } }
const b = Symbol(); class C { [b]: number; constructor() { if (b) this[b] = 1; } }
class C { static a = 1; b = 1; } const { ...r } = C; r.c;
class C { static a = 1; b = 1; } const r = { ...C }; r.c;
class C { static a = 1; b = 1; } const { a, ...r } = C; r.c;
interface A<T> { x: { a: T } } interface B<T> extends A<T> { x: T }
interface A<T> { x: { a: T } } interface B<T, U extends string> extends A<T> { x: U }
function f<T>(x: T) { let y: { a: T } = x; }
interface A<T> { x: { a: T } } class B<T> implements A<T> { x!: T }
type T4 = [string, number]; interface I extends T4 { 0: number }
type T4 = [string, number]; declare let a: T4; let b: number = a;
type T4 = string[]; interface I extends T4 { 0: number }
type T4 = [string, number]; declare let a: { x: T4 }; let b: number = a;
type T4 = readonly [string, number]; declare class A implements T4 { 0: number }
type C<T> = new () => T; declare function m<T>(): C<T>; type T4 = [string, number]; class D extends m<T4>() { 0: number } // differs: as TypeScript 7.1 judges it
class A<T> { constructor(x: T) {} static f() { return new A<T>(undefined); } }
class A<T> { constructor(x: T) {} static f() { const x: T = 1; const y: A<T> = 1; } }
class A<T> { static x: T = 1; static y: { a: T } = { a: 1 }; }
const v = @d class C { };
const v = @d(1 + "") class C { @e p = 1; };
export default (@d class C { });
interface B {} class C extends null { constructor() { super(); } } interface C extends B {}
interface B {} class C extends null { } interface C extends B {}
class A {} interface I {} class B extends A<any> { constructor() { super(1); } }
type S = { t: "n"; d: number } | { t: "s"; d: string }; class C { s!: S; m() { const c = false; while (c) {} if (this.s.t === "n") { this.s.d; } let n: number = this.s?.d; } }
type S = { t: "n"; d: number } | { t: "s"; d: string }; class C { s!: S; m() { let n: number = this.s?.d; } }
type S = { t: "n"; d: number } | { t: "s"; d: string }; class C { s!: S; m() { if (this.s.t === "n") { this.s.d; } let n: number = this.s?.d; } }
type S = { t: "n"; d: number } | { t: "s"; d: string }; class C { s!: S; m(c: boolean) { while (c) {} let n: number = this.s?.d; } }
type S = { t: "n"; d: number } | { t: "s"; d: string }; function m(s: S, c: boolean) { while (c) {} if (s.t === "n") { s.d; } let n: number = s?.d; }
class C { set ["a" + "b"](v) {} }
declare const s: { d: number | string }; let n: number = s?.d;
declare const s: { d: number | string }; let n: number | string = s?.d;
declare const s: { d: string }; let n: number = s?.d;
declare const s: { d: string }; const m = s?.d; let n: number = m;
declare const s: { d: () => string }; let n: number = s?.d();
declare const s: { d: { e: string } }; let n: number = s?.d.e;
declare const s: { d: string }[]; let n: number = s[0]?.d;
type T4 = [string, number]; interface I { x: T4 } interface J extends I { x: number }
type T4 = [string, number]; declare let a: T4; let b: number = a;
type T4 = string[]; declare let a: T4; let b: number = a;
type T4 = [string, number]; interface I extends T4 { length: 3 }
type T4 = string[]; interface I extends T4 { length: "a" }
type T4 = string[]; declare class I implements T4 { length: "a" }
type M<T> = T & { a: 1 }; type T4 = M<{ b: 2 }>; interface I extends T4 { a: 2 }
interface A { x: number } type T4 = A; interface I extends T4 { x: "a" }
type T4 = Array<string>; interface I extends T4 { length: "a" }
type T4 = ReadonlyArray<string>; interface I extends T4 { length: "a" }
type R = Record<"a", number>; interface I extends R { a: string }
type S = { t: "n"; d: number } | { t: "s"; d: string }; declare const s: S; let n: string | number = s?.d;
type S = { t: "n"; d: number } | { t: "s"; d: string }; declare const s: S; let n: number = s?.d;
type S = { d: number } | { d: string }; declare const s: S; let n: number = s?.d;
type S = { d: number } | { d: string }; declare const s: S; let n: number = s.d;
type S = { d: number } | { d: string }; declare const s: S; const m = s?.d; let n: number = m;
type S = { d: number } | { d: string }; declare const s: S; let n: { a: number } = { a: s?.d };
function f<T extends { b: 1 }>(x: T) { let y: { a: T } = x; }
namespace N { export declare const b: unique symbol; } class C { [N.b]: number; constructor() { this[N.b] = 1; } }
namespace N { export const b = Symbol(); } class C { [N.b]: number; constructor() { this[N.b] = 1; } }
abstract class A { abstract accessor p: string; constructor() { print(this.p); } }
class A { m(@d x: number) {} } class B { @e m(): void; m(x?: 1) {} }
const v = class { @d m() {} @e x = 1; };
class A<T> { static f = (x: T) => { const y: T[] = [1]; return y; }; }
declare const b: unique symbol; declare const o: { [b]?: number }; if (o[b] !== undefined) { const n: number = o[b]; }
namespace N { export declare const b: unique symbol; } declare const o: { [N.b]?: number }; if (o[N.b] !== undefined) { const n: number = o[N.b]; }
namespace N { export const k = "a"; } declare const o: { a?: number }; if (o[N.k] !== undefined) { const n: number = o.a; }
type S = { d: number } | { d: string }; declare const s: S; if (s) { const t = s; let n: number = t?.d; }
class C { x; accessor x = 1; } // differs: as TypeScript 7.1 judges it
class C { accessor x; accessor x; } // differs: as TypeScript 7.1 judges it
type T4 = [string, number]; class C implements T4 { a = 1; }
type F = { a: number }; class C implements F { a = "b"; }
