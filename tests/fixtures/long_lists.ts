// Lists of many classes, functions and objects, where the type is known.
abstract class Shape {
	constructor(protected readonly size: number) {}
	protected round(n: number) { return math.floor(n * 10) / 10; }
	abstract area(): number;
}
class Square extends Shape { area() { return this.size ** 2; } }
class Circle extends Shape { protected round(n: number) { return n; } area() { return this.round(3 * this.size ** 2); } }
class Line extends Shape { private wide = 1; area() { return this.wide * 0; } }
class Half extends Square { area() { return super.area() / 2; } half = true; }
class Ring extends Circle { inner = 1; area() { return super.area() - 3 * this.inner; } }
class Dot extends Shape { protected dots = 1; area() { return this.dots; } }

type Make = (size: number) => Shape;
const makers: ReadonlyMap<string, Make> = new Map<string, Make>([
	["square", size => new Square(size)],
	["circle", size => new Circle(size)],
	["line", size => new Line(size)],
	["half", size => new Half(size)],
	["ring", size => new Ring(size)],
	["dot", size => new Dot(size)],
]);
const shapes: Shape[] = [new Square(1), new Circle(2), new Line(3), new Half(4), new Ring(5), new Dot(6)];
const seen = new Set<Shape>([new Square(1), new Circle(2), new Line(3), new Half(4), new Ring(5), new Dot(6)]);
function all(): Shape[] {
	return [new Square(7), new Circle(8), new Line(9), new Half(10), new Ring(11), new Dot(12)];
}
class Box {
	readonly held: ReadonlyArray<Shape> = [new Dot(1), new Ring(2), new Half(3), new Line(4), new Circle(5), new Square(6)];
}
function sum(list: ReadonlyArray<Shape>, more = 0) {
	let total = more;
	for (const one of list) total += one.area();
	return total;
}

export function run() {
	const out: number[] = [];
	for (const name of ["square", "circle", "line", "half", "ring", "dot"]) out.push(makers.get(name)!(2).area());
	out.push(sum(shapes), seen.size(), sum(all()), sum(new Box().held));
	out.push(sum([new Square(1), new Circle(2), new Line(3), new Half(4), new Ring(5), new Dot(6)], 100));
	const [first, ...rest] = all();
	out.push(first.area(), rest.size());
	return out;
}
