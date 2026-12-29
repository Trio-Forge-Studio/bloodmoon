class Atom<T> {
	constructor(public value: T) {}
}
export class Repository<T extends { [key: string]: unknown }> {
	readonly defined = new Atom<[name: keyof T, atom: Atom<T[keyof T]>]>([undefined!, undefined!]);
	readonly names = new Atom(undefined! as keyof T);
	get<K extends keyof T>(name: K) {
		return this.read(name);
	}
	all() {
		return this.every();
	}
	private read<K extends keyof T>(name: K): T[K] {
		return undefined!;
	}
	private every(): T[keyof T] {
		return undefined!;
	}
}
declare function first<T extends unknown[]>(list: T): T[number];
declare function inner<T extends { a: { b: unknown } }>(from: T): T["a"]["b"];
declare function keys<T extends object>(from: T): keyof T;
declare function lengths<T extends object>(from: T): (keyof T)[];
export function a<T extends unknown[]>(list: T) {
	return first(list);
}
export function b<T extends { a: { b: unknown } }>(from: T) {
	return inner(from);
}
export function c<T extends object>(from: T) {
	return [keys(from), keys(from)];
}
export function d<T extends object>(from: T) {
	return lengths(from);
}
