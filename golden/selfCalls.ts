// Methods that call themselves on another object, whose return types nobody wrote down.
class Node1 {
	next?: Node1;
	count = 0;
	fire() {
		this.count++;
		this.next?.fire();
	}
	all() {
		const me: Node1 = this;
		if (me !== this) me.all();
	}
	first() {
		this.next!.second();
	}
	second() {
		return this.next?.count;
	}
}
abstract class Watched {
	readonly by: Watcher<this> = new Watcher(this);
	parent?: Watched;
	seen = 0;
	fire() {
		this.seen++;
		this.parent?.fire();
	}
}
class Watcher<T extends Watched> {
	constructor(readonly of: T) {}
	up() {
		this.of.fire();
	}
}
class Leaf<V> extends Watched {
	value?: V;
	set(value: V) {
		this.value = value;
		this.fire();
		return this;
	}
}
export function run() {
	const a = new Node1();
	const b = new Node1();
	a.next = b;
	a.fire();
	b.fire();
	a.all();
	b.next = a;
	a.first();
	print(a.count, b.count, a.second());
	const leaf = new Leaf<number>();
	leaf.parent = new Leaf<string>();
	leaf.set(3).by.up();
	print(leaf.seen, leaf.parent.seen, leaf.value);
}
