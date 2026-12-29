// What Flamework writes for the rest of a union: its members in TypeScript's order, whichever of them was read first.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): void;
type Many<T> = T & {
    _flamework_macro_many: T;
};
/** Numbers the members of a union, as a serializer does. @metadata macro */
declare function numbered<T>(meta?: Many<(T extends T ? [
    Generic<T, "guard">,
    T["kind" & keyof T]
] : never)[]>): void;
interface Walk {
    kind: "walk";
    id: number;
    speed: number;
}
interface Jump {
    kind: "jump";
    id: number;
    height: string;
}
declare const last: Walk;
declare const move: Walk | Jump;
const { id, ...rest } = move;
print(last, id);
numbered<typeof rest>([
    [
        t["interface"]({
            "kind": t["literal"]("jump"),
            "height": t["string"]
        }) as never,
        "jump" as never
    ] as never,
    [
        t["interface"]({
            "kind": t["literal"]("walk"),
            "speed": t["number"]
        }) as never,
        "walk" as never
    ] as never
] as never);
guard<typeof rest>(t["union"](t["interface"]({
    "kind": t["literal"]("jump"),
    "height": t["string"]
}), t["interface"]({
    "kind": t["literal"]("walk"),
    "speed": t["number"]
})) as never);
export {};
