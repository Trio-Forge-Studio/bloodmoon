// Enums beside other enums and literals: their order is that in which TypeScript met them.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): void;
type Early = Late | "early" | 7;
enum Late {
    A = 7,
    B = 8
}
enum First {
    X = "x",
    Y = "y"
}
enum Second {
    X = "x",
    Z = 1 << 2
}
type Both = Second | First;
interface Holder {
    state: Third | "none";
    other?: Fourth | First.Y | 3;
}
enum Third {
    One,
    Two
}
const enum Fourth {
    Five = 5,
    Six
}
const used: Fifth = "fifth" as never;
enum Fifth {
    A = "a",
    B = "b"
}
type Tagged = {
    kind: Sixth.A;
    more: "a";
} | {
    kind: Sixth.B;
    more: Fifth;
};
enum Sixth {
    A,
    B
}
function pick(value: Seventh | "seven" | Sixth) {
    return value === "seven" ? Seventh.K : value;
}
enum Seventh {
    J = "j",
    K = "k"
}
guard<Early>(t["literalList"]([
    "early",
    7,
    7,
    8
]) as never);
guard<Both>(t["literalList"]([
    "x",
    "y",
    "x",
    4
]) as never);
guard<Holder>(t["interface"]({
    "state": t["literalList"]([
        "none",
        0,
        1
    ]),
    "other": t["optional"](t["literalList"]([
        3,
        "y",
        5,
        6
    ]))
}) as never);
guard<Third | Fourth>(t["literalList"]([
    0,
    1,
    5,
    6
]) as never);
guard<Fourth | Third>(t["literalList"]([
    0,
    1,
    5,
    6
]) as never);
guard<Fifth | "z" | First>(t["literalList"]([
    "z",
    "x",
    "y",
    "a",
    "b"
]) as never);
guard<Tagged>(t["union"](t["interface"]({
    "kind": t["literal"](0),
    "more": t["literal"]("a")
}), t["interface"]({
    "kind": t["literal"](1),
    "more": t["literal"]("a", "b")
})) as never);
guard<Sixth | Seventh | undefined>(t["optional"](t["literalList"]([
    0,
    1,
    "j",
    "k"
])) as never);
guard<Seventh.J | Sixth.B | "j" | boolean>(t["union"](t["boolean"], t["literalList"]([
    "j",
    1,
    "j"
])) as never);
guard<"x" | First | Second.Z | 4>(t["literalList"]([
    "x",
    4,
    "x",
    "y",
    4
]) as never);
print(used, pick(Seventh.J));
