import { held, heldType } from "./shapes";
export const c1 = { ...held };
export const c2 = heldType;
export const c3 = { ...heldType };
export const c4 = { a: 1, ...held, ...{ r: 1 } };
export function c5(maybe: boolean) { return { ...(maybe ? held : undefined) }; }
const own = {} as { get l(): Array<number>; set l(v: Array<number>); get r(): Array<string>; set w(v: Array<1>) };
export const c6 = own;
export const c7 = { ...own };
export const c8 = (<T>(t: T) => ({ v: {} as { get g(): Array<T>; set g(v: Array<T>); get r(): T } }))("x" as string);
const said = {} as {
	/** Reads. */
	get a(): number; // after
	/** Writes. */
	set a(v: number);
	/** Only writes. */
	set b(v: string);
	// Own line.
	get "c d"(): Array<string>;
};
export const c9 = said;
export const c10 = { ...said };
export const c11: undefined = c10.b;
