export declare const bell: 1;
export interface Tower extends Array<number> {
	ring(): number;
}
declare global {
	interface String {
		rung(): string;
	}
	interface Array<T> {
		rung(): T;
	}
	interface Map<K, V> {
		rung(): V;
	}
	interface ArrayLike<T> {
		ringLike(): T;
	}
}
