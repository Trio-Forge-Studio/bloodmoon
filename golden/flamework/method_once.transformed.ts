// A method that uses only some of the type parameters around it is one type for all it does not use.
import { t as t } from "@rbxts/t";
interface Left {
    left: 1;
}
interface Right {
    right: 1;
}
interface Pair<A, B> {
    first(value: A): void;
    second(value: B): void;
    field: (value: A) => void;
    extra: B;
}
type Pairs = Pair<Left, Right> | Pair<Left, Left>;
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function guard<T>(value?: Generic<T, "guard">): unknown;
export const once = guard<Pairs["first"]>(t["callback"] as never);
export const twice = guard<Pairs["second"]>(t["union"](t["callback"], t["callback"]) as never);
export const field = guard<Pairs["field"]>(t["callback"] as never);
export const all = guard<{
    [K in keyof Pairs]: Pairs[K];
}>(t["interface"]({
    "first": t["callback"],
    "second": t["union"](t["callback"], t["callback"]),
    "field": t["callback"],
    "extra": t["union"](t["interface"]({
        "left": t["literal"](1)
    }), t["interface"]({
        "right": t["literal"](1)
    }))
}) as never);
