// Methods of `super` whose `this` is written, tuples of a union, and a rest of an array's kin.
class Base {
	constructor(protected n: number) {}
	own(this: this) {
		return this.n;
	}
	base(this: Base) {
		return this.n + 1;
	}
}

class Derived extends Base {
	f(this: this) {
		return super.own() + super.base();
	}
	g() {
		return super.own() * super.base();
	}
}

function parts(t: [boolean] | [string, ...number[]]) {
	const [a, b, c] = t;
	return [tostring(a), b ?? -1, c ?? -2];
}

function shown<T>(x: T) {
	return `<${x}>`;
}

export function run() {
	const d = new Derived(3);
	const pick = shown<number> ?? ((x: number) => `${x}`);
	return [d.f(), d.g(), parts([true]), parts(["a", 1, 2]), pick(4)];
}
