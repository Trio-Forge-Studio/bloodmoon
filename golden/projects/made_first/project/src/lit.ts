export function lit<T>(x: T) {
	return { made: x };
}
export function nested<T>(x: T) {
	return { ...{ a: 1 }, made: { deep: x } };
}
export function twice<T>(x: T) {
	return lit(lit(x));
}
export function both<A, B>(x: A, y: B) {
	return { x, y };
}
export class Box<T> {
	constructor(readonly x: T) {}
	shown() {
		return { made: this.x };
	}
}
