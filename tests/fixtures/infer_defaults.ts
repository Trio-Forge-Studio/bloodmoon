// What a default adds to the type of what a pattern takes apart, and classes that look the same.

interface Settings {
	side?: "left" | "right";
	limit?: number;
	names?: string[];
	mark?: 1 | 2;
}

function kept({ settings }: { settings: Settings }) {
	const { side = "left", limit = "none", names = [], mark = 3 } = settings;
	const chosen: "left" | "right" = side;
	const most: number | "none" = limit;
	const marked: 1 | 2 | 3 = mark;
	names.push("last");
	return `${chosen} ${most} ${marked} ${names.join(", ")}`;
}

function changed(settings: Settings) {
	let { limit = "none", mark = 3 } = settings;
	limit = `${limit}!`;
	mark = mark + 1;
	return `${limit} ${mark}`;
}

function of_parameter<T, U extends string | undefined>(given: { first?: T; second: U }) {
	const { first = 1, second = "two" } = given;
	const text: string = second;
	return [first, text] as [T | number, string];
}

export function defaults() {
	const [one = "none"] = [undefined as number | undefined];
	const word: number | "none" = one;
	const [first, second] = of_parameter({ second: undefined });
	return [
		kept({ settings: {} }),
		kept({ settings: { side: "right", limit: 4, names: ["a"], mark: 2 } }),
		changed({}),
		changed({ limit: 1, mark: 1 }),
		word,
		`${first} ${second}`,
	];
}

abstract class Shape {
	constructor(protected readonly size: number) {}
	abstract area(): number;
}
class Square extends Shape {
	area() {
		return this.size * this.size;
	}
}
class Circle extends Shape {
	area() {
		return 3 * this.size * this.size;
	}
}

export function classes() {
	const shapes = [new Square(2), new Circle(1)];
	const which = { Square, Circle };
	const made = new which["Square" as keyof typeof which](3);
	let area = made.area();
	for (const shape of shapes) area += shape.area();
	return [area, shapes[1] instanceof Circle];
}

// Literals that a field or a parameter starts with.

class Registry {
	entries = [{ id: 1 }, { name: "two" }];
	readonly limits = { most: 3, least: 1 };
	extra = {};
	list = [];
}
function widened(entries = [{ id: 1 }, { name: "two" }], extra = {}) {
	entries[0].name = "one";
	extra = { more: 1 };
	return `${entries[0].name} ${entries.size()} ${typeIs(extra, "table")}`;
}

export function literals() {
	const registry = new Registry();
	registry.entries[0].name = "first";
	registry.extra = { more: 1 };
	const most: { most: number } = registry.limits;
	return [registry.entries[0].name, registry.entries[1].id ?? "none", most.most, registry.list.size(), widened()];
}
