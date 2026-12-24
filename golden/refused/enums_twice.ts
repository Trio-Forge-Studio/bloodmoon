// Enums of one name and the same members, as two versions of a package have them.
namespace A { export enum L { A, B, C = "x" } export declare enum M { P = 1, Q = 2 } export enum One { Z } export enum Same { A, B } export enum Less { A } export const enum K { A } }
namespace B { export enum L { A, B, C = "x" } export declare enum M { P, Q } export enum One { Z } export enum Same { A = 1, B = 2 } export enum Less { A, B } export const enum K { A } }
declare const l: A.L, m: A.M, o: A.One, s: A.Same, e: A.Less, k: A.K, lb: A.L.B, eb: B.Less;
// ---
const a: B.L = l; const b: B.L.B = lb; const c: B.L.A = lb;
const a: B.M = m; const b: B.One = o; const c: B.Less = e; const d = l === (undefined! as B.L); const f: B.L | undefined = l as A.L | undefined; const g: 1 = 2;
const a: B.Same = s; // differs: TypeScript names them with their namespaces
const a: A.Less = eb; // differs: TypeScript names them with their namespaces
const a: B.K = k; // differs: TypeScript names them with their namespaces
type T = A.L extends B.L ? 1 : 2; const a: T = 3; type U = A.L.A extends B.L.A ? 1 : 2; const b: U = 3;
