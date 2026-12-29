// Calls through `super`, tuples that macros and constructors give, and types that hold themselves.
type Pair = LuaTuple<[number, string]>;
declare function pair(): Pair;
declare const stored: Pair[];
declare const optional: Pair[] | undefined;
declare const Made: new (n: number) => Pair;
declare function use(...values: unknown[]): void;

declare class Base {
	static callback: (this: void, value: number) => number;
	static method(value: number): number;
	static several(value: number): Pair;
}
class Derived extends Base {
	static run(n: number) {
		super.callback(n);
		super["callback"](n);
		super.method(n);
		super["method"](n++);
		const [first] = super.several(n);
		return super.several(first)[1];
	}
}

use(pair()[0x0_0], pair()[0x0_1], pair()[0], pair()[1]);

function macros() {
	const first = stored.shift()![0];
	const [number, text] = stored.remove(0)!;
	stored.pop();
	use(stored.shift(), stored.remove(1), optional?.shift());
	const kept = stored.pop();
	return [first, number, text, kept];
}

function made() {
	let [a, b] = new Made(1);
	[a, b] = new Made(2);
	const second = new Made(3)[1];
	const whole = new Made(4);
	use(...new Made(5));
	new Made(6);
	return [a, b, second, whole];
}

declare const object: {
	first: (this: typeof object, value: number) => void;
	second: (other: typeof object) => void;
};
object.first(1);
object.second(object);
use(Derived, macros, made);
