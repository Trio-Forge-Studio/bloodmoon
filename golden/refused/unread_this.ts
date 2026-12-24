// What `typeof this.x` finds in the types that functions and members are written with.
interface Sig<F extends (...args: any) => any = () => void> { fire(this: Sig<F>, ...args: Parameters<F>): void }
interface SigMaker { new <F extends (...args: any) => any = () => void>(): Sig<F> }
declare const Sig: SigMaker;
interface Has { n: number }
declare const none: never;
// ---
class A { a = 1; s = <Sig<(x: typeof this.a) => void>>new Sig(); }⏎new A().s.fire("");
class A { a = 1; s = new Sig<(x: typeof this.a) => void>(); }⏎new A().s.fire("");
class A { a = 1; s: Sig<(x: typeof this.a) => void> = new Sig(); }⏎new A().s.fire("");
class A { a = 1; s = new Sig() as Sig<(x: typeof this.a) => void>; }⏎new A().s.fire("");
class A { a = 1; s: (x: typeof this.a) => typeof this.a = none; }⏎const e: never = new A().s;
class A { a = 1; s: (x: (y: typeof this.a) => void) => void = none; }⏎const e: never = new A().s;
class A { a = 1; s: new (x: typeof this.a) => Has = none; }⏎const e: never = new A().s;
class A { static a = 1; static s: (x: typeof this.a) => void = none; }⏎const e: never = A.s;
class A { a = 1; s: { f: typeof this.a } = none; }⏎const e: never = new A().s;
class A { a = 1; s: { f: (x: typeof this.a) => void } = none; }⏎const e: never = new A().s;
class A { a = 1; s: { f(x: typeof this.a): void } = none; }⏎const e: never = new A().s;
class A { a = 1; s: { (x: typeof this.a): void } = none; }⏎const e: never = new A().s;
class A { a = 1; s: { new (x: typeof this.a): Has } = none; }⏎const e: never = new A().s;
class A { a = 1; s: { [key: string]: typeof this.a } = none; }⏎const e: never = new A().s;
class A { a = 1; m(x: (y: typeof this.a) => void) { const e: never = x; } }⏎print(A);
class A { a = 1; m() { const e: (y: typeof this.a) => void = none; const f: never = e; } }⏎print(A);
class A { a = 1; m() { type T = (y: typeof this.a) => void; const f: never = none as T; } }⏎print(A);
class A { a = 1; m() { const f = (x: (y: typeof this.a) => void) => x; const e: never = f; } }⏎print(A); // wording: a parameter is shown as it is written
class A { a = 1; constructor(readonly x: (y: typeof this.a) => void) {} }⏎const e: never = new A(none).x;
class A { a = 1; s: Array<typeof this.a> = none; t: [typeof this.a, string] = none; }⏎const e: never = new A().s, f: never = new A().t;
function f(this: Has, x: (y: typeof this.n) => void) { const e: never = x; }⏎print(f);
function f(this: Has) { const x: (y: typeof this.n) => typeof this.n = none; const e: never = x; }⏎print(f);
function f(this: Has) { const x: { a: typeof this.n } = none; const e: never = x; }⏎print(f);
function f() { const x: (y: typeof this) => void = none; return x; }⏎print(f);
let f: (this: Has, y: typeof this.n) => void = none;⏎print(f);
const o = { n: 1, f(this: Has, x: (y: typeof this.n) => void) { const e: never = x; } };⏎print(o);
interface I { n: number; f: (x: typeof this.n) => void }⏎const e: never = (none as I).f;
type I = { n: number; f: (x: typeof this.n) => void };⏎const e: never = (none as I).f;
class A { a = 1; s: (x: this) => void = none; }⏎const e: never = new A().s;
class A { a = 1; s: { f: (x: this) => void } = none; }⏎const e: never = new A().s;
class A { a = 1; s: { f: (x: typeof this.a) => void; g: typeof this.a; h(): typeof this.a } = undefined!; }⏎print(A);
class A { a = 1; s: { h(x: typeof this.a): void; [key: string]: unknown } = undefined!; }⏎export { A };
interface I { f: typeof none.nope; g(): typeof nowhere.x }⏎print(undefined as unknown as I);
type T = { f: (x: typeof Sig.nope) => void };⏎print(undefined as unknown as T);
class A { a = 1; constructor() { const x: this = this; const e: never = x; } }⏎print(A);
class A { a = 1; constructor(y: this) {} }⏎print(A);
class A { a = 1; m() { const f = function () { const x: this = none; return x; }; return f; } }⏎print(A);
class A { a = 1; m() { const f = () => { const x: this = none; return x; }; const e: never = f; return f; } }⏎print(A);
class A { a = 1; m() { function f(x: this) { return x; } return f; } }⏎print(A);
class A { a = 1; m() { const o = { g(x: this) { return x; } }; return o; } }⏎print(A);
class A { f = function (x: this) { return x; }; g = (x: this) => x; }⏎print(A);
interface I { a: { f(x: this): void; g: this; (x: this): void; new (x: this): void }; b(x: this): this; (x: this): this; new (x: this): this }⏎print(undefined as unknown as I);
type T = { a: this };⏎print(undefined as unknown as T);
class A { a = 1; get g(): this { return this; } static s: this; static { const x: this = none; print(x); } }⏎print(A);
interface J<T = this> { a: T }⏎print(undefined as unknown as J);
class A { a = 1; s = { of: none as this }; t = [none as { x: this }]; }⏎print(A);
class A { m(x: { y: this }) { const e: never = x; } }⏎print(A);
class A { [k: string]: this | (() => void); m(x: { [K in "a"]: this }) { const e: never = x.a; } }⏎print(A);
