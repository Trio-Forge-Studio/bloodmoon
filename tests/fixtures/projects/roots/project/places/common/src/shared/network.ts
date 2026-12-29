export interface Told {
	a: number;
}
export interface Box<T> {
	value: T;
}
export function box(): Box<Told> {
	return { value: { a: 1 } };
}
