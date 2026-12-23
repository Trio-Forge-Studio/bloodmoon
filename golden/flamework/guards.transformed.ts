// Guards for the types a single file can write, with a macro of its own.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;
interface Empty {
}
interface Point {
    x: number;
    y: number;
}
interface Named extends Point {
    name: string;
    tags: Array<string>;
    parent?: Named2;
}
interface Named2 {
    nested: {
        deep: {
            value: boolean;
        };
    };
    "quoted key": string;
    method(a: number): void;
    callback: (a: number) => string;
    later?: () => void;
}
interface Ignored {
    kept: string;
    skipped: unknown;
    never: never;
    any: any;
}
type Shape = {
    kind: "circle";
    radius: number;
} | {
    kind: "square";
    size: number;
};
guard<string>(t["string"] as never);
guard<number>(t["number"] as never);
guard<boolean>(t["boolean"] as never);
guard<undefined>(t["none"] as never);
guard<any>(t["any"] as never);
guard<unknown>(t["union"](t["any"], t["none"]) as never);
guard<"one">(t["literal"]("one") as never);
guard<5>(t["literal"](5) as never);
guard<-5>(t["literal"](-5) as never);
guard<true>(t["literal"](true) as never);
guard<"a" | "b">(t["literal"]("a", "b") as never);
guard<"a" | "b" | "c">(t["literalList"]([
    "a",
    "b",
    "c"
]) as never);
guard<string | number>(t["union"](t["string"], t["number"]) as never);
guard<string | number | boolean>(t["unionList"]([
    t["boolean"],
    t["string"],
    t["number"]
]) as never);
guard<string | undefined>(t["optional"](t["string"]) as never);
guard<string | number | undefined>(t["optional"](t["union"](t["string"], t["number"])) as never);
guard<"x" | 1 | true>(t["literalList"]([
    true,
    "x",
    1
]) as never);
guard<"x" | boolean>(t["union"](t["boolean"], t["literal"]("x")) as never);
guard<"x" | number | undefined>(t["optional"](t["union"](t["number"], t["literal"]("x"))) as never);
guard<string[]>(t["array"](t["string"]) as never);
guard<Array<Array<number>>>(t["array"](t["array"](t["number"])) as never);
guard<ReadonlyArray<string | number>>(t["array"](t["union"](t["string"], t["number"])) as never);
guard<[
    string,
    number
]>(t["strictArray"](t["string"], t["number"]) as never);
guard<[
    string,
    number,
    boolean
]>(t["strictArray"](t["string"], t["number"], t["boolean"]) as never);
guard<() => void>(t["callback"] as never);
guard<Empty>(t["any"] as never);
guard<{}>(t["any"] as never);
guard<Point>(t["interface"]({
    "x": t["number"],
    "y": t["number"]
}) as never);
guard<Named>(t["interface"]({
    "name": t["string"],
    "tags": t["array"](t["string"]),
    "parent": t["optional"](t["interface"]({
        "nested": t["interface"]({
            "deep": t["interface"]({
                "value": t["boolean"]
            })
        }),
        "quoted key": t["string"],
        "method": t["callback"],
        "callback": t["callback"],
        "later": t["optional"](t["callback"])
    })),
    "x": t["number"],
    "y": t["number"]
}) as never);
guard<Named2>(t["interface"]({
    "nested": t["interface"]({
        "deep": t["interface"]({
            "value": t["boolean"]
        })
    }),
    "quoted key": t["string"],
    "method": t["callback"],
    "callback": t["callback"],
    "later": t["optional"](t["callback"])
}) as never);
guard<Ignored>(t["interface"]({
    "kept": t["string"],
    "any": t["any"]
}) as never);
guard<Shape>(t["union"](t["interface"]({
    "kind": t["literal"]("circle"),
    "radius": t["number"]
}), t["interface"]({
    "kind": t["literal"]("square"),
    "size": t["number"]
})) as never);
guard<Shape | undefined>(t["optional"](t["union"](t["interface"]({
    "kind": t["literal"]("circle"),
    "radius": t["number"]
}), t["interface"]({
    "kind": t["literal"]("square"),
    "size": t["number"]
}))) as never);
guard<Array<Shape>>(t["array"](t["union"](t["interface"]({
    "kind": t["literal"]("circle"),
    "radius": t["number"]
}), t["interface"]({
    "kind": t["literal"]("square"),
    "size": t["number"]
}))) as never);
guard<Point & {
    z: number;
}>(t["intersection"](t["interface"]({
    "x": t["number"],
    "y": t["number"]
}), t["interface"]({
    "z": t["number"]
})) as never);
guard<Point & {
    z: number;
} & {
    w: number;
}>(t["intersectionList"]([
    t["interface"]({
        "x": t["number"],
        "y": t["number"]
    }),
    t["interface"]({
        "z": t["number"]
    }),
    t["interface"]({
        "w": t["number"]
    })
]) as never);
guard<{
    [key: string]: number;
}>(t["map"](t["string"], t["number"]) as never);
guard<{
    [key: number]: Point;
}>(t["map"](t["number"], t["interface"]({
    "x": t["number"],
    "y": t["number"]
})) as never);
guard<{
    size: number;
} & {
    [key: string]: number;
}>(t["intersection"](t["interface"]({
    "size": t["number"]
}), t["map"](t["string"], t["number"])) as never);
guard<string & {
    _nominal: never;
}>(t["string"] as never);
