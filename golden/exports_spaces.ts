export namespace Types {
	export type A = number;
	export interface B {
		a: A;
	}
}
namespace Inner {
	export type C = string;
}
export { Inner };
export const enum Level {
	Low,
	High,
}
export const b: Types.B = { a: Level.High };
export const c: Inner.C = "c";
