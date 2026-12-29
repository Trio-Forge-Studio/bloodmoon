// A function in the default of a parameter finds what the parameters after it hold, also when those are a pattern or a `...`.
interface Read {
	read?: () => number;
	damage: number;
}
function hit(read = () => damage, { damage } = { damage: 7 }) {
	return read() + damage;
}
function inside({ read = () => damage, damage }: Read) {
	return read();
}
function own({ size, read } = { size: 3, read: (): number => size * 2 }) {
	return read();
}
function rest(count = () => all.size(), ...all: number[]) {
	return count();
}
function list(count = () => a + b, [a, b = 5] = [1]) {
	a += 10;
	return count();
}
function nested(count = () => a, { inner: { a } } = { inner: { a: 4 } }) {
	return count();
}
function several(
	first = () => a + more.size(),
	{ a, second = () => b }: { a: number; second?: () => number } = { a: 1 },
	[b]: number[] = [6],
	...more: string[]
) {
	return first() * 100 + second();
}
function parts(count = () => a + b, ...[a, { b }]: [number, { b: number }]) {
	return count();
}
const held = (read = { now: () => damage, name: "held" }, { damage }: Read) => `${read.name} ${read.now()}`;
class Hit {
	constructor(
		readonly read = () => damage,
		{ damage } = { damage: 8 },
	) {}
	again(read = () => damage, { damage }: Read = { damage: 9 }) {
		return read();
	}
}
print(hit(), hit(undefined, { damage: 2 }), hit(() => 1));
print(inside({ damage: 3 }), inside({ read: () => 4, damage: 3 }));
print(own(), own({ size: 1, read: () => 9 }));
print(rest(), rest(undefined, 1, 2));
print(list(), list(undefined, [2, 3]), nested());
print(several(), several(undefined, undefined, undefined, "x", "y"));
print(parts(undefined, 1, { b: 2 }), held(undefined, { damage: 5 }));
print(new Hit().read(), new Hit().again());

// None of these reads one that comes after it.
function before({ damage }: Read, read = () => damage, ...all: number[]) {
	return read() + all.size();
}
function plain(read = () => damage, damage = 6) {
	return read();
}
print(before({ damage: 1 }, undefined, 1), plain());
export {};
