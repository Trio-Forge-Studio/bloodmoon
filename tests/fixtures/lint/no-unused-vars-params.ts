// rules: @typescript-eslint/no-unused-vars
declare function use(...args: Array<unknown>): number;
declare const list: Array<Array<number>>;
declare const obj: { a: number; b: number; c: { d: number }; e: number };

export function none(a: number, b: number) {}
export function first(a: number, b: number) {
	use(a);
}
export function second(a: number, b: number, c: number) {
	use(b);
}
export function byDefault(a: number, b = 1) {}
export function defaultUses(a: number, b = a) {}
export function byPattern(a: number, { b, c }: { b: number; c: number }, [d]: Array<number>) {
	use(c);
}
export function behindPattern({ a, b }: { a: number; b: number }, c: number) {
	use(c);
}
export function rest(a: number, ...others: Array<number>) {}
export function restUsed(a: number, ...others: Array<number>) {
	use(others);
}
export function written(a: number, b: number) {
	b = 1;
}
export function writtenFirst(a: number, b: number) {
	a = 1;
	use(b);
}
export function byType(a: number, b: number): typeof b {
	return 1;
}
export function withThis(this: number, a: number) {}
export const arrow = (a: number) => 1;
export const arrows = (a: number) => (b: number) => a;
export const expression = function name(a: number, b: number) {
	return b;
};
export function optional(a?: number, b?: number) {}

try {
	use();
} catch (e) {}
try {
	use();
} catch (e) {
	use(e);
}
try {
	use();
} catch {}
try {
	use();
} catch ({ message, name }) {
	use(name);
}
try {
	use();
} catch (e) {
	e = 1;
}

// Patterns.
const { a, b: renamed, c: { d } } = obj;
const { a: withDefault = 1, ...others } = obj;
const [x, , y = 2, ...more] = list[0];
let p: number, q: number;
[p, q] = list[0];
({ a: p } = obj);
let r = 1;
[r = 2] = list[0];
let s: number, t: object;
({ e: s, ...t } = obj);

// Loops.
for (const item of list) {}
for (const item of list) use(item);
for (const [key, value] of list) use(value);
for (const key in obj) {}
let outer: Array<number>;
for (outer of list) {}
export function returns() {
	for (const item of list) return true;
	for (const key in obj) {
		return true;
	}
	for (const [a, b] of list) return true;
	let i;
	for (i of list) return i2;
	const i2 = 1;
}
for (let i = 0; ; ) {
	break;
}
for (let i = 0, j = 0; i < 1; i++) {}
for (var v = 0; v < 1; v++) {}
switch (use()) {
	case 1:
		const inCase = 1;
}
{
	const inBlock = 1;
	var fromBlock = 1;
}
