// Spreading what is an object for sure, though its type is a mapped type, an enum, a
// namespace or a class.
interface Profile {
	coins: number;
	name: string;
}
const DEFAULT: Readonly<Profile> = { coins: 0, name: "new" };
const counts: Record<string, number> = { a: 1 };
const two: Record<"a" | "b", number> = { a: 1, b: 2 };
const part: Partial<Profile> = { coins: 2 };
const both: Readonly<Profile> & { level: number } = { coins: 3, name: "both", level: 9 };
export function joined(coins: number) {
	return { ...DEFAULT, coins };
}
print(joined(5).coins, joined(5).name);
print({ ...counts }.a, { ...two }.b, { ...part }.coins, { ...both }.level);

export function maybe(given?: Partial<Profile>) {
	return { ...given, name: "x" };
}
print(maybe().name, maybe({ coins: 4 }).coins);

export function keep<T extends object, U extends Profile>(t: T, u: U, r: Readonly<U>, p: Partial<T>) {
	return [{ ...t }, { ...u }, { ...r }, { ...p }].size();
}
print(keep({}, both, both, {}));

enum Kind {
	First,
	Second,
}
class Counter {
	static start = 1;
	static go() {}
	count = 2;
}
namespace Names {
	export const first = "f";
	export function second() {
		return 2;
	}
}
print({ ...Kind }.Second, { ...Counter }.start, { ...Names }.first, { ...Names }.second());
const all = { zero: 0, ...Kind, ...Names };
print(all.zero, all.First, all.first);
