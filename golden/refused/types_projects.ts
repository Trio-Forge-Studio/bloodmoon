// What real projects do with types that depend on their parameters.

interface V { v: 1 }
type Value = string | number | boolean | Vector3;
type Params<T> = T extends unknown[] ? T : [T];
type Callback<T> = (...args: Params<T>) => unknown;
type Own<T> = (...args: Parameters<T>) => void;
type NetworkParams<T> = Parameters<T extends unknown[] ? (...args: T) => never : T extends unknown ? (arg: T) => never : () => never>;
type Keys<T extends object, U> = { [K in keyof T]: T[K] extends U ? K : never }[keyof T];
type Without<D extends Record<string, unknown>> = { [K in Exclude<keyof D, "x">]: D[K] };
type Args<T extends object, K extends Keys<T, (this: T) => readonly unknown[]>> = ReturnType<T[K]> extends readonly unknown[] ? ReturnType<T[K]> : readonly unknown[];
declare const byName: Record<string, V>;
declare const byNumber: Record<number, V>;
declare const s: symbol;
declare function create<T extends unknown[] = []>(): { fire(...args: T): void; all(): Set<(...args: T) => void> };
declare function id<T>(x: T): T;
declare function ids<T extends string>(x: T): T[];
declare function two<A extends string, B extends A>(x: A, y: B): [A, B];
// ---
function f<T>(...args: Params<T>) {}
function f<T>(...args: NetworkParams<T>) {}
function f<T>(...args: T) {}
function f<T>(...args: T extends string ? T : [T]) {}
function f<T extends unknown[]>(...args: T) {}
function f(...args: string | [number]) {}
function f(...args: any) {}
function f<T>(call: Callback<T>, on: (x: Callback<T>) => void) { on((...args) => call(...args)); }
function f<T extends object, K extends Keys<T, (this: T) => readonly unknown[]>>(x: Args<T, K>) { const y: readonly unknown[] = x; }
function f<T>(x: Exclude<T, unknown>) { const y: string = x; }
function f<T>(x: Extract<T, unknown>) { const y: string = x; }
function f<T extends string>(x: Exclude<T, number>) { const y: T = x; }
function f<T extends string>(x: Extract<T, number>) { const y: undefined = x; }
function f<T extends string>(x: Extract<T, "a">) { const y: "a" = x; }
class C<D extends Record<string, unknown>, N extends string & keyof Without<D> = "public" extends keyof Without<D> ? "public" : string & keyof Without<D>> {}
class C<D extends Record<string, unknown>, N extends string & keyof Without<D> = "public" extends keyof D ? "public" : string & keyof Without<D>> {} // wording: shown without its alias
function f<T extends Record<string, Value>, K extends keyof T>(value: T[K]) { const v: Value | undefined = value; }
function f<T extends Record<string, V>, K extends keyof T>(x: T[K], y: T[keyof T]) { const v: V = x; const w: V = y; }
function f<T extends { a: V }, K extends keyof T>(x: T[K]) { const v: V = x; }
function f<T extends Record<number, V>, K extends keyof T>(x: T[K]) { const v: V = x; }
function f<T extends new () => number>(c: T) { return c as Record<string, unknown>; }
function f<T extends new () => InstanceType<T>>(c: T) { return c as Record<string, unknown>; }
function f<T extends () => void>(c: T) { return c as Record<string, number>; } // wording: the lines that say why
function f<T extends { b: string }>(c: T) { return c as Record<string, number>; } // wording: the lines that say why
function f<T extends Record<string, unknown>>(c: T) { return c as () => void; } // wording: the lines that say why
function f(c: () => void) { return c as Record<string, unknown>; } // wording: the lines that say why
type A = Record<string, V>[symbol];
type A = Record<number, V>[symbol];
type A = { [k: string]: V }[string | number | symbol];
const x = byName[s];
const x = byNumber[s];
class Life<T extends Own<T>> { fire: (...args: Parameters<T>) => void; constructor() { this.fire = this.one; } one(...args: Parameters<T>) {} }
class Life<T extends Own<T>> { list = new Array<T>(); two(...args: Parameters<T>) { for (const c of this.list) c(...args); } }
class Life<T extends Own<T>> { list = new Array<T>(); two(x: string) { for (const c of this.list) c(x); } }
const x: undefined = undefined as unknown as ReturnType<typeof create>;
const x: number = (undefined as unknown as ReturnType<typeof create>).fire;
const x: undefined = undefined as unknown as ReturnType<typeof id>;
const x: undefined = undefined as unknown as ReturnType<typeof ids>;
const x: undefined = undefined as unknown as Parameters<typeof ids>;
const x: undefined = undefined as unknown as ReturnType<typeof two>;
const x: undefined = undefined as unknown as ReturnType<<X>(x: X) => Array<X>>;
const x: Array<<T>(x: T) => T> = 1;
const x: string = 1 << 2 << (3);
const x: string = 1 < 1 << 2;
