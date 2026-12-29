// Members named by a symbol that is not unique, which come to an index signature.
declare const a: symbol; declare const s: string; declare const n: number; declare const u: unique symbol;
// ---
declare class A { [a]() { return 1 } } export type T = A[typeof a];
class A { [a]() { return 1 } } export type T = A[typeof a];
class A { [a]() { return 1 } } export const e0: A[typeof a] = (() => 1) as never;
class A { [a]() { return 1 } } const x: string = new A()[a];
class A { [a] = 1; } const x: string = new A()[a];
class A { [a] = 1; [u] = "a"; } const x: boolean = new A()[a];
class A { static [a]() { return 1; } } type T = (typeof A)[typeof a]; const t: T = 1;
class A { [s]() { return 1; } } type T = A[string]; const t: T = 1;
class A { [s]() { return 1; } } type T = A[typeof a]; const t: T = 1;
class A { [n]() { return 1; } } type T = A[number]; const t: T = 1;
class A { [a]() { return 1; } b = "x"; } type T = A[symbol]; const t: T = 1;
interface A { [a](): number; } type T = A[typeof a]; const t: T = 1;
type A = { [a](): number; }; type T = A[typeof a]; const t: T = 1;
const o = { [a]() { return 1; } }; type T = (typeof o)[typeof a]; const t: T = 1;
const o = { [a]: 1 }; type T = (typeof o)[typeof a]; const t: T = "a";
class A { [a]() { return 1; } } class B extends A {} type T = B[typeof a]; const t: T = 1;
class A { [a]() { return 1; } } class B extends A { [a]() { return "a"; } }
class A { [a]() { return 1; } } const k: keyof A = 1;
class A { [a]() { return 1; } } type T = A[string];
class A { [a]() { return 1; } } type T = A[typeof u]; const t: T = 1;
class A { [k: symbol]: number; } type T = A[typeof a]; const t: T = "a";
class A { [k: symbol]: number; } type T = A[symbol]; const t: T = "a";
interface A { [k: symbol]: number; } type T = A[symbol]; const t: T = "a";
type T = Record<symbol, number>[symbol]; const t: T = "a";
class A { [a]() { return 1; } } const b: A = {};
class A { readonly [a] = 1; } new A()[a] = 2;
class A { [a] = 1; } new A()[a] = "a";
class A { [a] = 1; } const b: { [k: symbol]: string } = new A();
class A { [a] = 1; [k: symbol]: string; }
class A { [a] = 1; constructor() {} } const x: string = new A()[a];
interface A { [a]: number; [u]: string; b: boolean; } type T = A[symbol]; const t: T = false;
class A { [a] = 1; [s] = "a"; [n] = true; } type T = A[symbol] | A[string]; const t: T = {};
