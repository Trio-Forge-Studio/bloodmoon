// An intersection with a type parameter in it has the keys that are known of it.
export {};
type Rec = { [k: string]: string }; declare const take: (record: Rec) => void; declare const nums: (list: { [n: number]: string }) => void;
interface Face { a: string }
// ---
function f<T>(t: T) { if (t) take(t); }
function f<T>(t: T) { if (t) { take(t); const x: 1 = t; const r: Record<string, string> = t; "a" in t; } }
function f<T>(t: T & {}) { take(t); }
function f<T>(t: T) { take(t); }
function f<T>(t: T | undefined) { if (t !== undefined) take(t); take(t!); }
function f<T extends unknown>(t: T) { if (t) take(t); }
function f<T extends { a: string }>(t: T) { take(t); }
function f<T extends { a: number }>(t: T) { take(t); if (t) take(t); }
function f<T>(t: T & { a: string }) { take(t); nums(t); }
function f<T>(t: T & { a: number }) { take(t); }
function f<T>(t: T & { a?: string }) { take(t); }
function f<T>(t: T & { a: string } & {}) { take(t); }
function f<T>(t: T & { a: string } & { b: string }) { take(t); }
function f<T>(t: T & { a: string } & { b: number }) { take(t); }
function f<T>(t: T & Face) { take(t); }
function f<T extends Face>(t: T & { b: string }) { take(t); }
function f<T extends { b: string }>(t: T & { a: string }) { take(t); }
function f<T extends { b: number }>(t: T & { a: string }) { take(t); }
function f<T extends object>(t: T) { take(t); }
function f<T extends object>(t: T & { a: string }) { take(t); }
function f<T extends string>(t: T & { a: string }) { take(t); }
function f<T extends string | { b: string }>(t: T & { a: string }) { take(t); }
function f<T extends string[]>(t: T & { a: string }) { take(t); nums(t); }
function f<T extends Record<string, string>>(t: T & { a: string }) { take(t); }
function f<T extends Record<string, number>>(t: T & { a: string }) { take(t); }
function f<T, U>(t: T & U & {}) { take(t); }
function f<T, U>(t: T & U) { take(t); }
function f<T, K extends keyof T>(t: T[K] & { a: string }) { take(t); }
function f<T>(t: Partial<T> & { a: string }) { take(t); }
function f<T>(t: T & { a: string; run(): void }) { take(t); }
function f<T>(t: T & { (): string; a: string }) { take(t); }
function f<T>(t: T & (() => string)) { take(t); const g: () => string = t; const h: () => number = t; }
function f<T>(t: T & { a: string }) { const x: { a: string } = t; const y: { a: number } = t; const z: { b: string } = t; const w: { a: string; b?: number } = t; const v: Face = t; }
function f<T>(t: T & { a: string }) { const x = t as Rec; const y = {} as Rec as T & { a: string }; const z = t as { b: 1 }; }
function f<T>(t: T & { a: string }) { const { a, ...rest } = t; take(rest); take({ ...t }); }
function f<T>(t: T & { a: string } | undefined) { take(t); if (t) take(t); }
function f<T>(t: T & { a: string }) { const x: Rec | number = t; const y: Rec & { a: string } = t; const z: T & Rec = t; }
declare function vals<V>(r: { [k: string]: V }): V; function f<T>(t: T & { a: string; b: number }) { const x: 1 = vals(t); }
declare function vals<V>(r: { [k: string]: V }): V; function f<T>(t: T) { if (t) { const x: 1 = vals(t); } }
