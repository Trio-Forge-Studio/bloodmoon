// `[...T]` against `T` and against lists, and records whose keys wait for a call.
export {};

type Kind = { type: "a"; at: number } | { type: "b"; at: number; more: string };
type Own<T, U extends T> = [T, U];
interface Named<E extends { [name: string]: unknown[] }> {
	fire<K extends keyof E>(name: K, ...args: E[K]): void;
}
declare const bus: Named<{ hit: [number, string]; miss: [] }>;
declare function bind<A extends unknown[], B extends unknown[], R>(f: (...args: [...A, ...B]) => R, ...a: A): (...b: B) => R;
declare function three(a: number, b: string, c: number): string;

// ---
export function f<T extends unknown[]>(t: T) { const a: readonly [...T] = t; const b: T = a; return b; }
export function f<R extends readonly unknown[]>(r: R) { const a: [...R] = r; return a; }
export function f<T extends unknown[]>(list: unknown[]) { const a: [...T] = list; return a; }
export function f<P, T extends unknown[]>(p: P, t: T) { const a: [...T, P] = [p, ...t]; return a; }
export type A = Kind extends infer E ? (E extends Kind ? Omit<E, "zz"> : never) : never; // wording: the line that says which keys E has
export type A<E> = E extends Kind ? Own<E, Kind> : never;
export type A = { [name: string]: number }[symbol];
export type A = { [name: string]: number }[string | symbol];
bus.fire("hit", 1);
bus.fire("miss", 2);
bus.fire("other");
export const a = bind(three, 1, "-")("x");
export const a = bind(three, "1");
export const a = bind(three)(1, "");
export function f<E>() { const a: { [K in keyof E]?: 1 } = { x: 1 }; return a; } // wording: mapped types are not written out
export function f<E>(e: { x: 1 }) { const a: { [K in keyof E]?: 1 } = e; return a; }
export function f<S>(a: S, b?: S) { return (state: S | undefined = b): S => state; }
export function f<T, K extends keyof T>(p: Pick<T, K>) { const a: Partial<T> = { ...p }; return a; } // wording: why the keys do not fit is not told
export function f<T extends object>(t: T) { const a: T = { ...t, x: 1 }; const b: T = { x: 1 }; return [a, b]; }
export function f<T extends object>(t: T, d: Partial<T>): T { return { ...d }; }
export function f(...a: { length: number }) { return a; }
export function f(...a: ArrayLike<number>) { return a; }
export function f<T>(...a: T) { return a; }
type F = { a: (x: number) => 1; b: (y: string) => 2 }; declare function f<K extends keyof F>(k: K, ...a: Parameters<F[K]>): void; f("a", 1); f("b", "");
type F = { a: (x: number) => 1; b: (y: string) => 2 }; declare function f<K extends keyof F>(k: K, ...a: Parameters<F[K]>): void; f("a", "");
type F = { a: (x: number) => 1; b: (y: string) => 2 }; declare function f<K extends keyof F>(k: K, ...a: Parameters<F[K]>): void; f("b");
type M = { [E in { k: 1 } | { k: "b" } as E["k"]]: E["k"] }; export const a: M = { 1: 1, b: "b" };
export type M = { [E in { k: {} } as E["k"]]: 1 }; // wording: why it does not fit is not told
export type M = { [E in {}]: 1 };
declare function f<T, R>(o: T, f: <K extends keyof T>(v: T[K], k: K) => R): R; export const a = f({ a: { n: 1 }, b: { n: 2 } }, v => v.m);
declare function f<T, R>(o: T, f: <K extends keyof T>(v: T[K], k: K) => R): R; export const a: string = f({ a: 1, b: 2 }, (v, k) => v);
type DP<T> = T extends object ? { [K in keyof T]?: DP<T[K]> } : T; declare function f<T extends object>(b: DP<T>): T; export const a: string = f({ a: { b: 1 } }).a.b;
type L<T extends unknown[]> = T; export declare function f<C extends [1] | [1, 2]>(...c: C): L<{ [K in keyof C]: C[K] }>; export type T = LuaTuple<L<[1]>>;
type L<T extends unknown[]> = T; export declare function f<C extends [1] | 1[]>(c: C): L<{ [K in keyof C]: C[K] }>; // wording: a mapped type is shown by its members
export function f<C extends [1] | [1, 2]>(m: { [K in keyof C]: C[K] }) { const a: number[] = m; const b: readonly number[] = m; const c: string[] = m; return [a, b, c]; } // wording: a mapped type is shown by its members
export function f<C extends [1] | readonly [1, 2]>(m: { [K in keyof C]: C[K] }) { const b: readonly number[] = m; const a: number[] = m; return [a, b]; } // wording: a mapped type is shown by its members
