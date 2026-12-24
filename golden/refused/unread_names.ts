// Names that a type outside of a body finds in it, and `delete` of one of several names.
declare const v: "outer";
declare function g(): "outer";
declare const none: never;
type Ty = "outer";
type Names = "a" | "b";
declare const held: Record<Names, number>, some: { a: number; b?: number }, fixed: { readonly a: number };
declare const one: "a", any: Names;
class M { m(): typeof v { const v = 1 as const; return none; } static s(): typeof v { const v = 1 as const; return none; } }
// ---
function f(): typeof v { const v = 1 as const; return none; }⏎const e: never = f();
function f(): typeof v { let v = 1 as 1; return none; }⏎const e: never = f();
function f(): typeof v { var v = 1 as const; return none; }⏎const e: never = f();
function f(): typeof g { function g(): 1 { return 1; } return none; }⏎const e: never = f()();
function f(): typeof M { class M { static q: 1 = 1; } return none; }⏎const e: never = f().q;
function f(): Ty { type Ty = 1; return none; }⏎const e: never = f();
function f(): typeof v { { const v = 1 as const; print(v); } return none; }⏎const e: never = f();
function f(): { a: typeof v; f: (z: typeof v) => typeof v } { const v = 1 as const; return none; }⏎const e: never = f();
function f(): typeof v { for (const v of [1]) print(v); return none; }⏎const e: never = f();
function f(): typeof v { const { v } = { v: 1 as const }; return none; }⏎const e: never = f();
function f(): typeof v { let [v] = [2]; return none; }⏎const e: never = f();
const f = (): typeof v => { const v = 1 as const; return none; };⏎const e: never = f();
const f = function (): typeof v { const v = 1 as const; return none; };⏎const e: never = f();
const e: never = new M().m(), i: never = M.s();
const o = { m(): typeof v { const v = 1 as const; return none; } };⏎const e: never = o.m();
function f(x: typeof v) { const v = 1 as const; print(v); return x; }⏎const e: never = f(none);
function f(x: typeof v = none) { const v = 1 as const; print(v); return x; }⏎const e: never = f();
function f(x = v) { const v = 1 as const; print(v); return x; }⏎const e: never = f();
function f<T = typeof v>(): T { const v = 1 as const; print(v); return none; }⏎const e: never = f();
function f(x: unknown): x is typeof v { const v = 1 as const; print(v); return true; }⏎const e: never = f;
function f<T extends typeof x>(x: 1, y: T): T { const z = 1; print(z); return y; }⏎f(1, 1);
async function f(): Promise<typeof v> { const v = 1 as const; return none; }⏎const e: never = f();
function f(): typeof store { const store = { client: 1 as const }; return store; }⏎const store = f();⏎const e: never = store;
function f(): typeof nowhere { const other = 1; print(other); return none; }⏎f();
function f(): typeof x { const x = f(); return x; }⏎f();
function f(v: 2): typeof v { const w = 1; print(w); return none; }⏎const e: never = f(2);
delete held[any];⏎delete held[one];
delete held.a;⏎delete held["a"];
delete some[any];⏎delete some.b;⏎delete some.a;
for (const [k] of pairs(held)) delete held[k];
function f<T extends typeof held, K extends keyof T>(t: T, k: K, n: Names) { delete t[k]; delete t[n]; }⏎print(f);
delete fixed["a"];
const q = p();⏎function p(): typeof q { return undefined!; }
declare function m(n: typeof m2): typeof m2;⏎const m2 = m(1); // missed: the parameters are asked first
class C { a = this.b(); b(): typeof this.a { return undefined!; } }⏎print(C);
interface D { of(): typeof d.z }⏎declare const dd: D;⏎const d = { z: dd.of() };
function k(): typeof w.a { const w = { a: k() }; return w; }⏎k();
const h = (): typeof z => { const z = h(); return z; };⏎h(); // differs: the return type is asked while the function is read
function f(): typeof x { const x = () => f(); return x; }⏎const e: never = f()();
function f(g: typeof f): typeof f { return g; }⏎const e: never = f(f);
interface D { of(x: typeof dd.of): typeof dd.of }⏎declare const dd: D;⏎const e: never = dd.of(dd.of);
class C { b(): typeof this.b { return this.b; } }⏎print(new C().b()()());
