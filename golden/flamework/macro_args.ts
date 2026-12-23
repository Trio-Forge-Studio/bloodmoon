// Arguments given to a macro: what is inside them is filled in, up to the last one the macro
// makes itself, but not a macro that is the whole argument.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
interface Thing {
	size: number;
}
interface Other {
	name: string;
}

/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;
/** @metadata macro */
declare function between<T>(first: unknown, meta?: string | Generic<T, "id">, last?: unknown): void;
/** @metadata macro */
declare function nothing(value: unknown): void;
/** @metadata macro */
declare function later<T>(func: () => void, meta?: Generic<T, "id">): void;

between<Thing>(id<Other>(), undefined, id<Other>());
between<Thing>([id<Other>()], undefined, [id<Other>()]);
between<Thing>({ a: id<Other>(), b: () => id<Thing>() }, "given", [id<Other>()]);
between<Thing>((id<Other>()));
between<Thing>(id<Other>().size());
nothing([id<Other>()]);
later<Thing>(() => {
	print(id<Other>());
	later<Other>(() => print(id<Thing>()));
});
