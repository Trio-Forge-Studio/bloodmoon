// A type can have a getter in one declaration and its setter in another, as `@rbxts/types` has
// what only plugins may write.
interface Part2 {
	get Shape(): string;
	get Size(): number;
	readonly Id: number;
}
interface Part2 {
	set Shape(value: string);
}
interface Part2 {
	set Size(value: number);
}

interface Later {
	set Name(value: string);
}
interface Later {
	get Name(): string;
}

interface Wide extends Part2 {
	get Depth(): number;
	set Depth(value: number);
}

export function change(part: Part2, later: Later, wide: Wide) {
	part.Shape = "ball";
	part.Size += 1;
	later.Name = `${later.Name}!`;
	wide.Shape = part.Shape;
	wide.Depth = wide.Size;
	const { Shape, Size } = part;
	return `${Shape} ${Size} ${part.Id}`;
}

export function mapped(part: { -readonly [K in keyof Part2]: Part2[K] }, picked: Pick<Part2, "Shape" | "Size">) {
	part.Shape = "block";
	picked.Size = 2;
}
