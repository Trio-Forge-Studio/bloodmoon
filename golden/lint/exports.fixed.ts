// rules: simple-import-sort/exports
declare const b: number, a: number, c: number;
export { a,b };
export { type S,type T, b as y, c as z };
export {
	a as only,
};
export type * from "./near";
export * from "./near";
export type { t1,t2 } from "a";
export * as space from "a";
export * from "b";
export { a1,z1 } from "z";
// another run
/* on the line */ export * from "bb";
export * from "c"; // of c
export * from "d";
export const stop = 1;
export * from "f"; // of f
// of nobody

export * from "dd";
export * from "e";
type T = 1;
type S = 1;
declare namespace N {
	const two: number;
	const one: number;
	export { one,two };
}
