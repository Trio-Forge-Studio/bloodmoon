// What an alias is declared as is made before the same type without the alias, so where the two
// meet in a union, the one with the name stays.
interface Held<T> {
	held: T;
}
type Box = Held<{ a: 1 }>;
type Num = Held<number>;
type List = string[];
type Fixed = readonly number[];
type Two = [string, number];
declare function again<T>(x: Held<T>): Held<T>;
declare function all<T>(x: T[]): T[];
declare function fixed<T>(x: readonly T[]): readonly T[];
declare function two<A, B>(x: [A, B]): [A, B];

function first(x: Box) {
	if (os.clock() > 1) {
		return x;
	}
	return again(x);
}
function last(x: Box) {
	if (os.clock() > 1) {
		return again(x);
	}
	return x;
}
function num(x: Num, y: Held<number>) {
	return os.clock() > 1 ? y : x;
}
function list(x: List) {
	return os.clock() > 1 ? all(x) : x;
}
function numbers(x: Fixed) {
	return os.clock() > 1 ? fixed(x) : x;
}
function pair(x: Two) {
	return os.clock() > 1 ? two(x) : x;
}
type Late = Held<boolean>;
function before(x: Held<string>, y: Named) {
	return os.clock() > 1 ? x : y;
}
type Named = Held<string>;
function plain(x: Held<string>) {
	return x;
}
export const made = { first, last, num, list, numbers, pair, before, plain };
export const late = undefined! as Late | Held<boolean>;
export const wide = undefined! as (Num | string)[];
