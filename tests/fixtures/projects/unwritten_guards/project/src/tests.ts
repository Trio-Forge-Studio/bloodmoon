export function isText(value: unknown) {
	return typeIs(value, "string");
}
export class Tester {
	has(value: unknown) {
		return isText(value);
	}
}
export const make = <T>(is: (value: unknown) => value is T) => (value: unknown) => is(value);
