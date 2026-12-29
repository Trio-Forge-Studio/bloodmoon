type Ret<F> = F extends (...a: never[]) => infer R ? R : never;
export function f1<T extends object, K extends keyof T>(key: K) {
	type Args = Ret<T[K]> extends readonly unknown[] ? Ret<T[K]> : readonly unknown[];
	return (ctor: T, name: string, _: Array<[(this: T, ...args: Args) => void]>) => {  };
}
export function f2() { type L = { a: number; b: "x" | 1 }; return (x: L, y: L[], z: Array<L>) => x; }
export function f4() { class L { a = 1 } return (x: L) => 1; }
export function f7() { type L = string[]; return undefined! as L; }
export function f8() { type L = string | undefined; return undefined! as { a: L; b?: L }; }
export function f9() { const v = { a: 1 }; return (x: typeof v) => 1; }
export function f10() { type L<T> = { v: T }; return (x: L<string>) => 1; }
export function f11() { type L = "a"; { type M = L | "b"; return (x: M) => 1; } }
export function f12() { class L { a = 1 } return new L(); }
export const c1 = (() => { type L = { q: number }; return (x: L) => 1; })();
