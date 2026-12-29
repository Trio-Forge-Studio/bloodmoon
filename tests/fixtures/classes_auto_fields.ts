// Fields that only the constructor gives a type.
class Point {
	x;
	y;
	label;
	private seen;
	constructor(x: number, y: number, name?: string) {
		this.x = x;
		this.y = y;
		this.seen = 0;
		if (name === undefined) {
			this.label = "point";
		} else {
			this.label = `${name}!`;
		}
	}
	sum() {
		this.seen++;
		this.seen += 1;
		return this.x + this.y;
	}
	describe() {
		return this.label + tostring(this.seen);
	}
}

class Holder<T> {
	readonly items;
	first?;
	constructor(...items: T[]) {
		this.items = items;
		if (items.size() > 0) {
			this.first = items[0];
		}
	}
	count() {
		return this.items.size();
	}
}

class Either {
	value;
	constructor(flag: boolean) {
		if (flag) {
			this.value = 1;
			return;
		}
		this.value = "one";
	}
	show() {
		return typeIs(this.value, "number") ? this.value + 1 : this.value.size();
	}
}

class Wide extends Point {
	area;
	constructor(size: number) {
		super(size, size);
		this.area = this.x * this.y;
	}
}

const p = new Point(1, 2);
print(p.sum(), p.describe(), new Point(3, 4, "b").describe());
const h = new Holder("a", "b");
print(h.count(), h.first, new Holder<number>().first);
print(new Either(true).show(), new Either(false).show());
print(new Wide(3).area + 1);

// Static blocks type static fields, and what is added to an empty array types it.
class Registry {
	static count;
	static {
		this.count = 2;
	}
	names;
	constructor() {
		this.names = [];
		for (const n of ["a", "b"]) this.names.push(n);
		print(this.names.size());
	}
	all() {
		return this.names.join("+");
	}
}
print(Registry.count + 1, new Registry().all());
