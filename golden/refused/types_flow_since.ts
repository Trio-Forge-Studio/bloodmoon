// What control flow says since TypeScript 5.5: each of these had another answer in 5.5.3.
// ---
declare const x: string | number; if ((typeof x) === "string") { const y: 1 = x; }
declare const x: string | number; if ("string" === (typeof (x))) { const y: 1 = x; } else { const z: 1 = x; }
declare function is(v: unknown): v is string; declare const x: string | number; if ((is(x)) === (true)) { const y: 1 = x; } else { const z: 1 = x; }
declare function is(v: unknown): v is string; declare const x: string | number; if ((false) === (is(x))) { const y: 1 = x; } else { const z: 1 = x; }
declare const x: string | undefined; const ok = (x !== undefined) satisfies boolean; if (ok) { const y: 1 = x; }
declare function sure(v: unknown): asserts v; declare const x: string | undefined; sure(x satisfies unknown); const y: 1 = x;
let n: number; for (let i = 0; i < 5; i += n) { if (i === 2) continue; n = 2; }
export const { kind, value } = {} as { kind: "a"; value: string } | { kind: "b"; value: number }; if (kind === "a") { const y: 1 = value; } else { const z: 1 = value; }
export const [ok, value] = [] as unknown as [true, string] | [false, undefined]; if (ok) { const y: 1 = value; } else { const z: 1 = value; }
export namespace N { export const { kind, value } = {} as { kind: "a"; value: string } | { kind: "b"; value: number }; if (kind === "a") { const y: 1 = value; } }
declare function is(v: unknown): v is {}; declare const x: unknown; if (is(x)) { const y: 1 = x; } else { const z: 1 = x; }
declare function is(v: unknown): v is {} | null; declare const x: unknown; if (is(x)) { const y: 1 = x; } else { const z: 1 = x; }
declare function is(v: unknown): v is undefined; declare const x: unknown; if (is(x)) { const y: 1 = x; } else { const z: 1 = x; }
declare function is(v: unknown): v is null | undefined; declare const x: unknown; if (!is(x)) { const y: 1 = x; }
declare function is(v: unknown): v is defined; declare const x: unknown; if (is(x)) { const y: 1 = x; } else { const z: 1 = x; }
let n: number; const f = () => n + 1; f();
function a() { let n: number; function f() { return n; } return f; }
function a() { let n: number; const g = () => n; n += 1; return g; }
function a() { let n: number; const g = () => n; n++; return g; }
function a() { let n: string; const g = () => { const y: 1 = n; }; return g; }
let n: number; export const g = () => n; export { n };
let n: number; class A { m() { return n; } }
let n: number; class A { p = n; }
function a() { let n: number; return { get() { return n; } }; }
function a() { let n: number; const g = () => typeof n; type T = typeof n; return g; }
namespace N { let n: number; export const g = () => n; }
function a() { let n: number; let m: number; const g = () => n + m; m = 2; return g; }
function f<T extends "a" | "b">(x: T) { switch (x) { case "a": return 1; case "b": return 2; } } const y: 1 = f("a");
function f(b: boolean): number { return b ? 1 : "a"; }
function f(b: boolean, x: any): number { return b ? x : "a"; }
const f = (b: boolean, x: any): number => b ? x : ("a");
function f(b: boolean, x: string | number): number { return (typeof x === "string" ? x : b ? x : "c"); }
async function f(b: boolean, x: any): Promise<number> { return b ? x : "a"; }
type U = { k: "a"; f: (x: string) => void } | { k: "b"; f: (x: number) => void } | { k: "c"; f: (x: boolean) => void }; declare const k: "a" | "d"; const u: U = { k: k, f: (x) => { const y: 1 = x; } };
type U = { k: "a"; v: 1 } | { k: "b"; v: 2 } | { k: "c"; v: 3 }; declare const k: "a" | "b"; const u: U = { k: k, v: 3 };
