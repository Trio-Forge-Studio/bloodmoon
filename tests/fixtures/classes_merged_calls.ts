// A method that a class and an interface of its name declare takes the calls of both.
class Counter {
	total = 0;
	add(by = 1) {
		this.total += by;
		return this.total;
	}
}
interface Counter {
	add(by: number, times?: number): number;
}
interface Events {
	on(name: "level", go: (level: number) => void): void;
	on(name: "said", go: (text: string) => void): void;
}
class Events {
	on(name: string, go: Callback) {
		print(name);
		go(name === "level" ? 2 : "two");
	}
}
interface Events {
	on(name: "none", go: () => void): void;
}
const counter = new Counter();
print(counter.add(), counter.add(2, 3));
const events = new Events();
events.on("level", level => print(level + 1));
events.on("said", text => print(text.size()));
events.on("none", () => {});
class Loud extends Events {
	on(name: string, go: Callback) {
		super.on(name, go);
		super.on("level", level => print(level * 2));
	}
}
new Loud().on("other", (x: unknown) => print(x));
class Box<T extends defined> {
	constructor(private held: T) {}
	get(...rest: Array<unknown>): T {
		print(rest.size());
		return this.held;
	}
}
interface Box<T extends defined> {
	get(at: number): T;
	get(at: string, other: T): T;
}
const box = new Box("a");
print(box.get(1).size(), box.get("b", "c").size());
class Bus<M extends object> {
	private heard = 0;
	fire(name: string, ...given: Array<unknown>) {
		this.heard += given.size();
		print(name, this.heard);
	}
}
interface Bus<M extends object> {
	fire<K extends keyof M>(name: K, given: M[K]): void;
}
const bus = new Bus<{ level: number; said: string }>();
bus.fire("level", 1);
bus.fire("said", "a");
class Shape {
	grow(by: number | string) {
		return typeIs(by, "number") ? by : by.size();
	}
}
interface Shape {
	grow(by: string): number;
}
const shape = new Shape();
print(shape.grow(2) + shape.grow("abc"));
