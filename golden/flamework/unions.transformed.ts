// The order of a union's members is the order TypeScript first met them in.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;
interface B {
    b: "second" | "first";
}
interface A {
    a: "first" | "second" | "third";
}
const early: "third" = "third";
guard<A | B>(t["union"](t["interface"]({
    "b": t["literal"]("second", "first")
}), t["interface"]({
    "a": t["literalList"]([
        "second",
        "first",
        "third"
    ])
})) as never);
guard<B | A>(t["union"](t["interface"]({
    "b": t["literal"]("second", "first")
}), t["interface"]({
    "a": t["literalList"]([
        "second",
        "first",
        "third"
    ])
})) as never);
guard<A>(t["interface"]({
    "a": t["literalList"]([
        "second",
        "first",
        "third"
    ])
}) as never);
guard<B>(t["interface"]({
    "b": t["literal"]("second", "first")
}) as never);
guard<"fourth" | "third" | "second">(t["literalList"]([
    "second",
    "third",
    "fourth"
]) as never);
guard<number | string>(t["union"](t["string"], t["number"]) as never);
guard<undefined | boolean | number>(t["optional"](t["union"](t["boolean"], t["number"])) as never);
guard<true | "z" | "y">(t["literalList"]([
    true,
    "z",
    "y"
]) as never);
guard<3 | 2 | 1 | "y">(t["literalList"]([
    2,
    "y",
    3,
    1
]) as never);
guard<(() => void) | string | A>(t["unionList"]([
    t["string"],
    t["interface"]({
        "a": t["literalList"]([
            "second",
            "first",
            "third"
        ])
    }),
    t["callback"]
]) as never);
guard<A | undefined | string[] | number[]>(t["optional"](t["unionList"]([
    t["interface"]({
        "a": t["literalList"]([
            "second",
            "first",
            "third"
        ])
    }),
    t["array"](t["string"]),
    t["array"](t["number"])
])) as never);
print(early);
