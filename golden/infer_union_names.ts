// An object against a union of objects: only the members that tell the union apart are looked at,
// so another member may need the variable whose type is being worked out.

interface Theme {
	size: number;
	name?: keyof typeof Themes;
}

type Draft<T> = T extends ((...args: never[]) => unknown) | Promise<unknown> ? T : { -readonly [K in keyof T]: T[K] };

function dark(): Theme {
	return { size: 2, name: "Dark" };
}

function copy<T extends object>(base: T, change: (draft: Draft<T>) => void): T {
	const draft = { ...base };
	change(draft as unknown as Draft<T>);
	return draft;
}

const Dark = copy(dark(), (draft) => {
	draft.size = 3;
});
const Themes = { Dark };

interface Shape {
	area: number;
	like?: keyof typeof Shapes;
}

function square(): Shape {
	return { area: 4 };
}

function measure(shape: { kind: "round" } | { kind: "flat" }): string;
function measure(shape: object): number;
function measure(shape: object): string | number {
	return "kind" in shape ? "known" : 1;
}

const Square = measure(square());
const Shapes = { Square };

export function run() {
	print(Themes.Dark.size, Themes.Dark.name, Dark.size + 1);
	print(Shapes.Square + 1);
}
