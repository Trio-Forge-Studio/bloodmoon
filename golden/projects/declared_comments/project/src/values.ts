// before a constant
export const a = 1;
// before a type
export type B = number;
// before a function
export function c() {
	// inside
	return a;
}
// before a list
export { a as d };
// before a tuple
export const e: [
	// one
	number,
] = [1];
