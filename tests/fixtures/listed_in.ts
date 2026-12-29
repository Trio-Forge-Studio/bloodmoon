// `0 in list` says whether the list has a first element: its places count from 1 in Luau and from 0 in JavaScript.
const list = [7, 9];
const none: number[] = [];
print(0 in list, 1 in list, 2 in list, 0 in none);
let at = 1;
print(at in list, at + 1 in list, at - 2 in list);
print("0" in list, "2" in list, "01" in list, "tag" in list);

// Behind a type that is a list only by what it holds, and by its bound.
const fixed: readonly number[] = list;
const pushless: Omit<number[], "push"> = list;
print(0 in fixed, 2 in fixed, 0 in pushless, 2 in pushless);
function has<T extends readonly unknown[]>(of: T, key: number) {
	return key in of;
}
print(has(list, 0), has(list, 2), has(none, 0));
function maybe(of: number[] | undefined, key: number) {
	return of !== undefined && key in of;
}
print(maybe(list, 0), maybe(list, 2), maybe(undefined, 0));
const pair: [number, string?] = [1];
print(0 in pair, 1 in pair);

// A key that can be a place or a name.
type Named = number[] & { tag?: number };
const named: Named = [3, 4];
named.tag = 5;
function own(key: number | "tag" | "0") {
	return key in named;
}
print(own(0), own(2), own("tag"), own("0"));
function named_by(key: string) {
	return key in named;
}
print(named_by("1"), named_by("2"), named_by("tag"), named_by("other"));
let turns = 0;
function turn(): number | "tag" {
	turns++;
	return turns % 2 === 0 ? "tag" : 1;
}
print(turn() in named, turn() in named, turns);

// What is no list keeps its keys.
const lined: { [line: number]: string; name?: string } = { 1: "one" };
print(0 in lined, 1 in lined, "name" in lined);
const kinds = { a: 1 } as { a?: number; b?: number };
print("a" in kinds, "b" in kinds);
if (0 in list) print("first", list[0]);
print(!(2 in list), 0 in list ? "some" : "none");
export {};
