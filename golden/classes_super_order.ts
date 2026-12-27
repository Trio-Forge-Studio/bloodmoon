// The arguments of a call of the base class are only kept in variables where statements go before
// it, unlike those of other calls.
class Base {
	constructor(...given: unknown[]) {
		print("new", ...given);
	}
	show(...given: unknown[]) {
		print("show", ...given);
	}
	static make(...given: unknown[]) {
		print("make", ...given);
	}
}
class Derived extends Base {
	constructor(start: number) {
		let count = start;
		const more = () => {
			count += 1;
			return count;
		};
		super(count, more());
		super.show(count, more(), count);
		super["show"](count, `${more()}`);
		super.show(count, count++, count);
		super.show(count, ...[more()]);
		this.show(count, more());
	}
	static twice(start: number) {
		let count = start;
		const more = () => (count *= 2);
		super.make(count, more());
		super.make(more(), count, more());
	}
}
new Derived(1);
Derived.twice(3);
