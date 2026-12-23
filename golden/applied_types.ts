// `f<T>` without a call.
function same<T>(value: T): T {
	return value;
}
function pair<A, B = A>(a: A, b: B): string {
	return `${a} ${b}`;
}
class Box<T> {
	static made = 0;
	constructor(public value: T) {
		Box.made += 1;
	}
	get(): T {
		return this.value;
	}
}
class Named extends Box<string>
{
	name() {
		return this.value;
	}
}
const tools = { same: <T>(value: T) => value, inner: { pair } };
interface Many {
	(x: string): string;
	<T>(x: T): T;
}
const many: Many = same;

const text = same<string>;
const twice = pair<number>;
const NumberBox = Box<number>;
const picked = tools.same<number>;
const deep = tools["inner"].pair<string, number>;
const either = NumberBox.made > 0 ? same<string> : undefined;
const cast = same<number> as (x: number) => number;
const list = [same<number>, many<number>];
const holder = { key: same<boolean>, other: either ?? 1 };
function give() {
	return same<string>
}
function take(f: (x: number) => number) {
	return f(2);
}
same<string>;

export const results = [
	text("a"),
	twice(1, 2),
	new NumberBox(3).get() + 1,
	NumberBox.made,
	picked(4),
	deep("b", 5),
	either === undefined,
	cast(6),
	list[1](7),
	holder.key(true),
	give()("c"),
	take(same<number>),
	take(tools.same<number>),
	(same<string>)("d"),
	new (Box<string>)("e").value,
	new Named("f").name(),
];
const less = 1 < 2, more = 3 > (4);
export const compared = [less, more];
