// A type parameter bound by an enum, as the index of an array.
enum Foo { A, B, C }
enum One { A }
enum Name { A = "a" }
function write<T extends Foo>(v: T, list: number[]) {
	list[v] = 3;
	const held: number = list[v];
	return held;
}
function one<T extends One>(v: T, list: string[]) {
	list[v] = "one";
	return list[v];
}
function auto<T extends Foo.A>(v: T) {
	const list = [];
	list[v] = 3;
	return list;
}
function byText<T extends Name>(v: T, held: Record<string, number>) {
	held[v] = 1;
	return held[v];
}
const numbers = [1, 2, 3];
print(write(Foo.B, numbers), one(One.A, ["x"]), auto(Foo.A).size(), byText(Name.A, {}));
print(numbers[Foo.C], numbers);
export {};
