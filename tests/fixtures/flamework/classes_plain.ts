// Classes Flamework has nothing to do with, besides naming them.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
interface Caller<M> {
	_flamework_macro_caller: M;
}

/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;

interface Later {
	a: number;
}

print(id<Later>());

class Shop {
	public price = 3;
	public owner = id<Shop>();
	public static kind = id<typeof Shop>();

	constructor(public name: string) {
		print(id<Later>());
	}

	/** @metadata macro */
	public sell(amount: number, line?: Caller<"line">) {
		print(amount, line);
	}

	public open() {
		this.sell(this.price);
		print(id<this>());
	}
}

function build() {
	class Inner {
		public size = 1;
	}
	return new Inner().size;
}

class Box<T> {
	constructor(public value: T) {}
}

const shop = new Shop("a");
shop.sell(build());
print(id<Box<string>>(), id<Shop>(), shop.name);
