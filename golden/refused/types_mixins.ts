type Constructor<T = object> = new (...args: any[]) => T;
type AnyAbstract = abstract new (...args: any[]) => object;
class Point {
	x = 1;
	constructor(a: number) {}
}
function Named<T extends Constructor>(Base: T) {
	return class extends Base {
		label = "none";
		static made = 0;
	};
}
const NamedPoint = Named(Point);
// ---
new NamedPoint(1).label;
new NamedPoint(1).x;
new NamedPoint(1).nothing; // differs: the message or its place
new NamedPoint("a");
new NamedPoint();
NamedPoint.made;
NamedPoint.missing; // differs: the message or its place
Named(1); // wording: a type written in place, or an alias, is shown in short
class A1 extends Named(Point) { show() { return this.label + this.x; } }
class A2 extends Named(Point) { constructor() { super("a"); } }
class A3 extends Named(Point) { label = 1; } // wording: the message
class A4 extends Named(Point) { x = "a"; } // wording: the message
function b1<T extends Constructor>(Base: T) { return class extends Base { constructor(a: number) { super(a); } }; } // differs: the message or its place
function b2<T extends Constructor>(Base: T) { return class extends Base { constructor(...args: any[]) { super(1); } }; }
function b3<T extends AnyAbstract>(Base: T) { class B3 extends Base {} return B3; }
function b4<T extends AnyAbstract>(Base: T) { abstract class B4 extends Base {} return B4; }
function b5<T>(Base: T) { return class extends Base {}; }
function b6<T extends new (a: number) => Point>(Base: T) { return class extends Base {}; } // differs: the message or its place
const c1: typeof Point = NamedPoint;
const c2: Point = new NamedPoint(1);
