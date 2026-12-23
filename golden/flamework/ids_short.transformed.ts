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
id<First>("ids_short@First{7R}" as never);
id<Second>("ids_short@Second{q3}" as never);
id<First>("ids_short@First{7R}" as never);
id<Third>("ids_short@Third{ax}" as never);
