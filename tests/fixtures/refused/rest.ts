declare const v: Vector3;
declare const maybe: Vector3 | { a: number };
declare const both: CFrame & { a: number };
declare const mixed: string | { size: number };
declare const o: { a: number; m(): void; f: () => void };
declare const it: Iterable<number>;
declare const xs: number[];
declare const anys: any;
declare const pair: [number, string];
declare const key: unique symbol;
let bag: {};
let n = 0;
let ns: number[] = [];
let k: "a" = "a";
// ---
{ const { X, ...r } = v; }
{ const { ...r } = v; }
{ const { ...r } = maybe; }
{ interface W extends Vector3 {} interface V extends W {} const f = (v: V) => { const { ...r } = v; return r; }; }
{ const { a, ...r } = both; }
{ ({ X: n, ...bag } = v); }
{ const f = ({ X, ...r }: Vector3) => X; }
{ function f<T extends Vector3>(t: T) { const { ...r } = t; } }
{ function f<T extends { a: number }>(t: T) { const { ...r } = t; } }
{ const { a, ...r } = o; r.m(); r.f(); }
{ const { m, ...r } = o; }
{ const { f, ...r } = o; f(); }
{ const [p, ...r] = it; }
{ const [...r] = it; }
{ const { a, ...r } = anys; }
{ const [p, ...r] = anys; }
{ const [p, ...r] = xs; print(r.size()); }
{ const [p, ...{ length }] = pair; }
{ const { length, ...r } = pair; }
{ const { 0: p, ...r } = pair; }
{ const { [k]: p, ...r } = o; }
{ const { size } = mixed; }
{ const [p, ...end] = xs; } // missed: it goes by another name in Luau
{ const { a, ...end } = o; } // missed: it goes by another name in Luau
{ [n, ...ns] = [1, 2]; print(ns); }
{ const [p, ...r] = "abc" as string | number[]; }
{ const [p, ...r] = xs as number[] | [string]; }
{ const [p, ...r] = xs as number[] | Set<number>; }
{ for (const { X, ...r } of [v]) print(X); }
{ for (const [p, ...r] of [xs]) print(r); }
{ for (const [p, ...r] of new Map<string, number>()) print(r); }
