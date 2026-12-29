// The methods of lists, maps, sets and texts that Luau has none of, seen as another type where they are called.
const list = [1, 2];
const ages = new Map([["ada", 36]]);
const names = new Set(["ada"]);
print("push:", (list.push as (v: number) => number)(3), list.join(" "));
print("push nothing:", (list.push as unknown as () => number)());
(list["push"] as unknown as (v: number) => void)(4);
print("size:", (list.size as unknown as () => unknown)(), (ages.size as () => number)(), (names.size as unknown as () => number)(), ("text".size as () => number)());
print("any:", (ages.size as () => number)() > 0, !(names.size as unknown as () => number)(), (ages.size as () => number)() ? "some" : "none");
print("get:", (ages.get as (key: string) => number)("ada") + 1, (ages.get as unknown as (key: string, or: number) => number)("bob", 1));
print("has:", (names.has as unknown as (key: unknown) => boolean)("ada"), (names.has as unknown as (key: unknown) => boolean)(1));
const doubled = (list.map as (f: (v: number) => unknown) => unknown[])((v) => v * 2);
print("map:", doubled);
print("set:", ((ages.set as unknown as (key: string, value: number) => Map<string, number>)("bob", 40)).size());
print("split:", ("a,b".split as unknown as (by: string) => unknown)(","));
// With a `this`, which would be called with a `:`.
(list.push as (this: number[], v: number) => number)(5);
print("this:", list.join(" "), (new Vector2(1, 2).mul as (this: Vector2, by: number | Vector2) => Vector2)(3));
// What stands before runs once.
let asked = 0;
const held = () => (asked++, list);
print("once:", (held().indexOf as (v: number) => unknown)(2), asked);
// Luau has the methods of texts, which stay functions with a type of the program's.
const word = "abc";
const given: string[] = ["a", "b"];
print("a text:", (word.sub as (this: string, from: number) => string)(2), (word.sub as (this: string, from: number) => string)?.(3), (word.upper as () => string)());
print("spread:", ("%s and %s".format as (this: string, ...all: string[]) => string)(...given));
print("taken:", typeOf(word.sub as unknown));
const key = (): "upper" | "lower" => {
	print("asked for lower");
	return "lower";
};
print("by a key:", ("Ab"[key()] as (this: string) => string)());
// A `push` of one's own is a function like others.
const own = { push: (v: number) => v + 1 };
print("own:", (own.push as (v: number) => unknown)(1));
export {};
