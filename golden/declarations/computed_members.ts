declare const S: unique symbol;
declare const T: unique symbol;
const k = "key";
const n = 5;
const q = "a-b";
declare namespace N { const s: unique symbol; const w = "w"; }
enum E { A = "aa", B = 3 }
export class C<V> { declare [S]: V; [k] = 1; [n]?: string; [q](x: number) { return x; } readonly [N.s] = 2; [N.w]: number = 1; ["lit"] = 1; static [T] = 3; private [E.A] = 4; [E.B] = 5; }
export type I<T> = T extends { [S]: infer V } ? V : never;
export interface J { [S]: string; readonly [k]?: number; [N.w](x: 1): void; }
export function f() { return { [S]: 1, [k]: 2, [n]: 3, [N.w]: "x" }; }
export const o = { [S]: 1, [k]: 2 };
