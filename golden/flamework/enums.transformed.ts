// Enums of the program: guards check for the values, identifiers use the names.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
enum Color {
    Red,
    Green = 5,
    Blue
}
enum Text {
    A = "a",
    B = "é\""
}
enum Mixed {
    Zero,
    Word = "word",
    Minus = -2,
    Half = 0.5
}
enum One {
    Only = 3
}
const enum Fixed {
    X = 1 << 3,
    Y = X + 1
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): void;
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;
guard<Color>(t["literalList"]([
    0,
    5,
    6
]) as never);
guard<Color.Green>(t["literal"](5) as never);
guard<Text>(t["literal"]("a", "\u00E9\"") as never);
guard<Text.B | undefined>(t["optional"](t["literal"]("\u00E9\"")) as never);
guard<Mixed>(t["literalList"]([
    0,
    "word",
    -2,
    0.5
]) as never);
guard<One>(t["literal"](3) as never);
guard<Fixed>(t["literal"](8, 9) as never);
guard<Color.Red | Color.Blue>(t["literal"](0, 6) as never);
guard<Color | string>(t["union"](t["string"], t["literalList"]([
    0,
    5,
    6
])) as never);
guard<{
    color: Color;
    text?: Text.A;
}>(t["interface"]({
    "color": t["literalList"]([
        0,
        5,
        6
    ]),
    "text": t["optional"](t["literal"]("a"))
}) as never);
id<Color>("enums@Color" as never);
id<Color.Red>("enums@Color.Red" as never);
id<One>("enums@One.Only" as never);
id<typeof Color>("enums@Color" as never);
