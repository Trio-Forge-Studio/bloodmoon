export {}; declare function print(...a: unknown[]): void;
// ---
class A { constructor() { print(new.target); } } // differs: roblox-ts crashes on it
function f() { return new.target; } // differs: roblox-ts crashes on it
class A { m() { return new.target; } }
const f = () => new.target;
class A { static { print(new.target); } }
class A { constructor() { const f = () => new.target === A; } } // differs: roblox-ts crashes on it
const x = new.target;
class A { constructor() { new.foo; } }
class A { constructor() { new.; } }
const o = { m() { return new.target; }, f: function () { return new.target; } };
class N { *[Symbol.iterator]() { yield 1; } } const n: Iterable<number> = new N();
class N { *[Symbol.iterator]() { yield 1; } } for (const x of new N()) print(x); // missed: roblox-ts goes over no iterator of one's own
class N { [Symbol.iterator]() { return [1][Symbol.iterator](); } }
class N { *[Symbol.iterator](): Generator<number> { yield 1; } } const [a] = new N(); // missed: roblox-ts goes over no iterator of one's own
class N { *[Symbol.iterator]() { yield 1; } } print(...new N()); // missed: roblox-ts goes over no iterator of one's own
class N { [Symbol.iterator] = 1; } const n = new N()[Symbol.iterator];
class N { n?: N; *[Symbol.iterator]() { let at: N | undefined = this; while (at) { yield 1; at = at.n; } } } const m = new N()[Symbol.iterator];
interface I { [Symbol.iterator](): Iterator<number>; } declare const i: I; for (const x of i) print(x); // wording: it says what to write instead
class A { x = new.target; static y = new.target; [new.target ? "a" : "b"]() {} }
class A { constructor() { new.target.foo; new.target.prototype; } static foo2 = 1; }
function f(this: void) { const x: string = new.target; return () => new.target; }
namespace N { new.target; } const o = { a: new.target, get b() { return new.target; } };
class N { [Symbol.iterator](x: number) { return [1][Symbol.iterator](); } } for (const x of new N()) {}
class N { [Symbol.iterator]?(): Iterator<number>; } for (const x of new N()) {}
class N { *[Symbol.iterator]() { yield "a"; } } for (const x of new N()) { const y: number = x; }
class N { *[Symbol.iterator]() { yield 1; } } class M extends N {} const [a, b] = new M(); const s: string = a; new Set(new M());
declare const o: { [Symbol.iterator](): Iterator<string> }; for (const x of o) { const y: number = x; } const z = [...o];
