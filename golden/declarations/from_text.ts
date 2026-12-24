export function f<T extends object>(key: T) {
	type Args = ReturnType<T[keyof T] & Callback> extends readonly unknown[] ? 1 : 2;
	return (x: Args, y: (a: Args) => void) => {};
}
export function h() { type N = string | number; return [undefined! as N]; }
export function p<T extends Callback>(meta?: Array<Parameters<T>>, name = "a") { return new Map<Parameters<T>, ReturnType<T>>(); }
export class Q<T extends Callback> {
	readonly a = new Set<(...args: Parameters<T>) => void>();
	readonly b = new Set<(p: Player, ...args: Parameters<T>) => ReturnType<T>>();
	readonly c = new Map<string, Array<(...args: Parameters<T>) => void>>();
	d = new Set<<U>(x: U, y: T) => U>();
}
export function q<T extends object, K extends keyof T>() { return new Map<T[K], T & { a: K }>(); }
export function r<T extends object>() { return new Set<(this: T, x: number) => x is 1>(); }
export function s() { type N = string | number; type M = N; return [undefined! as M]; }
export function t() { type F = () => void; return [undefined! as F]; }
export function u() { type N = string | number; return new Set<N[]>(); }
export function v() { type F = () => void; return (x: Set<F>, y: ReadonlyArray<F>) => new Map<string, F>(); }
