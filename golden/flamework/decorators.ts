// Flamework's decorators, declared here as its library does.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
interface Mark {
	(target: defined, key?: string, descriptor?: defined): never;
	_flamework_Decorator: never;
}
/** What the transformer's calls are checked against. */
interface Given {
	_flamework_Parameters: never;
}

/**
 * Registers a class.
 * @metadata flamework:implements flamework:parameters injectable
 */
declare const Service: ((options?: { order: number; id?: string }) => Mark) & Given;
declare const Plain: Mark & Given;
/** @metadata flamework:return_type flamework:parameters flamework:parameter_names */
declare const Method: ((...names: string[]) => Mark) & Given;
/** @metadata flamework:type flamework:guard */
declare const Field: (() => Mark) & Given;
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;

interface Names {
	first: string;
}
interface Starts {
	start(): void;
}
interface Stops<T> {
	stop(value: T): void;
}

/** Sells. */
@Service({ order: 1, id: id<Starts>() })
export class Shop implements Starts, Stops<string> {
	/** How much. */
	@Field()
	public price = 3;

	constructor(private bank: Bank, count: number, names?: string) {
		print(bank, count, names);
	}

	@Method("a", "b")
	public start() {}

	@Method()
	@Plain
	public static make(shop: Shop, { first }: Names, count = 2): Shop {
		print(first, count);
		return shop;
	}

	public stop(value: string) {
		print(value, id<Shop>());
	}
	// The end.
} // After.

// Another.
@Plain
@Service()
class Bank {}

function inside() {
	@Plain class Inner {
		public size = 1;
	}
	return new Inner().size;
}

class Partly {
	@Field()
	public name = "a";
	@Plain
	public other?: number;
}
print(inside(), new Partly().name);
