// Identifiers when they are not the full path.
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;
interface First {
    a: string;
}
interface Second {
    b: string;
}
interface Third {
    c: string;
}
id<First>("pre:3X" as never);
id<Second>("pre:5N" as never);
id<First>("pre:3X" as never);
id<Third>("pre:Av" as never);
