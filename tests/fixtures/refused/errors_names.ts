// Names, defaults and keys that TypeScript reads in its own way, also in broken code.
// ---
export {}; declare const flag: boolean; const a = <frame>{...flag}</frame>;
export {}; const a = <frame>{...missing}</frame>;
export {}; const a = <frame>{...[1]}</frame>;
export {}; function tail(...[a, b, , { id }]: [number, string, boolean, // differs: a tuple type that is not closed is a tuple all the same
export {}; function tail(...[a, b, , { id }]: [number, string, boolean]) {}
export {}; const [[t1, t2, t3]] = [[1, 2]];
export {}; const [[t1, t2, t3]] = [[missing(), missing()]];
export {}; const o = new Instance(
export {}; const o = new Instance();
export {}; const o = print(
export {}; const o = new Map(1, 
export {}; function f(x = second(1)): number;
export {}; function f(x = 1): number
export {}; export function first(x = second(1))! : number { return x; } // differs: as TypeScript 7.1 judges it
export {}; export function point({ x = 1, y = 2 }) new { return x + y; }
export {}; class C { constructor(x = 1) } 
export {}; class C { constructor(readonly value: number) override }
export {}; class C { m(x = 1); }
export {}; try (const each of [1]) print(each);
export {}; (const x of [1]) 
export {}; const f = (const x) => x;
export {}; function f(const x) {}
export {}; function f(const x: number, let: string) {}
export {}; const e = { point... };
export {}; const e = { point: 1, warm... };
export {}; if (1) module print(1);
export {}; async function f(): <number> { return 1; }
export {}; yield print(late); // differs: as TypeScript 7.1 judges it
yield print(late); // differs: as TypeScript 7.1 judges it
export {}; const step = await () => 1;
export {}; function f({ else x }: { x: number }) {}
export {}; namespace A { enum E { A = 1, # } }
export {}; enum E { #a }
declare : a;
export {}; const both [a["x"], b["y"]];
export {}; new Map(1, 
export {}; new Instance; new Instance(;
export {}; new Map<string; new Map<string, number>; new Instance<any>;
export {}; function f(x = second(1)): number
export {}; function f(x = second(1)); function f(x?: number) {}
export {}; function f({ a = second } = third(1)); function f(x?: unknown) {}
export {}; type F = (x = second) => void;
export {}; declare function f(x = second): void;
export {}; class A { constructor(public x = second); constructor(public x: number) {} } // differs: as TypeScript 7.1 judges it
export {}; class A { m({ x = second } = third); m(x?: unknown) {} n(x = second); }
export {}; function* g(x = second);
export {}; function f(x = 1) return x; // differs: as TypeScript 7.1 judges it
export {}; class A { m(x = second) return 1; }
export {}; function f(x = second) { return x; 
export {}; enum E { #a = 1, b, # }
export {}; if (1) module A {}
export {}; { namespace A { }
export {}; { namespace A; }
export {}; function f({ else: x }: { x: number }) {}
export {}; const { else x } = { x: 1 };
export {}; const { "a" } = { x: 1 };
export {}; const { a: x } = { x: 1 }; const { "b": { c } } = { x: 1 };
export {}; function f() { yield missing; } const g = () => { print(yield missing + "a" * 2); }; // differs: as TypeScript 7.1 judges it
export {}; class C { constructor(const x, public const y) {} m(const) {} n(const = 1) {} } // differs: `const` between a modifier and a name
export {}; const f = (const, a) => 1; const g = (const x: number) => 1; const h = (const) => 1;
export {}; declare const k: "a" | "b"; const { [k]: v } = { a: 1 };
export {}; declare const k: string; const { [k]: v } = { a: 1 };
export {}; declare const k: string; let v; ({ [k]: v } = { a: 1 });
export {}; const { ["b"]: v } = { a: 1 }; const { 1: w } = { a: 1 }; const { "1": u } = { a: 1 };
export {}; class A { private p = 1; protected q = 2; #r = 1; } const { p: x, q } = new A(); let y; ({ p: y } = new A());
export {}; const { warm: x } = { warn: 1 }; const { [{}]: y } = { a: 1 };
export {}; declare const u: { a: 1 } | { b: 1 }; const { a: z } = u; declare const n: number | undefined; const { x: q } = n;
export {}; const { [missing]: z } = { a: 1 }; const { [undefined]: r } = { a: 1 };
export {}; class A { constructor(x = second); m(x = third); m(x?: number) {} }
export {}; class A { constructor(public x = 1); constructor(public x: number) {} } // differs: as TypeScript 7.1 judges it
declare const thing: Instance; const either: Part | Model = thing; print(either);
export {}; declare const k: string; class A { [k]; static [k]; [k] = 1; }
export {}; declare const k: string; declare class A { [k]; private [k]; private x; }
export {}; declare const k: string; interface A { [k]; } type B = { [k] }; interface C { [1 + 1]; }
export {}; class A { constructor() { this[1 + 1] = 2; } [1 + 1]; }
export {}; class A { [missing]; [-1]; [`a`]; [missing()]; }
export {}; declare class A { private get a(); private set b(x); private constructor(x); private m(x); }
export {}; const o = { get a() { return 1; }, set b(x) {}, get c() {}, set c(x) {} };
export {}; interface A { get a(); set a(v: number); }
export {}; interface A { get a(); set a(v); }
export {}; interface A { get a(); get b(): number; set c(v); }
export {}; type A = { get a(); set b(x) };
export {}; class A { get a() { return 1; } } declare class B { get a(); set b(x); get c(); set c(x); get d(); set d(x: number); }
export {}; abstract class A { abstract get a(); abstract set b(v); abstract x; }
export {}; class A { [[1]] = 1; static [{}]; ["x"]; [1 + 1]; }
export {}; declare const x: string; print(`a${x b`, 1);
export {}; declare const x: string; print(`a${x`);
export {}; declare const x: string; print(`a${x)}b`, `c`);
export {}; declare const x: string; print(`a${[x}b`, `c`);
export {}; declare const x: string; print(`a${x; }b`, `c${1}`);
export {}; declare const x: string; print(`a${`b${x c}`} d`);
export {}; type A = `a${string b}`; type B = `c${number}`;
export {}; function f<T extends Missing | Other>(t: T) { if (t.kind === "a") { } t.radius; }
export {}; function f<T extends Missing & { a: 1 }>(t: T) { t.radius; } function g<T extends any>(t: T) { t.radius; }
export {}; function f<T extends Missing | Other>(t: T) { t.radius switch; }
export {}; function f<T>(t: T<string>) {} class C<T> { x!: T<1>; }
export {}; function f<T>(t: T<Missing>) {}
export {}; declare const x: string; x `a` b; x`c${1}` 2;
export {}; print(`${[ 1}`, 2);
export {}; print(`${{ a: 1 }}`, `${(1}`);
export {}; function f() { let n = 1; if (n > 2) return + 1; return +n; }
export {}; print(+1); print(+"1"); const x = + 1;
export {}; function f<T extends implements[]>(v: T) {} let q: static; type yield = 1; interface package {} type C<let> = 1; class D<T extends private> {}
export {}; declare const []; declare const { a: [] }; declare function f([]): void;
export {}; const { a: [] }; const { b: [], c: { d: [] } };
export {}; const [a, ...b]; print(a, b);
export {}; const { c, d: { e } }; print(c, e);
export {}; let { c, d = 1 }; print(c, d); print(c);
export {}; let [i, j = 1]; function g() { print(i); } print(j);
export {}; for (const { a, b } extends list) print(a, b);
export {}; let q: typeof static; let r: static.X; declare let s: static; async function f(x: await) {}
export {}; let [i = 1, [j = "a", k]]; i; j; k; let { a: { b = i } = {} }; b;
