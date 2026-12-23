type Ro<T> = { readonly [K in keyof T]: T[K] }; type Rec<K extends string, V> = { [P in K]: V }; type Pk<T, K extends keyof T> = { [P in K]: T[P] };
declare const t1: [a: number, b?: string], t2: [number, ...string[]], t3: readonly [number, string?], t4: [x: number, ...rest: (string | number)[]];
export const a1 = t1, a2 = t2, a3 = t3, a4 = t4, l = [t3, t3];
export const c1 = { a: 1, b: "x", c: [1, 2] } as const, c2 = [1, "a", { d: true }] as const, c3 = c1.c;
export function get<T, K extends keyof T>(o: T, k: K) { return o[k]; }
export function keys<T extends object>(o: T, k: keyof T) { return k; }
declare const lit: { readonly a: number; b?: string }, lit2: { f(x: number): void }, fn: (x: number) => string;
export const d1 = lit, d2 = lit2, d3 = fn, d4 = [fn], d5 = { lit, fn };
declare const o: object | undefined;
export const e1 = o;
interface Obj { a: number; b: string }
declare const p: Partial<Obj>, k: keyof Obj, ro: Ro<{ a: number }>, rec: Rec<string, number>, pk: Pk<Obj, "a">;
export const f1 = p, f3 = ro, f4 = rec, f5 = pk;
type Mine<T> = { [K in keyof T]?: T[K] }; type Both = Obj & { c: number };
declare const m: Mine<Obj>, b: Both;
export const g1 = m, g2 = b, g3 = { b };
export const conf = { speed: 1, name: "x" as const, list: ["a", "b"] as const };
export const same = c1;
