export interface K {
	k: number;
}
export type L = string;
export const n = 1;
export const enum Small {
	A,
	B = "b",
}
export enum Big {
	A = 1,
	B = A,
	C,
}
export class C {
	c = 1;
}
export namespace N {
	export interface I {
		i: number;
	}
	export const v = 1;
	export const enum In {
		X = 5,
	}
}
export namespace Types {
	export type T = number;
}
export namespace Consts {
	export const enum E {
		A = 7,
	}
}
