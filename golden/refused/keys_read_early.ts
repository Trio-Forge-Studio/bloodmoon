// The keys of a list or a tuple whose alias is only read when something asks for them: they are those of the list, wherever it stands.
// ---
declare const g: T3; export const h: { x: 1 } = g; type T3 = keyof T4; type T4 = [number, 4];
declare const g: T3; export const h: 0 = g; type T3 = keyof T4; type T4 = string[];
declare const g: T3; export const h: "length" = g; type T3 = keyof T4; type T4 = readonly string[];
declare const g: Map<string, T3>; export const h: { x: 1 } = g; type T3 = keyof T4; type T4 = [number, 4];
export const h: T3 = "size"; export const l: T3 = "size" as "0"; export const n: T3 = 3; type T3 = keyof T4; type T4 = [number, 4];
export const h: T3 = "nothing"; type T3 = keyof T4; type T4 = [a: number, b?: string, ...rest: T5[]]; type T5 = { x: 1 };
declare const g: { m: T3 }; export const h: 0 = g.m; type T3 = Exclude<keyof T4, "0">; type T4 = [number, 4];
declare const g: T3; export const h: 0 = g; type T3 = keyof (T4 & { own: 1 }); type T4 = number[];
declare const g: T3; export const h: 0 = g; type T3 = keyof (T4 | { length: 1 }); type T4 = number[];
declare const g: T3; export const h: 0 = g; type T3 = keyof T4[]; type T4 = { a: T3 };
declare const g: T3; export const h: 0 = g; type T3 = { k: keyof T4 }; type T4 = [T3, 1];
export type T3 = keyof T3[]; declare const g: T3; export const h: 0 = g;
declare const g: T3; export const h: 0 = g; type T3 = keyof T4; type T4 = [T3, 1];
declare const g: T3; export const h: 0 = g; type T3 = T4 extends { length: infer N } ? N : "none"; type T4 = [number, 4];
declare const g: T3; export const h: 0 = g; type T3 = { [K in keyof T4]: 1 }; type T4 = [number, 4];
declare const g: T3; export const h: 0 = g; type T3 = T4 extends unknown[] ? 1 : 2; type T4 = number[];
declare const g: T3; export const h: 0 = g; type T3 = [...T4, 5]; type T4 = [number, 4];
interface I { m: T3 } declare const g: I; export const h: 0 = g.m; type T3 = keyof T4; type T4 = Map<string, T3>;
