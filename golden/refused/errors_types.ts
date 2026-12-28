// What is said of values, types and declarations, some of them after broken syntax.
// ---
print(=> 1);
export {}; let a: (( => string);
export {}; const { ...r }; const [...q]; const { s, ...t };
function f({ ...r }, [...q]) {} export {};
export {}; for (const [a, ...b] of missing) { print(a | b); }
export {}; const [a, ...b] = missing; print(b | 1);
export {}; declare const k: any; print(({ a: 1 })[k]);
export {}; class A extends Missing { size = this.area(); static last = this.kinds[0]; b = this.b2; }
export {}; function f<T extends Missing>(t: T) { t.fire(); t(); }
export {}; let q: number | undefined; q ??= 3; q = q + mm(q++); const r = q > 1 ? q++ : q--;
export {}; for (([a]) of [1]) {}
export {}; const x: { a: 1 }["b" | ] = 1;
export {}; { return missing + missing2; } // differs: as TypeScript 7.1 judges it
export {}; label: function f(): void; // wording: as TypeScript 7.1 says it
export {}; let [] = [1]; let []: number[]; var [a]; let {};
export {}; namespace G {} export type A = G<unknown>; type B = G.C<string>;
export {}; declare function f({ a: b, c }): void; f({ a: 1, c: 2 });
export {}; declare function f({ a: b }): void; f({ a: 1 });
export {}; declare function f({ a: b, d: { e: g = 1 } }: any, [h]: any): typeof b; f({ a: 1 }, []);
export {}; interface I { ({ a: b }): void; new ({ a: b }): I; m: ({ a: b = 2 }: { a: number }) => void } // differs: as TypeScript 7.1 judges it
export {}; function f({ a: b }: { a: 1 }): void; function f() {}
export {}; abstract class C { abstract m({ a: b }: { a: 1 }): void; constructor({ a: b }: { a: 1 }); constructor() {} }
export {}; const [a, ...q]; const [, ...r]; function f([a, ...q]) {} const g = ([...q]) => 1;
export {}; let x: { f({}, []): void }; function g({}, []) {} const h = function ([]) {}; const i: (a: number[]) => void = ([]) => {};
export {}; class A { b = this.foo(); c = 1; }
export {}; class A { b = this.foo; foo2() {} }
export {}; const a = [1, 2]; for ((a) of [[1]]) {} for (({ a }) of [1]) {} for ((a[0]) of [1]) {} for (a() of [1]) {} for ((1) of [1]) {}
export {}; function f<T extends Missing, U extends T>(t: T, u: U) { t.fire(); u.x; u(); new t(); t + 1; t[0]; }
export {}; class B<T extends Missing> { constructor(public t: T) {} m() { this.t.x(); const { a } = this.t; } }
export {}; declare function v(): void; v()(); v() - 1; 1 & v(); v().x; v()[0];
export {}; declare const u: void | (() => void); u(); declare const w: void | { a: 1 }; w.a; w?.a; const { a } = w;
export {}; const const = 1; let let, b, let; function (a, , b) {} function (a, , b) {} type = 1; type = 2;
export {}; let i = 1; ({} = { i: 1 }); ({ i } = { i: 1, j: 2 }); const {} = { a: 1 }; const { a } = { a: 1, b: 2 }; function f({} = { a: 1 }) {}
export {}; const x = <const>[1, 2]; const y: 1 = x[0];
export {}; let a: const; let b: Array<number | const>;
export {}; type F = (a = 1) => void; interface I { m(a = 1): void; new (b = 2): I } declare function g(a: number = "a"): void; abstract class C { abstract m(a = 1): void; constructor(a = 1); constructor() {} }
export {}; null(); undefined(); (null as null | (() => void))(); (undefined as undefined | (() => void))(); (undefined as undefined | null | (() => void))();
export {}; if (1) const a = 1; while (0) let b = 1; for (;;) const c = 1; print(a, b, c); label: let z = 1; if (1) class D {} if (1) type T = 1; let t: T; if (1) var v = 1; // differs: as TypeScript 7.1 judges it
export {}; const [...a, b] = [1]; const { ...c, d } = { d: 1 }; let q = [1]; [...q, q[0]] = [1]; function g(...a, b) {} // differs: the value after a `...` that is not last
export {}; [1].map(; print(; [1].insert(1; new Map(
export {}; class A { constructor: number; } class B { "constructor"() {} } class C { constructor = 1; } class D { "constructor": 1 } class E { get constructor() { return 1; } }
export {}; const g = [1].filter((cd): c is number => true);
export {}; const { a } = {}; const { b } = { c: 1 }; const { d: { e } } = { d: { f: 1 } }; const [g] = []; const [{ h }] = [{ h: 1, i: 2 }];
export {}; const { a = 1 } = { a: 2, b: 2 }; const { c, ...r } = { c: 1, d: 2 }; const { ["x"]: x } = { x: 1, y: 2 }; const { y } = ({ y: 1, z: 2 }); // wording: the literal type of a default in a `const`
export {}; const { a } = true ? { a: 1, b: 2 } : { a: 1, c() {}, "d": 1, get e() { return 1; } }; const s = { q: 1 }; const { b } = { b: 1, ...s, c: 1 }; // differs: the accessor in the second branch
export {}; function f({ a } = { a: 1, b: 2 }) {} const g = ({ a: { b }, c: [d] } = { a: { b: 1, z: 1 }, c: [1, 2] }) => 1; const { o: { p } = { p: 1, q: 1 } } = { o: { p: 1 } };
export {}; let a = 1; ({ a } = { a: 1, b: 2 }); ({ x: a } = { x: 1, y: 1 }); ({ a = 3 } = { a: 1, y: 1 }); [{ a }] = [{ a: 1, b: 1 }]; for ({ a } of [{ a: 1, b: 1 }]) {} for (const { b } of [{ b: 1, c: 1 }]) {} // wording: `| undefined` after an optional member of a pattern
export {}; const { a }: { a: number } = { a: 1, b: 2 }; const { b } = { b: 1, c: 1 } as { b: number, c: number }; const { c } = id({ c: 1, d: 1 }); function id<T>(t: T) { return t; }
export {}; function f(x: unknown): y is string { return true; } function g(...x: unknown[]): x is string[] { return true; } function h({ x }: { x: unknown }): x is string { return true; } function i(x: number): x is string { return true; } class A { m(): this is B { return true; } k(): z is A { return true; } } class B extends A {} let x: y is string; type T = (a: number) => b is number; function j(x: unknown): asserts y {}
export {}; function f(a: number = "a", b = missing): void; function f() {} type F = ({ a = 1 }: { a?: number }) => void; declare class D { m(a = 1, { b = 2 } = {}): void }
export {}; if (1) enum E {} if (1) interface I {} if (1) namespace N {} if (1) function f() {} f(); while (1) { if (1) let z = 1; } if (1) const [q] = [1]; else let r = 1; do let s = 1; while (0) for (const x of [1]) const y = x; label: const m = 1; if (1) label2: let n = 1; // wording: as TypeScript 7.1 says it
export function f( {⏎	return 2;⏎} // differs: as TypeScript 7.1 judges it
interface T { a: 1 } type X = T[>]; type Y = T[keyof];
declare let a: { b?: { c: number } }; a?.b?.c =;
const { ...a, b } = { b: 1 }; const [
export function f({ ...a, b }: { b: number }) {} f(;
print?.(1); warn; math; string; tostring; pairs; const q = { assert };
export {}; await print(1);
declare function f0(): void; f0().a; f0() + 1; export {};
declare const v: void; v.x; v + 1; export {};
declare const o: { a: number, b?: string }; assert(o.b).foo; export {};
declare const nums: Array<number>; nums.clear().foo; export {};
const x = (function* () { yield 1; })().next().value.foo; export {};
export {}; class C { [this.x] = 1; }
export {}; class C extends null {}
export {}; class C extends null { constructor() { super(); } }
export {}; class C implements "a" {}
export {}; abstract class A { abstract a: number; abstract b: number; abstract c: number; abstract d: number; abstract e: number; abstract f: number; } class B extends A {}
export {}; abstract class A { abstract a: number; abstract b: number; abstract c: number; abstract d: number; abstract e: number; } class B extends A {}
export {}; class C { #a = 1; } new C().#a;
export {}; class C { #a = 1; m(x: object) { return #a in x; } }
export default 1; export default 2;
export default function () {} export default class {}
export default function a() {} export default class b {}
enum E { A } E[E.A] = "x"; export {};
enum E { A, C = "c" } E.C < E.A; export {};
export {}; class K { a = 1; } K = 1;
export {}; let tup: [number, number] = [1, 2]; tup[2] = 1;
export {}; class K { static s = 1; } const x: K.s = 1;
export {}; class Base { static a = 1; } const x: typeof Base = new Base();
export {}; class Base { static a = 1; b = 1; } const x: typeof Base = new Base();
export {}; function f<public T>() {}
export {}; async function f(): Promise {}
export {}; let x: Function; x();
export {}; const b = true; b &= b;
export {}; function f(a = 1): void; function f(a: string): void {}
export {}; function f(a: number, b = 1): void; function f(a: number): void {}
export default function a() {} export default function b() {}
export default 1; export default function f() {}
export default class a {} export default class b {}
export default interface A {} export default 1; export default 2;
export default class b {} export default function a() {}
export default 1; export default 2; export default 3;
export {}; function f<in T, static U, readonly V>() {} class D<in T, public out U> { a?: T; b?: U; }
export {}; type A = any; async function f(): A {} async function g(): Promise {} async function h(): Lost {}
declare const f: Function; f(); export {};
export {}; let y: Function | undefined; y(); let z: string; z.size();
export {}; class Base { a = 1; } const x: typeof Base = {}; const y: typeof Base = print;
export {}; const t: [number, string] = [1, "a"]; const z = t[2]; t[2].x; const [p, q, r] = t; print(z, p, q, r);
export {}; enum E { A, B } enum S { A = "a" } declare const n: number, s: string; print(E.A < E.B, E.A < n, S.A < s, "a" < "b", 1 < 2, S.A < S.A, true < false);
export {}; class A { #p = 1; f() { return this.#p; } } declare const a: A; a.#p;
