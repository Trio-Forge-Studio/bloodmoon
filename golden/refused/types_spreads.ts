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
export function f<T, K extends keyof T>(p: Pick<T, K>) { const a: Partial<T> = { ...p }; return a; } // differs: aliases are not named
export function f<T extends object>(t: T) { const a: T = { ...t, x: 1 }; const b: T = { x: 1 }; return [a, b]; }
export function f<T extends object>(t: T, d: Partial<T>): T { return { ...d }; } // wording: aliases are not named
