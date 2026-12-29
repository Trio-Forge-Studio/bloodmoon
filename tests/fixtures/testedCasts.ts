// A function that a cast finds may be missing, for whoever wrote the cast.
type Goal = number | string;
interface Held<T> {
	value: () => T;
}
function read<T extends Goal>(goal: T | Held<T>): T {
	if (typeIs(goal, "table") && (goal as Held<T>).value) {
		return (goal as Held<T>).value();
	}
	return goal as T;
}
export function run() {
	const held: Held<number> = { value: () => 4 };
	if ((held as Held<string | number>).value) print("there");
	print(read(3), read<string>("a"));
	print(read(held));
}
