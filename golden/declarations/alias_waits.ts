// Aliases of a type whose arguments are aliases in turn, which wait until all of them are known.
interface Held<T> {
	held: T;
}
interface Two<A, B> {
	a: A;
	b: B;
}
class Room<T> {
	inside!: T;
}
type Own = { a: string } & { b?: string };
type Lit<T> = { lit: T };
type Plain = Held<string>;
type Box = Held<Own>;
type Deep = Held<Box>;
type Pair = Two<Own, Box>;
type Rooms = Room<Own>;
type Many = Array<Own>;
type Short = Own[];
type Fixed = readonly Own[];
type Tup = [Own, Box];
type Wrapped = (Held<Own>);
type InLit = Lit<Own>;
type Same = Box;
type Of<T> = Held<Lit<T>>;
type Tree = Two<string, Tree | undefined>;
type Either = Held<Own> | string;

declare function held<T>(x: T): Held<T>;
declare const box: Box, plain: Plain, deep: Deep, pair: Pair, rooms: Rooms, many: Many, short: Short;
declare const fixed: Fixed, tup: Tup, wrapped: Wrapped, inLit: InLit, same: Same, of: Of<string>, tree: Tree, either: Either;

export const f1 = () => held(box);
export const f2 = () => held(plain);
export const f3 = () => held(deep);
export const f4 = () => held(pair);
export const f5 = () => held(rooms);
export const f6 = () => held(many);
export const f7 = () => held(short);
export const f8 = () => held(fixed);
export const f9 = () => held(tup);
export const f10 = () => held(wrapped);
export const f11 = () => held(inLit);
export const f12 = () => held(same);
export const f13 = () => held(of);
export const f14 = () => held(tree);
export const f15 = () => held(either);
export const parts = () => ({ box, of: box.held, in: deep.held, last: tree.b, one: tup[1], each: many[0] });
export function generic<T>(x: Of<T>, y: Held<Of<T>>) {
	return { x, y, in: x.held, more: held(x) };
}
export const filled = () => generic(undefined! as Of<Own>, undefined! as Held<Of<Own>>);
