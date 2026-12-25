// What the first branch of a conditional type gives is what was compared too, and what it asks
// for is not.
export {};
declare const n: never;
// ---
class C { m<T>(item: T, cb: T extends string ? (item: T) => void : (item: T) => void) { cb(item); cb(item as T extends string ? T : T); } }
class C { m(item: string, cb?: (item: string) => void): void; m<T>(item: T, cb: (item: T) => void): void; m<T>(item: T, cb: T extends string ? ((item: T) => void) | undefined : (item: T) => void): void { if (cb) { cb(item); cb(item as T extends string ? T : T); } } }
export function f<T>(item: T, cb: T extends string ? (item: T) => void : (item: T) => void) { const x: typeof n = cb; }
export function f<T>(item: T, cb: T extends string ? (item: T) => T : (item: T) => T) { const s: string = cb(item); }
export function f<T>(item: T, cb: T extends string ? (item: T) => T : never) { const s: string = cb(item); }
export function f<T>(item: T, cb: T extends string ? (item: T) => T : never) { const s: number = cb(item); }
export function f<T>(item: T, cb: T extends string ? (item: T) => void : never) { cb(1); }
export function f<T>(item: T, cb: T extends string ? (item: T) => void : never) { const g: (x: T) => void = cb; const h: (x: string) => void = cb; const i: (x: T & string) => void = cb; }
export function f<T>(item: T, cb: T extends string ? (item: T, more: T[]) => void : never) { cb(item, [item]); }
export function f<T>(item: T, cb: T extends string ? (item: { of: T }) => void : never) { cb({ of: item }); }
export function f<T>(item: T, cb: T extends string ? (...items: T[]) => void : never) { cb(item, item); }
export function f<T>(item: T, cb: T extends string ? (item?: T) => void : never) { cb(item); cb(); cb(undefined); }
export function f<T>(cb: T extends string ? (then: (item: T) => void) => void : never) { cb(x => { const s: string = x; }); }
export function f<T>(cb: T extends string ? (then: (item: T) => void) => void : never) { cb((x: string) => {}); cb((x: number) => {}); }
export function f<T>(item: T, cb: T extends string ? (then: () => T) => void : never) { cb(() => item); }
export function f<T>(item: T, cb: T extends string ? { set: (item: T) => void; get: () => T } : never) { cb.set(item); const s: string = cb.get(); }
export function f<T>(item: T, cb: T extends string ? { set(item: T): void; of: T } : never) { cb.set(item); const s: string = cb.of; }
export function f<T>(item: T, cb: T extends string ? { of: T } : { of: T }) { const x: typeof n = cb.of; }
export function f<T>(item: T, cb: T extends string ? { of: T } : { of: T }) { cb.of = item; }
export function f<T>(item: T, cb: T extends string ? T[] : T[]) { cb.push(item); }
export function f<T>(item: T, cb: T extends string ? T[] : never) { cb.push(item); cb[0] = item; const s: string = cb[0]!; }
type On<T> = (item: T) => void; export function f<T>(item: T, cb: T extends string ? On<T> : On<T>) { cb(item); const x: typeof n = cb; }
type On<T> = (item: T) => void; export function f<T>(item: T, cb: T extends string ? On<T> : never) { cb(item); }
interface On<T> { (item: T): void } export function f<T>(item: T, cb: T extends string ? On<T> : never) { cb(item); }
interface Box<T> { set: (item: T) => void; get: () => T } export function f<T>(item: T, box: T extends string ? Box<T> : never) { box.set(item); const s: string = box.get(); }
export function f<T extends { a: unknown }>(item: T, cb: T["a"] extends string ? (item: T["a"]) => void : never) { cb(item.a); }
export function f<T>(item: T, cb: [T] extends [string] ? (item: T) => void : (item: T) => void) { cb(item); }
export function f<T extends string | number>(item: T, cb: T extends string ? (item: T) => void : (item: T) => void) { cb(item); }
export function f<T extends string | number>(item: T, cb: T extends string ? (item: T) => void : (item: T) => void) { cb("a"); cb(1); cb(true); }
export function f<T>(item: T, cb: T extends string ? <U>(item: T, other: U) => U : never) { const s: number = cb(item, 1); }
export function f<T>(item: T, cb: T extends string ? <U extends T>(item: U) => U : never) { cb(item); }
export function f<T>(item: T, cb: T extends string ? (this: T, item: T) => void : never) { cb(item); }
export function f<T>(item: T, cb: T extends string ? (item: unknown) => item is T : never) { let u: unknown = 1; if (cb(u)) { const s: string = u; } }
export function f<T>(item: T, cb: T extends string ? new (item: T) => { of: T } : never) { const s: string = new cb(item).of; }
export function f<T>(item: T, cb: T extends string ? ((item: T) => void) & { of: T } : never) { cb(item); const s: string = cb.of; }
export function f<T>(item: T, cb: T extends (infer U)[] ? (item: T) => U : never) { const s: string = cb(item); }
type Held<T extends string> = { of: T }; export function f<T>(item: T, cb: T extends string ? (item: Held<T>) => void : never) { cb({ of: item }); }
export function f<T>(item: T, cb: T extends string ? (T extends "a" ? (item: T) => void : never) : never) { cb(item); }
