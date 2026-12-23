export class Point {
	static readonly zero = new Point(0, 0);
	constructor(public readonly x: number, public readonly y: number) {}
	with({ x = this.x, y = this.y }: { x?: number; y?: number }) {
		return new Point(x, y);
	}
	length() {
		return math.sqrt(this.x ** 2 + this.y ** 2);
	}
}
