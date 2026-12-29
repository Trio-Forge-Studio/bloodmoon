// What a cast may be is asked once the statements of the file are checked, so that it does not need what is still being typed.
// ---
interface O { f: (x: number) => number }⏎export function own(a = ({ f: own } as O).f(3)): number { return a; }
// ---
export function other(a = (other as (x: number) => number)(3)): number { return a; }
// ---
export function f(): number { return (f as () => number)(); }⏎export function g() { return (g as () => number)(); }
// ---
export function f(a = (f as (x: number) => number)(3)) { return a; }
// ---
export const a = 1 as string;⏎export function f(x: number) { return x as string; }⏎export const g = () => ({ a: 1 } as { a: string });
// ---
export class C { p = "a" as number; m(v = 2 as string) { return (v as unknown) as number; } }
// ---
export function f(x: string | number) { if (typeof x === "string") { return x as number; } return x as boolean; }
// ---
export function own(a = own as string): number { return a; }
// ---
export const one = two as string;⏎export declare const two: number;
