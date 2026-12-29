// What an interface or a class built on a type of the library does, where that decides the Luau.
type List = number[] & { extra: number };
interface Kept extends List {}
type Names = Map<string, number> & { extra: number };
interface Table extends Names {}
interface Several extends LuaTuple<[number, string]> {}
declare class Pair {
	own(): number;
}
interface Pair extends LuaTuple<[number, string]> {}

export function more(x: Several & { extra: number }) {
	const give = () => x;
	const [a] = give();
	print(a, give(), give()[1], ...give());
	return x;
}

export function lists(x: Kept, i: number) {
	x[0] = x[i] + x[i - 1];
	for (const v of x) print(v, ...x);
	const [first, ...others] = x;
	return [first, others, x[x.size() - 1], ...x];
}

export function tables(x: Table) {
	for (const [k, v] of x) print(k, v);
	const [first] = x;
	return [first, ...x];
}

export function several(x: Several, y: Pair) {
	const give = (): Several => x;
	const [a, b] = give();
	const held = give();
	print(a, b, held, give()[0], ...give());
	const pair = () => y;
	print(pair()[1]);
	return x;
}

export function readonly(x: Readonly<Set<string>>, y: Readonly<Map<string, number>>) {
	return x.size() + y.size();
}
