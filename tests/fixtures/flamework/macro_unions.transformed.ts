import { t as t } from "@rbxts/t";
interface Metadata<T> {
    text: string;
    guard: (value: unknown) => value is T;
}
type Generic<T, M extends keyof Metadata<T>> = Metadata<T>[M] & {
    _flamework_macro_generic: [
        T,
        M
    ];
};
type Many<T> = T & {
    _flamework_macro_many: T;
};
type TupleLabels<T extends readonly unknown[]> = (string[] & {
    _flamework_macro_tuple_labels: T;
}) | undefined;
export interface Alpha {
    hp: number;
}
export interface Beta {
    mp: number;
}
type Pair = [
    string,
    Alpha
];
/** @metadata macro */
function told<U>(meta?: Many<U extends object ? Generic<U, "text"> : "plain">) {
    return meta;
}
/** @metadata macro */
function guarded<U>(value: unknown, meta?: Many<U extends object ? Generic<U, "guard"> : "plain">) {
    return meta;
}
/** @metadata macro */
function names<T extends unknown[]>(meta?: Many<TupleLabels<T>>) {
    return meta;
}
// Each part of the union gets a condition of its own, and what is asked is asked of all of them.
print(told<Alpha | {
    only: number;
}>("Alpha | { only: number; }" as never));
print(told<Alpha | Beta>("Alpha | Beta" as never));
print(told<Alpha>("Alpha" as never));
print(told<string>("plain" as never));
print(guarded<Alpha | Beta>(1, t["union"](t["interface"]({
    "hp": t["number"]
}), t["interface"]({
    "mp": t["number"]
})) as never));
// What has no name has an empty one.
print(names<[
]>([] as never));
print(names<[
    a: string,
    b: number
]>([
    "a" as never,
    "b" as never
] as never));
print(names<[
    string
]>([
    "" as never
] as never));
print(names<[
    undefined,
    unknown
]>([
    "" as never,
    "" as never
] as never));
print(names<Pair>([
    "" as never,
    "" as never
] as never));
