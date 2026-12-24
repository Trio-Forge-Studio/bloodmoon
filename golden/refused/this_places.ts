class B { protected v = 1; protected static s = 1; m(): this { return this; } } declare const o: { a: number; b?: string };
// ---
interface I { f(): void; f?(): void; }
interface I { f?(): void; f(): void; }
declare class D { f?(): void; f(): void; }
declare class D { f(): void; f?(): void; }
class D { f?(): void; f(a?: number): void {} }
type T = { f(): void; f?(): void };
declare class D { *f(): Generator<number>; }
declare class D { *f(): Generator<number>; g(): void; }
class D { *f(): Generator<number>; *f(a?: number): Generator<number> { yield 1; } }
declare function* g(): Generator<number>;
function* g(): Generator<number>; function* g(a?: number): Generator<number> { yield 1; }
interface I<T> { [k: T]: number }
type M<T> = { [Symbol.iterator]: T };
let let = 1;
const let = 1;
let a = 1, let = 2;
class C<T> { [T]: number = 1; } // differs: the message
class C<T extends string> { ["a" as T] = 1; } // differs: a second problem of the name
interface I<T extends string> { ["a" as T]: number } // differs: a second problem of the name
enum E { A = this.B, B = 1 }
namespace N { export const x = this; }
namespace N { export function f() { return this; } }
enum E { A = (() => this)(), B }
type T = { a: this };
interface I { a: { b: this } }
type T = { a(): this };
class C { static a: this; }
class C { static m(): this { return this; } }
class C { m(x: { a: this }) {} }
function f(): this { return this; }
class C { m() { const f = (): this => this; return f(); } }
class C { m() { function f(): this { return undefined!; } return f(); } }
class C { constructor(x: this) {} }
class C { constructor() { const f = (x: this) => x; f(this); } }
class C { x = (): this => this; }
class C { static x = (): this => this; }
class C { static { let x: this; } }
const c = { m(): this { return this; } };
type X = keyof this;
let x: typeof this;
class C { m(x: typeof this) { return x; } }
class C { a = 1; m() { let x: typeof this.a = 1; return x; } }
class C extends null {}
class C extends null { constructor() { super(); } }
class C extends undefined {}
const v: [number, number] = [1, 2]; delete v[0];
const v: [number, number?] = [1, 2]; delete v[1];
delete o.a;
delete o.b;
delete o;
declare const r: { readonly a?: number }; delete r.a;
class D extends B { f(x: B) { return x.v; } g(x: D) { return x.v; } static h(x: D) { return x.v; } static i() { return B.s + D.s; } }
class D extends B { f = (x: D) => { const g = () => x.v; return g(); }; }
function f(this: B, o: B) { return o.v; }
function f(this: B) { return () => this.v; }
function f<T extends B>(this: T) { return this.v; }
const f: (this: B) => number = function () { return this.v; };
function f(this: { v: number } & B) { return this.v; }
function yielding() { yield; }
function f() { const yield = 1; }
function* g() { const yield = 1; }
async function f() { const await = 1; }
