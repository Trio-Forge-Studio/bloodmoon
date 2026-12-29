// Objects that an expression in something generic has: TypeScript 7 sorts them by what stands for the type parameters.
export function lit<T>(x: T) {
	return { made: x };
}
function spread<T>(x: T) {
	return { ...{ a: 1 }, made: x };
}
function deep<T>(x: T) {
	return { outer: { inner: x }, list: [x] };
}
function both<A, B>(x: A, y: B) {
	return { x, y };
}
function wrapped<U>(u: U) {
	return lit([u]);
}
function within<U>(u: U) {
	const inner = <V>(v: V) => ({ u, v });
	return inner;
}
function arrow<T>(x: T) {
	const give = () => ({ made: x });
	return give();
}
function twice<T>(x: T) {
	return lit(lit(x));
}
function nested<T>(x: T) {
	return { made: { deep: x } };
}
class Box<T> {
	constructor(public held: T) {}
	shown() {
		return { shown: this.held };
	}
}

// Each made in the other order first.
export const firsts = [lit(true), lit(1), lit("a"), spread(1), spread("a"), deep(1), deep("a"), both(1, "a"), both("a", 1), both("a", "b"), wrapped(1), wrapped("a"), lit([true]), arrow(1), twice(1), lit(lit(1)), nested(1)];

export declare const lits: ReturnType<typeof lit<string>> | ReturnType<typeof lit<number>> | ReturnType<typeof lit<boolean>>;
export const chosen = math.random() > 0.5 ? lit(1) : math.random() > 0.5 ? lit("a") : lit(true);
export const spreads = math.random() > 0.5 ? spread(1) : spread("a");
export const deeps = math.random() > 0.5 ? deep(1) : deep("a");
export const inners = deeps.outer;
export const pairs = math.random() > 0.5 ? both("a", "b") : math.random() > 0.5 ? both("a", 1) : both(1, "a");
export const wraps = math.random() > 0.5 ? wrapped(1) : math.random() > 0.5 ? wrapped("a") : lit([true]);
export const curried = math.random() > 0.5 ? within(1)("a") : math.random() > 0.5 ? within("a")(1) : within("a")("b");
export const boxes = math.random() > 0.5 ? new Box(1).shown() : new Box("a").shown();
export const arrows = math.random() > 0.5 ? arrow(1) : arrow("a");
export const twos = math.random() > 0.5 ? twice(1) : math.random() > 0.5 ? twice("a") : lit(lit(true));
export const nests = math.random() > 0.5 ? nested(1) : nested("a");
export const deepest = nests.made;
export const seconds = math.random() > 0.5 ? both("a", true) : math.random() > 0.5 ? both("a", 1) : both("a", "b");
type Named = ReturnType<typeof lit<number>> | ReturnType<typeof lit<string>>;
export declare const named: Named | undefined;
export const listed = [lit(1), lit("a")];
export function generic<T>(x: T) {
	return math.random() > 0.5 ? lit(x) : math.random() > 0.5 ? lit(1) : lit("a");
}
export const from = generic(true);
