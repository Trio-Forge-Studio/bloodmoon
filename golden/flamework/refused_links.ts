interface Caller<M> {
	_flamework_macro_caller: M;
}
/** @metadata macro {@link options intrinsic-const} */
declare function constant(options: unknown, line?: Caller<"line">): void;
const value = 1;
constant(value);
constant(true);
constant(-1);
constant({ ...{ a: 1 } });
constant([...[1]]);
constant("a" + "b");
constant(`a`);
constant({ a: value });
