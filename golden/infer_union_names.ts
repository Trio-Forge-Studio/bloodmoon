// Of an object that is compared, only the members that decide are looked at: those that tell a union
// apart, and those up to the first that does not fit. Another member may need the variable whose type
// is being worked out.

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

type Plain = { count: number; like?: keyof typeof plains };
const plain = (): Plain => ({ count: 5 });

function texts(all: Record<string, string>): string;
function texts(all: object): number;
function texts(all: object): string | number {
	return "count" in all ? 1 : "text";
}

const counted = texts(plain());
const plains = { counted };

type Other = { count: number; same?: keyof typeof others };
type Same<X, Y> = (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2 ? string : number;
const other = (): Other => ({ count: 6 });
const compare = <X>(value: X) => 7 as unknown as Same<X, { count: string; same?: string }>;

const compared = compare(other());
const others = { compared };

export function run() {
	print(Themes.Dark.size, Themes.Dark.name, Dark.size + 1);
	print(Shapes.Square + 1, plains.counted + 1, others.compared + 1);
}
