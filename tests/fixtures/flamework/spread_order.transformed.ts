// What Flamework writes for objects made anew from each member of a union: in TypeScript's order, whichever member was read first.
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
/** Numbers the members of a union, as a serializer does. Without the guard, which holds the member, texts would settle the order. @metadata macro */
declare function numbered<T>(meta?: Many<(T extends T ? [
    Generic<T, "guard">,
    T["kind" & keyof T]
] : never)[]>): void;
interface B {
    n: string;
}
interface A {
    n: number;
}
declare const first: B;
declare const either: B | A;
const spread = { ...either };
const after = { m: first.n, ...either };
guard<typeof spread>(t["union"](t["interface"]({
    "n": t["number"]
}), t["interface"]({
    "n": t["string"]
})) as never);
guard<typeof after>(t["union"](t["interface"]({
    "n": t["number"],
    "m": t["string"]
}), t["interface"]({
    "n": t["string"],
    "m": t["string"]
})) as never);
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
const copy = { ...move };
let wide = [{ ...move }, { ...move, more: 1 }];
print(last);
numbered<typeof copy>([
    [
        t["interface"]({
            "kind": t["literal"]("jump"),
            "id": t["number"],
            "height": t["string"]
        }) as never,
        "jump" as never
    ] as never,
    [
        t["interface"]({
            "kind": t["literal"]("walk"),
            "id": t["number"],
            "speed": t["number"]
        }) as never,
        "walk" as never
    ] as never
] as never);
numbered<(typeof wide)[number]>([
    [
        t["interface"]({
            "kind": t["literal"]("jump"),
            "id": t["number"],
            "height": t["string"]
        }) as never,
        "jump" as never
    ] as never,
    [
        t["interface"]({
            "kind": t["literal"]("walk"),
            "id": t["number"],
            "speed": t["number"]
        }) as never,
        "walk" as never
    ] as never,
    [
        t["interface"]({
            "kind": t["literal"]("jump"),
            "id": t["number"],
            "height": t["string"],
            "more": t["number"]
        }) as never,
        "jump" as never
    ] as never,
    [
        t["interface"]({
            "kind": t["literal"]("walk"),
            "id": t["number"],
            "speed": t["number"],
            "more": t["number"]
        }) as never,
        "walk" as never
    ] as never
] as never);
// These are sorted by where `Slow` and `Fast` are declared. Their signature is one and the same.
interface Same {
    <T>(x: T): T;
}
interface Slow extends Same {
    kind: "slow";
    speed: number;
}
interface Fast extends Same {
    kind: "fast";
    height: string;
}
declare const begin: Slow | Fast;
const begun = begin<string>;
numbered<typeof begun>([
    [
        t["callback"] as never,
        "slow" as never
    ] as never,
    [
        t["callback"] as never,
        "fast" as never
    ] as never
] as never);
export {};
