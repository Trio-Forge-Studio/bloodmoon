// Fields, methods, statics and constructors.
export class Point {
	static count = 0;
	static origin = new Point(0, 0);
	readonly tag = "point";
	label?: string;

	// Dropped, as every comment on a member.
	constructor(public x: number, public y = 0) {
		// inside
		Point.count += 1;
		this.label = `${x}`;
		// at the end
	}

	/** Adds. */
	add(other: Point) {
		return new Point(this.x + other.x, this.y + other.y);
	}

	scale(by: number): this {
		this.x *= by;
		this.y *= by;
		return this;
	}

	static of(x: number) {
		return new this(x, x);
	}

	toString() {
		return `(${this.x}, ${this.y})`;
	}
}

const p = new Point(1, 2).add(Point.origin).scale(2);
print(p.x, p.y, p.tag, Point.of(3).scale(2).toString());
if (p.label) print(p.label);

abstract class Shape {
	static kinds = ["circle"];
	protected name = "shape";
	private seen: Array<number> = [];

	abstract area(): number;

	describe() {
		this.seen.push(this.area());
		return this.name + this.area();
	}
}

class Circle extends Shape {
	protected name = "circle";

	constructor(private readonly radius: number) {
		print("before");
		super();
		print("after", this.radius);
	}

	area() {
		return math.pi * this.radius ** 2;
	}

	describe() {
		return super.describe() + "!";
	}
}

class Disc extends Circle {
	size = this.area();
	static {
		this.kinds.push("disc");
		const n = this.kinds.size();
		print(n);
	}
	static last = this.kinds[0];
}

const shapes: Array<Shape> = [new Circle(1), new Disc(2)];
for (const s of shapes) print(s.describe());
print(new Disc(1).size, Disc.last, Disc.kinds);

abstract class Named extends Circle {
	abstract title: string;
	callback = (x: number) => this.area() + x;
	static helper(this: void, x: number) {
		return x + 1;
	}
	"quoted name"() {
		return 1;
	}
	end() {
		return this.callback(1);
	}
	["computed"](...rest: Array<number>) {
		return rest.size();
	}
}
print(Named.helper(1));

// Methods that call each other need no types.
class Loop {
	private n = 0;
	start() {
		this.stop();
	}
	stop() {
		if (this.n > 0) this.start();
		return;
	}
}
new Loop().start();
