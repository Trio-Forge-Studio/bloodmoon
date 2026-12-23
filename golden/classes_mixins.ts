type Constructor<T = object> = new (...args: any[]) => T;

class Point {
	constructor(
		public x: number,
		public y: number,
	) {}
	sum() {
		return this.x + this.y;
	}
	static origin() {
		return new Point(0, 0);
	}
}

function Named<T extends Constructor>(Base: T) {
	return class extends Base {
		label = "none";
		constructor(...args: any[]) {
			super(...(args as unknown[]));
		}
		static made = 0;
		rename(label: string) {
			this.label = label;
			return this;
		}
	};
}

function Scaled<T extends Constructor<Point>>(Base: T) {
	class Scaled extends Base {
		scale = 2;
		sum() {
			return super.sum() * this.scale;
		}
	}
	return Scaled;
}

const NamedPoint = Named(Point);
const first = new NamedPoint(1, 2);
print(first.rename("a").label, first.sum(), NamedPoint.made, NamedPoint.origin().sum());

class Both extends Named(Scaled(Point)) {
	constructor(by: number) {
		super(by, by);
		this.rename(`by ${by}`);
	}
	show() {
		return `${this.label}: ${this.sum()} ${this.scale}`;
	}
}
print(new Both(3).show());
