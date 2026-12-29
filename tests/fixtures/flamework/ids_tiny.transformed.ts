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
id<First>("First{7R}" as never);
id<Second>("Second{q3}" as never);
id<First>("First{7R}" as never);
id<Third>("Third{ax}" as never);
