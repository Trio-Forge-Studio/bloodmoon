// Parameters whose type comes from their pattern, and names that only mean something in a function.
export const plain = ({ a = 1, "b-c": b = 2, 0: c = 3, d: { e = "x" } = {} }) => a;
export const listed = ([a = 1, [b = 2] = []]) => a + b;
export const rested = ({ a = 1, ...rest } = {}) => [a, rest];
export const held = ({ a = 1, b } = { b: "x" }) => a;
const y = 1;
export function typed(x: typeof y, y = 1) {
	return x + y;
}
class Box<T> {
	static nested?: typeof Box = Box;
	constructor(readonly value: T) {}
}
export function known(maybe?: typeof Box<number>, all?: Array<typeof Box<string>>) {
	return { maybe, all };
}
export function sure(maybe?: typeof Box<number>) {
	return maybe !== undefined;
}
interface Profile {
	coins: number;
	pet?: string;
}
export function partly(given?: Partial<Profile>, all?: Required<Profile>) {
	return [{ ...given, name: "x" }, { ...all }];
}
type Tree = string | Tree[] | { item: Tree };
export function round(tree: Tree) {
	let at = tree;
	const all = [tree, "end"];
	while (typeIs(at, "table") && all.size() > 1) at = all[1];
	return at;
}
export function meet(tree: Tree) {
	let at = tree;
	if (typeIs(at, "table")) print(1);
	return $tuple(at, 1);
}
let n = 0;
declare const f1: (x: 5) => number, f2: (x: 5) => number, f3: () => number;
export const counted = { [n]: n, [++n]: f1, [`k${n}`]: f3, [`a${n}`]: f2 };
export const working = { [++n](x: 5) { return this.b(x); }, [`k${n}`]: () => n, b(x: 5) { return x * 2; } };
interface Rows extends IterableFunction<LuaTuple<[number, string]>> {}
interface World extends IterableFunction<LuaTuple<[id: number, data: string]>> {}
export function both(rows: Rows, world: World) {
	const [first] = world;
	const [second] = rows;
	return [first, second];
}
declare const tag: unique symbol;
export const same = tag;
export const tagged = { tag, [tag]: 1 };
export function tells(kind: typeof tag | string) {
	return kind;
}
export const list = [tag, tag] as const;
