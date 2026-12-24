// Type parameters of one name, one inside the other: TypeScript numbers the inner ones.
export const twice = <T>(x: T) => <T>(y: T) => [x, y] as const;
export const thrice = <T>(x: T) => <T>(y: T) => <T>(z: T) => [x, y, z] as const;
export function made<T>(x: T) {
	return { held: x, map: <T>(y: T) => y, put<T, U extends T>(y: T, z: U) { return x; } };
}
export class Box<T> {
	inner = <T>(x: T) => x;
	both = (x: T) => <T>(y: T) => x;
	constructor(readonly value: T) {}
	map<T>(f: <T>(x: T) => T) {
		return f;
	}
	mapped<U>(f: (x: T) => U) {
		return <T>(g: (x: U) => T) => g;
	}
}
export const plain = <T>(x: <T>(y: T) => T) => x;
export const beside = { a: <T>(x: T) => x, b: <T>(x: T[]) => x };
function pair<T, U>(x: T, y: U) {
	return { x, y };
}
export const compose = <T>(f: (x: T) => void) => pair(f, <T extends string, K = T>(x: T, k: K) => x);
export const given = <T>(x: T, y: { f<T>(z: T): T; g: new <T>(z: T) => T }) => y;
export const again = <T>(x: T) => given(x, undefined!);
export const defaults = <T>(x: T, y = <T>(z: T) => z) => y;
export interface Kept<T> {
	f: <T>(x: T) => T;
}
export const wide = <T>(x: T) => (typeIs(x, "string") ? <T>(y: T) => y : <T>(y: T[]) => y);
export const T_1 = <T_1>(a: T_1) => <T>(x: T) => <T>(y: T) => a;
