// Guards nobody wrote, which a declaration says.
export const early = (x: string | number) => late(x);
export function late(x: string | number) {
	return typeIs(x, "string");
}
export function part(x: Instance) {
	return x.IsA("Part");
}
export const isPart = (x: Instance) => x.IsA("Part");
export const none = (x: Instance) => x.IsA("Part") && x.Name === "a";
export function there<T>(x: T | undefined) {
	return x !== undefined;
}
export class Tester {
	has(x: string | undefined) {
		return x !== undefined;
	}
	static isNumber = (x: unknown) => typeIs(x, "number");
}
export const held = { is: (x: string | number) => typeIs(x, "number"), not: (x: string) => x === "a" };
export const make = () => (x: string | number) => typeIs(x, "number");
export const pick = <T>(first: T) => (x: unknown) => typeIs(x, "string") && first !== undefined;
declare function wrap<A extends unknown[], R>(f: (...args: A) => R): { f: (...args: A) => R };
export const wrapped = wrap((x: string | number) => typeIs(x, "number"));
declare function same<T>(value: T): { value: T };
export const kept = same((x: string | number) => typeIs(x, "number"));
export const inner = <T>(make: (x: unknown) => x is T) => (x: unknown) => make(x);
declare const text: (x: unknown) => x is string;
export const filled = inner(text);
export const parts = (all: Instance[]) => all.filter((x) => x.IsA("Part"));
