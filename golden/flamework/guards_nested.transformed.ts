// The order that a guard has the literals of a union in, with a macro of its own.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;
// TypeScript looks at a member with all that is written in it before the next one, so "apple" comes first.
interface Kept {
    basket: {
        fruit: "apple" | "fig";
    };
    last: "fig" | "apple";
}
export const isKept = guard<Kept>(t["interface"]({
    "basket": t["interface"]({
        "fruit": t["literal"]("apple", "fig")
    }),
    "last": t["literal"]("apple", "fig")
}) as never);
// An interface that is declared later has its turn later: "red" comes first.
interface Painted {
    inside: Inside;
    outside: "red" | "blue";
}
interface Inside {
    color: "blue" | "red";
}
export const isPainted = guard<Painted>(t["interface"]({
    "inside": t["interface"]({
        "color": t["literal"]("red", "blue")
    }),
    "outside": t["literal"]("red", "blue")
}) as never);
// Holding the members against an index signature looks into them as well.
interface Listed {
    [key: string]: {
        size: string;
    } | string;
    first: {
        size: "tiny" | "huge";
    };
    second: "huge" | "tiny";
}
export const isListed = guard<Listed>(t["intersection"](t["interface"]({
    "first": t["interface"]({
        "size": t["literal"]("tiny", "huge")
    }),
    "second": t["literal"]("tiny", "huge")
}), t["map"](t["string"], t["union"](t["string"], t["interface"]({
    "size": t["string"]
})))) as never);
// But for one that takes anything: "new" comes first.
interface Loose {
    [key: string]: unknown;
    first: {
        age: "old" | "new";
    };
    second: "new" | "old";
}
export const isLoose = guard<Loose>(t["intersection"](t["interface"]({
    "first": t["interface"]({
        "age": t["literal"]("new", "old")
    }),
    "second": t["literal"]("new", "old")
}), t["map"](t["string"], t["union"](t["any"], t["none"]))) as never);
// So it goes with what an interface extends.
interface Base {
    inner: {
        side: string;
    };
}
interface Extended extends Base {
    inner: {
        side: "left" | "right";
    };
    other: "right" | "left";
}
export const isExtended = guard<Extended>(t["interface"]({
    "inner": t["interface"]({
        "side": t["literal"]("left", "right")
    }),
    "other": t["literal"]("left", "right")
}) as never);
