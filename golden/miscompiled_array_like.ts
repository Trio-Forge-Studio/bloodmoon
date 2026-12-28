// The first element of an `ArrayLike` is at 0, as that of any list. roblox-ts reads it at the place that is written, where
// Luau has nothing.
const list = [1, 2, 3];
const like: ArrayLike<number> = list;
let at = 1;
print(like[0], like[at]);
print(like[like.size() - 1]);
print(list[0], list[at], list[list.size() - 1], like.size());

// What is made of one.
interface Named extends ArrayLike<number> {
	kind?: string;
}
const named: Named = list;
const kept: Readonly<ArrayLike<number>> = list;
const either: ArrayLike<number> | number[] = like;
const less: Omit<number[], "push"> = list;
const some: Partial<ArrayLike<number>> = list;
const both: ArrayLike<number> & { kind?: string } = list;
print(named[at], kept[at], either[at], less[at], some[at], both[at]);
function mapped<T extends Readonly<ArrayLike<number>>>(of: T, other?: Readonly<ArrayLike<string>>) {
	return [of[0], other?.[0]];
}
print(mapped(list, ["a"]));
function first<T>(of: ArrayLike<T>) {
	return of[0];
}
function last<T extends ArrayLike<number>>(of: T) {
	return of[of.size() - 1];
}
function maybe(of?: ArrayLike<string>) {
	return of?.[at];
}
print(first(["a", "b"]), last(list), maybe(["a", "b"]), maybe());
const { 0: one, [at]: two } = like;
print(one, two);
const nested: ArrayLike<ArrayLike<string>> = [["a"], ["b", "c"]];
print(nested[1][0], nested[at][at]);
for (let i = 0; i < like.size(); i++) print(like[i]);

// An object with numbers for keys is no list.
const object: { readonly [n: number]: string } = { 0: "zero", 1: "one" };
print(object[0], object[at]);
export {};
