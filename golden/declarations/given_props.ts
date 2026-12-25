// Functions that are given properties. A declared one gets a namespace that holds them, one that a
// constant holds has them in its type.
/** What it does. */
export function area(w: number, h: number) {
	return w * h * area.scale;
}
/** Not kept. */
area.scale = 2;
area.describe = (unit: string) => unit;
area["quoted name"] = "q";
area["plain"] = 1;
area.list = [1, "a"];
area.table = {
	/** Of a member. */
	a: 1,
	b(x: number) {
		return x;
	},
};
area[1] = 2;

export function words() {}
words.class = 1;
words.of = 2;
words.static = "s";
words.let = true;
words.undefined = 1;
words.enum = 1;
words.typeof = 1;
words.this = 1;
words.null = 1;
words.public = 1;
words.new = 1;
words.type = 1;

export function over(a: string): string;
export function over(a: number): number;
export function over(a: any) {
	return a;
}
over.x = 1 as 1 | 2;

function hidden() {
	return 1;
}
hidden.y = 2;

interface Needed {
	a: number;
}
interface Unneeded {
	b: number;
}
function unseen() {}
unseen.z = 1;

export function generic<T>(x: T) {
	generic.last = 1;
	return x;
}
generic.last = 1;
generic.needs = undefined! as Needed;
generic.other = over;
generic.self = generic;
generic.plain = apart;
generic.makes = () => new Map<string, Needed>();
generic.takes = function (this: void, x?: number, ...rest: string[]) {
	return x;
};

function apart() {}

export function onlyQuoted() {}
onlyQuoted["a b"] = 1;

export const View = (p: { a: number }) => p.a;
/** Kept. */
View.defaultProps = { label: "none" };
// Not kept.
View.displayName = "View"; // nor this
View.draw = (x: number) => x;
View["q r"] = 1;
View['single one'] = 1;
View["double"] = 1;
View[1] = 1;
View.class = 1;

export const later = async function <T>(x: T) {
	return x;
};
later.count = 0;

export const keys = undefined! as keyof typeof area;

export const both = { View, area, hidden, apart };

export function makes() {
	const inner = () => 1;
	inner.held = 1;
	function named() {}
	named.held = 2;
	return { inner, named };
}

export namespace Space {
	export function inside() {}
	inside.count = 5;
	export const arrow = () => 1;
	arrow.deep = { value: 1 };
	function own() {}
	own.x = 1;
	export const of = own;
}

declare function ambient(): void;
ambient.x = 1;
export { hidden as shown, ambient };

export default function whole() {
	return 1;
}
whole.z = 1;
