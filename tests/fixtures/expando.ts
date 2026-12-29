// Functions with properties of their own, which assignments next to them declare. Luau cannot index
// a function, so this only runs where it is never reached: roblox-ts writes it all the same.
export function area(w: number, h: number) {
	area.calls += 1;
	return w * h * area.scale;
}
area.scale = 2;
area.calls = 0;
area.describe = (unit: string) => `${area.calls} ${unit}`;
area["quoted name"] = "q";

interface Props {
	size: number;
	label?: string;
}

export const View = (props: Props) => `${props.label ?? View.defaultProps.label}:${props.size}`;
View.defaultProps = { label: "none" };
View.displayName = "View";

interface Tagged {
	(): string;
	tag: string;
	onDone?: (after: (n: number) => void) => void;
}

const tagged: Tagged = () => tagged.tag;
tagged.tag = "a";
tagged.onDone = (after) => after(3);

function memo(n: number): number {
	const hit = memo.cache.get(n);
	if (hit !== undefined) return hit;
	memo.misses++;
	memo.cache.set(n, n * 2);
	return memo.cache.get(n)!;
}
memo.cache = new Map<number, number>();
memo.misses = 0;

function holder<T>(value: T) {
	const inner = () => inner.held;
	inner.held = value;
	inner.list = [value];
	return inner;
}

const own = () => 1;
own.free = function (this: void, n: number) {
	return n + 1;
};
own.bound = function (this: typeof own, n: number) {
	return this() + n;
};
own.loose = function (n: number) {
	return this() + n;
};

namespace Space {
	export function inside() {
		return inside.count;
	}
	inside.count = 5;
	export const arrow = () => 1;
	arrow.deep = { value: 1 };
}

export function run() {
	const out = new Array<defined>();
	out.push(area(2, 3), area.calls, area.describe("times"), area["quoted name"]);
	out.push(View({ size: 1 }), View({ size: 2, label: "b" }), View.displayName);
	let done = 0;
	tagged.onDone?.((n) => (done = n));
	out.push(tagged(), done);
	out.push(memo(4), memo(4), memo.misses);
	const held = holder("x");
	held.list.push("y");
	out.push(held(), held.list.size());
	out.push(own.free(1), own.bound(2), own.loose(3));
	out.push(Space.inside(), Space.arrow.deep.value);
	return out;
}
