export let a = null;
export const b: string | null = null;
export function check(x: number | null) {
	return x === null ? 0 : x;
}
export const obj = { value: null };
export type Nothing = null;
export type Maybe<T> = T | null | undefined;
export const list: Array<null> = [null, null];
export const c = undefined;
// null in a comment, and "null" in a string
export const d = "null";
