// Type parameters bounded by a union narrow as that union.
interface Circle {
	kind: "circle";
	radius: number;
}
interface Square {
	kind: "square";
	side: number;
	name?: string;
}
function area<T extends Circle | Square>(shape: T) {
	if (shape.kind === "circle") {
		return shape.radius * shape.radius * 3;
	}
	const same: T = shape;
	return same.kind === "square" ? shape.side * shape.side : 0;
}
function pick<T extends Circle | Square>(shape: T): string {
	switch (shape.kind) {
		case "circle":
			return `circle ${shape.radius}`;
		case "square":
			return `square ${shape.side}`;
	}
}
function length<T extends string | undefined>(text: T) {
	if (text) {
		return text.size();
	}
	return text === undefined ? -1 : 0;
}
function maybe<T extends string | undefined>(text: T) {
	return text?.size();
}
function text<T extends string | number>(value: T) {
	const wide: string | number = value;
	if (typeIs(value, "string")) {
		return value.upper();
	}
	return `${wide}` + value;
}
function all<T extends string[] | number>(value: T) {
	if (typeIs(value, "number")) return value + 1;
	let n = 0;
	for (const item of value as string[]) n += item.size();
	return n;
}
class Dog {
	bark() {
		return "woof";
	}
}
class Cat {
	meow() {
		return "meow";
	}
}
function speak<T extends Dog | Cat>(animal: T) {
	if (animal instanceof Dog) return animal.bark();
	return animal.meow();
}
function call<T extends (() => string) | undefined>(run: T) {
	return run?.() ?? "none";
}
print(area({ kind: "circle", radius: 2 }), area({ kind: "square", side: 2 }), pick({ kind: "square", side: 3 }));
print(length("abc"), length(undefined), length(""), maybe("ab"), maybe(undefined), text("a"), text(1));
print(all(1), all(["ab", "c"]), speak(new Dog()), speak(new Cat()), call(() => "ran"), call(undefined));
export {};
