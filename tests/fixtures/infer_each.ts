// Functions with type parameters of their own, given where the call has found what those
// are bounded by, and types that a mapped type is undone to get.

function mapValues<T extends object, R>(from: T, keys: (keyof T)[], by: <K extends keyof T>(value: T[K], key: K) => R) {
	const out = {} as { [K in keyof T]: R };
	for (const key of keys) out[key] = by(from[key], key);
	return out;
}

export function values() {
	const sizes = mapValues({ a: 1, b: "four" }, ["a", "b"], value => (typeIs(value, "string") ? value.size() : value));
	const points = { left: { x: 1 }, right: { x: 2 } };
	const xs = mapValues(points, ["left", "right"], (point, side) => point.x + points[side].x);
	const names = mapValues(points, ["left", "right"], (point, side) => (side === "left" ? `l${point.x}` : `r${point.x}`));
	return [sizes.a, sizes.b, xs.left, xs.right, names.left, names.right];
}

type DeepPartial<T> = T extends Callback ? T : T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;

interface Settings {
	graphics: { shadows: boolean; size: [number, number] };
	jump: Enum.KeyCode;
	labels: Record<string, string>;
}

function merge<T extends object>(base: T, change: DeepPartial<T>): T {
	return { ...base, ...change };
}

function complete<T extends object>(part: DeepPartial<T>) {
	return part as T;
}

export function merged(settings: Settings) {
	return merge(settings, { graphics: { shadows: false }, jump: Enum.KeyCode.A }).graphics.size[0];
}

interface Branch {
	value: number;
	next?: Branch;
	leaves: Branch[];
}

export function trees() {
	const point = merge({ at: { x: 1, y: 2 }, name: "a" }, { at: { x: 5, y: 3 }, name: "b" });
	const whole = complete({ a: { b: { c: 1 } }, d: "x", e: [1, 2] });
	const branch: Branch = { value: 1, leaves: [{ value: 2, leaves: [] }] };
	const tree = complete({ branch }).branch;
	return [point.at.x, point.at.y, point.name, whole.a.b.c, whole.d, whole.e.size(), tree.value, tree.leaves[0].value];
}

type OnlyTables<T> = T extends object ? T : never;

function either<T>(first: T, second: OnlyTables<T>, pick: boolean): T {
	return pick ? first : second;
}

export function eithers() {
	const some = either({ x: 1, y: 2 }, { x: 3 }, false);
	const other = either({ x: 1 }, { x: 4, y: 5 }, false);
	return [some.x, some.y ?? "none", other.x, other.y ?? "none"];
}
