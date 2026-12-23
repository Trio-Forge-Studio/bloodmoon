// What Flamework writes in place of a macro is checked again, as if it had been there.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
interface Caller<M> {
	_flamework_macro_caller: M;
}
interface Thing {
	size: number;
}
/** @metadata macro {@link id intrinsic-inline} */
declare function id<T>(id?: Generic<T, "id">): string;
/** @metadata macro {@link line intrinsic-inline} */
declare function line(line?: number | Caller<"line">): number;

const other = "other";
print(id<Thing>() || other);
print(!line());
print(id<Thing>() ? 1 : 2);
