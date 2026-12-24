// ---
declare const k: any; const o = { a: 1 }; export const a = o[k];
declare const k: any; const o = { a: 1 }; o[k] = 1;
declare const k: any; class C { a = 1; } export const a = new C()[k];
declare const k: any; declare const u: { a: 1 } | { b: 2 }; export const a = u[k];
declare const k: any; export function f<T extends { a: 1 }>(t: T) { return t[k]; }
declare const k: any; const m = new Map<string, number>(); export const a = m[k];
declare const k: any; const m = new Map<string, number>(); m[k] = 1;
declare const k: any; const o = { a: 1 }; export const { [k]: a } = o;
declare const k: any; const o: { [K in "a" | "b"]?: () => void } = {}; o[k]?.();
declare const k: any; const o: { a?: number } = {}; delete o[k];
export type A = { a: 1 }[any];
export type A = { [k: string]: 1 }[any]; export type B = [1, 2][any]; export type C = any[any];
declare function f<S, A extends { [k: string]: (s: S) => S }>(s: S, a: A): A; export const a = f({ d: "a" as "a" | "b" }, { x: s => ({ d: "c" }) });
declare function f<S, A extends { [k: string]: (s: S) => S }>(s: S, a: A): A; export const a = f({ d: "a" as "a" | "b" }, { x: s => ({ d: "b" }) });
