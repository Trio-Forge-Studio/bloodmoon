// What a name leaves to its defaults, and what the iterator of a spread list takes, is only made once
// something asks for it, which the order of a union tells.
interface Dyed<T = Second> {
	tone?: T;
}
interface First {
	one: number;
}
interface Second {
	two: number;
}
export type Paint = Dyed | First | Second;
export function either(x: number, a: First, b: Second) {
	return x > 1 ? b : a;
}

type Copy = Pick<Dyed, keyof Dyed>;
export function toneOf(copy: Copy) {
	return copy.tone;
}

declare function take(...v: number[]): void;
declare const list: number[];
export function spread() {
	take(...list);
}
type Row = [number, number];

export function rows(x: number, a: Row, b: None) {
	return x > 1 ? b : a;
}

// `[]` is one type, which takes no name.
export type None = [];
export type Fixed = readonly [];
export type Held<T> = [T] | [];
export const nothing = (a: None, b: Fixed, c: Held<None>) => ({ a, b, c });
