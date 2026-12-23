// Tuples with optional, rest and named elements.
import { t as t } from "@rbxts/t";
declare const Intrinsic: unique symbol;
interface TupleGuards<T> {
    _flamework_intrinsic: [
        "tuple-guards",
        T
    ];
}
interface Labels<T> {
    _flamework_macro_tuple_labels: T;
}
interface Guard<T> {
    _flamework_macro_generic: [
        T,
        "guard"
    ];
}
interface Many<T> {
    _flamework_macro_many: T;
}
/** @metadata macro */
declare function guards<T extends unknown[]>(meta?: TupleGuards<T>): void;
/** @metadata macro */
declare function guard<T>(meta?: Guard<T>): void;
/** @metadata macro */
declare function labels<T extends unknown[]>(meta?: Labels<T>): void;
/** @metadata macro */
declare function both<T extends unknown[]>(meta?: Many<{
    labels: Labels<T>;
    guards: TupleGuards<T>;
}>): void;
guards<[
]>([
    [],
    undefined
] as never);
guards<[
    string
]>([
    [
        t["string"]
    ],
    undefined
] as never);
guards<[
    string,
    number?
]>([
    [
        t["string"],
        t["optional"](t["number"])
    ],
    undefined
] as never);
guards<[
    name: string,
    count?: number
]>([
    [
        t["string"],
        t["optional"](t["number"])
    ],
    undefined
] as never);
guards<[
    string,
    ...number[]
]>([
    [
        t["string"]
    ],
    t["number"]
] as never);
guards<[
    string,
    boolean?,
    ...(string | number)[]
]>([
    [
        t["string"],
        t["optional"](t["boolean"])
    ],
    t["union"](t["string"], t["number"])
] as never);
guards<string[]>([
    [],
    t["string"]
] as never);
guards<[
    ...string[],
    number
]>([
    [
        t["number"]
    ],
    t["string"]
] as never);
guards<Parameters<(name: string, count?: number, ...rest: boolean[]) => void>>([
    [
        t["string"],
        t["optional"](t["number"])
    ],
    t["boolean"]
] as never);
guards<Parameters<() => void>>([
    [],
    undefined
] as never);
guards<Parameters<(...all: string[]) => void>>([
    [],
    t["string"]
] as never);
guard<[
    string,
    number?
]>(t["strictArray"](t["string"], t["optional"](t["number"])) as never);
guard<[
    string,
    ...number[]
]>(t["strictArray"](t["string"], t["number"]) as never);
guard<{
    pair: [
        x: number,
        y?: string
    ];
}>(t["interface"]({
    "pair": t["strictArray"](t["number"], t["optional"](t["string"]))
}) as never);
labels<[
]>([] as never);
labels<[
    name: string,
    count?: number,
    ...rest: string[]
]>([
    "name" as never,
    "count" as never,
    "rest" as never
] as never);
labels<[
    name: string,
    number
]>([
    "name" as never,
    "" as never
] as never);
labels<string[]>(undefined as never);
labels<Parameters<(name: string, count?: number, ...rest: boolean[]) => void>>([
    "name" as never,
    "count" as never,
    "rest" as never
] as never);
both<[
    name: string
]>({ "labels": [
        "name" as never
    ] as never, "guards": [
        [
            t["string"]
        ],
        undefined
    ] as never } as never);
