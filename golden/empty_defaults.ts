// A pattern that takes nothing asks nothing of the default, and a bound of `any` says nothing.
interface Options {
	size: number;
	name: string;
}

const count = ({}: Options = { size: 1 }) => "object";
print(count(), count({ size: 1, name: "a" }));

const list = ([]: number[] = ["a"]) => "list";
print(list(), list([1]));

class Box<T extends any> {
	constructor(public value: T) {}
	get() {
		return this.value;
	}
}
print(new Box(1).get() + 1);

function show<T extends any>(value: T) {
	if (typeIs(value, "string")) return value.size();
	return value === undefined ? "nothing" : "something";
}
print(show("four"), show(undefined), show(1));

function pick<T extends any, K extends keyof T>(from: T, key: K) {
	return from[key];
}
print(pick({ a: 1 }, "a") + 1);

const {}: Options = { size: 1 };
const []: number[] = ["a"];
const part: { a?: Options } = {};
const { a: {} = 1 }: { a?: Options } = part;
({ a: {} = 1 } = part);
print("end");
