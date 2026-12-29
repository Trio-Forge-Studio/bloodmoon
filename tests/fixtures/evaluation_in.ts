// `in` as a value, as a test, and as what narrows a type.
declare const plain: { a?: number; b: string };
declare const either: { kind: "x"; one: number } | { kind: "y"; two?: string };
declare function key(): string;

export function tests(name: string, map: { [name: string]: number }) {
	const all = ["a" in plain, "b" in plain, name in map, !(name in map)];
	const later = key() in map;
	if ("one" in either) {
		print(either.one);
	} else {
		print(either.two);
	}
	let which = name;
	const moved = which in { [(which = "b")]: 1 };
	while (!(name in map) && "a" in plain) {
		map[name] = plain.a!;
	}
	return "a" in plain ? all : [later, moved];
}
