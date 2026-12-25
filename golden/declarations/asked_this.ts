// A function that says nothing of its `this` takes that of the type its place asks for.
interface Pair<A, B> {
	there(this: void, value: A): B;
	back?(this: void, value: B): A;
}
interface Holder<A, B> { pair: Pair<A, B>; n: number }
interface Owner { name: string }
interface Owned { get(this: Owner, by: number): string }
export const short = { there(value) { return value; } } satisfies Pair<number, number>;
export function inside() { return { pair: { there(value) { return value; } }, n: 1 } satisfies Holder<number, number>; }
export function filled<T extends defined>() {
	return { pair: { there(value) { return [value] as T[]; }, back(value) { return value[0]; } }, n: 1 } satisfies Holder<T, T[]>;
}
export const arrow = { there: (value) => value } satisfies Pair<number, number>;
export const bare = { there() { return 1; } } satisfies Pair<number, number>;
export const typed = { there(value: number) { return value; } } satisfies Pair<number, number>;
export const said = { there(this: void, value: number) { return value; } } satisfies Pair<number, number>;
export const wrapped = (() => ({ there(value) { return value; } })) satisfies () => Pair<number, number>;
export const owned = { get(by) { return this.name + by; } } satisfies Owned;
declare function id<T extends Pair<number, number>>(x: T): T;
export const given = id({ there(value) { return value; } });
export const givenArrow = id({ there: (value) => value });
export const givenFunction = id({ there: function (value) { return value; } });
export const alone = ((value) => value) satisfies (this: void, value: number) => number;
export const none = (() => 1) satisfies (this: void, value: number) => number;
export const plain = { there(value: number) { return value; } };
