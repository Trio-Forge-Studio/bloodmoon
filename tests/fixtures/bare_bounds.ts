// A type parameter whose bound names no property: 0, NaN and "" can be such a value, and are false. Each stands alone,
// so nothing else asks what the bound is.
type Bare = Omit<{ id: number }, "id">;
type Bag = { held: Omit<{ name: string }, "name"> };

export function whole<T extends Bare>(value: T) {
	if (value) return "yes";
	return "no";
}
export function perhaps<T extends Omit<{ a: 1 }, "a">>(value: T | undefined) {
	return value ? "yes" : "no";
}
export function joined<T extends Omit<{ b: 1 }, "b">>(value: T & { more?: number }) {
	return !value;
}
export function reached<T extends Bag>(value: T["held"]) {
	return value ? "yes" : "no";
}
export function lent<T extends Omit<{ c: 1 }, "c">, U extends T>(value: U) {
	return value ? "yes" : "no";
}
export function mapped<U, T extends Partial<U>>(value: T, other: U) {
	return [value ? "yes" : "no", other !== undefined];
}
export function either<T extends Omit<{ d: 1 }, "d">, U extends string>(value: T | U) {
	return value ? "yes" : "no";
}
// One that names a property is a table.
export function named<T extends Omit<{ id: number; name: string }, "id">>(value: T) {
	return value ? "yes" : "no";
}
