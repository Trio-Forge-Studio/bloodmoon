declare const flag: boolean;
declare function get(): "a" | "b";
declare const known: { a: 1 | 2 };
export enum Kind { Low, Mid, High }
export const a = flag ? 1 : undefined;
export const b = flag ? "x" : "y";
export let c = flag ? "x" : "y";
export const d = get();
export const e = flag ? get() : "c";
export const f = known.a;
export const g = flag ? Kind.Low : Kind.High;
export const h = flag ? "x" as const : "y" as const;
export const i = b;
export const j = [b];
export const k = flag ? true : undefined;
export const l = a ?? "z";
export const m = { b, x: flag ? 1 : 2 };
export class F {
	readonly n = flag ? 1 : 2;
	o = flag ? 1 : 2;
	static readonly p = flag ? "x" : undefined;
	readonly q = get();
}
export function r() { return flag ? 1 : 2; }
export const s = () => (flag ? "x" : "y");
export const t = r();
export const { u, v = 5 } = { u: b, v: a };
