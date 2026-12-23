// Arguments given to a macro: what is inside them is filled in, up to the last one the macro
// makes itself, but not a macro that is the whole argument.
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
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
between<Thing>(id<Other>(), "macro_args@Thing" as never, id<Other>());
between<Thing>([id<Other>("macro_args@Other" as never)], "macro_args@Thing" as never, [id<Other>()]);
between<Thing>({ a: id<Other>(), b: () => id<Thing>() }, "given", [id<Other>()]);
between<Thing>((id<Other>("macro_args@Other" as never)), "macro_args@Thing" as never);
between<Thing>(id<Other>("macro_args@Other" as never).size(), "macro_args@Thing" as never);
nothing([id<Other>()]);
later<Thing>(() => {
    print(id<Other>("macro_args@Other" as never));
    later<Other>(() => print(id<Thing>("macro_args@Thing" as never)), "macro_args@Other" as never);
}, "macro_args@Thing" as never);
