// With a `target` below ES2022 the constructor sets the fields, after the parameter properties.
declare function print(...a: unknown[]): void;
export class Bag {
	private length = this.held.size();
	first = () => this.held[0];
	constructor(private held: number[]) {}
	size() {
		return this.length;
	}
}
class Base<T> {
	protected value: T | undefined;
	other = 1;
	constructor(value?: T) {
		this.value = value;
	}
}
export class Derived<T> extends Base<T> {
	protected value: T | undefined;
	other: number;
	constructor(value: T) {
		super(value);
		this.other = 2;
	}
}
class Early extends Base<number> {
	seen = this.other;
	other = 3;
}
const outer = 1;
class Uses {
	inner = [1].map((outer) => outer + 1);
	constructor(readonly z: number) {}
}
print(new Bag([1]).size(), new Derived("a").other, new Early().seen, new Uses(1).inner, outer);
