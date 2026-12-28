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
function f<T>(t: T & { a: string }) { const x: { a: string } = t; const y: { a: number } = t; const z: { b: string } = t; const w: { a: string; b?: number } = t; const v: Face = t; } // differs: as TypeScript 7.1 judges it
function f<T>(t: T & { a: string }) { const x = t as Rec; const y = {} as Rec as T & { a: string }; const z = t as { b: 1 }; }
function f<T>(t: T & { a: string }) { const { a, ...rest } = t; take(rest); take({ ...t }); } // wording: the way through the keys of the rest
function f<T>(t: T & { a: string } | undefined) { take(t); if (t) take(t); }
function f<T>(t: T & { a: string }) { const x: Rec | number = t; const y: Rec & { a: string } = t; const z: T & Rec = t; }
declare function vals<V>(r: { [k: string]: V }): V; function f<T>(t: T & { a: string; b: number }) { const x: 1 = vals(t); }
declare function vals<V>(r: { [k: string]: V }): V; function f<T>(t: T) { if (t) { const x: 1 = vals(t); } }
function f<T>(t: T & { a: string }, u: { b: 1 }) { return u as T & { a: string }; }
function f<T>(t: T) { return t as { b: 1 }; } function g<T>(u: { b: 1 }) { return u as T; }
function f<T extends { a: string }>(t: T & { c: 1 }) { const x = t as { b: 1 }; const y = t as { a: string; c: 1 }; const z = t as { a: "x"; d?: 1 }; const w = t as Face; }
function f(t: string & { a: string }) { take(t); const x: { b: 1 } = t; const y: { size(): number } = t; const z: { a: string } = t; const w: { a: 1 } = t; } // differs: as TypeScript 7.1 judges it
function f(t: number & { _brand: 1 }) { const x: number = t; const y: { _brand: 1 } = t; const z: { _brand: 2 } = t; const w: number & { _brand: 1 } = t; const v: number & { _brand: 2 } = t; }
function f<T extends string>(t: T & { _brand: 1 }) { const x: string = t; const y: T = t; const z: { _brand: 2 } = t; const w: string & { _brand: 1 } = t; const v: "a" = t; }
function f<T extends object>(t: T & { a: string }) { const x: object = t; const y: { b: 1 } = t; const z: {} = t; } // differs: as TypeScript 7.1 judges it
function f<T extends Instance>(t: T & { a: Part }) { const x: Instance = t; const y: { a: Part; Name: string } = t; const z: { a: Part; Name: number } = t; const w: Part = t; take(t); } // differs: as TypeScript 7.1 judges it
declare function vals<V>(r: { [k: string]: V }): V; function f(t: string & { a: 1 }) { const x: 1 = vals(t); }
declare function keyed<V>(r: { a: V }): V; function f<T extends { a: string }>(t: T & { b: 1 }) { const x: 1 = keyed(t); }
function f(t: string & {}) { take(t); const x: { b: 1 } = t; const y: { size(): number } = t; const z: {} = t; const w: object = t; const v: string = t; } // differs: as TypeScript 7.1 judges it
function f(t: number & {}) { take(t); const x: { b: 1 } = t; const y: { b?: 1 } = t; const z: {} = t; const v: 1 = t; } // differs: as TypeScript 7.1 judges it
function f<T extends string & {}>(t: T & { a: string }) { take(t); const x: { b: 1 } = t; const y: string & {} = t; const z: "a" = t; } // differs: as TypeScript 7.1 judges it
function f(t: "a" | (string & {})) { take(t); const x: { b: 1 } = t; const y: string = t; const z = t as { b: 1 }; } // wording: as TypeScript 7.1 says it
function f(t: (string & {}) & { a: string }) { take(t); const x: { b: 1 } = t; const y: string & {} = t; const z: { a: 1 } = t; } // differs: as TypeScript 7.1 judges it
function f(v: unknown, s: string & {}) { const x: { b: 1 } = v || s; if (v) { const y: string & {} = v; const z: 1 & {} = v; } }
interface One { a: number } interface Two { b: number } declare const u: unknown; const x: One & Two = u; const y: { p: Two & One } = { p: u }; const z: (One & Two) | string = u;
