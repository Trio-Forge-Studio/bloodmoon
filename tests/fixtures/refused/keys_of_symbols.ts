// Members in brackets whose name is one of several symbols.
// ---
declare const a: unique symbol; declare const b: unique symbol; declare const both: typeof a | typeof b; export const k: string | number | symbol = both; export const p: string | number | symbol = both; export const q: symbol = both; export const o: symbol | undefined = both; export const r: string | symbol = a;
export function f<K extends symbol>(k: K) { const p: string | number | symbol = k; const q: symbol = k; const r: symbol | string = k; print(p, q, r); }
declare const a: unique symbol; declare const b: unique symbol; declare const both: typeof a | typeof b; export const o = { [both]: 1 }; export class C { [both]() {} } export function f<K extends symbol>(k: K) { return { [k]: 1 }; }
declare const a: unique symbol; declare const mix: typeof a | "x"; export const k: string | number | symbol = mix; export const o = { [mix]: 1 }; export class C { [mix]() {} }
