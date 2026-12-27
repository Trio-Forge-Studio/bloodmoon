// A type that is met again while it is written: `typeof f` for a function that can be named
// from everywhere, and dots for the others.
declare const none: never;
interface Of { of(x: typeof one.of): typeof one.of }
declare const one: Of;
declare const lone: { a: typeof lone; b(): typeof lone };
// ---
function f(g: typeof f): typeof f { return g; }⏎const e: never = f(f);
declare function f(): typeof f;⏎const e: never = f;
declare function f(): typeof f;⏎const e: never = f();
function f() { return f; }⏎const e: never = f;
function f() { return { a: f, b: 1 }; }⏎const e: never = f;
function f() { return { a: f, b: 1 }; }⏎const e: never = f(); // wording: as TypeScript 7.1 says it
const e: never = one.of(one.of);
const e: never = one.of;
const e: never = one;
const e: never = lone;
const e: never = lone.b;
class C { static s(x: typeof C.s): typeof C.s { return x; } }⏎const e: never = C.s(none);
class C { m(x: typeof this.m) { return x; } }⏎const e: never = new C().m(none);
class C { static s() { return C.s; } }⏎const e: never = C.s();
function g() { function f(x: typeof f): typeof f { return x; } const e: never = f(f); }⏎g();
namespace N { export function f(x: typeof f): typeof f { return x; } }⏎const e: never = N.f(none);
namespace N { export namespace M { export declare function f(): { a: typeof f }; } }⏎const e: never = N.M.f();
const o = { m(): typeof o.n { return none; }, n: 1 as unknown as (x: typeof o) => void };⏎const e: never = o; // differs: what the method returns is asked while the object is read
type T = { a: T; f: (x: T) => T };⏎const e: never = none as T;⏎const g: never = (none as T).f;
declare const x: { a: { b: typeof x } };⏎const e: never = x.a;⏎const g: never = x;
declare const x: () => typeof x;⏎const e: never = x();
declare const x: { [k in "a" | "b"]: typeof x };⏎const e: never = x; // differs: the members of a mapped type are read at once
declare const x: { [k: string]: typeof x };⏎const e: never = x;
declare const x: [typeof x, 1];⏎const e: never = x;
declare const x: (typeof x)[];⏎const e: never = x;
function f(this: typeof f, ...x: (typeof f)[]) { return x; }⏎const e: never = f;
declare function f(): 1;⏎declare function f(x: typeof f): 2;⏎const e: never = f;
declare function f(): 1;⏎declare function g(x: typeof f): typeof g;⏎const e: never = g;
export default function f(): typeof f { return none; }⏎const e: never = f();
declare function f<T>(x: T): { x: T; f: typeof f };⏎const e: never = f(1);
class C { m() { return this.m; } }⏎const e: never = new C().m;⏎const g: never = new C().m();
class C {}⏎const e: never = none as (typeof C)[], g: never = none as typeof C | 1, i: never = none as { x?: typeof C };
function f() {}⏎const e: never = none as (typeof f)[], g: never = none as typeof f | 1, i: never = none as { x?: typeof f };
class C { a = 1; static b = 1; }⏎function f<T extends keyof typeof C>(x: T, y: (typeof C)[T]) { const e: never = y, g: never = x; }⏎print(f);
enum E { A }⏎const e: never = none as (typeof E)[], g: never = none as [typeof E, typeof E?];
function f(x: { a: typeof f } | (typeof f)[]) {}⏎const e: never = f;
function f(x: keyof typeof f, y: typeof f | 1, z: [typeof f, ...(typeof f)[]]) {}⏎const e: never = f;
class C { static s(x: typeof C.t) {} static t(x: typeof C.s) {} }⏎const e: never = C.s, g: never = C.t;
