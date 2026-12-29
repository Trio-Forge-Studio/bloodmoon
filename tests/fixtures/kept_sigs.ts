// What can be called on a class or an interface is kept, and tells how a call is written: whether it
// gives several values, one with an index, or an array.
interface Giver<T> { (n: number): T; many(n: number): T }
interface Pairs extends Giver<LuaTuple<[number, string]>> {}
interface Lists extends Giver<[number, string]> {}
interface Mixed extends Pairs { (s: string): [string, string] }
interface Nested extends Giver<Nested | undefined> {}
interface Maker<T> { new (n: number): T }
interface PairMaker extends Maker<{ pair: Pairs; list: Lists }> {}

function use(both: Pairs, lists: Lists, mixed: Mixed, nested: Nested, Made: PairMaker) {
	const [a, b] = both(1);
	const [c, d] = lists(1);
	const [e, f] = mixed(1);
	const [g, h] = mixed("x");
	const again = both(2);
	const first = both(3)[0];
	const second = lists(3)[1];
	const deep = nested(1)?.(2)?.many(3);
	const made = new Made(1);
	const [i, j] = made.pair(4);
	const [k, l] = made.list(4);
	return [a, b, c, d, e, f, g, h, again, first, second, deep, i, j, k, l, both.many(5)[1], lists.many(5)[1]];
}

function either(which: Pairs | Mixed) {
	const [a, b] = which(1);
	return b + a;
}

function within<T extends Pairs>(giver: T) {
	const [a, b] = giver(1);
	return b + a;
}

export { either, use, within };
