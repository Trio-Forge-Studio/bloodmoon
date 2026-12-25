// The types in what a value is said to have are made where it stands, so they come first in a union.
export const cast = {} as { n: 11; m: -12 };
export declare let after_cast: "a" | 11;
export declare let after_minus: "b" | 12;
export const said = { n: 13 } satisfies { n: 13 };
export declare let after_said: "c" | 13;
export const deep = [{} as { f: (x: 14) => { y: 15 } }];
export declare let after_param: "d" | 14;
export declare let after_result: "e" | 15;
export const lists = {
	a: [after_cast],
	b: [after_minus],
	c: [after_said],
	d: [after_param],
	e: [after_result],
};
type Maker = new (...args: any[]) => object;
// A class that extends a type parameter is itself before that.
export function mix<T extends Maker>(base: T) {
	return class extends base {
		one = 1;
	};
}
export function mix_again<T extends Maker>(base: T) {
	class Again extends base {
		two = 2;
	}
	return Again;
}
export const mixed = mix(
	class {
		three = 3;
	},
);
export const mixed_twice = mix_again(mixed);
export function made<T extends new (...args: any[]) => { four: 4 }>(base: T) {
	return new (mix(base))();
}
