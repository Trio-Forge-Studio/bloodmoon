// What is `void`, and enums under another name.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;
interface Marked {
    readonly __m: 1;
}
type Some<T> = T & {};
type Without<T> = Exclude<T, undefined>;
type Chosen = Exclude<Enum.Axis, undefined>;
type Own = Enum.Axis;
export const isNothing = guard<NonNullable<void>>(t["none"] as never);
export const isMarkedNothing = guard<void & Marked>(t["none"] as never);
export const isMarkedList = guard<Map<string, [
    Marked & void,
    string?
]>>(t["map"](t["string"], t["strictArray"](t["none"], t["optional"](t["string"]))) as never);
export const isNothingOrA = guard<NonNullable<void | "a">>(t["union"](t["none"], t["literal"]("a")) as never);
export const isNothingOrTrue = guard<Without<true | NonNullable<void>>>(t["union"](t["none"], t["literal"](true)) as never);
export const isMaybeNothing = guard<Without<NonNullable<void>> | undefined>(t["optional"](t["none"]) as never);
export const isGiven = guard<Required<{
    a?: void;
    b?: void | 1;
    c?: string;
}>>(t["interface"]({
    "b": t["literal"](1),
    "c": t["string"]
}) as never);
export const isLeft = guard<Partial<{
    a: void;
    b: void | 1;
    c: undefined;
}>>(t["interface"]({
    "a": t["none"],
    "b": t["optional"](t["literal"](1)),
    "c": t["none"]
}) as never);
export const isAxis = guard<NonNullable<Enum.Axis>>(t["literalList"]([
    Enum["Axis"]["X"],
    Enum["Axis"]["Y"],
    Enum["Axis"]["Z"]
]) as never);
export const isSomeAxis = guard<Some<Enum.Axis>>(t["literalList"]([
    Enum["Axis"]["X"],
    Enum["Axis"]["Y"],
    Enum["Axis"]["Z"]
]) as never);
export const isAxes = guard<Array<NonNullable<Enum.Axis | undefined>>>(t["array"](t["literalList"]([
    Enum["Axis"]["X"],
    Enum["Axis"]["Y"],
    Enum["Axis"]["Z"]
])) as never);
export const isAxisOf = guard<{
    [K in "a" | "b"]: NonNullable<{
        a?: Enum.Axis;
        b: Enum.Axis;
    }[K]>;
}>(t["interface"]({
    "a": t["literalList"]([
        Enum["Axis"]["X"],
        Enum["Axis"]["Y"],
        Enum["Axis"]["Z"]
    ]),
    "b": t["literalList"]([
        Enum["Axis"]["X"],
        Enum["Axis"]["Y"],
        Enum["Axis"]["Z"]
    ])
}) as never);
export const isOwnAxis = guard<Own>(t["enum"](Enum["Axis"]) as never);
export const isWithoutAxis = guard<Without<Enum.Axis | undefined>>(t["enum"](Enum["Axis"]) as never);
export const isChosenAxis = guard<Chosen>(t["literalList"]([
    Enum["Axis"]["X"],
    Enum["Axis"]["Y"],
    Enum["Axis"]["Z"]
]) as never);
