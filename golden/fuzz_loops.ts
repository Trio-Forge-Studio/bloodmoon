// Loops, patterns and keys that generated programs got wrong.
declare function mark(...of: unknown[]): (target: object, key?: unknown, at?: unknown) => void;
declare const never: never;
declare let count: number;
declare const at: { x: number };

// A method's decorators and its key are inside it, so they keep the variable of the loop.
for (let i = 1; i < 9; i += i) {
	class Marked {
		@mark(i) static kept() {}
	}
	print(Marked);
}
for (let i = 1; i < 9; i += i) {
	class Named {
		[i]() {}
	}
	print(Named, { [i]() {} });
}
for (let i = 1; i < 9; i += i) {
	class Free {
		@mark(i) held = 1;
	}
	print(Free);
}

// What `never` holds is `never`.
for (const { n, s = 1 - n } of []) print(n, s);
const { a, b: { c } } = never;
const text: string = a;
print(text, c + 1);

// A name or a path may be the key of a field, whatever it holds.
class Keyed {
	[count] = 1;
	static [at.x] = 2;
}
print(new Keyed());

const [] = [1];
const {} = 1;
for (const x of [1, 2]) for (const x of [3]) print(x);
for (const later of [() => later]) print(later);

const enum Whole { A }
export default Whole;
// A loop over `$range` goes by the type of what is called.
declare const ranged: typeof $range;
for (const i of [$range][0](1, 2)) print(i);
for (const i of ({ r: $range }).r(3, 1, -1)) print(i);
for (const i of ranged(1, 2)) print(i);
