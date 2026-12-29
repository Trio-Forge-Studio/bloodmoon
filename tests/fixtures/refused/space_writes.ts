// Which members of a namespace or an enum can be written by their key from outside.
export {};
// ---
namespace N { export const a = 1; export let b = 2; export function f() {} export class C {} export enum E { A } export namespace M { export const x = 1; } } N["a"] = 1; N["b"] = 2; N["f"] = 1 as never; N["C"] = 1 as never; N["E"] = 1 as never; N["M"] = 1 as never;
namespace N { export const a = 1; export let b = 2; export function f() {} export class C {} export enum E { A } export namespace M { export const x = 1; } } N.a = 1; N.b = 2; N.f = 1 as never; N.C = 1 as never; N.E = 1 as never; N.M = 1 as never;
namespace N { export let b = 2; export const s = "a"; } N["b"] = 3; N["b"]++; N["b"] += 1; N["s"]++; N.s++; N["zip"] = 1; N["zip"]; N.zip = 1; delete N["b"]; delete N.b;
enum E { A } E["A"] = 1; E.A = 1; E["A"]++; E[0] = "a"; E["B"] = 1;
const o: { readonly a: string; readonly n: number } = { a: "a", n: 1 }; o["a"]++; o.a++; o["n"]++; o.n++; delete o["a"]; delete o.a; o["a"] = 1; o.a = 1; o["zip"] = 1;
function f() {} if ("zip" in f) { f["zip"]; } class C {} if ("zip" in C) { C["zip"]; } namespace N { export const x = 1; } if ("zip" in N) { N["zip"]; } enum E { A } if ("zip" in E) { E["zip"]; }
function f() {} if ("zip" in f) { f.zip; } class C {} if ("zip" in C) { C.zip; } namespace N { export const x = 1; } if ("zip" in N) { N.zip; } if (typeIs(N, "table")) { const n: 1 = N; }
namespace N { export let b: string | number = 2; } if (typeIs(N["b"], "string")) { N["b"].size(); } if (typeIs(N.b, "string")) { N.b.size(); N["b"].size(); }
namespace N { export let b: number; } const { b, zip } = N; const { ["b"]: c, ["zip"]: d } = N;
declare namespace D { let b: number; function f(): void; const { q }: { q: number }; } D["b"] = 1; D["f"] = () => {}; D["q"] = 1; D["q"]; 
namespace N { export let b = 2; export let s = "a"; export let t: { x: number } = { x: 1 }; } N["b"] = 3; N["b"]++; ++N["b"]; N["b"] += 1; N["s"] += "x"; N["t"] = { x: 2 }; N["t"]["x"] = 3; print(N["b"]++); print(N["b"] = 4); N["b"] = N["b"] + 1; const u = (N["s"] = "q");
namespace N { export let b = 2; export let c = 3; export const d = 4; } declare const k: "b" | "c"; N[k] = 3; N[k]++; declare const m: "b" | "d"; N[m] = 3; N[m]++; const key = "b"; N[key] = 4; const fixed = "d"; N[fixed] = 4;
namespace N { export let b = 2; } N["b"] = "x"; N["b"] += "x"; N.b = "x"; N.b += "x"; N["b"] = undefined;
namespace N { export let b: number | undefined = 2; } N["b"] ??= 3; N["b"] &&= 3; N["b"] ||= 3; if (N["b"] !== undefined) { N["b"] = undefined; print(N["b"]); }
namespace N { export let b = 2; } [N["b"]] = [1]; ({ x: N["b"] } = { x: 1 }); for (N["b"] of [1, 2]) {}
namespace N { export const b = 2; } [N["b"]] = [1]; ({ x: N["b"] } = { x: 1 }); for (N["b"] of [1, 2]) {}
namespace N { export namespace M { export let b = 2; } } N["M"]["b"] = 1; N.M["b"] = 1; N["M"].b = 1;
namespace N { export let f = () => 1; export let g: (() => void) | undefined; } N["f"] = () => 2; N["f"](); N["g"] = undefined; N["g"]?.();
namespace N { export let b = 2; export function set() { b = 3; } } const M = N; M["b"] = 1; M.b = 2; N["set"]();
enum E { A = "b", B = "c" } namespace N { export let b = 2; export const c = 3; } N[E.A] = 1; N[E.B] = 1;
enum S { A = "x" } S["A"] = 1; S["x"] = 1; S[0] = "a"; S[1]; enum M { A, B = "b" } M[0] = "x"; M["B"] = 1; delete M[0]; M[0]++;
const enum C { A } C["A"] = 1; C["A"]++; delete C["A"];
const o: { readonly s: string; t: string } = { s: "a", t: "b" }; o.t++; o.s++; o["s"] += "x"; o.s += 1; o.s -= 1; const n: string = o.s++; declare const p: { readonly s: string } | undefined; p?.s++;
const l: readonly string[] = []; l[0]++; l[0] = "a"; declare const r: { readonly [k: string]: string }; r.x++; r["x"]++; declare const tup: readonly [string]; tup[0]++;
class K { readonly s = "a"; readonly n = 1; m() { this.s++; this.n++; this["s"]++; } constructor() { this.n++; } }
enum E { A, B } E[A]--; E[A] = 1; E[A]; declare const x: any; E[x]--; E[x] = 1; E[x]; delete E[x];
enum E { A = "a" } E[A]--; E[A] = 1; declare const x: any; E[x]--; E[x] = 1; E[x]; declare const n: number; E[n] = 1; declare const s: string; E[s] = 1; E[s]++;
enum E { A } declare const n: number; declare const s: string; declare const m: E; E[n] = "a"; E[n]++; E[s] = 1; E[s]++; E[m] = "a"; E[E.A] = "a"; E["0"] = "a"; E["7"] = "b"; E[7] = "c"; delete E[n]; delete E[E.A];
namespace N { export let b = 1; } declare const x: any; N[x] = 1; N[x]++; N[A] = 1; N[0] = 1; declare const s: string; N[s] = 1; N[s]++; declare const y: symbol; N[y] = 1;
namespace N { export let b = 1; } declare const k: "b" | "zip"; N[k] = 1; N[k]++; declare const t: "b" | undefined; N[t] = 1; declare function f<K extends keyof typeof N>(k: K): void; function h<K extends keyof typeof N>(k: K) { N[k] = 1; N[k]++; print(N[k]); }
