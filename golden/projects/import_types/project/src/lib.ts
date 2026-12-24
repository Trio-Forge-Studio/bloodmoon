export interface Box<T> { v: T }
export type Kind = "a" | "b";
export const value = 1;
export function f() { return 1; }
export namespace N {
	export type T = number;
	export const x = 1;
	export namespace M {
		export interface U { q: string }
	}
}
export enum E { A, B }
export const enum Small { One = 1 }
export class C { a = 1; static s = "x"; }
export default class D { d = 1 }
type Hidden = 1;
export const hidden: Hidden = 1;
export type G<T> = T extends string ? 1 : 2;
export interface Rec { next?: import("./lib").Rec; all: Array<import("./lib").Rec> }
export type OfRec = import("./lib").Rec["all"];
