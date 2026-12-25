// Literals that are asked to be one of many types and one of many others at once. What counts is
// only what those say of the names the literal has, or leaves out.

type Size = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20;
type Sized<K> = K extends unknown ? { size?: K; change?: (by: K) => void } : never;
type Named<K> = K extends unknown ? { width?: K; told?: (name: string) => void } : never;

function take<const T extends Named<Size>>(what: T & Sized<Size>): T {
	return what;
}

const one = take({ size: 1, told: (name) => print(name.size()) });
const two = take({ width: 2, size: 3, told: (name) => print(name.upper()) });
const three = take({ size: 4, change: (by) => print(by + 1) });
const four = take({ told: (name) => print(name), width: 20 });

// The kind tells which of them it is, and leaving out the other one does too.
type Shape<K> = K extends unknown
	? { kind: "a"; at: K; use?: (value: number) => void } | { kind: "b"; at?: K; use?: (value: string) => void }
	: never;
type Shown<K> = K extends unknown ? { level?: K; show?: (value: boolean) => void } : never;

function draw<T extends Shown<Size>>(what: T & Shape<Size>): T {
	return what;
}

const first = draw({ kind: "a", at: 5, use: (value) => print(value + 1), show: (value) => print(!value) });
const second = draw({ kind: "b", level: 7, use: (value) => print(value.size()) });

// One literal inside another, checked property by property.
type Checked<B> = { [K in keyof B]: B[K] extends string ? B[K] : Named<Size> };
function bind<const B extends Record<string, Sized<Size>>>(all: B & Checked<B>): B {
	return all;
}

const bound = bind({ left: { size: 9, change: (by) => print(by) }, right: { size: 11, width: 12 } });
const nine: 9 = bound.left.size;

export function run() {
	one.told("one");
	two.told("two");
	print(two.width);
	four.told("four");
	first.show(false);
	print(nine, bound.right.size);
	bound.left.change(9);
}
