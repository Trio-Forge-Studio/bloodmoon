// Classes described without decorators.
/** @metadata reflect identifier flamework:implements */
interface Described {
	/** @metadata flamework:return_type flamework:return_guard flamework:parameter_guards */
	act(count: number, name?: string): boolean;
	/** @metadata flamework:type */
	size: number;
}

class Tree implements Described {
	public size = 3;
	public act(count: number, name?: string) {
		return count > this.size && name !== undefined;
	}
}

interface Size {
	size: number;
}

/** @metadata reflect flamework:parameters flamework:parameter_names flamework:parameter_guards */
class Leaf {
	constructor(public tree: Described, { size }: Size, readonly kind: string = "a") {
		print(size);
	}
}

/** @metadata reflect * ~identifier */
class Every {
	/** @metadata * ~flamework:type */
	public list: string[] = [];
	/** @metadata * ~flamework:guard */
	public size = new Leaf(new Tree(), { size: 1 });
}

/** @metadata reflect */
class Nothing {
	public a = 1;
}

/** @metadata identifier */
class Unasked {}
print(new Leaf(new Tree(), { size: 1 }).kind, new Nothing().a, new Unasked());
