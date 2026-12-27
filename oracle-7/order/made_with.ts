export {};
function lit<T>(x: T) {
	return { made: x };
}
function made<T>(x: T) {
	return class {
		made = x;
		get() {
			return { got: x };
		}
	};
}
function named<T>(x: T) {
	class Own {
		made = x;
	}
	return new Own();
}
function arrow<T>(x: T) {
	return () => ({ made: x });
}
function put<T>(x: T) {
	return { get: () => x, list: [x], more: { x } };
}
class Box<T> {
	constructor(readonly x: T) {}
	with<U>(y: U) {
		return { x: this.x, y };
	}
}
const first = [new (made(1))(), new (made("a"))(), named(1), named("a"), arrow(1)(), put(1), new Box(1).with("a"), new Box("a").with(1)];
const classes = math.random() > 0.5 ? made(1) : made("a");
const instances = math.random() > 0.5 ? new (made(1))() : new (made("a"))();
const gots = math.random() > 0.5 ? new (made(1))().get() : new (made("a"))().get();
const owns = math.random() > 0.5 ? named(1) : named("a");
const arrows = math.random() > 0.5 ? arrow(1) : arrow("a");
const given = math.random() > 0.5 ? arrow(1)() : arrow("a")();
const puts = math.random() > 0.5 ? put(1) : put("a");
const mores = puts.more;
const withs = math.random() > 0.5 ? new Box(1).with("a") : math.random() > 0.5 ? new Box("a").with(1) : new Box("a").with("a");
function within<T>(x: T) {
	return math.random() > 0.5 ? lit(1) : math.random() > 0.5 ? lit(x) : lit([x]);
}
const inner = math.random() > 0.5 ? within("a") : within(true);
function through<T>(x: T) {
	return math.random() > 0.5 ? arrow(1) : math.random() > 0.5 ? arrow(x) : arrow([x]);
}
const outer = math.random() > 0.5 ? through("a") : through(true);
print(first, classes, instances, gots, owns, arrows, given, puts, mores, withs, inner, outer);
