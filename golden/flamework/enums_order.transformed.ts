// Where TypeScript first meets an enum: in members, parameters and branches too.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): void;
enum A1 {
    P,
    Q = 4
}
enum A2 {
    P = "p",
    Q = "q"
}
enum A3 {
    P = "p3",
    Q = 9
}
enum A4 {
    P = A1.Q,
    R = 77
}
enum A5 {
    S = "s5",
    T = "t5"
}
enum A6 {
    S = "s6",
    T = "t6"
}
enum A7 {
    S = "s7",
    T = "t7"
}
enum A8 {
    S = "s8",
    T = "t8"
}
enum A9 {
    S = "s9",
    T = "t9"
}
const lot = { x: A3.P, y: A2.Q, n: 77 };
class Box {
    private kind: A6 | A5 = A5.S;
    get() {
        return this.kind;
    }
    set(kind: A7 | "s6" | "p") {
        print(kind);
    }
}
function make(options: {
    mode: A9;
} | {
    mode: A8;
    extra: "s9";
}, ...rest: Array<A1 | "zzz">) {
    return [options, rest];
}
type Cond<T> = T extends A8 ? "cond" | A9 : 12 | A7;
guard<A1 | A2 | A3 | A4>(t["literalList"]([
    0,
    4,
    "p",
    "q",
    "p3",
    9,
    4,
    77
]) as never);
guard<A5 | A6 | A7 | A8 | A9 | "zzz" | "cond" | 12 | 77 | 4 | "s6">(t["literalList"]([
    "cond",
    "s6",
    "zzz",
    4,
    12,
    77,
    "s5",
    "t5",
    "s6",
    "t6",
    "s7",
    "t7",
    "s8",
    "t8",
    "s9",
    "t9"
]) as never);
guard<Cond<A8> | Cond<string>>(t["literalList"]([
    "cond",
    12,
    "s7",
    "t7",
    "s9",
    "t9"
]) as never);
guard<{
    a?: A9 | A8.S | "p";
    b: (A4 | A1)[];
}>(t["interface"]({
    "a": t["optional"](t["literalList"]([
        "p",
        "s8",
        "s9",
        "t9"
    ])),
    "b": t["array"](t["literalList"]([
        0,
        4,
        4,
        77
    ]))
}) as never);
guard<ReturnType<Box["get"]> | A2>(t["literalList"]([
    "p",
    "q",
    "s5",
    "t5",
    "s6",
    "t6"
]) as never);
print(lot, new Box(), make);
