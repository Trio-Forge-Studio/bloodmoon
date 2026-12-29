declare function f(n: number): number;
// ---
enum A { X } enum A { Y = 1 }
enum B { X } declare enum B { Y = 1 }
const enum C { X } const enum C { Y = 1 }
enum D { X } interface I { x: D.X }
enum self { X } // missed: it goes by another name in Luau
enum E { X = "x", Y = "y" } print(E.X);
declare enum error2 { X }
declare function f1(): void; namespace f1 { export const x = 1; } namespace f1 { export const y = 1; } print(f1.x);
class K1 { a = 1; } namespace K1 { export const v = 1; } print(K1.v);
declare class K2 { a: number; } namespace K2 { export const v = 1; } print(K2.v);
declare enum E1 { A } namespace E1 { export const v = 1; } namespace E1 { export const w = 1; } print(E1.v, E1.w);
namespace N1 { export const v = 1; } enum N1 { A } print(N1.v, N1.A);
namespace N2 { export type T = 1; } namespace N2 { export const v = 1; } enum N2 { A } print(N2.v, N2.A);
function f2() {} namespace f2 { export type T = 1; } namespace f2 { export const v = 1; } print(f2.v);
class K3 { a = 1; } namespace K3 { export type T = 1; } declare namespace K3 { const v: number; } print(K3.v);
