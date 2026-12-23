// Macros inside other code: the rewritten calls sit in any expression or statement.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}

/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;
/** @metadata macro */
declare function odd<T>(meta?: Generic<T, "nothing">): unknown;

interface Item {
	name: string;
	count?: number;
}

const checks = {
	item: guard<Item>(),
	list: [guard<Item[]>(), guard<string>()],
};

function make(flag: boolean) {
	if (flag) {
		return guard<Item | undefined>();
	}
	const inner = (x: number) => (x > 1 ? guard<Item>() : id<Item>());
	return inner(2);
}

for (const kind of ["a", "b"]) {
	print(kind, guard<{ kind: "a" | "b" }>(), id<Item>());
}

export const shared = guard<Item>();
export function use() {
	return [checks, make(true)];
}
