// Defaults that read other parameters, and chains that go on after a "!".
declare const a: { o?: { xs: number[] }; m?: () => { b?: { c: number } } } | undefined;
const y = 1;
export const nested = (x = (y = x) => 1) => x;
export function later(x: number, y = x, z = y + 1) {
	return z;
}
export function parts({ a, b = a }: { a: number; b?: number }) {
	return b;
}
export function made(x: () => number = () => y, y = 1) {
	return x() + y;
}
export function typed(x: typeof y, y = 1) {
	return x + y;
}
export function outer(x = y) {
	return x;
}

const xs: number[] = a?.o!?.xs;
print(xs, a?.o!?.xs.size(), a?.o!!?.xs[0], a?.o!.xs[0]);
a?.o!?.xs.shift();
a?.o!.xs.shift();
print(a?.m!().b!?.c, a?.m!()?.b!.c, a?.m!?.().b);

// A default that calls something with a name of its own pattern.
declare function twice(x: number): number;
declare function pair(): { n: number; z?: number };
declare function list(): [number, number[]?];
let { n: i, z = twice(i * 2) } = pair();
const [head, rest = [1].map(x => x * head)] = list();
print(i, z, head, rest);
export function sum({ n, z = [1].map(x => x * n + 1).size() }: { n: number; z?: number }) {
	return n + z;
}

// A default that calls its own function: a plain call only gives what it returns.
export function again(x = 1, y = again(1, 2)): number {
	return x + y;
}
export function first(x = second(1)): number {
	return x;
}
export function second(y = first(1)): number {
	return y;
}
