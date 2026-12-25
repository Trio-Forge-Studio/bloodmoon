export let a = undefined;
export const b: string | undefined = undefined;
export function check(x: number | undefined) {
	return x === undefined ? 0 : x;
}
export const obj = { value: undefined };
export type Nothing = undefined;
export type Maybe<T> = T | undefined | undefined;
export const list: Array<undefined> = [undefined, undefined];
export const c = undefined;
// null in a comment, and "null" in a string
export const d = "null";
