// A rest parameter that is not the last is an error, and from there on a parameter like any other, of the type that it has.
declare const list: number[]; declare const pair: [number[], string];
// ---
declare const f: ((...args: number[]) => void) | ((...a: string[], b: number) => void);⏎f(1);
declare const f: ((...a: string[], b: number) => void) | ((...args: number[]) => void); f(1); f(); f(1, 2, 3); f("a", 1);
declare const f: ((...a: string[], b: number) => void) | ((...a: string[], b: string) => void); f([""], 1); f(); f([], 1, 2);
declare const f: ((...a: string[], b: number) => void) | ((x: 1) => void) | ((x: 2, y: 3, z: 4) => void); f(1); f(1, 2, 3);
declare const f: ((x: number, ...a: string[], ...b: number[]) => void) | ((...a: [p: 1, q: 2]) => void); f(1, 2); const n: null = f;
declare const u: { m(...a: number[], b: 1): void } | { m(...a: number[]): void }; u.m(1); u.m(); u.m([1], 1);
declare const u: (new (...a: number[], b: 1) => object) | (new (...a: number[]) => object); new u(1); new u(); new u([1], 1);
declare function f(...a: number[], b: string): void; f(1, "a"); f([1], "a"); f(); f([1]); f([1], "a", 2); f(...[1], "a"); f(...pair); f(...list);
declare function f(...a: number[], b?: string): void; f(1); f([1]); f(); f([1], "a", 2); const n: null = f;
declare function f(...a: number[], ...b: string[]): void; f(1, "a"); f([1], "a", "b"); f(); f([1], 2);
declare function f(x: 1, ...a: number[], b: string, c: 2): void; f(1); f(1, 1, "a", 2); f(1, [1], "a", 2); f(1, [1], "a", 2, 3);
declare class C { constructor(...a: number[], b: string); m(...a: number[], b: string): void; static s(...a: [1, 2], b: 3): void; } new C(1, "a"); new C([1], "a"); new C(); new C([], "").m(1); new C([], "").m([], "", 1); C.s(1, 2, 3); C.s([1, 2], 3);
interface I { m(...a: number[], b: string): void; new (...a: number[], b: string): I; (...a: number[], b: string): 1 } declare const i: I; i.m(1); i([1], 2); new i(1, "a");
function f(...a: number[], b: string) { const n: null = a; const m: null = b; return a; } const k: null = f([1], "a"); class C { constructor(...a: number[], private b: string) {} m(...a: number[], b: string) { print(a, b); } }
declare function f<T>(...a: T[], b: T): T; const n: null = f([1], 1); const m: null = f([1], "a"); const o: null = f(1, 2); f<string>([""], "");
declare function f<T extends unknown[]>(...a: T, b: string): T; const n: null = f([1], "a"); f(1); const m: null = f([1, "a"], "b"); f();
declare function g<A extends unknown[], R>(f: (...a: A) => R): A; const n: null = g((...a: number[], b: string) => 1); declare function h(...a: number[], b: string): 1; const m: null = g(h);
declare let a: (...a: number[], b: string) => void; declare let b: (x: number, y: string) => void; declare let c: (...a: number[]) => void; a = b; b = a; a = c; c = a;
const f: (...a: number[]) => void = (...a: number[], b: number) => {}; const g: (...a: number[], b: string) => void = (x: number[], y: string) => {}; const h: (a: 1) => void = (...a: number[], b: string) => {};
type P = Parameters<(...a: number[], b: string) => void>; const n: null = null! as P; type R = ConstructorParameters<new (...a: [1, 2], b: 3) => object>; const o: null = null! as R;
declare function call(f: (...a: number[], b: string) => void): void; call((a, b) => { const n: null = a; const m: null = b; }); call((...a) => { const n: null = a; }); call((a, ...b) => { const n: null = b; });
declare function call(f: (x: number, y: string) => void): void; call((...a, b) => { const n: null = a; const m: null = b; }); call((...a: number[], b) => { const m: null = b; });
declare function f(...a: number[], b: string): 1; declare function f(x: 2): 2; f(2); f(1); f([1], "a"); f();
function f(...a: number[], b: string): void; function f(...a: number[]): void; function f(...a: unknown[], b?: unknown) {} f(1); f([1], "a"); function g(...a, b) {} g(1);
function f(this: void, ...a: number[], b: string) {} f(1); function* g(...a: number[], b: string) { yield a; } for (const x of g([1], "a")) { const n: null = x; } const o = { m(...a: number[], b: string) { return a; } }; const n: null = o.m(1, "a");
declare const f: ((x: number, ...a: string[], ...b: number[]) => void) | ((...a: [p: 1, q: 2]) => void); f(); // wording: TypeScript does not count what the tuple asks for here
