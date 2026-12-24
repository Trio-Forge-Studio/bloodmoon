// What a type that waits for a type parameter can be, where it is tested.
export function partial<T extends object>(c?: Partial<T>) {
	return c ? 1 : 2;
}
export function known<T extends { a: object }>(c?: Partial<T>) {
	return c ? 1 : 2;
}
export function both<T extends object>(c?: Partial<T> & { a: 1 }) {
	return c ? 1 : 2;
}
export function record<K extends string>(c?: Record<K, number>) {
	return !c;
}
export function picked<T extends object, K extends keyof T>(c?: Pick<T, K>) {
	return !c;
}
export function omitted<T extends { a: 1; b: 2 }>(c: Omit<T, "a"> | undefined) {
	return !c;
}
export function excluded<T>(c: Exclude<T, undefined> | undefined) {
	return c || 1;
}
export function numbered<T>(c: Exclude<T, undefined> | number) {
	return c || 1;
}
export function made<T extends new () => InstanceType<T>>(c: T) {
	return new c() || c;
}
export function plain<T>(c: T) {
	return !c;
}
