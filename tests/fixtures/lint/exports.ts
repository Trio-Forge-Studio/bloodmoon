// rules: simple-import-sort/exports
declare const b: number, a: number, c: number;
export { b, a };
export { c as z, b as y, type T, type S };
export {

	a as only,
};
export { z1, a1 } from "z";
export * from "b";
export * as space from "a";
export type { t2, t1 } from "a";
export * from "./near";
export type * from "./near";
// another run
export * from "d";
export * from "c"; // of c
/* on the line */ export * from "bb";
export const stop = 1;
export * from "f"; // of f
// of nobody

export * from "e";
export * from "dd";
type T = 1;
type S = 1;
declare namespace N {
	const two: number;
	const one: number;
	export { two, one };
}
