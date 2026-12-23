// Macros whose metadata names something with `{@link}`.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
interface Caller<M> {
	_flamework_macro_caller: M;
}
interface Thing {
	size: number;
}

declare namespace Tools {
	/** @metadata macro {@link id intrinsic-inline} */
	function id<T>(id?: Generic<T, "id">): string;
	/** @metadata macro {@link line intrinsic-inline} */
	function line(line?: number | Caller<"line">): number;
	/** @metadata macro intrinsic-arg-shift */
	function second(first: unknown, value?: unknown): void;
}
/** @metadata macro {@link options intrinsic-const} */
declare function constant(options: unknown, line?: Caller<"line">): void;

const name = Tools.id<Thing>();
const more = [Tools.id<Thing>(), Tools.line() + 1, 1 + Tools.line(), 1 < Tools.line(), Tools.line() < 2];
print(Tools.id<Thing>().size(), -Tools.line(), Tools.id<Thing>() === name, `a ${Tools.id<Thing>()}`);
print(Tools.line() > 1 ? Tools.id<Thing>() : name, Tools.id<Thing>()!, (Tools.id<Thing>()));
print(Tools.line(3), Tools.line() as unknown, { ...{ a: Tools.id<Thing>() } }, Tools.line() * 2 - Tools.line());
print(name || Tools.id<Thing>(), name && Tools.id<Thing>(), Tools.line() | 1, Tools.line() - 1);
const get = () => Tools.id<Thing>();
print(get, more);
Tools.second(name, more);
Tools.second(/* gone */ get(), /* kept */ more);
constant("a");
constant({ a: name });
constant([1, name]);
constant(1);
export function use() {
	return Tools.id<Thing>();
}
