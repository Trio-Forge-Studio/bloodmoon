// A method that uses only some of the type parameters around it is one type for all it does not use.
import { t as t } from "@rbxts/t";
import { Flamework } from "@flamework/core";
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
export const once = Flamework.createGuard<Pairs["first"]>(t["callback"] as never);
export const twice = Flamework.createGuard<Pairs["second"]>(t["union"](t["callback"], t["callback"]) as never);
export const field = Flamework.createGuard<Pairs["field"]>(t["callback"] as never);
export const all = Flamework.createGuard<{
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
