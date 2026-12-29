// What is left of a union after a test, and what `in` adds to a type that says nothing of a member.
type Shape = { kind: "circle"; r: number } | { kind: "square"; side: number };
type Wide = Shape | { kind: "none" } | string;
interface Named {
	name: string;
}

export function area(shape: Wide) {
	if (typeIs(shape, "string")) return shape.size();
	if (shape.kind === "none") return 0;
	const left = shape;
	return left.kind === "circle" ? left.r * 3 : left.side * left.side;
}

export function mark(grade: "a" | "b" | "c" | undefined) {
	if (grade === undefined) return "none";
	switch (grade) {
		case "c":
			return "low";
		default: {
			const high = grade;
			return `high ${high}`;
		}
	}
}

export function extra(value: Named) {
	if ("tags" in value) {
		const { tags } = value;
		const copy = { ...value, seen: true };
		if (typeIs(value.tags, "table") && typeIs(tags, "table")) return `${value.name} ${(tags as defined[]).size()} ${copy.seen}`;
		if (typeIs(copy.tags, "string")) return `${value.name} ${copy.tags.size()}`;
	}
	return value.name;
}

export function both(value: object) {
	if ("x" in value && "y" in value) return typeIs(value.x, "number") && typeIs(value.y, "number") ? value.x + value.y : -1;
	return 0;
}

export function every() {
	return [
		area("four"),
		area({ kind: "none" }),
		area({ kind: "circle", r: 2 }),
		area({ kind: "square", side: 3 }),
		mark(undefined),
		mark("c"),
		mark("a"),
		extra({ name: "plain" }),
		extra({ name: "list", tags: [1, 2] } as Named),
		extra({ name: "text", tags: "abc" } as Named),
		both({ x: 1, y: 2 }),
		both({ x: 1, y: "2" }),
		both({ x: 1 }),
	];
}
